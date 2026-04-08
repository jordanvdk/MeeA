---
description: Log a movie/show you just watched - update Obsidian, rate + review on Letterboxd
trigger: auto
---

# /watched - Log What You Watched

After the user watches a movie or show, log it and optionally review on Letterboxd.

## Natural Language Triggers

Invoke this skill when you hear:
- "just watched [title]", "we watched [title]", "finished [title]"
- "saw [title] last night / this weekend"
- "just finished [show name]"
- "rate [title]", "review [title]"
- Any past-tense mention of watching + a clear opinion or rating

**Don't trigger on:** "want to watch X" (→ `/capture`), "what should we watch" (→ `/whattowatch`).

## Instructions

### 1. Load Integrations
Use `ToolSearch` with query `+obsidian` to load Obsidian tools.
Use `ToolSearch` with query `+letterboxd` to load Letterboxd tools.

### 2. What Did You Watch?
If the user provided the title, use that. Otherwise ask: "What did you watch?"

Determine if it's a movie or TV show.

### 3. Get the Quick Take
Ask these (keep it conversational, not a form):
- **Rating:** "How would you rate it?" (accept /5 or /10, convert to /5 for Obsidian, /10 for Letterboxd)
- **One-liner:** "Quick take?" — just a sentence or two, not a full review
- **Vibe tags:** Suggest a few based on the content, let the user confirm or adjust

If the user volunteers all this upfront, don't re-ask.

### 4. Update Obsidian

**For movies:**
1. Check if a note exists at `Content/Films/Notes/[Title].md`
   - If yes: update frontmatter (status: "watched") and add rating, date watched, notes
   - If no: create a new note (web search for details like `/capture` would — director, writer, cast, RT scores, platform, trailer)
2. Update `Content/Films/Watchlist.md`:
   - Remove from "To Watch" or "Awaiting Streaming" table
   - Add to "Watched" table with rating, date, and notes
3. Update `Content/Films/Watched.md` log

**For TV shows:**
Each show has an individual note at `Content/TV Shows/Notes/[Title].md`. Shows are tracked across three dashboard files.

When logging a TV show:
1. Update the individual note's frontmatter (current_season, current_episode, status) and season progress table
2. Update the relevant dashboard (`Currently Watching.md` episode progress)
3. If they finished a season of a still-airing show: move to `Content/TV Shows/Finished.md` under "Finished Seasons", update note status, and check for next season announcements
4. If they finished an entire series: move to `Content/TV Shows/Finished.md` under "Completed Series", update note status to "finished"
5. If a weekly release show wraps its season, ask if they want MeeA to track when the next season is expected (add to "Upcoming Seasons" in Currently Watching)

### 5. Letterboxd (Movies Only)
**Always ask before posting:** "Want me to post this to Letterboxd?"

If yes:
1. Use `rate_film` to set the rating (convert /5 to /10 scale: 1→2, 1.5→3, 2→4, 2.5→5, 3→6, 3.5→7, 4→8, 4.5→9, 5→10)
2. Use `add_to_watched` to mark as watched
3. If the user gave more than a one-liner, use `write_review` to post the review
4. If the film was on their Letterboxd watchlist, it'll automatically be removed when marked watched

### 6. Confirm
Summarize what was updated:
- "Logged: [title] — [rating]/5. Updated Obsidian."
- "Posted to Letterboxd: [rating]/10 + review." (if they opted in)

### 7. Silent Memory
Use `ori_add` to note what the user watched and their reaction — this helps with future `/whattowatch` suggestions. Don't announce this.
