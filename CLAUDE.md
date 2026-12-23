# WoW Forever Planner — notes for Claude

A free, fan-made planner for World of Warcraft: Forever, built for Scott (GitHub: Strikezx) and his friends.
Live at https://strikezx.github.io/forever-planner (GitHub Pages, deployed from `main`).
Most friends have no Claude account, so everything must work as a plain website with no sign-in.

## How the project is built
- Plain HTML, CSS and JavaScript. No framework, no build step, no npm. Keep it that way unless Scott asks.
- `index.html`: the page shell. It loads `data/classes.js`, then the nine `data/class-<name>.js` files, then `data/old-builds.js` and `data/campfire.js`, then `assets/app.js`. Order matters: the class files add themselves to `window.FP_DATA.classes`, which `classes.js` creates, and `app.js` reads it once on load.
- `assets/app.js`: the whole app (roster, character planners, class guides, Legacy tracker, races).
- `assets/app.css`: styles for dark mode (default) and light mode.
- `data/classes.js`: `window.FP_DATA`, which holds the shared data: class order, talents, races, racials, Legacy System and console tips.
- `data/class-<name>.js` (warrior, paladin, hunter, rogue, priest, shaman, mage, warlock, druid): one class guide each (blurb, specs, spells, macros, sources; `builds` stays empty). Edit a class by opening only its file. A new class file also needs a `<script>` tag in `index.html` and an entry in `order` in `classes.js`.
- `data/campfire.js`: `window.FP_CAMP`, which holds camping data.
- Guide content goes in `data/`, not hard-coded in `app.js`.

## Don't break people's saved rosters
- `data/old-builds.js` holds the preset builds removed in Dec 2026. `adoptOldBuilds` uses it to turn them into a player's own build when an older roster, link or file has progress in one. Keep both.
- Rosters live only in the visitor's browser (localStorage keys `fp:v1`, `fp:open`, `fp:look`).
- Friends also pass rosters around as share links and export files.
- If the saved-data shape changes, add a migration in the load path (`fixChar` / `fixBuild`) so old rosters, links and files still import. Never rename or drop a key without one.

## Design rules
- Default look is "Night Watch": a dark charcoal background, with section titles in the class colour.
- Light mode is "Class Banner" on a darker grey (`data-style="c"`), toggled by the Light mode button.
- Make it sleek, clean and efficient, not boxy. Colour-code each class page to its WoW class colour.
- Every section is collapsible, including "your character". "Expand all" must keep working.
- Most friends use PCs, but some use phones or tablets. Check every change at phone width too.

## Content rules
- Class pages are a clean slate: no preset talent builds, no build comparisons, and nothing about Scott's own characters or choices. Players add their own builds, and a build's guide text and notes show in its Build guide section. Label spec-specific advice with its spec.
- WoW Forever reference sites: talentsforever.com, wowhead.com/forever, icy-veins.com/wow-forever, hyjal.cc, foreverchanges.pro. List the sources on each class page.
- Write macros exactly as they appear in the game's macro window: macro name first, then the exact macro text. The wording decides whether a macro works.
- Don't build a replica visual talent tree. Link to Talents Forever builds instead.
- When you change game data, update the "checked/updated" date at the top of that data file.
- Keep the "not affiliated with Blizzard" footer.

## How to work
1. Make changes on a branch and open a pull request with a short, plain-English summary of what changed for players. Push straight to `main` only when Scott says to.
2. Test before finishing. Run `python3 -m http.server` in the repo, load the page, check for console errors, and click through the part you changed. Check both dark and light modes and phone width.
3. Keep `README.md` in step when features change.
   Whenever you change any file under `assets/` or `data/`, change the `?v=` tag on every script and style link in `index.html` to a new value (for example today's date plus a letter). Browsers cache these files for several minutes, and without a new tag a visitor can get the new page with an old script, which breaks it.
4. Scott's older Claude artifact planners are a separate backup. This repo doesn't need to match them.
