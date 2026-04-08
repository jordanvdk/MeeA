---
description: Weekly review - summary, insights batch review, memory maintenance
---

# /weekly - Weekly Review

Generate a weekly summary, batch-review Ori inbox, and run memory maintenance.

## Instructions

### 1. Establish Date
Run `date +%Y-%m-%d` to get today's date. Determine the current week number (YYYY-WXX).

### 2. Load Integrations
Use `ToolSearch` with query `+ticktick` to load TickTick tools.
Use `ToolSearch` with query `+obsidian` to load Obsidian tools.
Use `ToolSearch` with query `+ori` to load Ori tools.

### 3. Gather Data
- Call `ori_orient` for current state and context
- Pull completed tasks from TickTick for the past week
- Read daily logs from Obsidian for the past week (`Journal/YYYY/MM/`)
- Read focus areas and goals from Ori (`self/goals.md`)

### 4. Generate Report
Create `reports/YYYY-WXX.md` with:

```markdown
# Weekly Report - YYYY-WXX

## Accomplishments by Focus Area
### {Focus Area 1}
- ...

### {Focus Area 2}
- ...

## Habit Progress
- {Habit name}: Day X/21
- Streak: X days
- Completion rate this week: X/7

## Goal Updates
- {Progress toward quarterly and ongoing goals}

## Gratitude Highlights
- {Notable gratitude items from daily logs}

## Patterns Noticed
- {Any observations about productivity, energy, what worked, what didn't}

## Next Week Priorities
- {Top priorities for the coming week}
```

### 5. Release Monitoring
Check for streaming/premiere updates:
- Read `Content/Films/Watchlist.md` "Awaiting Streaming" section — web search each film for streaming release date updates. If a film has landed on streaming, flag it and offer to move it to "To Watch".
- Read `Content/TV Shows/Currently Watching.md` "Upcoming Seasons" — web search for premiere date announcements. Update the dashboard if dates are confirmed.
- Report any findings to the user.

### 6. Skill Evolution Review
MeeA's skills should grow and adapt over time — not just memories.

**6a. Check skill usage stats:**
- Read `skillUsage` from `.claude.json` (top-level file, not project-level)
- Flag skills not used in 4+ weeks — ask: "These skills are collecting dust — still want them?"
- Don't auto-delete. Just flag. Some skills are low-frequency by design (e.g., `/weekly` itself).

**6b. Scan Ori for repeated workflow patterns:**
- Query Ori for pattern observations from the past week (things like "user asked me to do X again")
- Cross-reference: any patterns showing up 3+ times that aren't already a skill?
- If found, propose a skill: name, trigger, what it does, one-line pitch
- "I noticed you keep doing [X] — want me to make that a `/skill`?"

**6c. Review rejected proposals:**
- Query Ori for previously rejected skill proposals
- If circumstances have changed, worth revisiting
- If not, leave it alone

**6d. Check for skill improvements:**
- Query Ori for corrections and friction points from the past week that relate to existing skills
- Propose updates to existing skills if patterns emerged
- Show what changed and why

### 7. Insights Review (Batch)
This is the catch-all for any Ori inbox items not reviewed in morning/evening.
- Check Ori inbox for unreviewed items
- Walk through each one with `ori_promote` — classify, link, promote to `Vault/MeeA/Memories/` or dismiss
- Complete corresponding TickTick review tasks

### 8. Memory Maintenance
Run `ori_health` for full vault diagnostics (orphaned notes, fading memories, inbox size, vault stats). Flag anything that needs attention.
Run `ori_query_fading` to find decaying memories.
- For each fading memory, decide: refresh (still relevant) or let it fade (no longer needed)
- Surface any patterns worth promoting to a longer-form observation in `Vault/MeeA/Observations/`

### 9. Present Summary
Show the key highlights. Don't just dump the report — call out wins and anything worth noting.

Keep it encouraging. Progress is progress.
