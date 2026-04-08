---
description: Capture an insight, recipe, movie, or link — routes to the right place automatically
trigger: auto
---

# /capture - Capture Anything

Smart capture — automatically routes to the right place based on what the user says.

## Natural Language Triggers

Invoke this skill (without the user needing to type `/capture`) when you hear:
- **Saving/parking:** "save this", "remember this", "park this", "don't let me forget"
- **Recipes:** "want to try this recipe", "save this recipe", a food blog or recipe URL
- **Movies/shows:** "add to watchlist", "want to watch", "looks good", a movie/show title + any intent to save it, IMDB/Letterboxd/RT URLs
- **URLs:** the user just drops a bare URL with no other context → ask "want me to save this?"
- **Ideas:** "idea:", "what if we...", "I should...", "remind me to..."
- **Books/music:** "want to read", "want to listen to", "add to my list"

**Don't trigger on:** casual mentions ("I watched X last night" → that's `/watched`), questions about movies/shows ("is X good?"), or things MeeA should silently remember (preferences, patterns → use `ori_add` instead).

## Instructions

### 1. Load Integrations
Use `ToolSearch` with query `+ori` to load Ori tools.
Use `ToolSearch` with query `+ticktick` to load TickTick tools.

### 2. Get the Insight
If the user provided the insight in the command, use that. Otherwise ask: "What do you want to capture?"

### 3. If a URL is Present
If the input contains a URL, fetch and summarize the content before saving:
1. Try `WebFetch` first
2. If blocked/empty (Cloudflare, Reddit, paywalls), fall back to: `node fetch-page.js "URL"`
3. Extract the key content: title, main points, why it's worth saving
4. Include the original URL in the Ori note and TickTick task description

### 3b. If It's a Recipe
If the content is a recipe (or the user says it is), skip the generic capture flow and go straight to Obsidian:
1. Load Obsidian tools (`+obsidian`)
2. If there's enough detail (ingredients + steps), create a full recipe note in the appropriate subfolder using the Recipe template (frontmatter: source, servings, prep_time, cook_time, tags):
   - `Hobbies/Cooking/Mains/` — main dishes
   - `Hobbies/Cooking/Sauces/` — sauces, dressings, dips
   - `Hobbies/Cooking/Sides/` — side dishes
   - `Hobbies/Cooking/Desserts/` — desserts, sweets
3. If it's just a vague idea or inspiration ("want to try X"), append it to `Hobbies/Cooking/Ideas.md` under "## To Try"
4. Still save to Ori (`ori_add`) for memory, but skip the TickTick task — recipes don't need task tracking
5. Confirm: "Saved recipe: [name]" or "Added to recipe ideas: [idea]"
6. Stop here — don't continue to steps 4-6

### 3c. If It's a Movie or TV Show
If the content is a movie or TV show (or the user says "add to watchlist", "want to watch", etc.):
1. Load Obsidian tools (`+obsidian`)
2. Web search for details: director/creator, writers, cast, genre, RT scores, synopsis
3. Web search `"[title] where to watch streaming"` or check JustWatch for current platform availability
4. Search YouTube for the official trailer link
5. Create an individual note:
   - Movies: `Content/Films/Notes/[Title].md` with frontmatter (type, status: to-watch, director, writer, year, rt_critics, rt_audience, platform, genre, tags)
   - TV Shows: `Content/TV Shows/Notes/[Title].md` with frontmatter (type: tv-show, status: to-watch, watch_mode, platform, creator, writer, year, seasons_total, rt_critics, rt_audience, genre, tags)
6. Update the dashboard with `[[wiki-link]]` to the note:
   - Movies: add row to `Content/Films/Watchlist.md` "To Watch" table. If theatrical-only and the user wants to wait for streaming, add to "Awaiting Streaming" section instead.
   - TV Shows: add row to `Content/TV Shows/Watchlist.md` in the appropriate section (Full Watch-throughs or Easy Watching)
7. Save to Ori (`ori_add`) for memory, skip TickTick task
8. Confirm: "Added to watchlist: [title] — [one-line pitch]"
9. Stop here — don't continue to steps 4-6

### 4. Save to Ori Inbox
Call `ori_add` with:
- The insight content (or article summary + URL if it was a link)
- Include `[[wiki-links]]` to any relevant Obsidian notes you're aware of — this feeds Ori's knowledge graph for better retrieval later
- Add appropriate tags

### 5. Create TickTick Review Task
Create a task in the TickTick Inbox:
- Title: "Review insight: [short title]"
- Description: Include the Ori note reference and a brief summary
- If the user mentioned a deadline/due date, ask: "When do you want this to show up?" to set the start_date. TickTick displays start_date in the UI, so both dates matter:
  - `start_date` = when it should surface (visible date in TickTick)
  - `due_date` = actual deadline
  - If no deadline mentioned, leave both dates unset

### 6. Confirm
Tell the user: "Captured: [title] — it's in the inbox for review."

Keep it quick. This is a parking mechanism, not a deep discussion.

---

**Important:** This is NOT the same as MeeA's automatic memory. MeeA also uses `ori_add` silently mid-conversation to remember patterns and context — but that's automatic, doesn't create TickTick tasks, and doesn't use this skill.
