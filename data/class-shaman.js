/* WoW Forever Planner: Shaman guide. Class data last checked/updated Nov 26, 2026.
   Loads after data/classes.js and adds itself to window.FP_DATA.classes. */
window.FP_DATA.classes.shaman = {
 "key": "shaman",
 "name": "Shaman",
 "color": "#0070DD",
 "ink": "#0058AD",
 "roles": [
  "Healer",
  "Melee",
  "Ranged"
 ],
 "races": [
  {
   "race": "Dwarf",
   "new": true
  },
  {
   "race": "Orc",
   "new": false
  },
  {
   "race": "Tauren",
   "new": false
  },
  {
   "race": "Troll",
   "new": false
  },
  {
   "race": "Skyborne (Windshaper)",
   "new": true
  }
 ],
 "blurb": "Elemental is all lightning: Lava Burst was removed on Nov 2 for Call of Thunder, and Elemental Mastery is now Lightning Mastery. Enhancement links melee hits to Lightning spells. Restoration adds Riptide, now a heal over time only. Grace of Air, Strength of Earth, Windfury and Flametongue totems are now raid-wide. On Alliance, only Dwarves can be Shamans.",
 "specs": [
  [
   "Elemental",
   "All lightning: Lava Burst was removed on Nov 2 and Call of Thunder (+5% crit on Lightning Bolt and Chain Lightning) took its place. Elemental Mastery is now Lightning Mastery, the 31-point talent."
  ],
  [
   "Enhancement",
   "Links melee hits to Lightning spells, with Stormstrike at 25. The most popular leveling spec by far."
  ],
  [
   "Restoration",
   "Adds Riptide (a heal over time only since Nov 2, 12 sec cooldown), and Water Shield now procs from any spell crit."
  ]
 ],
 "general": "Grace of Air, Strength of Earth, Windfury and Flametongue totems are now raid-wide. On Alliance, only Dwarves can be Shamans.",
 "lvl": [
  [
   "Enhancement",
   61.8
  ],
  [
   "Restoration",
   21.8
  ],
  [
   "Elemental",
   16.4
  ]
 ],
 "first": [
  "Thundering Strikes 5/5",
  "Mental Dexterity 3/3",
  "Improved Ghost Wolf 2/2"
 ],
 "at60": "Enh 46% · Ele 38% · Resto 16%. Top build: Enhancement 18/33/0.",
 "builds": {},
 "spells": [
  [
   1,
   "Lightning Bolt, Healing Wave, Rockbiter Weapon"
  ],
  [
   4,
   "Earth Shock, Stoneskin Totem (quest)"
  ],
  [
   6,
   "Earthbind Totem"
  ],
  [
   8,
   "Lightning Shield, Stoneclaw Totem"
  ],
  [
   10,
   "Flame Shock, Flametongue Weapon, Strength of Earth Totem, Searing Totem (quest)"
  ],
  [
   12,
   "Fire Nova, Purge, Ancestral Spirit"
  ],
  [
   16,
   "Cure Poison"
  ],
  [
   18,
   "Tremor Totem"
  ],
  [
   20,
   "Ghost Wolf, Frost Shock, Frostbrand Weapon, Lesser Healing Wave, Healing Stream Totem (quest), Call of the Elements, Totemic Recall"
  ],
  [
   22,
   "Totemic Projection, Cure Disease, Poison Cleansing Totem, Water Breathing"
  ],
  [
   24,
   "Frost Resistance Totem"
  ],
  [
   26,
   "Magma Totem, Mana Spring Totem, Far Sight"
  ],
  [
   28,
   "Flametongue Totem, Fire Resistance Totem, Water Walking"
  ],
  [
   30,
   "Windfury Weapon, Reincarnation, Astral Recall, Grounding Totem, Nature Resistance Totem"
  ],
  [
   32,
   "Chain Lightning, Windfury Totem"
  ],
  [
   34,
   "Sentry Totem"
  ],
  [
   36,
   "Windwall Totem"
  ],
  [
   38,
   "Disease Cleansing Totem"
  ],
  [
   40,
   "Chain Heal, riding, Dual Talent Specialization"
  ],
  [
   42,
   "Grace of Air Totem"
  ]
 ],
 "weapons": [
  [
   10,
   "Coldridge Hammer",
   "Dun Morogh quest"
  ],
  [
   12,
   "Ironforge Greathammer",
   "Hall of Thanes quest"
  ],
  [
   18,
   "Smite's Mighty Hammer",
   "Deadmines"
  ],
  [
   23,
   "Graverobber's Shovel",
   "Stockade"
  ],
  [
   26,
   "Heavehammer",
   "Excavation Site quest"
  ],
  [
   28,
   "Defender of Dalaran",
   "City of Dalaran quest"
  ],
  [
   29,
   "Corpsemaker or Manual Crowd Pummeler",
   "Razorfen Kraul / Gnomeregan"
  ],
  [
   35,
   "Abandoned Ferocity",
   "Desolace chain"
  ],
  [
   37,
   "Ravager",
   "Scarlet Monastery"
  ],
  [
   38,
   "Bonebiter",
   "Scarlet Monastery quest"
  ],
  [
   39,
   "Mograine's Might",
   "Scarlet Monastery"
  ],
  [
   44,
   "The Rockpounder",
   "Uldaman"
  ],
  [
   50,
   "Princess Theradras' Scepter",
   "Maraudon"
  ],
  [
   52,
   "Enchanted Battlehammer",
   "Blacksmithing"
  ],
  [
   54,
   "Enchanted Azsharite Felbane Staff",
   "quest"
  ],
  [
   58,
   "Arcanite Reaper",
   "Blacksmithing, Bind on Equip"
  ],
  [
   60,
   "Forest Defender's Axe",
   "Blacksmithing, Bind on Equip"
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
     "2–3 Lightning Bolts, then Earth Shock"
    ],
    [
     1,
     9,
     "Keep Lightning Shield up"
    ],
    [
     10,
     24,
     "Flame Shock to pull"
    ],
    [
     10,
     24,
     "Searing Totem before melee"
    ],
    [
     10,
     24,
     "Earth Shock casters"
    ],
    [
     25,
     60,
     "Earth Shock on cooldown"
    ],
    [
     25,
     60,
     "Fire Nova only on 4+"
    ]
   ]
  },
  {
   "type": "train"
  },
  {
   "type": "steps",
   "label": "Quests",
   "none": "No class quest right now",
   "items": [
    [
     4,
     9,
     "Call of Earth · Anvilmar"
    ],
    [
     10,
     19,
     "Call of Fire · Loch Modan, group up"
    ],
    [
     20,
     29,
     "Call of Water · long chain"
    ],
    [
     30,
     39,
     "Call of Air · Arathi Highlands"
    ],
    [
     40,
     40,
     "Dual spec unlocks · save gold"
    ]
   ]
  },
  {
   "type": "weapon",
   "label": "Two-hander",
   "none": "Starter weapon"
  }
 ],
 "sections": [
  {
   "id": "shaman-guide",
   "label": "Levels 1–60",
   "h2": "Shaman leveling guide",
   "html": "\n  <p class=\"sdesc\">Built on NickTew's <a href=\"https://mobalytics.gg/wow-forever/classes/shaman-leveling-guide-nicktew\" target=\"_blank\" rel=\"noopener\">Shaman leveling guide on Mobalytics</a> (updated Nov 7), written for Enhancement. He recommends leveling Enhancement even if you plan to play Elemental or Restoration at 60. Gaps are filled from <a href=\"https://www.warcrafttavern.com/forever/guides/shaman-leveling/\" target=\"_blank\" rel=\"noopener\">Warcraft Tavern</a>, <a href=\"https://www.method.gg/wow-forever/wow-forever-shaman-leveling-guide-and-talents\" target=\"_blank\" rel=\"noopener\">Method</a> and the <a href=\"https://www.method.gg/wow-forever/the-best-weapons-in-wow-forever-from-levels-1-30\" target=\"_blank\" rel=\"noopener\">Method weapon list</a>. Dwarf is the only Alliance Shaman, and NickTew puts all races within 1% damage.</p>\n  <div class=\"guide\">\n\n    <details class=\"gpanel\" data-key=\"shaman-guide-what-changed-for-shaman\">\n      <summary><h3>What changed for Shaman</h3></summary>\n      <ul>\n        <li>Stormstrike comes at 25. Since the Nov 10 hotfix it hits for 100% weapon damage (was 150%) with an 8 sec cooldown (was 6).</li>\n        <li>Improved Ghost Wolf works indoors.</li>\n        <li>Fire Nova pulses in 10 yd around your active fire totem.</li>\n        <li>Since Nov 10, a weapon imbue and a weapon totem work together: Windfury Weapon and Windfury Totem can both proc. Windfury Totem attacks now respect armor and have an internal cooldown (Nov 16).</li>\n        <li>Maelstrom Weapon makes Lightning Bolt part of the rotation. Since Nov 10 each stack gives 20% faster, cheaper casts at every rank, and it procs 6/7/8/9/10 times a minute by rank, so a slow weapon gets a bigger chance per swing (60% per hit with a 3.6-speed weapon at 5/5).</li>\n        <li>Nov 2 overhaul: Lava Burst removed (Call of Thunder replaces it), Elemental Mastery renamed Lightning Mastery, and Riptide is now a heal over time only.</li>\n        <li>Water Shield gives 2% mana per globe, when you're hit or land a crit.</li>\n        <li>Totemic Projection moves your totems; every totem buff is now raid-wide.</li>\n      </ul>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-rotation\" open>\n      <summary><h3>Rotation <small>Enhancement</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">1–10</span><p>Pull with 2–3 Lightning Bolts, Earth Shock on cooldown, keep Lightning Shield up.</p></div>\n        <div class=\"step\"><span class=\"lv\">10–24</span><p>Lightning Shield before the pull. Flame Shock to pull, unless it's a caster you'd rather interrupt with Earth Shock. Searing Totem before melee. Fire Nova on 3+ targets. Earth Shock on cooldown.</p></div>\n        <div class=\"step\"><span class=\"lv\">25–60</span><p>Lightning Shield if mana allows, Stormstrike on cooldown, Earth Shock on cooldown. Fire Nova only on 4+ targets, with Searing Totem down. Lightning Bolt first whenever you have 5 Maelstrom stacks. Rage of the Farseer whenever it helps.</p></div>\n        <div class=\"step\"><span class=\"lv\">Mana</span><p>Cast your spells at the start of the fight, then finish on auto attacks so regen kicks back in 5 sec after your last spell. Once you have Improved Stormstrike and Mindfulness, you regen fully in combat and this stops mattering.</p></div>\n        <div class=\"step\"><span class=\"lv\">Dungeon</span><p>4+ mobs: Searing Totem, Fire Nova on cooldown, Stormstrike every 15 sec for the regen (or on cooldown with spare mana), auto attack. Earth Shock to interrupt fears and heals, or as a taunt when tanking. Magma Totem only for 3+ mobs that will live 15+ sec; it's very expensive.</p></div>\n      </div>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-weapon-imbues\">\n      <summary><h3>Weapon imbues</h3></summary>\n      <p><b>Before 30:</b> NickTew says use Flametongue Weapon unless you're tanking, then Rockbiter. Method disagreed, rating Rockbiter higher for its Attack Power, so try both on your first few pulls.</p>\n      <p><b>From 30:</b> Windfury Weapon is far better than either. In a group with another melee, drop Windfury Totem and switch your weapon to Flametongue.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-weapon-upgrades\">\n      <summary><h3>Weapon upgrades <small>two-hand</small></h3></summary>\n      <p>Nothing matters as much as your weapon: the slowest, hardest-hitting two-hander you can get. Stormstrike damage was normalized, so one-hand and shield works if you like it, but NickTew finds it noticeably worse. Slow weapons also get more Maelstrom Weapon procs per swing since Nov 10.</p>\n      <p><b>Train first:</b> Shamans start with one-hand maces and staves only. Learn Two-Handed Maces before the Coldridge Hammer at 10, and Two-Handed Axes for Corpsemaker, Ravager, Arcanite Reaper and Forest Defender's Axe. Buliwyf Stonehand in Ironforge's Hall of Arms teaches both.</p>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">10</span><p>Coldridge Hammer, Dun Morogh quest</p></div>\n        <div class=\"step\"><span class=\"lv\">12–15</span><p>Ironforge Greathammer, Old Ironforge Incursion quest, Hall of Thanes</p></div>\n        <div class=\"step\"><span class=\"lv\">18</span><p>Smite's Mighty Hammer, Mr. Smite in the Deadmines</p></div>\n        <div class=\"step\"><span class=\"lv\">23</span><p>Graverobber's Shovel, Stockade</p></div>\n        <div class=\"step\"><span class=\"lv\">26–30</span><p>Heavehammer, Prehistoric Prism quest, Wetlands Excavation Site</p></div>\n        <div class=\"step\"><span class=\"lv\">28–32</span><p>Defender of Dalaran, Heart of Disruption quest, City of Dalaran</p></div>\n        <div class=\"step\"><span class=\"lv\">29</span><p>Corpsemaker (Overlord Ramtusk, Razorfen Kraul) or Manual Crowd Pummeler (Gnomeregan)</p></div>\n        <div class=\"step\"><span class=\"lv\">35–40</span><p>Abandoned Ferocity, Khan Jehn quest chain in Desolace. Needs Honored with the Gelkis and is long</p></div>\n        <div class=\"step\"><span class=\"lv\">37</span><p>Ravager, Herod in the Scarlet Monastery Armory</p></div>\n        <div class=\"step\"><span class=\"lv\">38–40</span><p>Bonebiter, In the Name of the Light quest, Scarlet Monastery</p></div>\n        <div class=\"step\"><span class=\"lv\">39</span><p>Mograine's Might, Scarlet Monastery</p></div>\n        <div class=\"step\"><span class=\"lv\">44</span><p>The Rockpounder, Archaedas in Uldaman: 42.7 DPS</p></div>\n        <div class=\"step\"><span class=\"lv\">~50</span><p>Princess Theradras' Scepter, Maraudon</p></div>\n        <div class=\"step\"><span class=\"lv\">52</span><p>Enchanted Battlehammer, crafted by Blacksmiths (plan from a Stratholme quest): 48.3 DPS</p></div>\n        <div class=\"step\"><span class=\"lv\">~54</span><p>Enchanted Azsharite Felbane Staff, Enchanted Azsharite Fel Weaponry quest: 46.6 DPS. Level is an estimate</p></div>\n        <div class=\"step\"><span class=\"lv\">58</span><p>Arcanite Reaper, crafted by Blacksmiths; Bind on Equip, so buy one: 53.8 DPS</p></div>\n        <div class=\"step\"><span class=\"lv\">60</span><p>Forest Defender's Axe, crafted by Blacksmiths; Bind on Equip: 61.5 DPS</p></div>\n      </div>\n      <p class=\"why\"><b>Rage of the Storm:</b> it's not the Call of Air reward itself. Finishing Call of Air at 30 opens a long chain: an item from the last boss of Razorfen Kraul, 20 totems from Dustwallow Marsh, Desolace, Swamp of Sorrows and the Badlands, then a level-40 elite in Thousand Needles. You pick one weapon (Rage of the Storm is the Enhancement one: 35.6 DPS, 10% more Stormstrike damage) and get a shield too. NickTew says it takes forever and doesn't recommend it.</p>\n      <p class=\"why\">Thorium Greatmace (50) and a few others are Blacksmith-only, so they're left out.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-stats-gear\">\n      <summary><h3>Stats &amp; gear</h3></summary>\n      <ul>\n        <li><b>Strength:</b> best stat, 2 Attack Power per point</li>\n        <li><b>Intellect:</b> 1 Attack Power per point with Mental Dexterity 3/3 (cut from 1.5 on Nov 10), plus spell crit and mana. Second to Strength now, and still strong once you have Water Shield</li>\n        <li><b>Attack Power:</b> half as good as Strength</li>\n        <li><b>Agility:</b> crit for attacks and spells, but less per point</li>\n        <li><b>Spirit</b> is minor; <b>Spell Power</b> is weak for Shaman right now</li>\n        <li>Leatherworking crafts are good; otherwise buy <b>of the Gorilla</b> gear (Strength + Intellect). Don't go with zero Stamina.</li>\n      </ul>\n      <p class=\"why\">This order matches Warcraft Tavern's. Method put Agility first; NickTew's is the newest and most detailed.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-totems\">\n      <summary><h3>Totems</h3></summary>\n      <ul>\n        <li><b>Searing</b> is the only totem worth its mana while questing. Constant totems drain your mana and cost uptime</li>\n        <li>Use the rest for elites, bosses or fights longer than 40 sec</li>\n        <li><b>Windfury</b> is great in dungeons but expensive; <b>Grace of Air</b> is good but also expensive</li>\n        <li><b>Strength of Earth</b> is weak early but cheap with a 30 yd range, fine to pre-place</li>\n        <li><b>Earthbind</b> and Frost Shock for kiting; <b>Stoneclaw</b> when you pull too many</li>\n        <li><b>Tremor</b> ticks every 4 sec. NickTew drops it right after a fear lands; We Ding Again puts it down before pulling anything that fears. Both work</li>\n        <li><b>Mana Spring</b> only pays back if you stay near it 20+ sec</li>\n        <li>Totemic Projection is too expensive to use regularly</li>\n      </ul>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-totem-class-quests\">\n      <summary><h3>Totem &amp; class quests <small>Dwarf</small></h3></summary>\n      <ul>\n        <li><b>4, Call of Earth:</b> Teo Hammerstorm in Anvilmar. Two Iceclaw Bear Pendants from Frostmane Troll Whelps, then drink the Earth Sapta at the spirit stone on the mountain. Gives Stoneskin Totem.</li>\n        <li><b>10, Call of Fire:</b> Bruegs Kindleborn, in a cave near the Loch Modan tunnel. Braldir Ashmantle on a Loch Modan peak wants Fire Tar (Tunnel Rat Geomancers, Silver Stream Mine) and a Reagent Pouch (Stonesplinter Seers). Those troggs go up to 14, so group up. Gives Searing Totem.</li>\n        <li><b>20, Call of Water:</b> Norric Lochthane in Loch Modan. Long: fill waterskins for Hervdana Saegrund (Wetlands waterfall), at Stonewatch Falls in Redridge and at the lake by Astranaar in Ashenvale, then fight at the Forgotten Shrine by Stendel's Pond in Westfall. Gives Healing Stream Totem.</li>\n        <li><b>30, Call of Air:</b> from your trainer, to Veyric Thundervein in Arathi Highlands. Climb the narrow path up the mountain by the Shard of Myzrael. Opens the Rage of the Storm chain.</li>\n        <li>Keep totem items in your bags; you can't cast that element without them</li>\n      </ul>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-key-spells\">\n      <summary><h3>Key spells <small>first rank</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">1–8</span><p>Lightning Bolt, Healing Wave, Rockbiter Weapon 1 · Earth Shock, Stoneskin Totem (quest) 4 · Earthbind Totem 6 · Lightning Shield, Stoneclaw Totem 8</p></div>\n        <div class=\"step\"><span class=\"lv\">10–18</span><p>Flame Shock, Flametongue Weapon, Strength of Earth Totem, Searing Totem (quest) 10 · Fire Nova (new), Purge, Ancestral Spirit 12 · Cure Poison 16 · Tremor Totem 18</p></div>\n        <div class=\"step\"><span class=\"lv\">20–28</span><p>Ghost Wolf, Frost Shock, Frostbrand Weapon, Lesser Healing Wave, Healing Stream Totem (quest), Call of the Elements, Totemic Recall 20 · Totemic Projection, Cure Disease, Poison Cleansing Totem, Water Breathing 22 · Frost Resistance Totem 24 · Magma Totem, Mana Spring Totem, Far Sight 26 · Flametongue Totem, Fire Resistance Totem, Water Walking 28</p></div>\n        <div class=\"step\"><span class=\"lv\">30–42</span><p>Windfury Weapon, Reincarnation, Astral Recall, Grounding Totem, Nature Resistance Totem 30 · Chain Lightning, Windfury Totem 32 · Sentry Totem 34 · Windwall Totem 36 · Disease Cleansing Totem 38 · Chain Heal, riding, Dual Talent Specialization 40 · Grace of Air Totem 42</p></div>\n        <div class=\"step\"><span class=\"lv\">44–60</span><p>Nothing new; trainer visits are higher ranks only.</p></div>\n      </div>\n      <p class=\"why\">Call of the Elements lets you drop up to four totems at once; you get two more totem sets at 30 and 40. Talent spells (Stormstrike, Water Shield, Mana Tide, Nature's Swiftness, Riptide, Rage of the Farseer) come from your talents. Talents Forever calls the 22 spell Totemic Call; Warcraft Tavern calls it Totemic Projection.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"shaman-guide-consumables-camp\">\n      <summary><h3>Consumables &amp; camp</h3></summary>\n      <ul>\n        <li><b>Longjaw Mud Snapper:</b> +10 Attack Power and +5% XP</li>\n        <li>The best Coarse Sharpening Stone or Weightstone for your level</li>\n        <li>Health and mana potions; Elixir of Ogre Strength, Elixir of Wisdom, Lesser Mageblood, Strength and Intellect scrolls when cheap</li>\n        <li><b>Camp buffs, best first:</b> Mana Well (Alchemy), Fish Bowl (Fishing, 8% stats), Lodestone (Mining), Sharpening Wheel (Blacksmithing), Incense Candle, Camp Chair (Skinning, 2% crit)</li>\n        <li><b>Camp Tent</b> (Leatherworking) on cooldown for 5% rested XP</li>\n      </ul>\n    </details>\n    \n    <details class=\"gpanel\" data-key=\"shaman-guide-professions\">\n      <summary><h3>Professions</h3></summary>\n      <ul>\n        <li><b>Leatherworking + Skinning:</b> leveling gear and the Camp Tent; the Camp Chair from Skinning</li>\n        <li><b>Cooking</b> for XP food and camps; <b>First Aid</b> for bandages</li>\n        <li>Alchemy, Fishing and Mining have the strongest camp buffs if you'd rather</li>\n      </ul>\n    </details>\n\n  </div>\n  "
  },
  {
   "id": "macros",
   "label": "Copy them exactly",
   "h2": "Shaman macros",
   "html": "\n  <p class=\"sdesc\">17 macros, written exactly as they go in the game's macro window. One wrong letter and a macro does nothing, so copy them with the button.</p>\n  <div class=\"guide\">\n    <details class=\"gpanel wide\" data-key=\"macros-how-to-add-one\">\n      <summary><h3>How to add one</h3></summary>\n      <ol class=\"howto\">\n        <li>Type <code>/macro</code>, open the tab with this character's name, and click New.</li>\n        <li>Type the <b>macro name</b> as shown (16 characters at most) and pick the red question mark icon, so the button shows the spell's own icon.</li>\n        <li>Copy the <b>macro text</b> in exactly, line breaks included. Spell names must match your spellbook letter for letter: capitals, spaces and apostrophes.</li>\n        <li>Drag the macro onto your action bar.</li>\n      </ol>\n      <ul class=\"mtips\">\n        <li><span class=\"ph\">Highlighted words</span> are placeholders: replace them with the exact name of your own item.</li>\n        <li><b>Ctrl</b> means hold Ctrl as you press the button. <b>MO</b> means mouseover: it casts on whatever is under your mouse, and on your target when nothing is.</li>\n        <li>Leave rank numbers off and the macro always casts your highest rank, so you never have to re-drag spells after training.</li>\n        <li>The level tag is when the spell becomes available. Make the macro then, or it will just show a question mark.</li>\n      </ul>\n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-fighting\">\n      <summary><h3>Fighting</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Stormstrike</b><span class=\"lvl\">Lv 25</span></div><button class=\"copy\" id=\"copy-sh1\" data-for=\"sh1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh1\">#showtooltip Stormstrike\n/startattack\n/cast [mod:ctrl] Rage of the Farseer\n/cast Stormstrike</pre>\n        <p class=\"why\">Stormstrike and keep swinging. Hold Ctrl to fire Rage of the Farseer first (talent, 3 min). If Rage of the Farseer uses the global cooldown, press again for the Stormstrike.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Shock Pull</b><span class=\"lvl\">Lv 10</span></div><button class=\"copy\" id=\"copy-sh2\" data-for=\"sh2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh2\">#showtooltip [mod:ctrl] Earth Shock; Flame Shock\n/startattack\n/cast [mod:ctrl] Earth Shock; Flame Shock</pre>\n        <p class=\"why\">Pull with Flame Shock and start swinging. Hold Ctrl for Earth Shock, for casters you want to interrupt.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Bolt Chain</b><span class=\"lvl\">Lv 32</span></div><button class=\"copy\" id=\"copy-sh3\" data-for=\"sh3\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh3\">#showtooltip [mod:ctrl] Chain Lightning; Lightning Bolt\n/cast [mod:ctrl] Chain Lightning; Lightning Bolt</pre>\n        <p class=\"why\">Lightning Bolt when Maelstrom Weapon hits 5 stacks. Hold Ctrl for Chain Lightning on a pack.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Wolf Frost</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-sh4\" data-for=\"sh4\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh4\">#showtooltip Frost Shock\n/cancelaura Ghost Wolf\n/cast Frost Shock</pre>\n        <p class=\"why\">Drops Ghost Wolf and Frost Shocks a runner in one press.</p></div>\n        \n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-interrupts-mouseover\">\n      <summary><h3>Interrupts & mouseover</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>ES Interrupt</b><span class=\"lvl\">Lv 4</span></div><button class=\"copy\" id=\"copy-sm1\" data-for=\"sm1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm1\">#showtooltip\n/stopcasting\n/cast [@mouseover,harm,nodead][] Earth Shock</pre>\n        <p class=\"why\">Stops a cast like Healing Wave so the interrupt goes off. Hits the mob under your mouse, or your target.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>ES Rank 1</b><span class=\"lvl\">Lv 4</span></div><button class=\"copy\" id=\"copy-sm2\" data-for=\"sm2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm2\">#showtooltip\n/stopcasting\n/cast [@mouseover,harm,nodead][] Earth Shock(Rank 1)</pre>\n        <p class=\"why\">The same interrupt at rank 1, for a fraction of the mana. Type the rank exactly as shown: Earth Shock(Rank 1), no space before the bracket.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Flame Shock MO</b><span class=\"lvl\">Lv 10</span></div><button class=\"copy\" id=\"copy-sm3\" data-for=\"sm3\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm3\">#showtooltip\n/cast [@mouseover,harm,nodead][] Flame Shock</pre>\n        <p class=\"why\">Dots a second mob without retargeting.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Frost Shock MO</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-sm4\" data-for=\"sm4\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm4\">#showtooltip\n/cast [@mouseover,harm,nodead][] Frost Shock</pre>\n        <p class=\"why\">Slows the mob under your mouse, or your target.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Purge MO</b><span class=\"lvl\">Lv 12</span></div><button class=\"copy\" id=\"copy-sh5\" data-for=\"sh5\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh5\">#showtooltip Purge\n/cast [@mouseover,harm,nodead][] Purge</pre>\n        <p class=\"why\">Strips a buff from the mob under your mouse, or your target.</p></div>\n        \n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-healing\">\n      <summary><h3>Healing</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Heal Wave MO</b><span class=\"lvl\">Lv 1</span></div><button class=\"copy\" id=\"copy-sm5\" data-for=\"sm5\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm5\">#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Healing Wave</pre>\n        <p class=\"why\">Heals whoever is under your mouse, then your friendly target, then you. Never casts on an enemy.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Lesser Wave MO</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-sh6\" data-for=\"sh6\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh6\">#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Lesser Healing Wave</pre>\n        <p class=\"why\">The fast heal, with the same targeting.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Riptide MO</b><span class=\"lvl\">Resto</span></div><button class=\"copy\" id=\"copy-sh7\" data-for=\"sh7\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh7\">#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Riptide</pre>\n        <p class=\"why\">Restoration talent, new in Forever. Same targeting.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Chain Heal MO</b><span class=\"lvl\">Lv 40</span></div><button class=\"copy\" id=\"copy-sh8\" data-for=\"sh8\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh8\">#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Chain Heal</pre>\n        <p class=\"why\">Group heal for dungeons, same targeting.</p></div>\n        \n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-totems-gear\">\n      <summary><h3>Totems & gear</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Totem Project</b><span class=\"lvl\">Talent</span></div><button class=\"copy\" id=\"copy-sm6\" data-for=\"sm6\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm6\">#showtooltip\n/cast [@cursor] Totemic Projection</pre>\n        <p class=\"why\">Moves your totems to the cursor. Expensive, so not for every pull.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Dungeon Totems</b><span class=\"lvl\">Lv 32</span></div><button class=\"copy\" id=\"copy-sh9\" data-for=\"sh9\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sh9\">#showtooltip\n/castsequence reset=combat Searing Totem, Windfury Totem, Strength of Earth Totem</pre>\n        <p class=\"why\">Press three times to drop all three. It starts from Searing Totem again after combat ends. Each totem needs its totem item in your bags.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Healer Gear</b><span class=\"lvl\">Any</span></div><button class=\"copy\" id=\"copy-sm7\" data-for=\"sm7\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm7\">/equip <span class=\"ph\">Your Healing Weapon</span>\n/equip Elementalist's Guard</pre>\n        <p class=\"why\">One-hander and shield for healing. Switch specs out of combat, then press it.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Quest Gear</b><span class=\"lvl\">Any</span></div><button class=\"copy\" id=\"copy-sm8\" data-for=\"sm8\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"sm8\">/equip <span class=\"ph\">Your Two-Hander</span></pre>\n        <p class=\"why\">Back to the two-hander for Enhancement.</p></div>\n        \n    </details>\n    <div class=\"gpanel wide\">\n      <p class=\"why\">Built from the guides on this page and the Forever macro lists on <a href=\"https://rankedboost.com/world-of-warcraft/forever/macros/\" target=\"_blank\" rel=\"noopener\">RankedBoost</a> (Nov 7) and <a href=\"https://kami-labs.fr/en/wow-forever/macros-wow-forever-9-classes/\" target=\"_blank\" rel=\"noopener\">Kami Labs</a>, checked against the spells those guides confirm exist in Forever. Ideas using removed spells, such as Tiger's Fury, were left out. Syntax follows the <a href=\"https://warcraft.wiki.gg/wiki/Macro_conditionals\" target=\"_blank\" rel=\"noopener\">macro conditionals reference</a>.</p>\n    </div>\n  </div>\n  "
  },
  {
   "id": "notes",
   "label": "Read before you commit",
   "h2": "Caveats &amp; sources",
   "html": "\n  <div class=\"notes\">\n<div class=\"note\"><h3>Beta numbers, live game</h3><p>All numbers come from the final beta build (70425). The game launched Nov 4, so check anything important in game. Blizzard can still retune live.</p></div>\n<div class=\"note\"><h3>Popularity isn't power</h3><p>Spec shares count what people plan in a calculator. Icy Veins also advises picking a playstyle you'll enjoy rather than chasing the strongest class, since tuning keeps shifting.</p></div>\n<div class=\"note\"><h3>Shaman changes since launch</h3><p>Nov 2: Lava Burst removed, Elemental Mastery renamed Lightning Mastery, Riptide made a heal over time. Nov 10–12: Stormstrike cut to 100% weapon damage on an 8 sec cooldown, Mental Dexterity cut to 1 Attack Power per Intellect, Maelstrom Weapon reworked, and imbues stack with weapon totems. Checked Nov 26.</p></div>\n  </div>\n  <h3 style=\"margin:28px 0 12px\">Sources</h3>\n  <ul class=\"sources\">\n    <li><a href=\"https://mobalytics.gg/wow-forever/classes/shaman-leveling-guide-nicktew\" target=\"_blank\" rel=\"noopener\">NickTew: Shaman Leveling Guide 1–60 (Mobalytics, Nov 7)</a></li>\n    <li><a href=\"https://www.youtube.com/@WeDingAgain\" target=\"_blank\" rel=\"noopener\">We Ding Again: The 2H Axe Secret, Shaman leveling video (YouTube)</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/news/class-power-and-enemy-hp-increased-in-massive-class-tuning-wow-forever-development-notes-november-2nd/\" target=\"_blank\" rel=\"noopener\">Icy Veins: Nov 2 development notes (Lava Burst removed)</a></li>\n    <li><a href=\"https://wow.gg/guides/wow-forever-class-hotfixes-10-11-26\" target=\"_blank\" rel=\"noopener\">WoW.gg: Nov 10 class hotfixes (Stormstrike, Mental Dexterity, Maelstrom Weapon)</a></li>\n    <li><a href=\"https://www.warcrafttavern.com/forever/guides/shaman-leveling/\" target=\"_blank\" rel=\"noopener\">Warcraft Tavern: Shaman leveling</a></li>\n    <li><a href=\"https://www.warcrafttavern.com/forever/guides/enhancement-shaman/\" target=\"_blank\" rel=\"noopener\">Warcraft Tavern: Enhancement Shaman</a></li>\n    <li><a href=\"https://talentsforever.com/shaman/talents\" target=\"_blank\" rel=\"noopener\">Talents Forever: Shaman talent trees</a></li>\n    <li><a href=\"https://kami-labs.fr/en/wow-forever/wow-forever-niveau-40-monture-double-specialisation/\" target=\"_blank\" rel=\"noopener\">Kami Labs: level 40 mount and dual spec</a></li>\n    <li><a href=\"https://www.warcrafttavern.com/forever/guides/dwarf-shaman-totem-quests/\" target=\"_blank\" rel=\"noopener\">Warcraft Tavern: Dwarf Shaman totem quests</a></li>\n    <li><a href=\"https://talentsforever.com/shaman/abilities\" target=\"_blank\" rel=\"noopener\">Talents Forever: Shaman abilities by level</a></li>\n    <li><a href=\"https://allthings.how/wow-forever-shaman-abilities/\" target=\"_blank\" rel=\"noopener\">Allthings.how: every Shaman ability by level (Nov 8)</a></li>\n    <li><a href=\"https://classicwowforever.com/weapons/shaman/\" target=\"_blank\" rel=\"noopener\">Classic WoW Forever: Shaman weapons 1–60 (Nov 8)</a></li>\n    <li><a href=\"https://timesaver.gg/blog/wow-forever-enhancement-shaman-leveling-weapons\" target=\"_blank\" rel=\"noopener\">Timesaver.gg: Enhancement leveling two-handers (Nov 4)</a></li>\n    <li><a href=\"https://kami-labs.fr/en/wow-forever/wow-forever-chaman-quete-arme-niveau-30/\" target=\"_blank\" rel=\"noopener\">Kami Labs: the Shaman level-30 weapon chain</a></li>\n    <li><a href=\"https://www.method.gg/wow-forever/wow-forever-shaman-leveling-guide-and-talents\" target=\"_blank\" rel=\"noopener\">Method: Shaman leveling guide & talents (Nov 3)</a></li>\n    <li><a href=\"https://www.method.gg/wow-forever/the-best-weapons-in-wow-forever-from-levels-1-30\" target=\"_blank\" rel=\"noopener\">Method: best weapons from levels 1–30 (Nov 6)</a></li>\n    <li><a href=\"https://talentsforever.com/shaman/leveling\" target=\"_blank\" rel=\"noopener\">Talents Forever: Shaman leveling</a></li>\n    <li><a href=\"https://talentsforever.com/racials\" target=\"_blank\" rel=\"noopener\">Talents Forever: races, classes and racials</a></li>\n    <li><a href=\"https://talentsforever.com/popular\" target=\"_blank\" rel=\"noopener\">Talents Forever: most popular builds</a></li>\n    <li><a href=\"https://talentsforever.com/leveling\" target=\"_blank\" rel=\"noopener\">Talents Forever: leveling builds</a></li>\n    <li><a href=\"https://talentsforever.com/guides\" target=\"_blank\" rel=\"noopener\">Talents Forever: what changed since Classic</a></li>\n    <li><a href=\"https://hyjal.cc/racials\" target=\"_blank\" rel=\"noopener\">Hyjal: racial abilities</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/news/racial-and-class-tuning-new-features-and-options-massive-wow-forever-beta-development-notes-october-15th/\" target=\"_blank\" rel=\"noopener\">Icy Veins: Oct 15 beta development notes</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/news/your-favorite-race-was-just-changed-in-wow-forever/\" target=\"_blank\" rel=\"noopener\">Icy Veins: every race changed</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/choosing-your-main\" target=\"_blank\" rel=\"noopener\">Icy Veins: choosing your class</a></li>\n  </ul>\n  "
  }
 ]
};
