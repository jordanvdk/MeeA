require("dotenv").config({ override: true });
const { Client, GatewayIntentBits, Partials } = require("discord.js");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const MEEA_DIR = path.resolve(__dirname);
const MAX_DISCORD_LENGTH = 2000;
const TIMEOUT_MS = 300_000; // 5 minutes

// Map Discord user IDs to display names for context
// Add your own mappings: { "DISCORD_USER_ID": "YourName" }
const USER_NAMES = {};

const LOG_FILE = path.join(__dirname, "bot.log");
function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  process.stdout.write(line);
  fs.appendFileSync(LOG_FILE, line);
}

// Session tracking: discordUserId -> claudeSessionId
const sessions = new Map();

// Dedup: ignore messageCreate events fired twice for the same message
const recentMessages = new Set();

// Clean env: remove Claude Code nesting vars
const cleanEnv = { ...process.env };
delete cleanEnv.CLAUDECODE;
delete cleanEnv.CLAUDE_CODE_ENTRYPOINT;

const client = new Client({
  intents: [
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
  partials: [Partials.Channel, Partials.Message],
});

client.once("clientReady", () => {
  log(`MeeA bot online as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (recentMessages.has(message.id)) return;
  recentMessages.add(message.id);
  setTimeout(() => recentMessages.delete(message.id), 30_000);

  const isDM = message.channel.isDMBased();
  const isMentioned = message.mentions.has(client.user);

  // In servers, only respond when @mentioned. In DMs, always respond.
  if (!isDM && !isMentioned) return;

  const userId = message.author.id;
  // Strip the bot mention from the message
  let userMessage = message.content
    .replace(new RegExp(`<@!?${client.user.id}>`, "g"), "")
    .trim();
  if (!userMessage) return;

  log(`Message from ${message.author.username} (${userId}) in ${isDM ? "DM" : message.channel.name}: ${userMessage.slice(0, 100)}`);

  // Only respond to whitelisted users (comma-separated IDs in env)
  const allowedUsers = (process.env.DISCORD_ALLOWED_USER_IDS || "").split(",").map(id => id.trim()).filter(Boolean);
  if (allowedUsers.length > 0 && !allowedUsers.includes(userId)) {
    await message.reply("I can't respond to you.");
    return;
  }

  // In shared server channels, prepend the speaker's name for context
  const displayName = USER_NAMES[userId] || message.author.username;
  if (!isDM) {
    userMessage = `${displayName} said: ${userMessage}`;
  }

  // Server messages share a session per guild; DMs are per-user
  const sessionKey = isDM ? userId : message.guildId;

  await message.channel.sendTyping();
  const typingInterval = setInterval(() => {
    message.channel.sendTyping().catch(() => {});
  }, 8000);

  try {
    const response = await runClaude(sessionKey, userMessage);
    clearInterval(typingInterval);

    const chunks = splitMessage(response);
    for (const chunk of chunks) {
      await message.channel.send(chunk);
    }
  } catch (err) {
    clearInterval(typingInterval);
    log(`Error: ${err.message}`);
    await message.channel.send(
      `Something went wrong: ${err.message.slice(0, 200)}`
    );
  }
});

function runClaude(sessionKey, prompt) {
  return new Promise((resolve, reject) => {
    const claudePath = path.join(process.env.HOME || process.env.USERPROFILE, ".local", "bin", "claude");
    const args = [
      "-p",
      prompt,
      "--output-format",
      "json",
      "--dangerously-skip-permissions",
      "--model",
      process.env.CLAUDE_MODEL || "claude-sonnet-4-6",
    ];

    const sessionId = sessions.get(sessionKey);
    if (sessionId) {
      args.push("--resume", sessionId);
    }

    log(`Spawning: ${claudePath} ${args.slice(0, 5).join(" ")}...`);

    const proc = spawn(claudePath, args, {
      cwd: MEEA_DIR,
      env: cleanEnv,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    });

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (data) => {
      stdout += data.toString();
      log(`stdout chunk (${data.length} bytes)`);
    });

    proc.stderr.on("data", (data) => {
      stderr += data.toString();
      log(`stderr: ${data.toString().slice(0, 300)}`);
    });

    // Manual timeout
    const timer = setTimeout(() => {
      log("Timeout reached, killing claude process");
      proc.kill("SIGTERM");
      reject(new Error("Claude timed out (5 min limit)"));
    }, TIMEOUT_MS);

    proc.on("close", (code, signal) => {
      clearTimeout(timer);
      log(`Process exited: code=${code} signal=${signal} stdout_len=${stdout.length}`);

      if (code !== 0 && code !== null) {
        return reject(new Error(stderr || `claude exited with code ${code}`));
      }

      if (stdout.length === 0) {
        return reject(new Error("Claude returned empty output"));
      }

      try {
        const parsed = JSON.parse(stdout);
        if (parsed.session_id) {
          sessions.set(sessionKey, parsed.session_id);
          log(`Session stored: ${parsed.session_id}`);
        }
        resolve(parsed.result || parsed.text || "No response.");
      } catch {
        log(`JSON parse failed, raw output: ${stdout.slice(0, 200)}`);
        resolve(stdout.trim() || "No response.");
      }
    });

    proc.on("error", (err) => {
      clearTimeout(timer);
      log(`Spawn error: ${err.message}`);
      reject(err);
    });
  });
}

function splitMessage(text) {
  if (text.length <= MAX_DISCORD_LENGTH) return [text];

  const chunks = [];
  let remaining = text;

  while (remaining.length > 0) {
    if (remaining.length <= MAX_DISCORD_LENGTH) {
      chunks.push(remaining);
      break;
    }

    let splitIndex = remaining.lastIndexOf("\n", MAX_DISCORD_LENGTH);
    if (splitIndex <= 0) {
      splitIndex = remaining.lastIndexOf(" ", MAX_DISCORD_LENGTH);
    }
    if (splitIndex <= 0) {
      splitIndex = MAX_DISCORD_LENGTH;
    }

    chunks.push(remaining.slice(0, splitIndex));
    remaining = remaining.slice(splitIndex).trimStart();
  }

  return chunks;
}

client.login(process.env.DISCORD_BOT_TOKEN);
