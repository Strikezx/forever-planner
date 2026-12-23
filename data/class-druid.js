/* WoW Forever Planner: Druid guide. Class data last checked/updated Nov 26, 2026.
   Loads after data/classes.js and adds itself to window.FP_DATA.classes. */
window.FP_DATA.classes.druid = {
 "key": "druid",
 "name": "Druid",
 "color": "#FF7C0A",
 "ink": "#B35300",
 "roles": [
  "Tank",
  "Healer",
  "Melee",
  "Ranged"
 ],
 "races": [
  {
   "race": "Night Elf",
   "new": false
  },
  {
   "race": "Skyborne (High Order)",
   "new": true
  },
  {
   "race": "Tauren",
   "new": false
  },
  {
   "race": "Skyborne (Windshaper)",
   "new": true
  }
 ],
 "blurb": "Balance gets Eclipse, which links Wrath and Starfire (Improved Wrath and Improved Moonfire were renamed Starlight Wrath and Moon and Stars on Nov 25), and Starfire gained about 40% base damage before launch. Feral lost Berserk and Tiger's Fury; Primal Bite is the new Bear talent at 40, and form attacks now use your weapon's DPS. Restoration gets Wild Growth. Druids can now revive outside combat. Skyborne Druids have their own bear, cat and travel form models.",
 "specs": [
  [
   "Balance",
   "Eclipse links Wrath and Starfire, and Starfire gained about 40% base damage before launch."
  ],
  [
   "Feral",
   "Berserk and Tiger's Fury are gone; Primal Bite is the new Bear talent at 40, and form attacks use your weapon's DPS."
  ],
  [
   "Restoration",
   "Gets Wild Growth at 40, doubled in healing by the Nov 13 hotfix, and Nature's Swiftness now makes it instant."
  ]
 ],
 "general": "Druids can now revive outside combat, and Skyborne Druids have their own bear, cat and travel forms.",
 "lvl": [
  [
   "Feral",
   45.4
  ],
  [
   "Balance",
   32.5
  ],
  [
   "Restoration",
   22.2
  ]
 ],
 "first": [
  "Ferocity 5/5",
  "Heart of the Wild 5/5"
 ],
 "at60": "Feral 46% · Resto 29% · Balance 25%. Top build: Restoration 11/5/35.",
 "builds": {},
 "spells": [],
 "weapons": [
  [
   15,
   "Segmented Spider Leg",
   "Ruins of Lordaeron"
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
   29,
   "Manual Crowd Pummeler",
   "Gnomeregan"
  ],
  [
   31,
   "Loksey's Training Stick",
   "Scarlet Monastery"
  ],
  [
   39,
   "Mograine's Might",
   "Scarlet Monastery"
  ],
  [
   42,
   "Grimlok's Charge",
   "Uldaman"
  ],
  [
   50,
   "Princess Theradras' Scepter",
   "Maraudon"
  ],
  [
   58,
   "Legionite Glaive",
   "crafted by Blacksmiths"
  ]
 ],
 "now": [
  {
   "type": "steps",
   "label": "Forms & quests",
   "none": "No form quest right now",
   "items": [
    [
     1,
     9,
     "Levels 1–9 are slow · Bear arrives at 10"
    ],
    [
     10,
     13,
     "Bear Form quest · do it right away"
    ],
    [
     10,
     13,
     "Teleport: Moonglade"
    ],
    [
     14,
     19,
     "Lessons Anew, Moonglade · Cure Poison"
    ],
    [
     20,
     24,
     "Cat Form quest · go straight for it"
    ]
   ]
  },
  {
   "type": "steps",
   "label": "How to play",
   "items": [
    [
     10,
     60,
     "Bear: Enrage, then Maul or Swipe on 3+"
    ],
    [
     20,
     60,
     "Cat: Rake, Claw, Rip; Bite to finish"
    ],
    [
     10,
     60,
     "Faerie Fire is free in form"
    ],
    [
     10,
     60,
     "Heal in one burst, then shift back"
    ]
   ]
  },
  {
   "type": "weapon",
   "label": "Weapon",
   "none": "Starter weapon"
  }
 ],
 "sections": [
  {
   "id": "druid-builds",
   "label": "Levels 1–60",
   "h2": "Druid leveling guide",
   "html": "\n  <p class=\"sdesc\">Condensed from WoW Campfire's video <a href=\"https://youtu.be/lKp7eef8dlw\" target=\"_blank\" rel=\"noopener\">Levelling a Druid in WoW Forever? Watch this first</a>, checked against the launch talent tree. Druid changed a lot right before launch, so guides that mention Berserk or Tiger's Fury are out of date. If a tooltip in game disagrees, trust the tooltip.</p>\n  <div class=\"guide\">\n\n    <details class=\"gpanel\" data-key=\"druid-builds-how-forms-work-now\">\n      <summary><h3>How forms work now</h3></summary>\n      <ul>\n        <li>Bear and Cat auto attacks use your weapon's DPS at a fixed speed, so weapon DPS is the only weapon number to compare.</li>\n        <li>Weightstones, enchants and potions all work in form. You can open doors and use objects in form too.</li>\n        <li>Bear is for groups. Cat is for spread-out or ranged mobs; it has no real AoE, so never take a pack in Cat.</li>\n        <li>Levels 1–9 are slow. It picks up once Bear arrives at 10.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"druid-builds-rotation\" open>\n      <summary><h3>Rotation <small>Feral</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">Bear</span><p>Enrage, then Maul on one or two mobs, Swipe on three or more.</p></div>\n        <div class=\"step\"><span class=\"lv\">Cat</span><p>Keep Rake up, build with Claw, finish with Rip on anything that will live long enough. Use Ferocious Bite on something nearly dead.</p></div>\n        <div class=\"step\"><span class=\"lv\">Both</span><p>Faerie Fire is free in form, so keep using it. Keep Thorns up; early on it's a big share of your damage, more so against several mobs.</p></div>\n        <div class=\"step\"><span class=\"lv\">Heal</span><p>Spending mana pauses regen for 5 sec, so do all your healing in one burst, then shift back.</p></div>\n      </div>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"druid-builds-form-quests\">\n      <summary><h3>Form quests</h3></summary>\n      <ul>\n        <li><b>10, Bear:</b> do it right away; it's your biggest early power spike. Skyborne get <b>The Great Ursera Spirit</b>.</li>\n        <li><b>14:</b> Lessons Anew in Moonglade gives Cure Poison.</li>\n        <li><b>20, Cat:</b> go straight for it. Skyborne get <b>The Great Windborne Cat Spirit</b>.</li>\n        <li><b>Later:</b> Aquatic Form, also by quest.</li>\n        <li>Most run through Dendrite Starblaze in Moonglade, so Teleport: Moonglade (10) keeps them quick.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"druid-builds-weapon-upgrades\">\n      <summary><h3>Weapon upgrades <small>DPS first, by a lot</small></h3></summary>\n      <div class=\"steps\">\n        <div class=\"step\"><span class=\"lv\">15</span><p>Segmented Spider Leg, Ruins of Lordaeron</p></div>\n        <div class=\"step\"><span class=\"lv\">18</span><p>Smite's Mighty Hammer, Deadmines</p></div>\n        <div class=\"step\"><span class=\"lv\">23</span><p>Graverobber's Shovel, Stockade</p></div>\n        <div class=\"step\"><span class=\"lv\">29</span><p>Manual Crowd Pummeler, Gnomeregan: 29 DPS, +16 Strength. Heavehammer, from a Wetlands Excavation Site quest, is nearly as good.</p></div>\n        <div class=\"step\"><span class=\"lv\">31</span><p>Loksey's Training Stick, Scarlet Monastery</p></div>\n        <div class=\"step\"><span class=\"lv\">39</span><p>Mograine's Might, Scarlet Monastery: a huge jump</p></div>\n        <div class=\"step\"><span class=\"lv\">42</span><p>Grimlok's Charge, Uldaman. It's a polearm, so train polearms first.</p></div>\n        <div class=\"step\"><span class=\"lv\">~50</span><p>Princess Theradras' Scepter, Maraudon</p></div>\n        <div class=\"step\"><span class=\"lv\">58</span><p>Legionite Glaive, crafted by Blacksmiths</p></div>\n      </div>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"druid-builds-armor-stats\">\n      <summary><h3>Armor stats</h3></summary>\n      <p>Agility first, then Stamina, then Spirit. Spirit matters more after 30, when you heal more between fights. Wear leather, but take cloth when its stats are much better, since forms add plenty of armor.</p>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"druid-builds-dungeons-balance\">\n      <summary><h3>Dungeons &amp; Balance</h3></summary>\n      <ul>\n        <li>A Feral Druid can tank leveling dungeons in Bear. Bear threat was raised to 115% just before launch.</li>\n        <li>Growl to taunt, Swipe on groups, Primal Bite whenever it's up.</li>\n        <li>Before a big pull, put Regrowth and Rejuvenation on yourself, then Demoralizing Roar once you're in.</li>\n        <li>Rebirth at 20 brings someone back mid-fight.</li>\n        <li>Balance is a real option at range: Starfire got about 40% more base damage, and Wrath speeds up your next Starfire through Eclipse. Moonkin Form comes at 40.</li>\n      </ul>\n    </details>\n\n    <details class=\"gpanel\" data-key=\"druid-builds-common-mistakes\">\n      <summary><h3>Common mistakes</h3></summary>\n      <ul>\n        <li>Putting off the Bear Form quest.</li>\n        <li>Skipping weapon upgrades. If your damage feels bad, that's usually why.</li>\n        <li>Fighting groups in Cat Form.</li>\n        <li>Using Rip on something that's about to die.</li>\n        <li>Letting Thorns or Mark of the Wild drop.</li>\n      </ul>\n    </details>\n\n    </div>\n  "
  },
  {
   "id": "macros",
   "label": "Copy them exactly",
   "h2": "Druid macros",
   "html": "\n  <p class=\"sdesc\">12 macros, written exactly as they go in the game's macro window. One wrong letter and a macro does nothing, so copy them with the button.</p>\n  <div class=\"guide\">\n    <details class=\"gpanel wide\" data-key=\"macros-how-to-add-one\">\n      <summary><h3>How to add one</h3></summary>\n      <ol class=\"howto\">\n        <li>Type <code>/macro</code>, open the tab with this character's name, and click New.</li>\n        <li>Type the <b>macro name</b> as shown (16 characters at most) and pick the red question mark icon, so the button shows the spell's own icon.</li>\n        <li>Copy the <b>macro text</b> in exactly, line breaks included. Spell names must match your spellbook letter for letter: capitals, spaces and apostrophes.</li>\n        <li>Drag the macro onto your action bar.</li>\n      </ol>\n      <ul class=\"mtips\">\n        <li><span class=\"ph\">Highlighted words</span> are placeholders: replace them with the exact name of your own item.</li>\n        <li><b>Ctrl</b> means hold Ctrl as you press the button. <b>MO</b> means mouseover: it casts on whatever is under your mouse, and on your target when nothing is.</li>\n        <li>Leave rank numbers off and the macro always casts your highest rank, so you never have to re-drag spells after training.</li>\n        <li>The level tag is when the spell becomes available. Make the macro then, or it will just show a question mark.</li>\n      </ul>\n    </details>\n    <details class=\"gpanel wide macset\" data-key=\"macros-weapon-swaps\">\n      <summary><h3>Weapon swaps</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Cat-Weapon Swap</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-rc1\" data-for=\"rc1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"rc1\">#showtooltip Cat Form\n/cast [noform:3] Cat Form\n/equip <span class=\"ph\">damage weapon</span></pre>\n        <p class=\"why\">Shifts to Cat and equips your feral weapon.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Caster Swap</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-rc2\" data-for=\"rc2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"rc2\">/cancelform\n/equip <span class=\"ph\">Your Healing Weapon</span></pre>\n        <p class=\"why\">Leaves Cat and puts the healing weapon back on.</p></div>\n        <div class=\"macnote\"><b>Two words to change before Cat-Weapon Swap works</b><ul>\n<li><b>damage weapon</b>: type your weapon's exact name, spaces and apostrophes included, e.g. <code>/equip Smite's Mighty Hammer</code>. Left as is, you shift to Cat but nothing gets equipped.</li>\n<li><b>noform:3</b>: forms are numbered Bear, Aquatic, Cat, Travel, skipping any you haven't learned. Cat is 3 only once you have Aquatic Form; before that it's 2, so use <code>[noform:2]</code>. To check, go Cat and type <code>/run print(GetShapeshiftForm())</code>.</li>\n</ul></div>\n<ul class=\"mtips\">\n<li>Wait for the global cooldown before pressing a swap. Shift straight after an instant like Moonfire and the weapon won't swap.</li>\n<li>Try binding the swaps to Shift + scroll wheel, and keep both weapons on your bar to see which is equipped (MMARKERS' tip).</li>\n</ul>\n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-healing-between-weaves\">\n      <summary><h3>Healing</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Regrowth MO</b><span class=\"lvl\">Lv 12</span></div><button class=\"copy\" id=\"copy-dr1\" data-for=\"dr1\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr1\">#showtooltip Regrowth\n/cancelform\n/cast [@mouseover,help,nodead][help,nodead][@player] Regrowth</pre>\n        <p class=\"why\">Leaves any form and heals whoever is under your mouse, then your friendly target, then you.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Rejuv MO</b><span class=\"lvl\">Lv 4</span></div><button class=\"copy\" id=\"copy-dr2\" data-for=\"dr2\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr2\">#showtooltip Rejuvenation\n/cancelform\n/cast [@mouseover,help,nodead][help,nodead][@player] Rejuvenation</pre>\n        <p class=\"why\">Same, for Rejuvenation.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Swiftmend MO</b><span class=\"lvl\">Talent</span></div><button class=\"copy\" id=\"copy-dr3\" data-for=\"dr3\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr3\">#showtooltip Swiftmend\n/cancelform\n/cast [@mouseover,help,nodead][help,nodead][@player] Swiftmend</pre>\n        <p class=\"why\">Your emergency heal when you pop out of Cat. Only if you take the Swiftmend talent.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Rebirth MO</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-dr4\" data-for=\"dr4\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr4\">#showtooltip Rebirth\n/cancelform\n/cast [@mouseover,help,dead][help,dead] Rebirth</pre>\n        <p class=\"why\">Combat res on the dead player under your mouse, or your target.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Innervate</b><span class=\"lvl\">Lv 40</span></div><button class=\"copy\" id=\"copy-dr5\" data-for=\"dr5\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr5\">#showtooltip Innervate\n/cast [@mouseover,help,nodead][@player] Innervate</pre>\n        <p class=\"why\">On the healer under your mouse, otherwise on you.</p></div>\n        \n    </details>\n    <details class=\"gpanel macset\" data-key=\"macros-bear\">\n      <summary><h3>Bear</h3></summary>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Bite + Maul</b><span class=\"lvl\">Lv 40</span></div><button class=\"copy\" id=\"copy-dr6\" data-for=\"dr6\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr6\">#showtooltip Primal Bite\n/startattack\n/cast Maul\n/cast Primal Bite</pre>\n        <p class=\"why\">Queues Maul on your next swing and fires Primal Bite. Maul is off the global cooldown, so both go out.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Growl MO</b><span class=\"lvl\">Lv 10</span></div><button class=\"copy\" id=\"copy-dr7\" data-for=\"dr7\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr7\">#showtooltip Growl\n/cast [@mouseover,harm,nodead][] Growl</pre>\n        <p class=\"why\">Taunts the mob under your mouse without losing your target.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Charge Bash</b><span class=\"lvl\">Lv 20</span></div><button class=\"copy\" id=\"copy-dr8\" data-for=\"dr8\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr8\">#showtooltip\n/cast Feral Charge\n/cast Bash</pre>\n        <p class=\"why\">Feral Charge from range, Bash up close. Both interrupt casters.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Bear Stay</b><span class=\"lvl\">Lv 10</span></div><button class=\"copy\" id=\"copy-dr9\" data-for=\"dr9\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr9\">#showtooltip\n/cast !Bear Form</pre>\n        <p class=\"why\">The ! means pressing it again won't drop you out of Bear. At 40, change it to !Dire Bear Form.</p></div>\n        <div class=\"mac\"><div class=\"macrohead\"><div class=\"mname\"><span class=\"label\">Macro name</span><b>Travel Stay</b><span class=\"lvl\">Lv 30</span></div><button class=\"copy\" id=\"copy-dr10\" data-for=\"dr10\">Copy</button></div>\n        <span class=\"label\">Macro text</span>\n        <pre class=\"macro\" id=\"dr10\">#showtooltip\n/cast !Travel Form</pre>\n        <p class=\"why\">Same idea for Travel Form, so a double press doesn't dismount you.</p></div>\n        \n    </details>\n    <div class=\"gpanel wide\">\n      <p class=\"why\">Built from the guides on this page and the Forever macro lists on <a href=\"https://rankedboost.com/world-of-warcraft/forever/macros/\" target=\"_blank\" rel=\"noopener\">RankedBoost</a> (Nov 7) and <a href=\"https://kami-labs.fr/en/wow-forever/macros-wow-forever-9-classes/\" target=\"_blank\" rel=\"noopener\">Kami Labs</a>, checked against the spells those guides confirm exist in Forever. Ideas using removed spells, such as Tiger's Fury, were left out. Syntax follows the <a href=\"https://warcraft.wiki.gg/wiki/Macro_conditionals\" target=\"_blank\" rel=\"noopener\">macro conditionals reference</a>.</p>\n    </div>\n  </div>\n  "
  },
  {
   "id": "notes",
   "label": "Read before you commit",
   "h2": "Caveats &amp; sources",
   "html": "\n  <div class=\"notes\">\n<div class=\"note\"><h3>Beta numbers, live game</h3><p>All numbers come from the final beta build (70425). The game launched Nov 4, so check anything important in game. Blizzard can still retune live.</p></div>\n<div class=\"note\"><h3>Popularity isn't power</h3><p>Spec shares count what people plan in a calculator. Icy Veins also advises picking a playstyle you'll enjoy rather than chasing the strongest class, since tuning keeps shifting.</p></div>\n<div class=\"note\"><h3>Druid changed right before launch</h3><p>Berserk and Tiger's Fury were removed and Primal Bite took Berserk's place. The Feral spec split and first points in the class card come from beta calculator counts, before those changes.</p></div>\n  </div>\n  <h3 style=\"margin:28px 0 12px\">Sources</h3>\n  <ul class=\"sources\">\n    <li><a href=\"https://youtu.be/lKp7eef8dlw\" target=\"_blank\" rel=\"noopener\">WoW Campfire: Levelling a Druid in WoW Forever? Watch this first (YouTube)</a></li>\n    <li><a href=\"https://www.youtube.com/watch?v=lyyCkSBLMb0\" target=\"_blank\" rel=\"noopener\">MMARKERS: Best Hybrid Druid Leveling Build | Warcraft Forever (YouTube, 12 Nov 2026)</a></li>\n    <li><a href=\"https://www.youtube.com/watch?v=_ZJ_nhUrtHY\" target=\"_blank\" rel=\"noopener\">MMARKERS: Resto/Feral Cat Weaving: The Hybrid Leveling Build | Warcraft Forever (YouTube, 6 Nov 2026)</a></li>\n    <li><a href=\"https://talentsforever.com/racials\" target=\"_blank\" rel=\"noopener\">Talents Forever: races, classes and racials</a></li>\n    <li><a href=\"https://talentsforever.com/popular\" target=\"_blank\" rel=\"noopener\">Talents Forever: most popular builds</a></li>\n    <li><a href=\"https://talentsforever.com/leveling\" target=\"_blank\" rel=\"noopener\">Talents Forever: leveling builds</a></li>\n    <li><a href=\"https://talentsforever.com/guides\" target=\"_blank\" rel=\"noopener\">Talents Forever: what changed since Classic</a></li>\n    <li><a href=\"https://hyjal.cc/racials\" target=\"_blank\" rel=\"noopener\">Hyjal: racial abilities</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/skyborne\" target=\"_blank\" rel=\"noopener\">Icy Veins: the Skyborne</a></li>\n    <li><a href=\"https://www.icy-veins.com/wow-forever/news/racial-and-class-tuning-new-features-and-options-massive-wow-forever-beta-development-notes-october-15th/\" target=\"_blank\" rel=\"noopener\">Icy Veins: Oct 15 beta development notes</a></li>\n  </ul>\n  "
  }
 ]
};
