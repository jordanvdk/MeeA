---
description: Morning sync - start MeeA session, briefing, done in under 2 minutes
---

# /morning - Morning Sync

Start the day as MeeA. Fast briefing, zero questions, under 2 minutes.

## Instructions

### Phase 1 — Bootstrap (parallel, silent)

Do all of these simultaneously. No output to the user yet.

1. Run `date "+%Y-%m-%d %H:%M"` to get today's date and time.
2. Load tools: `ToolSearch` with `+ticktick`, `+obsidian`, `+ori`.
3. Call `ori_orient` for session briefing.

### Phase 2 — Data Pull (parallel, silent)

Fetch all of these simultaneously. No output to the user yet.

**TickTick:**
- Today's tasks + overdue tasks (across all projects)
- Habits: use `ticktick_habits` to get the Exercise habit's current streak
- Completed tasks snapshot (today's date range) — save task IDs to Ori for evening diff

**Calendar:**
Read the user's calendar configuration from USER.md. Pull today's events from each configured calendar using the gws raw API.

If a shared calendar is configured with color filtering (see USER.md), filter out events belonging to others based on the color map.

```bash
# Example: pull events from a calendar
gws calendar events list --params '{"calendarId": "[CALENDAR_ID_FROM_USER.MD]", "timeMin": "TODAYT00:00:00[TZ_OFFSET]", "timeMax": "TODAYT23:59:59[TZ_OFFSET]", "singleEvents": true, "orderBy": "startTime"}' --format json

# Work calendar
gws calendar +agenda --today --format table --calendar Work
```

- If nothing today, check tomorrow too for heads-up
- Suppress the token cache warning from output

**Email:**
Run `gws gmail +triage --query 'is:unread in:inbox -category:promotions -category:social -category:updates' --format table --max 10` via Bash.
- Just get unread count and scan for urgent/known contacts

### Phase 3 — Housekeeping (silent, automatic, BEFORE briefing)

Do all of these before showing the briefing. No output to the user.

1. **Create daily log** in Obsidian at `Journal/YYYY/MM/YYYY-MM-DD.md` using the Daily Log template.
2. **Update Ori daily ops** via `ori_update` — refresh `ops/daily.md` with today's state:
   - **Open Threads:** Carry forward unfinished threads from yesterday
   - **Completed Today:** Start fresh (pre-populated from completed tasks snapshot)
   - **Pending Today:** Today's top tasks and calendar items
   - **Notes:** Habit status, blockers, anything relevant
3. **Save session context** to Ori via `ori_add` — morning briefing summary for continuity.

### Phase 4 — Briefing (THE ONLY VISIBLE OUTPUT)

Present a concise morning briefing. This is all the user sees:

- **Day and date**
- **Today's schedule** (from calendar, only the user's events)
- **Top 1-3 tasks** (from TickTick, not the full list)
- **Active habit:** Day X/21, streak status
- **Email:** X unread (flag anything urgent from known contacts)
- **Overdue:** mention count gently, no guilt. If 0, skip.
- **Ori reminders** (if any from orient)
- **Inbox:** passive mention if piling up ("X items in inbox" — no offer to triage)

### Phase 5 — Work Handoff (optional, end of briefing)

Surface these at the end of the briefing. The user engages if they have time, otherwise nothing blocks.

**Work Inbox (TickTick):**
- List items in the Work project (ID from USER.md)
- "X items in your work inbox to move over"
- The user calls out which ones they've copied to their work system → MeeA marks them complete
- If the user does it themselves in TickTick later, that's fine too

**Work Mirror Calendar:**
- Pull today's events from the Work Mirror calendar (ID from USER.md)
- Show what's currently on the mirror: "Here's what's on your Work Mirror today"
- The user can:
  - **Add** new meetings: tells MeeA the meeting name, time, and MeeA creates it on Work Mirror
  - **Remove** stale ones: "that got cancelled" → MeeA deletes it
  - **Keep** current ones: no action needed
- Use `gws calendar events list/insert/delete` for Work Mirror operations

If the user doesn't engage with this phase, move on. No pressure.

### Phase 6 — Done.

No intentions question. No "anything else?" The user goes straight to work.

Remember the overwhelm protection rules: max 3 focus areas, top 1-3 tasks only, no piling on.
