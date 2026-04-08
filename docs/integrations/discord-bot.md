# Discord Bot

## What It Enables

Talk to MeeA from your phone or desktop via Discord DMs. The bot spawns Claude Code sessions and relays responses, giving you mobile access to your full assistant setup.

## Prerequisites

- Discord account
- Node.js 18+
- Claude Code installed and authenticated on the machine running the bot

## Setup

1. Create a Discord application at [discord.com/developers/applications](https://discord.com/developers/applications).

2. Go to the **Bot** section and create a bot user. Copy the **bot token**.

3. In the bot settings, enable the **MESSAGE CONTENT** intent. This is required for the bot to read message content.

4. Add the bot token and your Discord user ID to `.env`:
   ```
   DISCORD_BOT_TOKEN=your-bot-token
   DISCORD_ALLOWED_USER_IDS=your-discord-user-id
   ```
   For multiple users, separate IDs with commas: `123456789,987654321`

5. Optionally update the `USER_NAMES` map in `bot.js` to map Discord user IDs to display names. This lets MeeA address users by name.

6. Invite the bot to your server. Go to **OAuth2 > URL Generator**, select `bot` scope with **Send Messages** and **Read Message History** permissions. Open the generated URL to add the bot.

7. Start the bot:
   ```bash
   npm start
   ```
   Or use PM2 for process management:
   ```bash
   pm2 start ecosystem.config.js
   ```

The bot spawns Claude Code sessions per conversation, so Claude Code must be installed and authenticated on the host machine. Each DM thread gets its own session with full access to MeeA's tools and memory.

## Running in Production

For always-on usage, use [PM2](https://pm2.keymetrics.io/) as a process manager. It auto-restarts the bot on crashes, manages logs, and can start on system boot.

```bash
# Install PM2 globally
npm install -g pm2

# Start the bot with the included config
pm2 start ecosystem.config.js

# Check status
pm2 status

# View logs
pm2 logs meea-bot

# Auto-start on system boot (Linux/Mac)
pm2 startup
pm2 save
```

The included `ecosystem.config.js` is pre-configured with:
- **Auto-restart** on crashes (up to 3 retries)
- **30-second delay** between restarts to avoid rapid loops
- **10-second minimum uptime** before considering a start successful

## Configuration

**.env** -- `DISCORD_BOT_TOKEN` and `DISCORD_ALLOWED_USER_IDS`.

**bot.js** -- `USER_NAMES` map (optional), `TIMEOUT_MS` for session timeouts.

**ecosystem.config.js** -- PM2 configuration for running the bot as a background service.

## Verification

Send a DM to the bot on Discord. It should respond with MeeA's voice and have access to all configured integrations.

## CLAUDE.md Sections That Use This

- **Discord Bot Response Rule** -- every MeeA response must include user-facing text (not just tool calls), because the bot parses JSON output and only forwards text fields

## Troubleshooting

- **Bot doesn't respond:** Check that `DISCORD_ALLOWED_USER_IDS` includes your Discord user ID. Verify the **MESSAGE CONTENT** intent is enabled in the Discord developer portal.
- **"Claude timed out":** Increase `TIMEOUT_MS` in `bot.js` for complex queries that involve multiple tool calls.
- **Session issues:** Restart the bot to clear the session cache: `pm2 restart meea` or stop and re-run `npm start`.
- **"No response" messages:** MeeA sent a response with only tool calls and no visible text. The CLAUDE.md Discord Bot Response Rule addresses this -- ensure it's present in your config.
- **Bot crashes on startup:** Verify Claude Code is installed (`claude --version`) and authenticated (`claude auth status`).
