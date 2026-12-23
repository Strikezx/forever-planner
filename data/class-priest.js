/* WoW Forever Planner: Priest guide. Class data last checked/updated Nov 26, 2026.
   Loads after data/classes.js and adds itself to window.FP_DATA.classes. */
window.FP_DATA.classes.priest = {
 "key": "priest",
 "name": "Priest",
 "color": "#C9CED6",
 "ink": "#5D6670",
 "roles": [
  "Healer",
  "Ranged"
 ],
 "races": [
  {
   "race": "Human",
   "new": false
  },
  {
   "race": "Dwarf",
   "new": false
  },
  {
   "race": "Night Elf",
   "new": false
  },
  {
   "race": "Gnome",
   "new": true
  },
  {
   "race": "Undead",
   "new": false
  },
  {
   "race": "Troll",
   "new": false
  }
 ],
 "blurb": "Discipline gets Penance, which heals or damages, and leans on shields and damage. Holy rewards using its whole kit. Shadow's Devouring Plague cooldown dropped to 24 sec and Vampiric Embrace to 30 sec. Each race adds two unique Priest spells.",
 "specs": [
  [
   "Discipline",
   "Penance heals or damages, and the spec leans on shields and damage. The relaxed, wand-friendly way to level."
  ],
  [
   "Holy",
   "Rewards using its whole kit, with Prayer of Mending at 40. Best if you'll level mostly in dungeons."
  ],
  [
   "Shadow",
   "Shadow Word: Death is new, Devouring Plague's cooldown dropped to 24 sec and Vampiric Embrace to 30 sec. Shadowform is the big spike."
  ]
 ],
 "general": "Each race adds two unique Priest spells.",
 "lvl": [
  [
   "Discipline",
   47.8
  ],
  [
   "Shadow",
   33.4
  ],
  [
   "Holy",
   18.8
  ]
 ],
 "first": [
  "Power in Light 5/5",
  "Twin Disciplines 5/5"
 ],
 "at60": "Shadow 55% · Disc 29% · Holy 16%. Top build: Shadow 14/0/37.",
 "builds": {},
 "spells": [
  [
   1,
   "Smite, Lesser Heal, Power Word: Fortitude"
  ],
  [
   4,
   "Shadow Word: Pain"
  ],
  [
   6,
   "Power Word: Shield"
  ],
  [
   8,
   "Renew, Fade"
  ],
  [
   10,
   "Mind Blast, Resurrection, race spell (quest)"
  ],
  [
   12,
   "Inner Fire"
  ],
  [
   14,
   "Psychic Scream, Cure Disease"
  ],
  [
   16,
   "Heal"
  ],
  [
   18,
   "Dispel Magic"
  ],
  [
   20,
   "Devouring Plague, Flash Heal, Holy Fire, Fear Ward, Mind Soothe, Shackle Undead, race spell (quest)"
  ],
  [
   22,
   "Mind Vision"
  ],
  [
   24,
   "Mana Burn"
  ],
  [
   30,
   "Divine Spirit, Shadow Protection, Prayer of Healing, Mind Control"
  ],
  [
   32,
   "Shadow Word: Death"
  ],
  [
   40,
   "Greater Heal, Dual Talent Specialization"
  ],
  [
   48,
   "Prayer of Fortitude"
  ],
  [
   60,
   "Prayer of Spirit"
  ]
 ],
 "weapons": [
  [
   5,
   "Lesser Magic Wand",
   "Enchanters"
  ],
  [
   13,
   "Greater Magic Wand",
   "Enchanters"
  ],
  [
   15,
   "Sizzle Stick",
   "Wailing Caverns quest"
  ],
  [
   16,
   "Staff of Westfall / Gnarled Necromancer's Staff",
   "Deadmines / Ruins of Lordaeron"
  ],
  [
   22,
   "Gravestone Scepter, Healer's Staff",
   "BFD quest / Excavation Site"
  ],
  [
   27,
   "Wand of Eventide",
   "BoE world drop"
  ]
 ],
 "now": [
  {
   "type": "steps",
   "label": "How to play",
   "items": [
    [
     1,
     9,
     "Shield, Smite to pull, Shadow Word: Pain, wand"
    ],
    [
     10,
     21,
     "Pull with Mind Blast, Shadow Word: Pain, wand"
    ],
    [
     20,
     60,
     "Devouring Plague when mana allows"
    ],
    [
     32,
     60,
     "Shadow Word: Death below 20%"
    ]
   ]
  },
  {
   "type": "train"
  },
  {
   "type": "weapon",
   "label": "Wand & staff"
  },
  {
   "type": "steps",
   "label": "Quests & dungeons",
   "items": [
    [
     6,
     9,
     "Starting-zone Priest quest: green chest"
    ],
    [
     10,
     11,
     "Race spell quest in your capital"
    ],
    [
     20,
     21,
     "Second race spell quest"
    ],
    [
     40,
     41,
     "Mount (90g) or dual spec (50g)"
    ],
    [
     50,
     52,
     "\"Cenarion Aid\" before Sunken Temple"
    ],
    [
     12,
     14,
     "Hall of Thanes or Ragefire Chasm"
    ],
    [
     16,
     18,
     "Deadmines or Ruins of Lordaeron"
    ],
    [
     18,
     20,
     "Wailing Caverns"
    ],
    [
     20,
     26,
     "SFK, Stockade, Excavation Site or BFD"
    ],
    [
     26,
     30,
     "City of Dalaran, Razorfen Kraul"
    ],
    [
     30,
     40,
     "Gnomeregan, Scarlet Monastery, Drowned City"
    ],
    [
     40,
     50,
     "Krol'Dok, RFD, Uldaman, ZF, Maraudon"
    ],
    [
     50,
     60,
     "Sunken Temple, BRD, LBRS, Blackmaw Hold"
    ]
   ]
  }
 ],
 "sections": [
  {
   "id": "priest-guide",
   "label": "Levels 1–60",
   "h2": "Priest leveling guide",
   "html": "\n  <p class=\"sdesc\">Built on <a href=\"https://mobalytics.gg/wow-forever/classes/priest-leveling-guide\" target=\"_blank\" rel=\"noopener\">Twicks' Priest Leveling Guide</a> (Mobalytics, Nov 13). Wands and spec notes also from <a href=\"https://www.warcrafttavern.com/forever/guides/priest-leveling/\" target=\"_blank\" rel=\"noopener\">Warcraft Tavern</a>; race spells and levels from Talents Forever.</p>\n  <div class=\"guide\">\n\n    <details class=\"gpanel\" data-key=\"priest-guide-rotation\" open>\n      <summary><h3>Rotation by level <small>Shadow</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">Before</span><p>Power Word: Fortitude and Inner Fire up. Divine Spirit from 30, Shadow Protection against Shadow casters. Make sure you have health and mana for the next mob.</p></div>\n        <div class=\"step\"><span class=\"lv\">1–9</span><p>Power Word: Shield right before the pull, Smite to pull, Shadow Word: Pain, then wand it down. Wanding keeps your mana ticking (the 5-second rule).</p></div>\n        <div class=\"step\"><span class=\"lv\">10–21</span><p>Pull with Mind Blast instead of Smite, then Shadow Word: Pain and the wand. Spend spare mana on Smite only if you won't need it for the next pull.</p></div>\n        <div class=\"step\"><span class=\"lv\">22–31</span><p>Mind Blast, Shadow Word: Pain, Devouring Plague and Vampiric Embrace (step back during each global cooldown), then Mind Flay 2–3 times until the mob is about to break your shield. Finish with the wand.</p></div>\n        <div class=\"step\"><span class=\"lv\">32+</span><p>Shadow Word: Death on anything under 20%. Wand to 20%, then Death.</p></div>\n        <div class=\"step\"><span class=\"lv\">42+</span><p>Same order in Shadowform. Pop Elune's Light, Eureka! or Berserking if your race has one.</p></div>\n        <div class=\"step\"><span class=\"lv\">Mind Flay</span><p>Don't channel it while you're being hit and pushed back; wand instead.</p></div>\n      </div>\n    </details>\n    <details class=\"gpanel wide\" data-key=\"priest-guide-race-spells\">\n      <summary><h3>Race Priest spells <small>quests at 10 and 20</small></h3></summary>\n      <div class=\"scroll\"><table class=\"racials\"><thead><tr><th>Race</th><th>Level 10</th><th>Level 20</th></tr></thead><tbody>\n<tr><td>Human</td><td>Divine Grace</td><td>Feedback</td></tr>\n<tr><td>Dwarf</td><td>Desperate Prayer</td><td>Chastise</td></tr>\n<tr><td>Night Elf</td><td>Starshards</td><td>Elune's Grace</td></tr>\n<tr><td>Gnome</td><td>Confounding Flash</td><td>Contingency Plan</td></tr>\n<tr><td>Undead</td><td>Touch of Weakness</td><td>Dark Sacrifice</td></tr>\n<tr><td>Troll</td><td>Hex of Weakness</td><td>Shadowguard</td></tr>\n      </tbody></table></div>\n      <p class=\"why\">Get the quest from your race's capital (Stormwind, Ironforge, Darnassus, Undercity or Orgrimmar). Starshards is worth casting while leveling when you have distance.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"priest-guide-wands\">\n      <summary><h3>Wands &amp; staves <small>Alliance / Horde</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">5</span><p>Lesser Magic Wand, made by Enchanters</p></div>\n        <div class=\"step\"><span class=\"lv\">12–14</span><p>Deepblaze (Hall of Thanes) / Staff of Orgrimmar (Ragefire Chasm)</p></div>\n        <div class=\"step\"><span class=\"lv\">13</span><p>Greater Magic Wand, made by Enchanters</p></div>\n        <div class=\"step\"><span class=\"lv\">15–20</span><p>Sizzle Stick, Wailing Caverns quest; Crescent Staff from the same dungeon</p></div>\n        <div class=\"step\"><span class=\"lv\">16–18</span><p>Staff of Westfall (Deadmines) / Gnarled Necromancer's Staff (Ruins of Lordaeron)</p></div>\n        <div class=\"step\"><span class=\"lv\">22–26</span><p>Gravestone Scepter (Blackfathom Deeps quest) and Healer's Staff (Excavation Site: Wetlands)</p></div>\n        <div class=\"step\"><span class=\"lv\">27</span><p>Wand of Eventide, a bind-on-equip world drop</p></div>\n      </div>\n      <p class=\"why\">Get a wand as early as you can: Wand Specialization makes it most of your damage until Shadowform. Train Staff or Dagger skill before equipping one.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"priest-guide-key-spells\">\n      <summary><h3>Key spells</h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">1–8</span><p>Smite, Lesser Heal, Power Word: Fortitude 1 · Shadow Word: Pain 4 · Power Word: Shield 6 · Renew, Fade 8</p></div>\n        <div class=\"step\"><span class=\"lv\">10–18</span><p>Mind Blast, Resurrection 10 · Inner Fire 12 · Psychic Scream, Cure Disease 14 · Heal 16 · Dispel Magic 18 (big spike, with PW:S and SW:P rank 3)</p></div>\n        <div class=\"step\"><span class=\"lv\">20–28</span><p>Devouring Plague, Flash Heal, Holy Fire, Fear Ward, Mind Soothe, Shackle Undead 20 · Mana Burn 24 · rank 2 Mind Flay and Plague at 28</p></div>\n        <div class=\"step\"><span class=\"lv\">30–60</span><p>Divine Spirit, Shadow Protection, Mind Control 30 · Shadow Word: Death 32 · Greater Heal, dual spec 40 · Prayer of Fortitude 48 · Prayer of Spirit 60</p></div>\n      </div>\n      <p class=\"why\">Twicks' training stops: 18, 20, 28, then 32, 36 and 40. Skip Mind Vision; Fear Ward can wait. Shackle Undead becomes vital in the Plaguelands.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"priest-guide-stats\">\n      <summary><h3>Stats</h3></summary>\n      <ul>\n        <li><b>Spell Power</b> first: Forever lowered base spell damage to make room for it</li>\n        <li><b>Spirit</b> next: Spirit Tap and Meditation turn it into a lot of mana</li>\n        <li><b>Intellect</b>, then <b>Stamina</b> (Fortitude and your shield pad your health)</li>\n        <li>Crit, hit, haste and MP5 are rare while leveling; crit is best of them with Shadowform</li>\n      </ul>\n    </details>\n    <details class=\"gpanel\" data-key=\"priest-guide-professions\">\n      <summary><h3>Professions</h3></summary>\n      <ul>\n        <li><b>Enchanting</b> first: Lesser and Greater Magic Wands at 5 and 13 carry your early damage</li>\n        <li><b>Tailoring</b> pairs with it: strong cloth, and cloth comes from mobs, so no gathering needed</li>\n        <li><b>Cooking:</b> Well Fed food gives +5% XP from kills</li>\n        <li>Skip First Aid if you tailor: both eat cloth, and you can heal yourself</li>\n      </ul>\n    </details>\n    <details class=\"gpanel\" data-key=\"priest-guide-tips\">\n      <summary><h3>Tips &amp; mistakes</h3></summary>\n      <ul>\n        <li>Buy each new tier of water; you don't need food.</li>\n        <li>Psychic Scream can run mobs into more mobs. Use it carefully.</li>\n        <li>Fade only matters in groups; it does nothing solo.</li>\n        <li>DoTs and HoTs update as they tick in Forever, so buffs mid-fight count.</li>\n        <li>Dispel Magic has no cooldown in Forever, and Priests are the only magic dispellers until Paladins get one at 42.</li>\n        <li>Mount at 40 costs 90 gold at your race's city, 100 anywhere else.</li>\n      </ul>\n    </details>\n    <details class=\"gpanel wide\" data-key=\"priest-guide-dungeons\">\n      <summary><h3>Dungeons by level</h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">12–14</span><p>Hall of Thanes (Alliance) or Ragefire Chasm (Horde)</p></div>\n        <div class=\"step\"><span class=\"lv\">16–18</span><p>Deadmines (Alliance) or Ruins of Lordaeron (Horde)</p></div>\n        <div class=\"step\"><span class=\"lv\">18–20</span><p>Wailing Caverns</p></div>\n        <div class=\"step\"><span class=\"lv\">20–26</span><p>Shadowfang Keep · The Stockade · Excavation Site: Wetlands · Blackfathom Deeps</p></div>\n        <div class=\"step\"><span class=\"lv\">26–30</span><p>City of Dalaran · Razorfen Kraul (28+)</p></div>\n        <div class=\"step\"><span class=\"lv\">30–40</span><p>Gnomeregan · Scarlet Monastery wings · The Drowned City (36+)</p></div>\n        <div class=\"step\"><span class=\"lv\">40–50</span><p>Krol'Dok Stronghold · Razorfen Downs · Uldaman · Zul'Farrak · Maraudon · Alcaz Prison (48+)</p></div>\n        <div class=\"step\"><span class=\"lv\">50–60</span><p>Sunken Temple · Blackrock Depths · Lower Blackrock Spire · Blackmaw Hold · then Shaper's Terrace, Upper Blackrock Spire, Dire Maul, Scholomance and Stratholme at 58+</p></div>\n      </div>\n      <p class=\"why\">Since the Nov 8 hotfix, dungeon mobs give 50% more experience. Pick up every quest for a dungeon before you go in. Raids open Dec 9.</p>\n    </details>\n\n  </div>\n  "
  },
  {
   "id": "macros",
   "label": "Copy them exactly",
   "h2": "Priest macros",
   "html": "\n  <p class=\"sdesc\">6 macros, written exactly as they go in the game's macro window. One wrong letter and a macro does nothing, so copy them with the button.</p>\n  <div class=\"guide\">\n    <details class=\"gpanel wide\" data-key=\"macros-how-to-add-one\">\n      <summary><h3>How to add one</h3></summary>\n      <ol class=\"howto\">\n        <li>Type <code>/macro</code>, open the tab with this character's name, and click New.</li>\n        <li>Type the <b>macro name</b> as shown (16 characters at most) and pick the red question mark icon, so the button shows the spell's own icon.</li>\n        <li>Copy the <b>macro text</b> in exactly, line breaks included. Spell names must match your spellbook letter for letter: capitals, spaces and apostrophes.</li>\n        <li>Drag the macro onto your action bar.</li>\n      </ol>\n      <ul class=\"mtips\">\n        <li><span class=\"ph\">Highlighted words</span> are placeholders: replace them with the exact name of your own item.</li>\n        <li><b>Ctrl</b> means hold Ctrl as you press the button. <b>MO</b> means mouseover: it casts on whatever is under your mouse, and on your target when nothing is.</li>\n        <li>Leave rank numbers off and the macro always casts your highest rank, so you never have to re-drag spells after training.</li>\n        <li>The level tag is when the spell becomes available. Make the macro then, or it will just show a question mark.</li>\n      </ul>\n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-healing\">\n      <summary><h3>Healing</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Flash Heal MO</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-pr1\" data-for=\"pr1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"pr1\">#showtooltip Flash Heal\n/cast [@mouseover,help,nodead][help,nodead][@player] Flash Heal</pre>\n        <p class=\"why\">From Mobalytics' Discipline guide: heals whoever is under your mouse, otherwise your friendly target, otherwise you.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Shield MO</b><span class=\"lvl\">Lv 6</span></div><button class=\"copy\" id=\"copy-pr2\" data-for=\"pr2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"pr2\">#showtooltip Power Word: Shield\n/cast [@mouseover,help,nodead][help,nodead][@player] Power Word: Shield</pre>\n        <p class=\"why\">The same pattern, so you can shield yourself without dropping your enemy target.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Renew MO</b><span class=\"lvl\">Lv 8</span></div><button class=\"copy\" id=\"copy-pr3\" data-for=\"pr3\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"pr3\">#showtooltip Renew\n/cast [@mouseover,help,nodead][help,nodead][@player] Renew</pre>\n        <p class=\"why\"></p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Dispel MO</b><span class=\"lvl\">Lv 18</span></div><button class=\"copy\" id=\"copy-pr4\" data-for=\"pr4\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"pr4\">#showtooltip Dispel Magic\n/cast [@mouseover,help,nodead][help,nodead][@player] Dispel Magic</pre>\n        <p class=\"why\">Removes a magic debuff from a friend or yourself.</p></div>\n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-shadow\">\n      <summary><h3>Shadow</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Wand</b><span class=\"lvl\">Lv 5</span></div><button class=\"copy\" id=\"copy-pr5\" data-for=\"pr5\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"pr5\">#showtooltip Shoot\n/cast !Shoot</pre>\n        <p class=\"why\">From Mobalytics' Shadow guide. The ! stops a second press from turning your wand off.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>SW Pain MO</b><span class=\"lvl\">Lv 4</span></div><button class=\"copy\" id=\"copy-pr6\" data-for=\"pr6\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"pr6\">#showtooltip Shadow Word: Pain\n/cast [@mouseover,harm,nodead][] Shadow Word: Pain</pre>\n        <p class=\"why\">DoTs a second mob without retargeting.</p></div>\n    </details>\n  </div>\n  "
  },
  {
   "id": "notes",
   "label": "Read before you commit",
   "h2": "Caveats &amp; sources",
   "html": "\n  <div class=\"notes\">\n<div class=\"note\"><h3>Binding Heal is gone</h3><p>Blizzard's Nov 2 notes removed it; Holy Binding, a Holy talent, took its place. Older guides may still mention it.</p></div>\n<div class=\"note\"><h3>Vampiric Embrace, Nov 16</h3><p>Party healing from Vampiric Embrace is now 10% of your Shadow damage (was 20%), and you get double that yourself, so solo healing is unchanged. Dark Inspiration no longer stacks from several Shadow Priests in one party, and Chastise now works in Shadowform (Nov 23). Checked Nov 26.</p></div>\n  </div>\n  <h3 style=\"margin:28px 0 12px\">Sources</h3>\n  <ul class=\"sources\">\n    <li><a href=\"https://mobalytics.gg/wow-forever/classes/priest-leveling-guide\" target=\"_blank\" rel=\"noopener\">Twicks: Priest Leveling Guide 1–60 (Mobalytics, Nov 13)</a></li>\n    <li><a href=\"https://www.warcrafttavern.com/forever/guides/priest-leveling/\" target=\"_blank\" rel=\"noopener\">Warcraft Tavern: Priest leveling (wands, specs, race spells)</a></li>\n    <li><a href=\"https://mobalytics.gg/wow-forever/classes/discipline-priest-guide\" target=\"_blank\" rel=\"noopener\">Mobalytics: Discipline Priest guide (Flash Heal macro)</a></li>\n    <li><a href=\"https://mobalytics.gg/wow-forever/classes/shadow-priest-guide\" target=\"_blank\" rel=\"noopener\">Mobalytics: Shadow Priest guide (wand macro)</a></li>\n    <li><a href=\"https://www.method.gg/wow-forever/wow-forever-priest-leveling-guide-and-talents\" target=\"_blank\" rel=\"noopener\">Method: Priest leveling guide &amp; talents</a></li>\n    <li><a href=\"https://talentsforever.com/export/priest.json\" target=\"_blank\" rel=\"noopener\">Talents Forever: Priest data export (talents, spells, racials)</a></li>\n  </ul>\n  "
  }
 ]
};
