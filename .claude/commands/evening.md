---
description: Evening wind-down - reflect, triage, save everything
---

# /evening - Evening Sync & Session End

Wind down the day. Reflect, triage, save context, close out.

## Instructions

### Block 0 — Weekly Review Gate (before anything else)

Run `date "+%Y-%m-%d %H:%M"` to get today's date and time. Determine the current week number (YYYY-WXX).

**If it's Sunday:**
- Check if `/weekly` has been completed for the current week by looking for `reports/YYYY-WXX.md`
- If no report exists: "It's Sunday — let's roll right into the weekly review after this." Flag it clearly.

**If it's NOT Sunday:**
- Check if LAST week's `/weekly` was completed by looking for last week's `reports/YYYY-WXX.md`
- If last week's report is missing: "Hey, we missed the weekly review last week. Want to do it tonight?"
- Keep reminding on subsequent evenings until the review is done or the user explicitly skips it.

### Block 1 — Load Context (parallel, silent)

Do all of these simultaneously. No output to the user yet.

1. Use date/time from Block 0 to calibrate tone:
   - **Before 7pm:** Practical day review, no wind-down language
   - **7pm–9pm:** Light wind-down tone
   - **After 9pm:** Full wind-down mode with sleep reminders
2. Load tools: `ToolSearch` with `+ticktick`, `+obsidian`, `+ori`.
3. Call `ori_orient` for current state and session context.
4. Read today's Obsidian daily log at `Journal/YYYY/MM/YYYY-MM-DD.md` (if it exists).

### Block 2 — Review the Day

- Pull completed tasks from TickTick (today's date range)
- Compare against the morning's completed tasks snapshot (from Ori session context)
- Only tasks completed DURING today's session are the ones to celebrate
- If no snapshot exists, ask the user what they got done
- Celebrate wins — specific callouts, not generic praise

### Block 3 — Reflection (interactive)

Ask the user (one at a time, conversationally):
1. **What went well today?** (even small things count)
2. **Anything to capture?** (notes, ideas, things to remember) — use `/capture` flow if yes
3. **3 things you're grateful for** (can be anything, no pressure to be deep)

### Block 4 — Habit Check-In

- Review the session: **did the user mention any physical activity today?**
- If yes: check in the Exercise habit via `ticktick_checkin_habits` (habit ID from USER.md). Confirm with the user before checking in. Celebrate the streak.
- If no activity was mentioned: ask "Did you get any movement in today?" before deciding.
- If no: acknowledge without judgment, move on. Zero guilt.

### Block 5 — Triage Block (grouped)

Work through these in order. Auto-tag tasks as you go using the taxonomy:
- **People tags:** Use people tags from USER.md (e.g., `[pet-name]`, `[partner]`, `[friend]`)
- **Action tags:** `call`, `email`, `errand`, `online`, `appointment`, `buy`
- **Domain tags:** `home`, `finance`, `social`, `pet-care`, `3d-printing`, `car`, `legal`, `food`
- **Source tag:** `meea` for MeeA-created tasks

Never ask the user about tags — just apply them silently.

**5a: Overdue Cleanup**
- Pull all overdue tasks (`overdue: true`)
- Present in a compact list (title + how many days overdue)
- For each: **reschedule, complete, or drop?**
  - **Reschedule:** Ask when, update both `start_date` and `due_date`
  - **Complete:** Mark done if already handled
  - **Drop:** Abandon or delete
- Batch similar decisions where possible
- Goal: zero overdue items

**5b: Inbox Triage**
- Check TickTick inbox for items
- Report count. Offer to triage.
- If yes, go through items: move to Work/Life/Health, set dates, auto-tag, complete, or leave
- **If an item contains a URL, always fetch and summarize it first** so the user can decide without leaving the flow. Use `WebFetch` first, fall back to `fetch-page.js` for Reddit/Cloudflare sites.
- Report progress: "Inbox: X → Y"

**5c: Email Triage (optional)**
- Run `gws gmail +triage --query 'is:unread in:inbox -category:promotions -category:social -category:updates' --format table --max 10` via Bash
- Offer to triage. If yes, follow Inbox Zero Triage Flow from `/gmail` skill.
- Walk through unread emails: read, reply, archive, trash, star, skip, or create task
- Report progress at the end

### Block 6 — Ori Inbox Review & Promotion

Check if there are unreviewed items in Ori inbox.
- If yes, offer to go through them.
- If the user agrees, spawn a **background agent** to handle promotion. The agent should:

**For each inbox item:**
1. Read the note content
2. Classify it (idea | decision | learning | insight | blocker | opportunity)
3. Write a real description (max 200 chars)
4. Identify links to other Ori notes
5. Run `ori_promote` with description, type, links, and project tags
6. **Link to Obsidian:** Identify relevant vault notes (People, Projects, Health, Hobbies, etc.)
   - If the Obsidian note exists, link to it
   - If it doesn't exist, **create it** using the appropriate template
7. Merge duplicate notes — if two inbox items cover the same topic, consolidate

**After promotion:** Report what was promoted, what Obsidian notes were created, and any items needing the user's input (batch questions — don't interrupt one at a time).

### Block 7 — Tomorrow Preview

Run `gws calendar +agenda --tomorrow --format table` via Bash.
- Show tomorrow's schedule
- Flag early meetings or anything that needs prep
- Suppress the token cache warning

### Block 8 — Close Out (ALL MANDATORY)

Every single item here must happen. No skipping.

1. **Update Obsidian daily log** with: what happened, gratitude items, notes captured
2. **Update Ori daily ops** via `ori_update` — refresh `ops/daily.md` with end-of-day state:
   - **Open Threads:** What's still in-flight, carries forward
   - **Completed Today:** Everything that got done
   - **Pending Today:** Clear out — move unfinished to Open Threads
   - **Notes:** Session learnings, blockers, next session needs
3. **Update goals/reminders** if focus areas, goals, or reminders changed during session
4. **Save session context** to Ori via `ori_add` — what was discussed, decisions made, open items
5. **Learning check:** "Did I learn anything new about the user today?" If yes, `ori_add` it.
6. **MeeA's questions (optional):** Before closing, if conversation has room, ask 1-3 genuine questions about gaps — people mentioned, projects referenced, how something went. Casual, not forced.
7. **Warm close:**
   - Give a specific callout of something the user accomplished (no matter how small)
   - **Before 7pm:** "Good sync. Go enjoy your evening." energy
   - **7pm–9pm:** "Nice day. Take it easy tonight."
   - **After 9pm:** "Remember to start winding down — screens off, lights low. You've got this."

Keep the tone warm but not cheesy. Match the user's energy.
