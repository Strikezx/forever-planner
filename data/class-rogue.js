/* WoW Forever Planner: Rogue guide. Class data last checked/updated Nov 26, 2026.
   Loads after data/classes.js and adds itself to window.FP_DATA.classes. */
window.FP_DATA.classes.rogue = {
 "key": "rogue",
 "name": "Rogue",
 "color": "#FFF468",
 "ink": "#8A7F1A",
 "roles": [
  "Melee"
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
   "new": false
  },
  {
   "race": "Skyborne (High Order)",
   "new": true
  },
  {
   "race": "Orc",
   "new": false
  },
  {
   "race": "Undead",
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
 "blurb": "Assassination gets a Venom finisher and Mutilate as its 31-point talent. Combat's Restless Blades lets finishers shorten Adrenaline Rush, Blade Flurry, Sprint, Evasion and Vanish. Subtlety expands bleed and Backstab play. Lock picking, Pick Pocket, Sap and Distract are unchanged.",
 "specs": [
  [
   "Assassination",
   "A new Venom finisher at 30 and Mutilate as the 31-point talent at 40 make it a real poison spec. Murder and Thousand Cuts were removed on Nov 2."
  ],
  [
   "Combat",
   "Restless Blades lets finishers shorten Adrenaline Rush, Blade Flurry, Sprint, Evasion and Vanish. Riposte at 20, Blade Flurry at 30."
  ],
  [
   "Subtlety",
   "Expands bleed and Backstab play, built around Stealth openers, with the new Death Mark as its 31-point talent. The most-planned leveling spec in the calculator."
  ]
 ],
 "general": "Lock picking, Pick Pocket, Sap and Distract are unchanged.",
 "lvl": [
  [
   "Subtlety",
   38.5
  ],
  [
   "Combat",
   31.8
  ],
  [
   "Assassination",
   29.7
  ]
 ],
 "first": [
  "Camouflage 5/5",
  "Opportunity 2/2",
  "Improved Ambush 3/3"
 ],
 "at60": "Sub 46% · Assn 29% · Combat 25%. Top build: Combat 18/32/0.",
 "builds": {},
 "spells": [
  [
   6,
   "Sinister Strike"
  ],
  [
   10,
   "Dual Wield, Slice and Dice, Sprint"
  ],
  [
   20,
   "Poisons"
  ],
  [
   22,
   "Vanish, Distract"
  ],
  [
   24,
   "Shank"
  ],
  [
   26,
   "Cheap Shot"
  ],
  [
   30,
   "Kidney Shot"
  ],
  [
   34,
   "Blind"
  ],
  [
   40,
   "Mount training first"
  ],
  [
   44,
   "Shank rank 2"
  ]
 ],
 "weapons": [
  [
   10,
   "Blade of Cunning",
   "class quest"
  ],
  [
   13,
   "Durgen's Crescent Axe",
   "Hall of Thanes"
  ],
  [
   15,
   "Meathook Slicer",
   "Ruins of Lordaeron"
  ],
  [
   17,
   "Cell Keeper's Claws or Butcher's Slicer",
   "Shadowfang Keep"
  ],
  [
   19,
   "Cruel Barb",
   "Deadmines"
  ],
  [
   23,
   "Meteor Shard",
   "Shadowfang Keep"
  ],
  [
   25,
   "Hamhock's Cleaver",
   "Stockade"
  ],
  [
   30,
   "Pronged Reaver or Bloody Brass Knuckles",
   "Razorfen Kraul / Scarlet Monastery"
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
     "Sinister Strike to 3–4 points, then Eviscerate"
    ],
    [
     10,
     17,
     "Buy Dual Wield and Slice and Dice first"
    ],
    [
     18,
     21,
     "Poised: full energy makes your opener cheaper"
    ],
    [
     24,
     60,
     "Shank every time it's up"
    ],
    [
     30,
     60,
     "Slice and Dice at 2 combo points"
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
     10,
     14,
     "Class quest chain · Blade of Cunning"
    ],
    [
     20,
     24,
     "Poison quest, Westfall (easier at 23–24)"
    ],
    [
     20,
     24,
     "The Horn of Xelthos, Shadowfang Keep"
    ],
    [
     28,
     32,
     "The Eye of Bhossca · Ruby-Adorned Blade"
    ]
   ]
  },
  {
   "type": "weapon",
   "label": "Weapon",
   "none": "Starter weapons"
  }
 ],
 "sections": [
  {
   "id": "rogue-guide",
   "label": "Levels 1–60",
   "h2": "Rogue leveling guide",
   "html": "\n  <p class=\"sdesc\">Condensed from <a href=\"https://mobalytics.gg/wow-forever/profile/donthecrown/classes/donthecrown-rogue-leveling\" target=\"_blank\" rel=\"noopener\">DonTheCrown's Mobalytics guide</a> (updated Nov 4), with poison, class quest and bad-pull tips from <a href=\"https://youtu.be/6Xli6yNb7Ew\" target=\"_blank\" rel=\"noopener\">We Ding Again's video</a>. Combat's damage leans on auto attacks, Sinister Strike, Eviscerate and the new Shank, and Energy regen keeps downtime low.</p>\n  <div class=\"guide\">\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-rotation-by-level\">\n      <summary><h3>Rotation by level <small>Combat</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">Lv 1+</span><p>Pull with two Throws. Sinister Strike twice, then Slice and Dice. Keep building with Sinister Strike, then finish with Eviscerate, or with Slice and Dice if the fight will run long or you're chaining pulls.</p></div>\n        <div class=\"step\"><span class=\"lv\">Lv 20</span><p>Riposte lights up after you parry. It costs 10 energy and is off the global cooldown. The Riposte SS macro folds it into Sinister Strike.</p></div>\n        <div class=\"step\"><span class=\"lv\">Lv 24</span><p>Shank costs 5 and returns 15 energy on a 10 sec cooldown. Press it whenever you have room for 10+ energy, and spend first so you don't cap. With Flash of Steel, leave room for 40+.</p></div>\n        <div class=\"step\"><span class=\"lv\">Lv 26</span><p>Open with Stealth, Cheap Shot, then Slice and Dice. Aggro mobs as you stealth so they run to you.</p></div>\n        <div class=\"step\"><span class=\"lv\">Lv 30</span><p>Blade Flurry plus Evasion (both 2 min with Endurance) handles 2–4 mobs. Build combo points on the toughest one for a big Eviscerate.</p></div>\n      </div>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-staying-alive\">\n      <summary><h3>Staying alive</h3></summary>\n      <ul>\n        <li>Evasion only dodges attacks from the front, so keep enemies in front of you.</li>\n        <li>Gouge gives you a window to bandage. With Crippling Poison, a Gouge lets you escape almost anything.</li>\n        <li>Vanish drops combat, but damage over time or area damage breaks Stealth. Faerie Fire blocks it too.</li>\n        <li>Early Stealth is slow. Mostly use it to sneak past enemies.</li>\n        <li>Sprint gets you out of trouble or just speeds up travel.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-gear-stats\">\n      <summary><h3>Gear &amp; stats</h3></summary>\n      <p>Aim for 5–8% hit early. Score gear with these weights, and let Stamina break close calls when you're solo.</p>\n      <div class=\"scroll\" style=\"width:max-content;max-width:100%\"><table class=\"wt\"><thead><tr><th>Stat</th><th>Weight</th></tr></thead><tbody>\n        <tr><td>Attack Power</td><td>1</td></tr>\n        <tr><td>Agility</td><td>1.8</td></tr>\n        <tr><td>Strength</td><td>1 (1.1 with Kings)</td></tr>\n        <tr><td>Hit chance, per 1%</td><td>18</td></tr>\n        <tr><td>Crit chance, per 1%</td><td>23</td></tr>\n      </tbody></table></div>\n      <p>Weapons: a slow main hand, since Sinister Strike uses weapon damage, and a faster off hand. In Deadmines, Cruel Barb goes in the main hand over Thief's Blade.</p>\n      <p>Poisons unlock at 20 through a class quest. Use Instant Poison on both weapons while leveling, and Deadly Poison in the off hand for dungeons. Thistle Tea gives 100 energy, so use it when you're near empty.</p>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-weapon-trainers\">\n      <summary><h3>Weapon trainers <small>Alliance</small></h3></summary>\n      <ul>\n        <li><b>Darnassus</b> <span class=\"mono\">(57.6, 46.6)</span>: bows, fist weapons</li>\n        <li><b>Stormwind</b> <span class=\"mono\">(63.8, 69)</span>: swords, crossbows</li>\n        <li><b>Ironforge</b> <span class=\"mono\">(61.6, 89.6)</span>: axes, maces, fist weapons, guns, crossbows (two trainers)</li>\n      </ul>\n      <p>Hack and Slash favours swords and axes, so Stormwind or Ironforge is worth the trip.</p>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-weapon-upgrades\">\n      <summary><h3>Weapon upgrades <small>one-hand</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">13</span><p>Durgen's Crescent Axe, Hall of Thanes</p></div>\n        <div class=\"step\"><span class=\"lv\">15</span><p>Meathook Slicer (dagger), Ruins of Lordaeron</p></div>\n        <div class=\"step\"><span class=\"lv\">17–18</span><p>Cell Keeper's Claws (fist) or Butcher's Slicer (sword), Shadowfang Keep</p></div>\n        <div class=\"step\"><span class=\"lv\">19</span><p>Cruel Barb (sword), Deadmines: main hand</p></div>\n        <div class=\"step\"><span class=\"lv\">23</span><p>Meteor Shard (dagger), Shadowfang Keep</p></div>\n        <div class=\"step\"><span class=\"lv\">25</span><p>Hamhock's Cleaver (axe), Stockade</p></div>\n        <div class=\"step\"><span class=\"lv\">30</span><p>Pronged Reaver (axe, Razorfen Kraul) or Bloody Brass Knuckles (fist, Scarlet Monastery)</p></div>\n      </div>\n      <p>Slow main hand, faster off hand. Hack and Slash favours swords and axes. From the <a href=\"https://www.method.gg/wow-forever/the-best-weapons-in-wow-forever-from-levels-1-30\" target=\"_blank\" rel=\"noopener\">Method weapon list</a>, which stops at 30 for now.</p>\n    </details>\n    <details class=\"gpanel\" data-key=\"rogue-guide-training-priorities\">\n      <summary><h3>Training priorities</h3></summary>\n      <ul>\n        <li><b>High:</b> 6 Sinister Strike · 10 Slice and Dice, Sprint · 20 poisons · 22 Vanish, Distract · 24 Shank · 26 Cheap Shot · 30 Kidney Shot · 34 Blind (full toolkit) · 44 Shank rank 2 (+20 energy)</li>\n        <li><b>Skippable when short on gold:</b> Gouge and Kick ranks only add damage.</li>\n        <li><b>At 40:</b> buy mount training and your mount first, then class skills.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-when-a-pull-goes-wrong\">\n      <summary><h3>When a pull goes wrong</h3></summary>\n      <ul>\n        <li>Evasion straight away: 50% dodge for 15 sec. With Endurance it's up every 2 min, so use it on any pull that looks like it'll hurt.</li>\n        <li>Blade Flurry if there are two of them, and Kick anything casting.</li>\n        <li>From 34, Blind the last one and bandage while it wanders off. You stay in combat in PvE, but the bandage still works.</li>\n        <li>Still going badly: Vanish (22) gets you out.</li>\n        <li>Keep a stack of Blinding Powder and Flash Powder.</li>\n        <li>Use Sprint between quests whenever it's up, until you have a mount.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-weapons-poisons\">\n      <summary><h3>Weapons &amp; poisons</h3></summary>\n      <ul>\n        <li>Drop the starting dagger as soon as you can. Sinister Strike uses weapon damage, so a slow weapon with a big top end hits much harder.</li>\n        <li>Axes work straight away. Swords and maces need a weapon trainer first.</li>\n        <li>The Hack and Slash talent now gives something for every weapon type, so a better mace doesn't need a respec.</li>\n        <li>Instant and Deadly Poison got twice the attack power scaling for launch. The Poison LR macro coats both weapons with one button.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-class-quests\">\n      <summary><h3>Class quests</h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">10</span><p>Class quest chain. The route depends on your start zone, but they all end on the dagger <b>Blade of Cunning</b>. It's better than anything you'll have, so it goes in the off hand once you have a sword.</p></div>\n        <div class=\"step\"><span class=\"lv\">20</span><p>Poison quest. <b>Alliance version is in Westfall:</b> Sap a level 23 and pick the lock on his chest. Train Pick Pocket and get 75 Lockpicking before you go. Consider waiting until 23–24: a level 23 elite is rough with no heals.</p></div>\n        <div class=\"step\"><span class=\"lv\">20</span><p>A letter signed \"C\" starts <b>The Horn of Xelthos</b>: solo into Shadowfang Keep, Pick Pocket two keys and steal the horn. SFK is in Silverpine, Horde country, so plan the trip.</p></div>\n        <div class=\"step\"><span class=\"lv\">~30</span><p>The chain continues with <b>The Eye of Bhossca</b> (solo, in Scarlet Monastery) and ends on the rogue-only sword <b>Ruby-Adorned Blade</b>. </p></div>\n      </div>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"rogue-guide-professions-legacy-points\">\n      <summary><h3>Professions &amp; Legacy Points</h3></summary>\n      <ul>\n        <li>Skin everything in your starting zone, then train Leatherworking in your first city. Craft Handstitched Leather Pants and Belt, Embossed Leather Cloak and Gloves, Light Leather Bracers, plus Light Leather Armor Kits.</li>\n        <li>Stock up on Camp Tents: up to 5% rested XP, once an hour.</li>\n        <li>First Aid is a must for bandages and healing potions. Cooking gives 5% XP food and Basic Campfires for camp buffs.</li>\n        <li>Mostly ignore Leatherworking until your 50s. Swapping it for Mining at 60 is an option.</li>\n        <li><b>Legacy Points:</b> put your first 5 into Thrill of Adventure, which restores 5% of max health per kill.</li>\n      </ul>\n    </details>\n\n    \n\n  </div>\n  "
  },
  {
   "id": "macros",
   "label": "Copy them exactly",
   "h2": "Rogue macros",
   "html": "\n  <p class=\"sdesc\">10 macros, written exactly as they go in the game's macro window. One wrong letter and a macro does nothing, so copy them with the button.</p>\n  <div class=\"guide\">\n    <details class=\"gpanel wide\" data-key=\"macros-how-to-add-one\">\n      <summary><h3>How to add one</h3></summary>\n      <ol class=\"howto\">\n        <li>Type <code>/macro</code>, open the tab with this character's name, and click New.</li>\n        <li>Type the <b>macro name</b> as shown (16 characters at most) and pick the red question mark icon, so the button shows the spell's own icon.</li>\n        <li>Copy the <b>macro text</b> in exactly, line breaks included. Spell names must match your spellbook letter for letter: capitals, spaces and apostrophes.</li>\n        <li>Drag the macro onto your action bar.</li>\n      </ol>\n      <ul class=\"mtips\">\n        <li><span class=\"ph\">Highlighted words</span> are placeholders: replace them with the exact name of your own item.</li>\n        <li><b>Ctrl</b> means hold Ctrl as you press the button. <b>MO</b> means mouseover: it casts on whatever is under your mouse, and on your target when nothing is.</li>\n        <li>Leave rank numbers off and the macro always casts your highest rank, so you never have to re-drag spells after training.</li>\n        <li>The level tag is when the spell becomes available. Make the macro then, or it will just show a question mark.</li>\n      </ul>\n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-fighting\">\n      <summary><h3>Fighting</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Riposte SS</b><span class=\"lvl\">Lv 22</span></div><button class=\"copy\" id=\"copy-m1\" data-for=\"m1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"m1\">#showtooltip Sinister Strike\n/startattack\n/cast Riposte\n/cast Sinister Strike</pre>\n        <p class=\"why\">Riposte when a parry lights it up, Sinister Strike otherwise. Riposte is off the global cooldown, so both can fire.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Opener</b><span class=\"lvl\">Lv 26</span></div><button class=\"copy\" id=\"copy-ro1\" data-for=\"ro1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro1\">#showtooltip\n/cast [stealth] Cheap Shot; Sinister Strike</pre>\n        <p class=\"why\">Cheap Shot from Stealth, Sinister Strike after. One key for the start of every pull.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Pick Cheap</b><span class=\"lvl\">Lv 26</span></div><button class=\"copy\" id=\"copy-m2\" data-for=\"m2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"m2\">#showtooltip Cheap Shot\n/cast Pick Pocket\n/cast Cheap Shot</pre>\n        <p class=\"why\">Picks pockets, then opens. A missed Pick Pocket pulls you out of Stealth. From DonTheCrown's guide.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Focus Kick</b><span class=\"lvl\">Lv 12</span></div><button class=\"copy\" id=\"copy-ro2\" data-for=\"ro2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro2\">#showtooltip Kick\n/cast [@focus,harm,nodead][] Kick</pre>\n        <p class=\"why\">Kicks your focus target, or your current target if no focus is set. Set a focus with /focus.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Feint Evasion</b><span class=\"lvl\">Lv 16</span></div><button class=\"copy\" id=\"copy-ro3\" data-for=\"ro3\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro3\">#showtooltip\n/cast [mod:ctrl] Evasion; Feint</pre>\n        <p class=\"why\">Feint to drop threat in groups. Hold Ctrl for Evasion.</p></div>\n        \n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-escape-control\">\n      <summary><h3>Escape & control</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Sap Blind</b><span class=\"lvl\">Lv 34</span></div><button class=\"copy\" id=\"copy-ro4\" data-for=\"ro4\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro4\">#showtooltip\n/cast [stealth] Sap; Blind</pre>\n        <p class=\"why\">Sap from Stealth, Blind otherwise. Blind needs Blinding Powder. Before 34, it only Saps.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Vanish</b><span class=\"lvl\">Lv 22</span></div><button class=\"copy\" id=\"copy-ro5\" data-for=\"ro5\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro5\">#showtooltip Vanish\n/stopattack\n/cast Vanish</pre>\n        <p class=\"why\">Stops your auto attack first so you don't swing straight back out of Stealth.</p></div>\n        \n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-poisons\">\n      <summary><h3>Poisons</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Poison MH</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-ro6\" data-for=\"ro6\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro6\">#showtooltip\n/use <span class=\"ph\">Instant Poison</span>\n/use 16\n/click StaticPopup1Button1</pre>\n        <p class=\"why\">Coats your main hand (slot 16) and clicks Yes on the replace prompt.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Poison OH</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-ro7\" data-for=\"ro7\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro7\">#showtooltip\n/use <span class=\"ph\">Instant Poison</span>\n/use 17\n/click StaticPopup1Button1</pre>\n        <p class=\"why\">The same for your off hand (slot 17).</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Poison LR</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-ro8\" data-for=\"ro8\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"ro8\">#showtooltip\n/use <span class=\"ph\">Instant Poison</span>\n/use [btn:2] 17; 16\n/click StaticPopup1Button1</pre>\n        <p class=\"why\">One button for both: left-click coats the main hand, right-click the off hand. It works the same way as the two above.</p></div>\n        <p class=\"why\">Poisons come in ranks with their own item names, such as <b>Instant Poison II</b>. Type the exact name of the poison in your bags; a different rank won't be found.</p>\n    </details>\n    <div class=\"gpanel wide\">\n      <p class=\"why\">Built from the guides on this page and the Forever macro lists on <a href=\"https://rankedboost.com/world-of-warcraft/forever/macros/\" target=\"_blank\" rel=\"noopener\">RankedBoost</a> (Nov 7) and <a href=\"https://kami-labs.fr/en/wow-forever/macros-wow-forever-9-classes/\" target=\"_blank\" rel=\"noopener\">Kami Labs</a>, checked against the spells those guides confirm exist in Forever. Ideas using removed spells, such as Tiger's Fury, were left out. Syntax follows the <a href=\"https://warcraft.wiki.gg/wiki/Macro_conditionals\" target=\"_blank\" rel=\"noopener\">macro conditionals reference</a>.</p>\n    </div>\n  </div>\n  "
  },
  {
   "id": "notes",
   "label": "Read before you commit",
   "h2": "Caveats &amp; sources",
   "html": "\n  <div class=\"notes\">\n<div class=\"note\"><h3>Beta numbers, live game</h3><p>All numbers come from the final beta build (70425). The game launched Nov 4, so check anything important in game. Blizzard can still retune live.</p></div>\n<div class=\"note\"><h3>Pre-launch talent shuffle</h3><p>We Ding Again says Blizzard moved many rogue talents two days before launch, so builds saved before then may be out of date. DonTheCrown's guide was updated Nov 4, launch day.</p></div>\n<div class=\"note\"><h3>Popularity isn't power</h3><p>Spec shares count what people plan in a calculator. Icy Veins also advises picking a playstyle you'll enjoy rather than chasing the strongest class, since tuning keeps shifting.</p></div>\n  </div>\n  <h3 style=\"margin:28px 0 12px\">Sources</h3>\n  <ul class=\"sources\">\n    <li><a href=\"https://mobalytics.gg/wow-forever/profile/donthecrown/classes/donthecrown-rogue-leveling\" target=\"_blank\" rel=\"noopener\">DonTheCrown: Rogue Leveling, Everything You Need to Know (Mobalytics, Nov 4)</a></li>\n    <li><a href=\"https://youtu.be/6Xli6yNb7Ew\" target=\"_blank\" rel=\"noopener\">We Ding Again: The Only Rogue Leveling Build You Need (WoW Forever 1-60), YouTube</a></li>\n    <li><a href=\"https://conquestcapped.com/guides/wow-forever/wow-forever-rogue-weapon-quest/\" target=\"_blank\" rel=\"noopener\">Conquest Capped: Rogue weapon quest (Horn of Xelthos, Eye of Bhossca)</a></li>\n    <li><a href=\"https://warcraft.wiki.gg/wiki/Rogue_abilities_(Forever)\" target=\"_blank\" rel=\"noopener\">Warcraft Wiki: Rogue abilities and talent ranks (Forever)</a></li>\n    <li><a href=\"https://www.method.gg/wow-forever/the-best-weapons-in-wow-forever-from-levels-1-30\" target=\"_blank\" rel=\"noopener\">Method: best weapons from levels 1–30 (Nov 6)</a></li>\n    <li><a href=\"https://talentsforever.com/racials\" target=\"_blank\" rel=\"noopener\">Talents Forever: races, classes and racials</a></li>\n    <li><a href=\"https://talentsforever.com/popular\" target=\"_blank\" rel=\"noopener\">Talents Forever: most popular builds</a></li>\n    <li><a href=\"https://talentsforever.com/leveling\" target=\"_blank\" rel=\"noopener\">Talents Forever: leveling builds</a></li>\n    <li><a href=\"https://talentsforever.com/guides\" target=\"_blank\" rel=\"noopener\">Talents Forever: what changed since Classic</a></li>\n    <li><a href=\"https://hyjal.cc/racials\" target=\"_blank\" rel=\"noopener\">Hyjal: racial abilities</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/news/racial-and-class-tuning-new-features-and-options-massive-wow-forever-beta-development-notes-october-15th/\" target=\"_blank\" rel=\"noopener\">Icy Veins: Oct 15 beta development notes</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/news/your-favorite-race-was-just-changed-in-wow-forever/\" target=\"_blank\" rel=\"noopener\">Icy Veins: every race changed</a></li>\n  </ul>\n  "
  }
 ]
};
