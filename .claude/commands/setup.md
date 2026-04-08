---
description: First-time setup - configure MeeA for yourself
---

# /setup - First-Time Setup

Walk the user through configuring MeeA. Generate their USER.md file.

## Instructions

### Before Starting

Check if `USER.md` already exists in the repo root.
- If yes: "You already have a USER.md. Want to reconfigure from scratch, or just update a section?"
- If no: proceed with full setup.

### Phase 1 — Get to Know the User

Ask these conversationally, not as a form. Adapt follow-up questions based on answers.

1. **"What's your name?"** → Name
2. **"What timezone are you in?"** → Timezone (IANA format, e.g., America/Los_Angeles)
3. **"What do you do for work?"** → Occupation
4. **"How would you describe your work style?"** Prompt with examples if they're unsure:
   - "Do you deal with executive dysfunction or ADHD?"
   - "Do you prefer detailed plans or just the next step?"
   - "Do you get overwhelmed by too many options?"
5. **"What are your hobbies?"** → Hobbies list
6. **"Any goals you're working toward right now?"** → Goals
7. **"Anything you track regularly?"** (weight, habits, finances, etc.) → Tracks
8. **"How do you like to be communicated with?"** → Communication style

### Phase 2 — Personality Configuration

1. **"Pick a voice style for MeeA, or describe your own:"**
   - **Direct and dry** — Wry humor, blunt, no sugarcoating. "Well, that's one way to spend a Sunday."
   - **Warm and encouraging** — Supportive, celebrates wins, gentle nudges. "That's real progress!"
   - **Professional** — Clean, efficient, minimal personality. Just the facts.
   - **Custom** — "Describe how you want MeeA to talk to you."

2. **"Anything MeeA should never sound like?"** Offer defaults:
   - Corporate assistant ("I'd be happy to help you with that!")
   - Cheerleader ("Amazing! Let's do this!")
   - Hedge machine ("Perhaps we could consider...")
   - Let them add their own

3. **"How much should MeeA push back on your ideas?"**
   - High — play devil's advocate, question decisions
   - Medium — flag issues but don't argue
   - Low — just execute, minimal opinions

### Phase 3 — Executive Dysfunction Settings

Ask: "Do you deal with executive dysfunction, ADHD, or getting overwhelmed easily?"

If yes, confirm the defaults:
- Max 3 focus areas at a time
- One habit at a time (21-day cycles)
- Morning sync shows top 1-3 tasks only
- No guilt trips for missed tasks

If no, disable the overwhelm protection section.

### Phase 4 — People

Ask: "Are there people MeeA should know about? Partner, pets, friends, family?"

For each person mentioned, capture: name, relationship, any relevant context.

### Phase 5 — Integrations

Walk through each integration. For each one:
1. Explain what it does in one sentence
2. Ask if they want to set it up
3. If yes, point them to the setup guide in docs/integrations/ and collect any IDs needed

Integrations to offer:
- **TickTick** — "Task management with habits and projects. Want to set this up?"
- **Obsidian** — "A notes vault for journals, recipes, projects, media tracking. Want to set this up?"
- **Ori-Mnemos** — "AI memory layer — I'll remember things across sessions. Want to set this up?"
- **Google Calendar** — "Calendar management. Want to set this up?"
- **Gmail** — "Email triage and inbox zero. Want to set this up?"
- **Letterboxd** — "Movie tracking and reviews. Want to set this up?"
- **Discord** — "Talk to MeeA from your phone via Discord bot. Want to set this up?"
- **QMD** — "Semantic search over your notes vault. Want to set this up?"

For each enabled integration, collect the required config (project IDs, calendar IDs, etc.).

### Phase 6 — Generate USER.md

Write the completed USER.md file to the repo root using all collected information. Use the format from USER.md.example as the template.

### Phase 7 — Confirm

Show a summary of the configuration and ask if anything needs adjusting.

"You're all set. Run `/morning` to start your first day with MeeA, or just start talking."
