---
description: Can't decide what to watch? Get a suggestion based on vibe + new releases
trigger: auto
---

# /whattowatch - What to Watch

Help the user pick something to watch when decision fatigue hits.

## Natural Language Triggers

Invoke this skill when you hear:
- "what should we watch", "what should I watch"
- "can't decide what to watch"
- "what's good right now", "anything good in theaters"
- "need something to watch tonight"
- "bored, want to watch something"
- "what's new on [streaming service]"

**Don't trigger on:** "add X to watchlist" (→ `/capture`), "I watched X" (→ `/watched`).

## Instructions

### 1. Load Integrations
Use `ToolSearch` with query `+obsidian` to load Obsidian tools.

### 2. Get the Vibe
If the user said what mood they're in, use that. Otherwise ask ONE question: "What's the vibe tonight?" with a few quick options:
- Light / easy (reality TV, comfort rewatch)
- Intense (committed series, something gripping)
- Movie night (film, theaters or streaming)
- Don't care, just pick

### 3. Check the Watchlists
Read these Obsidian notes:
- `Content/Films/Watchlist.md` — film watchlist with vibe tags (includes "Awaiting Streaming" section)
- `Content/TV Shows/Currently Watching.md` — what's in progress (weekly releases, watch-throughs, easy watching, upcoming seasons)
- `Content/TV Shows/Watchlist.md` — shows to start
- `Content/Films/Watched.md` — what they've liked before (for pattern matching)
- `Content/TV Shows/Finished.md` — same for shows

For deeper vibe matching, read individual show notes at `Content/TV Shows/Notes/[Title].md` — they have vibe tags, synopses, and detailed metadata.

**TV show categories matter for suggestions:**
- "Easy" vibe → suggest from Easy Watching list or new reality/comfort shows
- "Intense" vibe → suggest continuing a Full Watch-through or starting a new one from the watchlist
- Also check if any Weekly Release shows have new episodes dropping soon — always mention these if relevant
- Check platform availability — suggest what's accessible on services the user already has

### 4. Check New Releases
Use `WebSearch` to check:
- What's currently in theaters (Rotten Tomatoes, new releases this week)
- What's new on streaming (Netflix, Hulu, HBO, Disney+, Amazon)
- Filter by the requested vibe/genre

The user might like going to the movies, so always check theaters if the vibe fits.

### 5. Give 1-2 Picks
**Not 5. Not 10. One or two.**

For each pick:
- Title + year
- One-sentence pitch (not a synopsis dump)
- RT score if available
- Where to watch (theater, streaming platform)
- Why this fits the vibe

If one pick is from the watchlist and one is a new release, that's ideal.

### 6. If They Pick One
If the user decides on something:
- If it's not already in Obsidian, offer to add it (like `/capture` would)
- If they're heading to the theater, check showtimes if possible

Keep it casual. This is a "what sounds good?" conversation, not a film studies lecture.
