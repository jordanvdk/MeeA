# QMD

## What It Enables

Semantic search over your Obsidian vault. Find notes by meaning rather than exact keywords -- ask "how to handle stress" and find notes about relaxation techniques, unstuck toolkits, and wind-down routines even if they never use the word "stress."

## Prerequisites

- Node.js 18+
- Obsidian vault set up (see [obsidian.md](obsidian.md))

## Setup

1. Install QMD:
   ```bash
   npm install -g qmd
   ```

2. Index your vault:
   ```bash
   qmd update --collection /path/to/your/Vault
   ```

3. Generate embeddings for semantic search:
   ```bash
   qmd embed
   ```

4. Add the QMD block to your `.mcp.json`. See `.mcp.json.example` for the format.

**Re-index periodically** as you add notes:
```bash
qmd update && qmd embed
```

This runs entirely locally -- no API keys, no cloud services, no data leaves your machine.

## Configuration

**.mcp.json** -- add the QMD MCP server entry pointing to your vault collection.

## Verification

Run Claude Code, load the QMD tools (deferred -- use `ToolSearch` with `+qmd`), then call `mcp__qmd__query` with a search term related to content in your vault. You should get ranked results with relevant snippets.

## CLAUDE.md Sections That Use This

- **QMD (Semantic Search)** -- tool reference and usage guidance

QMD enhances any flow where MeeA needs to find relevant notes: morning briefings, evening reviews, answering questions about past content, and the `/whattowatch` protocol. It supplements Obsidian's built-in search with meaning-based retrieval.

## Troubleshooting

- **No results returned:** Run `qmd update && qmd embed` to ensure the vault is indexed and embeddings are generated. Check `mcp__qmd__status` to see the collection state.
- **Stale results:** New notes won't appear until you re-index. Run `qmd update && qmd embed` after adding content.
- **"No vector embeddings yet":** You ran `qmd update` but not `qmd embed`. Embeddings are required for semantic search (`vec` and `hyde` query types). Keyword search (`lex`) works without embeddings.
- **Wrong vault path:** Verify the collection path in your QMD config matches your actual Obsidian vault location.
