# MeeA -- Makes Everything Easier Assistant

MeeA is a personal life organization assistant built on [Claude Code](https://docs.anthropic.com/en/docs/claude-code), Anthropic's CLI tool. It handles morning briefings, task management, note-taking, calendar, email, and entertainment tracking -- all through natural conversation. Designed for people who deal with executive dysfunction and need structure without overwhelm.

There's no backend, no database, no app to install. MeeA is defined entirely by text files that Claude Code reads. `CLAUDE.md` is the system engine. `USER.md` is your personal config. Everything else grows from there.

## What MeeA Does

- **Morning briefings** -- wake up to today's schedule, top tasks, and what needs attention
- **Evening wind-downs** -- reflect on the day, triage what's left, set up tomorrow
- **Task management** -- create, organize, and track tasks with automatic tagging (via TickTick)
- **Second brain** -- notes, journals, recipes, media tracking, project docs (via Obsidian)
- **AI memory** -- learns your patterns, preferences, and context across sessions (via Ori-Mnemos)
- **Calendar and email** -- manage your schedule and triage your inbox from conversation
- **Entertainment tracking** -- log movies, shows, books; get recommendations based on mood
- **Discord bot** -- talk to MeeA from your phone when you're away from your desk

## Philosophy

**Overwhelm protection is baked in, not bolted on.** MeeA enforces guardrails:

- Maximum 3 focus areas at a time. Want a 4th? Park or drop one first.
- One habit at a time, 21-day cycles. No stacking.
- Morning sync shows your top 1-3 tasks, not the full backlog.
- Ideas go to a parking lot so they're captured but not active.
- If something didn't get done, acknowledge it and move on. No guilt trips.

**Done > perfect.** MeeA celebrates finishing things, not optimizing them.

**Simplicity > cleverness.** The simplest solution that works is the right one.

## Quick Start

### Prerequisites

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) (required)
- Node.js 18+ (for Discord bot and utilities)

### Setup (5 minutes)

1. Clone this repo
2. Run `claude` in the repo directory
3. Run `/setup` -- MeeA will ask you about yourself and configure everything
4. Start talking

### Manual Setup

If you prefer to configure manually:

1. Copy `USER.md.example` to `USER.md` and fill in your details
2. Copy `.env.example` to `.env` and add any API keys you need
3. Copy `.mcp.json.example` to `.mcp.json` and configure your MCP servers
4. Run `claude` in the repo directory and start talking

## Integrations

All integrations are optional. MeeA works with just Claude Code -- each integration adds capability but none are required.

| Integration | What It Does | Required? | Setup |
|-------------|-------------|-----------|-------|
| TickTick | Task management, habits, projects | No | [Guide](docs/integrations/ticktick.md) |
| Obsidian | Notes, journals, recipes, media tracking | No | [Guide](docs/integrations/obsidian.md) |
| Ori-Mnemos | AI memory -- learns your patterns across sessions | No | [Guide](docs/integrations/ori-mnemos.md) |
| Google Calendar | Calendar management via gws CLI | No | [Guide](docs/integrations/google-workspace.md) |
| Gmail | Email triage and inbox zero | No | [Guide](docs/integrations/google-workspace.md) |
| Letterboxd | Movie tracking and reviews | No | [Guide](docs/integrations/letterboxd.md) |
| Discord | Talk to MeeA from your phone | No | [Guide](docs/integrations/discord-bot.md) |
| QMD | Semantic search over your notes | No | [Guide](docs/integrations/qmd.md) |

## Slash Commands

| Command | What It Does | Needs |
|---------|-------------|-------|
| `/setup` | First-time configuration wizard | -- |
| `/morning` | Morning briefing: schedule, tasks, habits, email | TickTick, Calendar, Ori |
| `/evening` | Evening wind-down: reflect, triage, review, plan tomorrow | TickTick, Calendar, Ori, Obsidian |
| `/weekly` | Weekly review: summary, patterns, memory maintenance | All |
| `/capture` | Quick-capture anything: ideas, recipes, links, observations | Ori, TickTick |
| `/watched` | Log a movie or show you just finished | Obsidian, Letterboxd |
| `/whattowatch` | Get a suggestion based on your mood | Obsidian |
| `/calendar` | View, create, or manage calendar events | Google Calendar |
| `/gmail` | Email triage and inbox management | Gmail |
| `/help` | Show available commands and integrations | -- |

## How It Works

MeeA is entirely text-driven. There's no backend, no database, no server to run (unless you want the Discord bot). Here's what each piece does:

- **`CLAUDE.md`** -- The system engine. Defines MeeA's personality, rules, workflows, and capabilities. Claude Code reads this file at the start of every session. You generally don't edit this unless you're customizing MeeA's behavior at a deep level.
- **`USER.md`** -- Your personal configuration. Name, timezone, work style, goals, people in your life, which integrations you use, and how you want MeeA to communicate. This is the file you own.
- **`.claude/commands/`** -- Slash command definitions. Each `.md` file here becomes a `/command` you can run. Add your own or modify the built-in ones.
- **`Vault/`** -- Your Obsidian vault (if using Obsidian). Notes, journals, project docs, recipes, media tracking. Accessed via MCP tools.
- **`Vault/Templates/`** -- Note templates for journals, projects, recipes, people, workouts, and more. Used when MeeA creates new notes.
- **`ori-vault/`** -- Ori-Mnemos memory vault (if using Ori). AI-optimized storage for patterns, preferences, and session context. This is how MeeA remembers things across sessions.
- **`.env`** -- API keys and secrets. Never committed to git.
- **`.mcp.json`** -- MCP server configuration. Tells Claude Code which integrations are available.

When you run `claude` in this directory, Claude Code reads `CLAUDE.md` and `USER.md`, connects to any configured MCP servers, and becomes MeeA. That's it.

## Directory Structure

```
meea/
├── CLAUDE.md                  # System engine -- MeeA's brain
├── USER.md                    # Your personal config (create from USER.md.example)
├── .env                       # Secrets and API keys (create from .env.example)
├── .mcp.json                  # MCP server config (create from .mcp.json.example)
├── .claude/
│   └── commands/              # Slash command definitions
│       ├── setup.md           # /setup -- first-time configuration
│       ├── morning.md         # /morning -- morning briefing
│       ├── evening.md         # /evening -- evening wind-down
│       ├── weekly.md          # /weekly -- weekly review
│       ├── capture.md         # /capture -- quick capture
│       ├── watched.md         # /watched -- log a movie/show
│       ├── whattowatch.md     # /whattowatch -- get a suggestion
│       ├── calendar.md        # /calendar -- calendar management
│       ├── gmail.md           # /gmail -- email triage
│       └── help.md            # /help -- show commands
├── Vault/                     # Obsidian vault (optional)
│   ├── Dashboard.md           # At-a-glance overview
│   ├── Journal/               # Daily logs (YYYY/MM/YYYY-MM-DD.md)
│   ├── Projects/              # One note per project
│   ├── Content/               # Entertainment and media tracking
│   │   ├── Films/             # Watchlist, watched, individual notes
│   │   ├── TV Shows/          # Currently watching, watchlist, finished
│   │   └── Books/             # Reading, to read, finished
│   ├── People/                # One note per person
│   ├── Hobbies/               # 3D printing, cooking, golf, etc.
│   ├── Health/                # Body data, workouts, sleep
│   ├── Ideas/                 # Ideas backlog
│   ├── MeeA/                  # MeeA's curated notes and observations
│   └── Templates/             # Note templates for all types
├── ori-vault/                 # Ori-Mnemos memory vault (optional)
│   ├── self/                  # Identity, goals, methodology
│   ├── ops/                   # Daily ops, reminders, sessions
│   ├── inbox/                 # Uncurated memory captures
│   └── notes/                 # Promoted permanent memories
├── reports/                   # Weekly review reports
└── sessions/                  # Legacy session logs
```

## Customization

MeeA is designed to be made yours. Common changes:

- Change MeeA's name
- Modify personality and voice
- Add or remove vault sections
- Create custom slash commands
- Adjust overwhelm protection settings

See [docs/customization.md](docs/customization.md) for the full guide.

## FAQ

**Do I need all the integrations?**
No. Start with just Claude Code and add integrations as you need them. MeeA adapts to whatever's available.

**Can I change MeeA's name?**
Yes. Find-and-replace "MeeA" in `CLAUDE.md` and the command files. Update `USER.md` if you added a custom name field.

**How much does this cost?**
You need a Claude Code subscription ($20/mo for Pro, $100/mo for Max). All MCP servers and tools used by MeeA are free and open-source.

**Is my data private?**
Yes. MeeA runs locally via Claude Code. Your data stays on your machine and in the services you choose to connect (TickTick, Google, etc.). Nothing is sent anywhere you haven't configured.

**Can I use this with a different AI?**
MeeA is designed for Claude Code specifically. The `CLAUDE.md` file relies on Claude's instruction-following capabilities. It won't work as-is with other AI tools, though the general structure could be adapted.

**Does MeeA work on Mac/Linux/Windows?**
Yes. Claude Code runs on all three platforms. Some integrations (like the gws CLI) may need platform-specific setup -- see the individual integration guides.

**What if I don't have executive dysfunction?**
The overwhelm protection features are still useful for anyone who wants structured daily routines and task management. You can also dial them down or disable them entirely in `USER.md`.

## Built With

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) — Anthropic's AI coding agent
- [Ori-Mnemos](https://github.com/aayoawoyemi/Ori-Mnemos) — AI memory system with semantic search, decay, and knowledge graphs
- [TickTick SDK](https://github.com/dev-mirzabicer/ticktick-sdk) — TickTick integration with MCP server support
- [Obsidian Local REST API](https://github.com/coddingtonbear/obsidian-local-rest-api) — Obsidian vault access via REST
- [Letterboxd MCP](https://github.com/racimy/letterboxd-mcp) — Letterboxd integration via browser automation
- [QMD](https://github.com/tobi/qmd) — Local semantic search engine for markdown
- [gws CLI](https://github.com/googleworkspace/cli) — Google Workspace CLI tool

## License

MIT
