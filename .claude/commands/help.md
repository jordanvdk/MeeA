---
description: Show available commands and integrations
---

# /help - MeeA Help

Show the user what MeeA can do and which integrations are active.

## Instructions

### 1. Read USER.md

Check which integrations are enabled in USER.md. If USER.md doesn't exist, note that `/setup` hasn't been run yet.

### 2. Show Commands

Present the available commands with brief descriptions. Mark which ones are available based on enabled integrations.

```
MeeA Commands:

  /setup          First-time setup — configure your profile and integrations
  /morning        Morning briefing — today's schedule, tasks, habits, email
  /evening        Evening wind-down — reflect, triage, review, plan tomorrow
  /weekly         Weekly review — summary, insights, memory maintenance
  /capture        Quick-capture anything — ideas, recipes, movies, links
  /watched        Log a movie or show you just finished
  /whattowatch    Get a suggestion based on your mood
  /calendar       View, create, or manage calendar events
  /gmail          Check, search, and triage email
  /help           This help screen
```

### 3. Show Integration Status

Check USER.md for enabled integrations and show their status:

```
Integrations:

  TickTick        [enabled/not configured]
  Obsidian        [enabled/not configured]
  Ori-Mnemos      [enabled/not configured]
  Google Calendar  [enabled/not configured]
  Gmail           [enabled/not configured]
  Letterboxd      [enabled/not configured]
  Discord         [enabled/not configured]
  QMD             [enabled/not configured]
```

### 4. Quick Tips

- "Just talk to me naturally — you don't need to use commands for everything."
- "Use `/capture` to park ideas for later."
- "Run `/setup` again to reconfigure integrations or update your profile."
- "See docs/ for detailed integration setup guides."
