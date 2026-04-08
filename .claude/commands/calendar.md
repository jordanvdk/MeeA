---
description: View, create, or manage Google Calendar events via gws CLI
---

# /calendar - Google Calendar

Manage Google Calendar using the `gws` CLI tool via Bash.

## Quick Reference

### Helpers (preferred — simpler syntax)

```bash
# Today's agenda
gws calendar +agenda --today --format table

# This week
gws calendar +agenda --week --format table

# Next N days
gws calendar +agenda --days 3 --format table

# Create an event
gws calendar +insert --summary 'Dentist' \
  --start '2026-03-15T10:00:00-07:00' \
  --end '2026-03-15T11:00:00-07:00' \
  --location '123 Main St'

# Create with attendees
gws calendar +insert --summary 'Lunch with Alex' \
  --start '2026-03-15T14:00:00-07:00' \
  --end '2026-03-15T15:00:00-07:00' \
  --attendee partner@example.com
```

### Raw API (for advanced queries)

```bash
# List events with filters
gws calendar events list --params '{
  "calendarId": "primary",
  "timeMin": "2026-03-09T00:00:00-07:00",
  "timeMax": "2026-03-09T23:59:59-07:00",
  "singleEvents": true,
  "orderBy": "startTime",
  "maxResults": 10
}'

# Get a specific event
gws calendar events get --params '{"calendarId": "primary", "eventId": "EVENT_ID"}'

# Update an event (patch)
gws calendar events patch --params '{"calendarId": "primary", "eventId": "EVENT_ID"}' \
  --json '{"summary": "Updated Title", "location": "New Location"}'

# Delete an event
gws calendar events delete --params '{"calendarId": "primary", "eventId": "EVENT_ID"}'

# Quick add (natural language)
gws calendar events quickAdd --params '{"calendarId": "primary", "text": "Lunch with Alex Friday noon"}'

# List all calendars
gws calendar calendarList list

# Check free/busy
gws calendar freebusy query --json '{
  "timeMin": "2026-03-10T00:00:00-07:00",
  "timeMax": "2026-03-10T23:59:59-07:00",
  "items": [{"id": "primary"}]
}'
```

## Calendars

Calendar IDs are configured in USER.md. Common setup:

| Calendar | Purpose |
|----------|---------|
| Primary | Personal/default calendar |
| Shared | Shared with partner/roommate (optional) |
| Work | Work meetings (optional) |
| Work Mirror | Copy of work meetings for personal devices (optional) |

Use `gws calendar calendarList list` to find your calendar IDs during setup.

### Event Colors (shared calendar)

If you use a shared calendar, configure color filtering in USER.md to distinguish whose events are whose. The `/morning` command uses this to filter out events that aren't yours.

Color IDs in Google Calendar:
| colorId | Color |
|---------|-------|
| 1 | Lavender |
| 2 | Sage |
| 3 | Grape |
| 4 | Flamingo |
| 5 | Banana |
| 6 | Tangerine |
| 7 | Peacock |
| 8 | Graphite |
| 9 | Blueberry |
| 10 | Basil |
| 11 | Tomato |

## Instructions

### When invoked directly (`/calendar`)
1. Ask the user what they need: "What's up — checking the schedule, adding something, or moving things around?"
2. Execute the request using the appropriate gws command via Bash
3. Present results cleanly — just the essentials (time, title, location if any)

### Formatting
- Always use `--format table` for human-readable output when showing the user results
- Use JSON format when MeeA needs to parse the data programmatically
- Times are always in the user's configured timezone — use the appropriate UTC offset
- When creating events, confirm the details with the user before executing (per safety guidelines — calendar changes affect others)

### Displaying Events
When showing the user a schedule, keep it clean:
```
Today — Monday, March 9

  9:00 AM  Team standup (Zoom)
  2:00 PM  Dentist appointment
```
Don't dump raw JSON. Extract what matters: time, title, location/link.

### Token Warning
The `gws` CLI shows a token cache decryption warning — it's cosmetic and doesn't affect functionality. Suppress it from output shown to the user.

### Error Handling
- If gws returns an auth error beyond the cosmetic warning, suggest: `gws auth login -s gmail,calendar`
- If an event creation fails, check the time format (must be RFC3339 with timezone offset)
