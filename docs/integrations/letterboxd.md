# Letterboxd

## What It Enables

Movie tracking and reviews on Letterboxd. MeeA can search films, log watches, rate movies, write reviews, and manage your watchlist -- all without leaving the conversation.

## Prerequisites

- Letterboxd account
- Node.js 18+

## Setup

1. Clone the Letterboxd MCP server:
   ```bash
   git clone https://github.com/racimy/letterboxd-mcp
   ```

2. Install dependencies:
   ```bash
   cd letterboxd-mcp && npm install
   ```

3. Install Playwright browsers (used for browser automation):
   ```bash
   npx playwright install chromium
   ```

4. Add your Letterboxd credentials to your `.env` file:
   ```
   LETTERBOXD_USERNAME=your-username
   LETTERBOXD_PASSWORD=your-password
   ```

5. Add the Letterboxd block to your `.mcp.json`. Update the path to `index.js` to match where you cloned the repo. See `.mcp.json.example` for the format.

**Note:** This MCP server uses browser automation -- it logs into Letterboxd as you via Playwright. Your credentials are stored in `.env` and used locally only. Nothing is sent to third-party services.

## Configuration

**.env** -- `LETTERBOXD_USERNAME` and `LETTERBOXD_PASSWORD`.

**.mcp.json** -- add the Letterboxd MCP server entry with the correct path to `index.js`.

## Verification

Run Claude Code, load the Letterboxd tools (deferred -- use `ToolSearch` with `+letterboxd`), then try searching for a film. You should get results back with film details.

## CLAUDE.md Sections That Use This

- **Letterboxd Integration** -- tool reference and capabilities
- **/watched** -- the full "log a movie" flow: update Obsidian notes, then rate and review on Letterboxd

## Troubleshooting

- **Login fails:** Double-check your Letterboxd username and password in `.env`. The server uses these to log in via browser automation.
- **Playwright errors:** Run `npx playwright install chromium` again. Browser binaries may need updating after Node.js upgrades.
- **Slow responses:** Browser automation is inherently slower than API calls. First calls may take a few seconds as the browser launches.
- **"Browser not found":** Ensure Playwright's Chromium is installed. If you installed Playwright globally, you may need to run the install command from the `letterboxd-mcp` directory.
