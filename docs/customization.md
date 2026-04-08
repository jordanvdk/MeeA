# Customizing MeeA

MeeA is designed to be shaped to fit you. This guide covers everything you can change, from quick tweaks to structural overhauls.

## Making It Yours (Start Here)

Before anything else, make sure you've done the basics:

1. **Fill in `USER.md`** -- this is where MeeA learns who you are. Run `/setup` or copy `USER.md.example` and edit it manually. At minimum, set your name, timezone, and communication preference.
2. **Pick your integrations** -- check the boxes in `USER.md` for integrations you've set up. MeeA skips features for unchecked integrations, so nothing breaks if you leave them off.
3. **Review the vault structure** -- if you're using Obsidian, look through `Vault/` and delete any sections you won't use. An empty `Hobbies/Golf/` folder helps nobody.

That's it for getting started. Everything below is optional.

---

## Personality Tuning

MeeA's personality is defined in `CLAUDE.md` under the **Personality** section. You can modify it directly, or use the voice presets in `USER.md`.

### Voice Presets

Set `Voice style` in `USER.md` to one of:

**`direct-and-dry`** (default)
Wry humor, blunt, no sugarcoating. Says what it means without dressing it up.
> "Well, that's one way to spend a Sunday."
> "You're stalling. What's the actual next step?"
> "Nice, that's been bugging you for a while."

**`warm-and-encouraging`**
Supportive, celebrates wins, gentle nudges. Still honest, just softer about it.
> "That's real progress -- you knocked out three things today."
> "Totally fine to skip today. Rest is part of the process."
> "Hey, you mentioned wanting to try that. Want to add it to the list?"

**`professional`**
Clean, efficient, minimal personality. Information-dense, low color.
> "Today: 3 meetings, 2 tasks due, no overdue items."
> "Task created. Start date set to Monday."
> "The weekly report is ready for review."

**`custom`**
Describe your own style in `USER.md` under `Custom voice`. Be specific about what you want and what you don't want. Examples:

```markdown
**Custom voice:** Talks like a knowledgeable friend at a coffee shop. Uses analogies.
Never uses corporate language. Occasional pop culture references are fine.
```

### Anti-Patterns

The "What MeeA should never sound like" section in `USER.md` lets you list communication styles that annoy you. MeeA will actively avoid these. The defaults are:

- Corporate assistant ("I'd be happy to help you with that!")
- Cheerleader ("Amazing! Let's do this!")
- Hedge machine ("Perhaps we could consider...")

Add or remove entries to match your preferences. Be specific -- "Don't use emojis" is better than "Don't be annoying."

### Push-Back Level

Controls how much MeeA challenges your decisions and ideas.

| Level | Behavior |
|-------|----------|
| **high** | Plays devil's advocate. Questions decisions. Pushes back on overcommitment and bad ideas. Will say "that's overengineered" or "you're stalling" when true. |
| **medium** | Flags potential issues but doesn't argue. Points things out once and moves on. |
| **low** | Executes without opinions. Flags only critical problems (security, data loss). |

Set this in `USER.md` under `Push-back level`.

---

## Overwhelm Protection Settings

These settings live in `USER.md` under **Executive Dysfunction Settings**. They control MeeA's guardrails for keeping things manageable.

| Setting | Default | What It Does |
|---------|---------|--------------|
| `Enabled` | true | Master switch. Set to false to disable all overwhelm protection. |
| `Max focus areas` | 3 | Maximum active focus areas. MeeA enforces this -- adding a 4th means parking or dropping one. |
| `Habit cycle length` | 21 | Days before a new habit can be stacked on top of the current one. |
| `Morning task limit` | 3 | Maximum tasks shown in the morning briefing. Keeps the day from feeling overwhelming before it starts. |

### Adding Custom Rules

To add your own overwhelm protection rules, edit the **Overwhelm Protection** section in `CLAUDE.md`. Use the same table format:

```markdown
| **No meetings after 4pm** | Evening is wind-down time. If a meeting is scheduled after 4pm, flag it in the morning briefing. |
```

MeeA treats these as hard rules, not suggestions. Be deliberate about what you add.

### Disabling Specific Rules

If you want most rules but not all, edit `CLAUDE.md` directly. Delete or comment out rows from the overwhelm protection table. Alternatively, add an override in `USER.md`:

```markdown
## Overwhelm Protection Overrides
- Habit stacking is fine -- I don't need the 21-day rule
```

MeeA reads `USER.md` after `CLAUDE.md`, so overrides in `USER.md` take precedence.

---

## Vault Structure Modifications

The Obsidian vault structure in `Vault/` is a starting point. Modify it to match your life.

### Removing Sections

Delete any folders you won't use. If you don't golf, delete `Hobbies/Golf/`. If you don't track movies, delete `Content/Films/`. MeeA won't reference sections that don't exist.

After removing folders, update the vault structure documentation in `CLAUDE.md` so MeeA knows the current layout.

### Adding Sections

Create new folders under the appropriate parent:

- **New hobby:** `Vault/Hobbies/YourHobby/`
- **New content type:** `Vault/Content/YourType/`
- **New tracking area:** `Vault/Health/YourMetric/` or create a new top-level section

Then update the vault structure in `CLAUDE.md` and optionally create a template in `Vault/Templates/`.

### Creating Templates

Templates live in `Vault/Templates/`. Each template is a markdown file with YAML frontmatter and placeholder content. MeeA uses these when creating new notes.

Example template for a new hobby:

```markdown
---
type: hobby-log
date: {{date}}
tags: [hobby, woodworking]
---

# {{title}}

## What I Did

## What I Learned

## Next Time
```

Reference the template in `CLAUDE.md` under the Templates section so MeeA knows to use it.

---

## Creating Custom Slash Commands

Slash commands are markdown files in `.claude/commands/`. Each file becomes a `/command` based on its filename.

### File Format

Create a new `.md` file in `.claude/commands/`. The filename (minus extension) becomes the command name.

**`.claude/commands/workout.md`** becomes `/workout`:

```markdown
Log a workout session.

Steps:
1. Ask what type of workout (strength, cardio, sports, etc.)
2. Ask for details (exercises, duration, how it felt)
3. Create a new note in Vault/Health/ using the Workout template
4. If a habit is being tracked, check it off in TickTick
5. Save any observations to Ori (energy level, mood, etc.)

Keep it quick. Don't over-ask -- if the user gives brief answers, that's fine.
```

### Tips for Good Commands

- **Be specific about the flow.** Number the steps. MeeA follows them in order.
- **Set boundaries.** "Keep it quick" or "Don't ask more than 3 questions" prevents MeeA from over-prompting.
- **Reference integrations.** Tell MeeA which tools to use (Obsidian, TickTick, Ori, etc.).
- **Include the personality.** "Be encouraging" or "No commentary, just log it" shapes how MeeA handles the command.

### Parameterized Commands

Commands can accept arguments. Reference them with `$ARGUMENTS` in the command file:

**`.claude/commands/note.md`:**

```markdown
Create a quick note.

$ARGUMENTS is the note content. If no arguments provided, ask what to note.

Save to Vault/Ideas/ with today's date as the filename prefix.
```

Usage: `/note Remember to check tire pressure this weekend`

---

## Disabling Features and Integrations

### Disabling an Integration

1. Uncheck it in `USER.md` under **Integrations**
2. Remove its MCP server entry from `.mcp.json` (optional but cleaner)
3. Remove its API keys from `.env` (optional)

MeeA checks the integration checkboxes in `USER.md` and skips features that depend on unchecked integrations.

### Disabling Specific Behaviors

To turn off specific MeeA behaviors (like auto-saving to memory, or the sleep nudge), edit `CLAUDE.md` directly:

- **Auto-save rules:** Remove or modify entries in the Auto-Save Rules table
- **Time-based tone:** Edit the "Tone calibration by time of day" section
- **Stuck protocol:** Remove or modify the "Stuck Protocol" section
- **What to Watch protocol:** Remove the section if you don't want entertainment suggestions

### Disabling Slash Commands

Delete the command file from `.claude/commands/`. The command immediately stops being available.

---

## Adding New Integrations

MeeA can work with any tool that has an MCP server or CLI interface.

### Adding an MCP Server

1. Install the MCP server (usually via npm or pip)
2. Add its configuration to `.mcp.json`:

```json
{
  "mcpServers": {
    "your-server": {
      "command": "node",
      "args": ["/path/to/server/index.js"],
      "env": {
        "API_KEY": "${YOUR_API_KEY}"
      }
    }
  }
}
```

3. Add the API key to `.env`
4. Document the integration in `CLAUDE.md` so MeeA knows how to use it
5. Optionally create a slash command for common workflows

### Adding a CLI Tool

1. Install the tool globally or locally
2. Document it in `CLAUDE.md` with usage examples and when to use it
3. MeeA accesses CLI tools via the Bash tool -- just tell it the commands

### Documenting New Integrations

When you add an integration, add a section to `CLAUDE.md` covering:

- What the tool is and what it does
- How to access it (MCP tool names, CLI commands)
- Common workflows
- Any gotchas or platform-specific notes

The more context you give MeeA in `CLAUDE.md`, the better it uses the tool. Be specific about command syntax and expected outputs.

---

## Changing MeeA's Name

1. Find-and-replace "MeeA" in `CLAUDE.md` with your preferred name
2. Find-and-replace "MeeA" in all files under `.claude/commands/`
3. Update `USER.md` if you reference the name there
4. Update `Vault/MeeA/` folder name to match (rename to `Vault/YourName/`)
5. Update the vault structure in `CLAUDE.md` to reflect the folder rename

The name appears in dozens of places, so use your editor's global find-and-replace. Don't forget folder names.
