# Google Workspace

## What It Enables

Google Calendar and Gmail access via the `gws` CLI tool. MeeA can check your schedule, create events, triage email, send replies, and integrate calendar/email data into morning briefings and evening reviews.

## Prerequisites

- Google account
- Node.js 18+

## Setup

1. Install the gws CLI:
   ```bash
   npm install -g @googleworkspace/cli
   ```

2. Create a Google Cloud project at [console.cloud.google.com](https://console.cloud.google.com).

3. Enable the **Gmail API** and **Google Calendar API** in your project. Optionally enable People API, Drive, Docs, Sheets, and other APIs you want access to.

4. Go to **Credentials** and create **OAuth 2.0 credentials** with application type **Desktop app**.

5. Download the `client_secret.json`. Note the **client ID** and **client secret** values.

6. Add the credentials to your `.env` file:
   ```
   GWS_CLIENT_ID=your-client-id
   GWS_CLIENT_SECRET=your-client-secret
   ```

7. Run the authentication helper to complete OAuth (opens a browser window for consent):
   ```bash
   node gws-auth.js
   ```

8. Get your calendar IDs:
   ```bash
   gws calendar calendarList list
   ```

9. Add your calendar IDs to `USER.md`. Include any secondary calendars you want MeeA to check (work mirror, shared calendars, etc.).

**Important:** The standard `gws auth login` command has a known encryption bug on Windows (issue #515). Always use `gws-auth.js` instead, which saves plain credentials. If you see a `credentials.enc` file appear in `~/.config/gws/`, delete it and re-run `gws-auth.js`.

## Configuration

**.env** -- `GWS_CLIENT_ID` and `GWS_CLIENT_SECRET`.

**USER.md** -- calendar IDs for any calendars MeeA should read.

**~/.config/gws/** -- OAuth credentials stored here after authentication.

**Note:** gws is a CLI tool, not an MCP server. MeeA runs it via Bash commands, so there's no `.mcp.json` entry needed.

## Verification

Test both integrations:

- **Calendar:**
  ```bash
  gws calendar +agenda --today
  ```
  Should show today's events.

- **Gmail:**
  ```bash
  gws gmail +triage --max 5
  ```
  Should show recent emails.

## CLAUDE.md Sections That Use This

- **Google Workspace (gws CLI)** -- full reference for calendar and email commands
- **/morning** -- today's agenda, email snapshot, work mirror calendar sync
- **/evening** -- tomorrow's calendar preview
- **/calendar** -- dedicated calendar management skill
- **/gmail** -- dedicated email triage and management skill

## Troubleshooting

- **Auth error:** Delete `~/.config/gws/credentials.enc` if it exists, then re-run `node gws-auth.js`.
- **Token expired:** Re-run `node gws-auth.js` to refresh.
- **"Token cache decryption warning" on every call:** This is cosmetic and can be ignored. It doesn't affect functionality.
- **Scope errors:** If a specific API returns permission errors, you may need to add scopes. Update the scopes in `gws-auth.js` and re-authenticate.
- **Wrong calendar:** Double-check your calendar IDs with `gws calendar calendarList list`. The primary calendar ID is usually your email address.
