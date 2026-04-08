# TickTick

## What It Enables

Task management, habits, and project organization. MeeA uses TickTick as the primary task system -- creating, updating, completing, and triaging tasks across your projects.

## Prerequisites

- TickTick account (free or premium)
- Python 3.10+

## Setup

1. Install the TickTick SDK (includes MCP server):
   ```bash
   pip install ticktick-sdk
   ```

2. Authenticate with TickTick. You'll need API credentials from the [TickTick Developer Portal](https://developer.ticktick.com/):
   - Create an app to get a Client ID and Client Secret
   - Follow the SDK's auth flow to get an access token
   - Add all three to your `.mcp.json` env block (see `.mcp.json.example`)

3. Add the TickTick block to your `.mcp.json`. Copy the `ticktick` entry from `.mcp.json.example` and adjust any paths if needed.

4. Create your project structure in TickTick. The default template uses three projects plus inbox:
   - **Work** -- work ideas inbox (capture here, move to work system)
   - **Life** -- everything personal: errands, finance, social, pet care, medical
   - **Home** -- physical space: maintenance, cleaning, desk setup, repairs
   - **Inbox** -- default capture point

   Customize these to fit your life. The names don't matter, but keep it to 3-4 projects max.

5. Get your project IDs. Run Claude Code, load the TickTick tools, and call `ticktick_list_projects`. Note each project's ID.

6. Add your project IDs to `USER.md`:
   ```markdown
   ## TickTick Projects

   | Project | Purpose | ID |
   |---------|---------|-----|
   | Work | Work ideas inbox | your-work-project-id |
   | Life | Personal tasks | your-life-project-id |
   | Home | Home maintenance | your-home-project-id |
   | Inbox | Default capture | inbox-id |
   ```

7. If you use TickTick habits, get your habit IDs by calling `ticktick_habits` and add them to `USER.md` as well.

## Configuration

**.mcp.json** -- add the TickTick MCP server entry (see `.mcp.json.example`).

**USER.md** -- add your project IDs and habit IDs so MeeA knows where to route tasks.

## Verification

Run Claude Code, load the TickTick tools (they are deferred -- use `ToolSearch` with `+ticktick`), then call `ticktick_list_tasks`. You should see your existing tasks returned.

## CLAUDE.md Sections That Use This

- **Tasks & Task Management** -- all task creation, updates, tagging, and date handling
- **/morning** -- surfaces today's tasks, overdue items, habit check-ins
- **/evening** -- reviews completed tasks, triages inbox, handles overdue cleanup
- **/weekly** -- weekly task summary and review
- **/capture** -- quick task creation from ideas

## Troubleshooting

- **Auth expires:** Re-run the MCP server auth flow. The server will prompt for re-authentication.
- **Date display issues:** TickTick displays `start_date` in the UI, not `due_date`. Always use ISO format with timezone (e.g., `T08:00:00` with `time_zone: "America/Los_Angeles"` and `all_day: true`). Plain date strings like `"2026-02-23"` get interpreted as UTC midnight, which shows as the previous day in US timezones.
- **Missing tools:** The MCP server uses an `--enabledTools` whitelist. If a tool seems unavailable, check your `.mcp.json` config to ensure it's included.
- **Tasks not showing:** Verify you're looking at the correct project ID. Use `ticktick_list_projects` to confirm.
