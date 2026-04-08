# Ori-Mnemos

## What It Enables

Ori-Mnemos is MeeA's memory system. It provides semantic search, memory decay, and a knowledge graph so MeeA remembers things across sessions -- preferences, patterns, decisions, people, and context.

## Prerequisites

- Node.js 18+

## Setup

1. Install Ori-Mnemos:
   ```bash
   npm install -g ori-mnemos
   ```

2. The `ori-vault/` directory is already set up in this repo with the required structure:
   ```
   ori-vault/
       self/       # Identity, goals, methodology
       ops/        # Daily ops, reminders, sessions
       inbox/      # Uncurated captures
       notes/      # Promoted permanent notes
   ```

3. Add the Ori block to your `.mcp.json`. See `.mcp.json.example` for the format.

4. Customize `ori-vault/self/identity.md` with your information. This is how MeeA knows who it is and who you are.

5. Fill in `ori-vault/self/goals.md` with your current focus areas. Keep it to 3 or fewer active goals (MeeA enforces this limit).

## Configuration

**.mcp.json** -- add the Ori MCP server entry pointing to your `ori-vault/` directory.

**ori-vault/self/identity.md** -- your identity and MeeA's role description.

**ori-vault/self/goals.md** -- your active goals and parking lot for future ideas.

## Verification

Run Claude Code, load the Ori tools (deferred -- use `ToolSearch` with `+ori`), then call `ori_orient`. It should return your identity, goals, focus areas, and any active reminders.

## CLAUDE.md Sections That Use This

- **Ori-Mnemos (Memory Layer)** -- core memory operations and lifecycle
- **Auto-Save Rules** -- triggers for when MeeA captures memories
- **Learning & Adaptation** -- how MeeA grows over time
- **/morning** -- calls `ori_orient` to load session context
- **/evening** -- reviews and promotes inbox items to permanent notes
- **/weekly** -- memory maintenance, fading memory review
- **/capture** -- saves insights to Ori inbox

## Troubleshooting

- **`ori_orient` returns empty:** Check that `ori-vault/self/identity.md` and `ori-vault/self/goals.md` exist and have content.
- **Memories not persisting:** Verify the `ori-vault/` path in `.mcp.json` is correct and writable.
- **Inbox growing too large:** Run `/evening` regularly to review and promote captures. Use `ori_health` to check vault diagnostics.

**Note:** Without Ori, MeeA loses cross-session memory. It still works for individual conversations, but won't remember context from previous sessions. This is the single most impactful integration for the "assistant that grows with you" experience.
