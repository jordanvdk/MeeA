---
description: Check, search, triage, and manage Gmail via gws CLI
---

# /gmail - Gmail

Manage Gmail using the `gws` CLI tool via Bash.

## Quick Reference

### Helpers (preferred — simpler syntax)

```bash
# Inbox triage — unread summary
gws gmail +triage
gws gmail +triage --max 10 --format table
gws gmail +triage --labels  # include label names

# Filtered triage
gws gmail +triage --query 'from:boss'
gws gmail +triage --query 'is:unread -category:promotions -category:social'

# Send an email (ALWAYS confirm with the user first)
gws gmail +send --to alice@example.com --subject 'Hello' --body 'Hi Alice!'

# Reply to a message (ALWAYS confirm with the user first)
gws gmail +reply --message-id MSG_ID --body 'Thanks, got it!'

# Reply all (ALWAYS confirm with the user first)
gws gmail +reply-all --message-id MSG_ID --body 'Sounds good to me'

# Forward (ALWAYS confirm with the user first)
gws gmail +forward --message-id MSG_ID --to dave@example.com --body 'FYI'
```

### Raw API (for advanced operations)

```bash
# List messages with Gmail search query
gws gmail users messages list --params '{
  "userId": "me",
  "q": "is:unread in:inbox -category:promotions -category:social -category:updates",
  "maxResults": 10
}'

# Read a specific message
gws gmail users messages get --params '{
  "userId": "me",
  "id": "MSG_ID",
  "format": "full"
}'

# Mark as read (remove UNREAD label)
gws gmail users messages modify --params '{"userId": "me", "id": "MSG_ID"}' \
  --json '{"removeLabelIds": ["UNREAD"]}'

# Archive (remove INBOX label)
gws gmail users messages modify --params '{"userId": "me", "id": "MSG_ID"}' \
  --json '{"removeLabelIds": ["INBOX"]}'

# Mark as read AND archive
gws gmail users messages modify --params '{"userId": "me", "id": "MSG_ID"}' \
  --json '{"removeLabelIds": ["INBOX", "UNREAD"]}'

# Batch modify (mark multiple as read)
gws gmail users messages batchModify --params '{"userId": "me"}' \
  --json '{"ids": ["MSG_ID_1", "MSG_ID_2"], "removeLabelIds": ["UNREAD"]}'

# Batch archive
gws gmail users messages batchModify --params '{"userId": "me"}' \
  --json '{"ids": ["MSG_ID_1", "MSG_ID_2"], "removeLabelIds": ["INBOX"]}'

# Trash a message
gws gmail users messages trash --params '{"userId": "me", "id": "MSG_ID"}'

# List labels
gws gmail users labels list --params '{"userId": "me"}' --format table

# Add a label
gws gmail users messages modify --params '{"userId": "me", "id": "MSG_ID"}' \
  --json '{"addLabelIds": ["LABEL_ID"]}'

# Search threads instead of messages
gws gmail users threads list --params '{"userId": "me", "q": "subject:invoice", "maxResults": 5}'

# Get full thread
gws gmail users threads get --params '{"userId": "me", "id": "THREAD_ID"}'

# List drafts
gws gmail users drafts list --params '{"userId": "me"}'
```

## Gmail Labels

Configure your custom Gmail labels in USER.md. Get label IDs by running:
```bash
gws gmail users labels list --params '{"userId": "me"}' --format table
```

Common labels to set up: Work, Receipts, Travel, etc.

## Instructions

### When invoked directly (`/gmail`)
1. Default action: run `gws gmail +triage --format table` to show unread inbox
2. Ask: "Want to go through these, or looking for something specific?"

### Safety — HARD RULES
- **NEVER send, reply, forward, or draft without explicit confirmation from the user**
- Show the full message (to, subject, body) and ask "Send this?" before executing
- Use `--dry-run` flag if the user wants to preview without sending
- Archiving and marking as read are safe — no confirmation needed unless bulk

### Inbox Zero Triage Flow
When the user wants to work toward inbox zero:

1. **Pull unread inbox** (excluding auto-categorized):
   ```bash
   gws gmail +triage --query 'is:unread in:inbox -category:promotions -category:social -category:updates' --format table --max 30
   ```

2. **Walk through one at a time.** For each message, give the user the options:
   - **Read** — fetch full message, summarize key points
   - **Reply** — draft a response, confirm, send
   - **Archive** — remove from inbox (mark as read + archive)
   - **Trash** — move to trash
   - **Star** — add STARRED label for follow-up
   - **Skip** — leave it, move to next
   - **Task** — create a TickTick task from the email, then archive

3. **Batch mode**: If the user says "archive all promos" or similar, use batchModify

4. **Report progress**: After triage, report: "Inbox: X → Y (Z archived, W replied)"

### Displaying Emails
When showing email content, extract the readable parts:
- From, To, Subject, Date
- Plain text body (strip HTML if needed)
- Summarize long emails — the user doesn't want to read walls of text

### Gmail Search Query Syntax (for --query flag)
- `is:unread` / `is:read` / `is:starred`
- `in:inbox` / `in:trash` / `in:sent`
- `from:person@email.com` / `to:person@email.com`
- `subject:keyword`
- `has:attachment`
- `after:2026/03/01` / `before:2026/03/10`
- `newer_than:7d` / `older_than:30d`
- `-category:promotions` (exclude)
- `label:Work` / `label:Receipts`
- Combine with spaces (AND) or `OR`

### Token Warning
The `gws` CLI shows a token cache decryption warning — it's cosmetic and doesn't affect functionality. Suppress it from output shown to the user.

### Error Handling
- If gws returns an auth error beyond the cosmetic warning, suggest: `gws auth login -s gmail,calendar`
- If message operations fail, double-check the message ID format
