# Obsidian

## What It Enables

Obsidian serves as the "second brain" -- notes, journals, project docs, recipes, media tracking, and anything that isn't a task. MeeA reads and writes notes directly through the Local REST API plugin.

## Prerequisites

- Obsidian app installed ([obsidian.md](https://obsidian.md))
- Local REST API community plugin

## Setup

1. Install Obsidian and create a vault (or use an existing one). The template expects the vault to be at `Vault/` relative to the repo root, but you can configure the MCP server to point elsewhere.

2. Open Obsidian and go to **Settings > Community plugins > Browse**.

3. Search for **"Local REST API"** and install it.

4. Enable the plugin. Go to its settings and note the **API key** -- you'll need this for the MCP config.

5. Add the Obsidian block to your `.mcp.json` with your API key. See `.mcp.json.example` for the format.

6. Copy the `Vault/Templates/` directory into your Obsidian vault. These templates are used when creating new notes:
   - Daily Log
   - Project
   - Recipe
   - Person
   - Hobby
   - Workout
   - MeeA Memory
   - Film
   - TV Show

7. Set up the vault folder structure. Create the top-level directories as described in the CLAUDE.md vault structure section:
   ```
   Dashboard.md
   Vault/
       Journal/
       Projects/
       Content/
           Films/
           TV Shows/
           Books/
       People/
       Hobbies/
       Health/
       Ideas/
       MeeA/
           Memories/
           Observations/
       Templates/
   ```
   You don't need every folder on day one -- create them as you go.

## Configuration

**.mcp.json** -- add the Obsidian MCP server entry with your API key.

**Important path note:** Obsidian MCP tool paths are relative to the vault root. Use `Projects/MeeA/foo.md`, not `Vault/Projects/MeeA/foo.md`. The latter creates a nested `Vault/Vault/` structure.

## Verification

Run Claude Code, load the Obsidian tools (deferred -- use `ToolSearch` with `+obsidian`), then call `mcp__obsidian__list_directory`. You should see your vault's folder structure returned.

## CLAUDE.md Sections That Use This

- **Obsidian Integration** -- vault structure, templates, note creation
- **/morning** -- creates the daily log entry
- **/evening** -- updates daily log with reflections and completed items
- **/capture** -- stores ideas and notes in the vault
- **/watched** -- creates film/show notes with metadata
- **/whattowatch** -- reads watchlists and previously watched content
- **/weekly** -- reviews and organizes vault content

## Troubleshooting

- **Connection refused:** Make sure Obsidian is running and the Local REST API plugin is enabled. The plugin only serves requests while Obsidian is open.
- **Wrong vault:** Check that the MCP server config points to the correct vault path.
- **Nested Vault/Vault/ paths:** You're using absolute vault paths instead of relative ones. Strip the `Vault/` prefix from your tool calls.
- **Templates not found:** Ensure the `Templates/` directory is inside your Obsidian vault and contains the template files from this repo.
