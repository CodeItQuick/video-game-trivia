"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const easyQuestions = [
    {
        question: 'What’s the max team size in a standard Dota 2 match?',
        a: '4',
        b: '6',
        c: '5',
        d: '3',
        mmr: 50,
        tags: ["fundamentals", "basics", "game-rules"]
    },
    {
        question: 'What is the main objective needed to win the game?',
        a: 'Capture all outposts',
        b: 'Get the most kills',
        c: 'Destroy the enemy Ancient',
        d: 'Destroy the enemy Roshan',
        mmr: 50,
        tags: ["fundamentals", "objectives", "basics"]
    },
    {
        question: 'How many lanes are there on the default Dota 2 map?',
        a: '2',
        b: '4',
        c: '3',
        d: '5',
        mmr: 60,
        tags: ["fundamentals", "map-layout", "basics"]
    },
    {
        question: 'Which role most commonly buys wards and detection early?',
        a: 'Mid',
        b: 'Carry',
        c: 'Support',
        d: 'Offlaner',
        mmr: 70,
        tags: ["roles", "support", "vision"]
    },
    {
        question: 'Which of these is a “creep” type that spawns every wave?',
        a: 'Roshan',
        b: 'Courier',
        c: 'Lane creeps',
        d: 'Neutral ancients',
        mmr: 60,
        tags: ["fundamentals", "terminology", "creeps"]
    },
    {
        question: 'What item lets you teleport to friendly buildings?',
        a: 'Smoke of Deceit',
        b: 'Observer Ward',
        c: 'Town Portal Scroll',
        d: 'Tango',
        mmr: 70,
        tags: ["items", "mobility", "fundamentals"]
    },
    {
        question: 'What do you get for last-hitting enemy creeps?',
        a: 'Free vision',
        b: 'Mana regeneration',
        c: 'Gold',
        d: 'Bonus movement speed',
        mmr: 75,
        tags: ["farming", "economy", "fundamentals"]
    },
    {
        question: 'What is the small flying unit that delivers items called?',
        a: 'Sentry',
        b: 'Neutral',
        c: 'Courier',
        d: 'Illusion',
        mmr: 60,
        tags: ["terminology", "mechanics", "items"]
    },
    {
        question: 'Which rune type gives extra gold to the whole team when picked up?',
        a: 'Haste',
        b: 'Double Damage',
        c: 'Bounty',
        d: 'Illusion',
        mmr: 80,
        tags: ["runes", "economy", "power-ups"]
    },
    {
        question: 'Which stat is shown in green on the HUD?',
        a: 'Mana',
        b: 'Experience',
        c: 'Health',
        d: 'Armor',
        mmr: 65,
        tags: ["fundamentals", "ui", "basics"]
    },
    {
        question: 'What structure attacks enemy creeps and heroes and is the main defense of lanes?',
        a: 'Barracks',
        b: 'Outpost',
        c: 'Tower',
        d: 'Shrine',
        mmr: 55,
        tags: ["fundamentals", "objectives", "structures"]
    },
    {
        question: 'What item provides True Sight to reveal invisible units in an area?',
        a: 'Smoke of Deceit',
        b: 'Observer Ward',
        c: 'Sentry Ward',
        d: 'Clarity',
        mmr: 85,
        tags: ["items", "vision", "counter-play"]
    },
    {
        question: 'What happens when you deny one of your own creeps?',
        a: 'You gain full gold for it',
        b: 'The enemy gains full gold for it',
        c: 'The enemy gets less experience than if they last-hit it',
        d: 'The creep respawns immediately',
        mmr: 95,
        tags: ["laning", "mechanics", "lane-control"]
    },
    {
        question: 'What is it called when a hero becomes unseen but can still be detected?',
        a: 'Phased',
        b: 'Ethereal',
        c: 'Invisible',
        d: 'Silenced',
        mmr: 70,
        tags: ["terminology", "mechanics", "stealth"]
    },
    {
        question: 'What’s the name of the building that spawns lane creeps?',
        a: 'Outpost',
        b: 'Barracks',
        c: 'Ancient',
        d: 'Fountain',
        mmr: 75,
        tags: ["structures", "objectives", "fundamentals"]
    },
    {
        question: 'Which role usually farms the most gold to become strongest late game?',
        a: 'Hard Support',
        b: 'Offlaner',
        c: 'Carry',
        d: 'Roamer',
        mmr: 65,
        tags: ["roles", "carry", "fundamentals"]
    },
    {
        question: 'What is the name of the area where heroes heal quickly and respawn?',
        a: 'Jungle',
        b: 'Roshan Pit',
        c: 'Fountain',
        d: 'River',
        mmr: 55,
        tags: ["map-layout", "fundamentals", "structures"]
    },
    {
        question: 'Which consumable is commonly used to heal HP over time early game?',
        a: 'Clarity',
        b: 'Smoke of Deceit',
        c: 'Tango',
        d: 'Dust of Appearance',
        mmr: 70,
        tags: ["items", "healing", "early-game"]
    },
    {
        question: 'What is the term for killing an enemy hero repeatedly without dying much yourself?',
        a: 'Denying',
        b: 'Stacking',
        c: 'Snowballing',
        d: 'Pulling',
        mmr: 90,
        tags: ["terminology", "strategy", "momentum"]
    },
    {
        question: 'What is the name of the item that makes you briefly invisible and increases move speed?',
        a: 'Black King Bar',
        b: 'Blink Dagger',
        c: 'Shadow Blade',
        d: 'Force Staff',
        mmr: 85,
        tags: ["items", "stealth", "mobility"]
    },
    {
        question: "What's the name of the big neutral monsters that are tougher and give more gold/XP than normal neutrals?",
        a: 'Lane creeps',
        b: 'Catapults',
        c: 'Ancients',
        d: 'Wards',
        mmr: 85,
        tags: ["terminology", "creeps", "farming"]
    },
    {
        question: 'What\'s the main reason you "pull" a neutral camp as a support?',
        a: 'To make your lane push faster',
        b: 'To give the enemy more gold',
        c: 'To help reset lane equilibrium closer to your tower',
        d: 'To make creeps ignore heroes',
        mmr: 110,
        tags: ["support", "lane-control", "mechanics"]
    },
    {
        question: 'What does "creep equilibrium" mean?',
        a: 'How fast heroes run in lane',
        b: 'The number of wards on the map',
        c: 'Where the creep wave meets and stays most of the time',
        d: 'The amount of damage towers do',
        mmr: 105,
        tags: ["laning", "lane-control", "terminology"]
    },
    {
        question: 'Why do players "deny" their own creeps?',
        a: 'To give the enemy bonus XP',
        b: 'To increase your tower damage',
        c: 'To reduce enemy XP and control the lane',
        d: 'To instantly heal the denied creep',
        mmr: 100,
        tags: ["laning", "mechanics", "lane-control"]
    },
    {
        question: 'When is a good time to use creep aggro on purpose?',
        a: 'Only after minute 10',
        b: 'When you want to lose HP quickly',
        c: 'When you want to drag enemy creeps toward you to farm safer',
        d: 'When you want neutrals to chase you',
        mmr: 120,
        tags: ["laning", "mechanics", "advanced"]
    },
    {
        question: 'What happens if you keep auto-attacking the creep wave a lot?',
        a: 'The wave always freezes at your tower',
        b: 'Your tower becomes stronger',
        c: 'The lane usually pushes forward toward the enemy',
        d: 'You gain extra denies automatically',
        mmr: 95,
        tags: ["laning", "lane-control", "wave-management"]
    },
    {
        question: `What's the simplest way to "secure" a ranged creep last hit?`,
        a: 'Ignore it and hit melee creeps',
        b: 'Use a TP scroll',
        c: 'Use a spell or a strong attack at the right time',
        d: 'Stand behind your tower',
        mmr: 110,
        tags: ["farming", "laning", "mechanics"]
    },
    {
        question: 'Why is the ranged creep important in lane?',
        a: 'It gives no gold',
        b: 'It heals nearby heroes',
        c: 'It\'s worth a lot of XP and can affect lane control',
        d: 'It makes your hero invisible',
        mmr: 115,
        tags: ["laning", "economy", "lane-control"]
    },
    {
        question: 'What is the point of "harassing" the enemy in lane?',
        a: 'To make your creeps die faster',
        b: 'To give them free regen',
        c: 'To pressure them so they miss last hits or have to use regen',
        d: 'To make neutral camps stronger',
        mmr: 105,
        tags: ["laning", "pressure", "strategy"]
    },
    {
        question: 'What does it usually mean to "trade" in lane?',
        a: 'Selling your items',
        b: 'Swapping heroes with your teammate',
        c: 'Exchanging hits/spells with the enemy to gain an advantage',
        d: 'Dropping gold on the ground',
        mmr: 115,
        tags: ["laning", "trading", "decision-making"]
    },
    {
        question: 'Why do supports often "stack" neutral camps?',
        a: 'To stop creeps from spawning forever',
        b: 'To give enemies more farm',
        c: 'To create more farm for their cores later',
        d: 'To instantly kill the camp',
        mmr: 100,
        tags: ["support", "farming", "mechanics"]
    },
    {
        question: 'What is one benefit of keeping the lane closer to your tower (but not under it)?',
        a: 'You take more damage from creeps',
        b: 'You lose the ability to last hit',
        c: 'It is safer and makes ganks harder for the enemy',
        d: 'It makes your tower die faster',
        mmr: 110,
        tags: ["laning", "safety", "positioning"]
    },
    {
        question: 'What does "pulling through" usually mean?',
        a: 'Pulling creeps into your fountain',
        b: 'Pulling your teammate with a spell',
        c: 'Continuing a pull by connecting to another neutral camp',
        d: 'Pulling Roshan out of his pit',
        mmr: 125,
        tags: ["support", "lane-control", "advanced"]
    },
    {
        question: 'When should you usually block your own creep wave (at the start)?',
        a: 'To make the lane meet closer to your side',
        b: 'To get extra bounty gold',
        c: 'To make the lane meet closer to your side',
        d: 'To make the enemy tower stronger',
        mmr: 105,
        tags: ["laning", "early-game", "lane-control"]
    },
    {
        question: 'What does "zone" mean in laning?',
        a: 'Standing AFK in the jungle',
        b: 'Buying only defensive items',
        c: 'Forcing an enemy hero to stay away from creeps/area',
        d: 'Teleporting to another lane',
        mmr: 120,
        tags: ["laning", "pressure", "support"]
    },
    {
        question: 'Why is "regen management" important in lane?',
        a: 'Regen gives no benefit',
        b: 'Regen only works in the jungle',
        c: 'Running out of regen can make you lose the lane',
        d: 'Regen stops you from last hitting',
        mmr: 110,
        tags: ["laning", "resources", "decision-making"]
    },
    {
        question: 'What is a simple way to reduce damage you take from enemy creeps while trading?',
        a: 'Hit the enemy creeps first always',
        b: 'Stand still in the wave',
        c: 'Pull creep aggro away from yourself before trading',
        d: 'Buy Divine Rapier',
        mmr: 125,
        tags: ["laning", "mechanics", "advanced"]
    },
    {
        question: 'What is a common reason to "salve" (Healing Salve) behind the lane?',
        a: 'Because it works faster when enemies hit you',
        b: 'Because it gives mana',
        c: 'To heal safely without the enemy cancelling it',
        d: 'To remove stuns',
        mmr: 115,
        tags: ["items", "healing", "positioning"]
    },
    {
        question: 'What does "resetting the lane" usually involve?',
        a: 'Deleting your items',
        b: 'Respawning creeps early',
        c: 'Using pulls/denies to bring the wave back to a safer spot',
        d: 'Turning off your minimap',
        mmr: 120,
        tags: ["laning", "lane-control", "support"]
    },
    {
        question: 'Why do players care about "lane levels" early on?',
        a: "Levels don't affect spells",
        b: 'Levels only matter after 30 minutes',
        c: 'Early levels can decide who wins trades and gets kills',
        d: 'Levels reduce your gold',
        mmr: 115,
        tags: ["laning", "early-game", "power-spikes"]
    },
    {
        question: 'If you’re getting heavily pressured in lane, what’s a basic good idea?',
        a: 'Keep fighting nonstop with no regen',
        b: 'Ignore creeps and chase heroes',
        c: 'Play safer, use regen, and avoid unnecessary deaths',
        d: 'Stand under the enemy tower',
        mmr: 110,
        tags: ["laning", "decision-making", "safety"]
    },
    {
        "question": "What does “farm efficiency” mainly mean in Dota 2?",
        "a": "Buying only expensive items",
        "b": "Fighting nonstop",
        "c": "Getting gold and XP quickly with little wasted time",
        "d": "Only farming neutral camps",
        mmr: 100,
        tags: ["farming", "efficiency", "economy"]
    },
    {
        "question": "What is a common sign you are farming inefficiently?",
        "a": "You have a Quelling Blade",
        "b": "You bought boots",
        "c": "You spend lots of time walking without getting gold or XP",
        "d": "You deny creeps often",
        mmr: 105,
        tags: ["farming", "efficiency", "mistakes"]
    },
    {
        "question": "What should you usually do after clearing a creep wave safely?",
        "a": "Stand still and wait",
        "b": "Teleport back to base immediately",
        "c": "Move to the next nearby farm source (camp/objective) with minimal downtime",
        "d": "Drop your items on the ground",
        mmr: 115,
        tags: ["farming", "efficiency", "decision-making"]
    },
    {
        "question": "Why are lane creep waves often very valuable for gold and XP?",
        "a": "They drop neutral items",
        "b": "They heal your hero",
        "c": "They spawn regularly and give reliable income",
        "d": "They are always uncontested",
        mmr: 90,
        tags: ["farming", "economy", "fundamentals"]
    },
    {
        "question": "What is “downtime” in farming?",
        "a": "Buying items in the shop",
        "b": "Hitting a tower",
        "c": "Time spent not gaining gold/XP (walking, waiting, dead, or healing too long)",
        "d": "Getting a kill",
        mmr: 110,
        tags: ["farming", "efficiency", "terminology"]
    },
    {
        "question": "If you keep dying with lots of gold saved up, what is a good economy habit?",
        "a": "Never buy items until you are full build",
        "b": "Keep saving so you can buy one big item",
        "c": "Spend gold earlier on useful components so dying wastes less progress",
        "d": "Sell your items to buy wards",
        mmr: 120,
        tags: ["economy", "decision-making", "items"]
    },
    {
        "question": "What’s a simple way to increase your farming speed as a core?",
        "a": "Avoid all neutral camps forever",
        "b": "Only hit heroes and ignore creeps",
        "c": "Use a consistent pattern: lane wave, then nearby camp, then next wave",
        "d": "Stay in base to be safe",
        mmr: 115,
        tags: ["farming", "efficiency", "carry"]
    },
    {
        "question": "What is one reason to push out a lane wave before going to farm jungle camps?",
        "a": "It makes your hero invisible",
        "b": "It guarantees a rampage",
        "c": "It can make the lane safer and prevents the wave from dying to your tower",
        "d": "It stops neutrals from spawning",
        mmr: 120,
        tags: ["farming", "wave-management", "decision-making"]
    },
    {
        "question": "What is “GPM” most closely measuring?",
        "a": "Damage per minute",
        "b": "Wards per minute",
        "c": "Gold per minute",
        "d": "Kills per minute",
        mmr: 70,
        tags: ["terminology", "economy", "statistics"]
    },
    {
        "question": "What is usually a good reason to farm closer to your team when enemies are missing?",
        "a": "So you can steal your teammate’s last hits",
        "b": "So you can buy more cosmetics",
        "c": "It reduces the chance of getting ganked and losing time to death",
        "d": "Because jungle camps stop giving gold",
        mmr: 110,
        tags: ["farming", "safety", "map-awareness"]
    },
    {
        "question": "What does it generally mean to “hit an item timing”?",
        "a": "Dropping your items to show teammates",
        "b": "Buying wards as a carry",
        "c": "Getting a key item at an important time that enables stronger plays",
        "d": "Buying random items to fill slots",
        mmr: 115,
        tags: ["items", "timing", "power-spikes"]
    },
    {
        "question": "Why can farming lane waves be risky sometimes?",
        "a": "Lane creeps do no damage",
        "b": "Waves stop spawning after 10 minutes",
        "c": "Showing in lane reveals your position to the enemy",
        "d": "Lane creeps reduce your movement speed",
        mmr: 105,
        tags: ["farming", "map-awareness", "risk-management"]
    },
    {
        "question": "What is a simple economy tip for supports to help cores farm?",
        "a": "Take all lane creeps first",
        "b": "Never place wards",
        "c": "Create safe areas with vision so cores can farm without dying",
        "d": "Buy only damage items",
        mmr: 110,
        tags: ["support", "vision", "teamwork"]
    },
    {
        "question": "What usually happens to your farm efficiency if you die?",
        "a": "It increases because you respawn stronger",
        "b": "It stays exactly the same",
        "c": "It drops because you lose time and may lose gold streaks/map control",
        "d": "It only affects supports",
        mmr: 100,
        tags: ["farming", "economy", "risk-management"]
    },
    {
        "question": "If two cores farm the same camp area at the same time, what is the usual problem?",
        "a": "They gain double gold",
        "b": "Neutral camps respawn instantly",
        "c": "They waste potential farm by overlapping instead of spreading out",
        "d": "They get bonus XP from teamwork",
        mmr: 115,
        tags: ["farming", "efficiency", "teamwork"]
    },
    {
        "question": "What is the main benefit of stacking neutral camps?",
        "a": "It makes towers stronger",
        "b": "It stops enemy smokes",
        "c": "It creates extra farm to be cleared later for more gold/XP",
        "d": "It deletes enemy wards",
        mmr: 95,
        tags: ["support", "farming", "mechanics"]
    },
    {
        "question": "When is it often good to stop farming and take an objective?",
        "a": "Whenever you feel bored",
        "b": "Before creeps spawn",
        "c": "After winning a fight when you can turn it into tower/Roshan/map control",
        "d": "Only at 60 minutes",
        mmr: 110,
        tags: ["objectives", "decision-making", "timing"]
    },
    {
        "question": "What is a basic rule for improving farm efficiency with movement?",
        "a": "Walk back and forth between the same two camps",
        "b": "Use TP scrolls randomly",
        "c": "Plan routes so you’re rarely walking without hitting creeps or camps",
        "d": "Avoid using the minimap",
        mmr: 120,
        tags: ["farming", "efficiency", "pathing"]
    },
    {
        "question": "What does “economy” usually refer to in Dota 2?",
        "a": "Only how many kills you have",
        "b": "Only how many wards are placed",
        "c": "Gold and XP income and how it translates into items/strength",
        "d": "How fast Roshan attacks",
        mmr: 95,
        tags: ["terminology", "economy", "fundamentals"]
    },
    {
        "question": "What is a simple reason to farm safer instead of greedier when behind?",
        "a": "Because safer farm gives less gold forever",
        "b": "Because neutrals disappear when behind",
        "c": "Because dying again makes it harder to recover and wastes time",
        "d": "Because items don't matter when behind",
        mmr: 115,
        tags: ["farming", "decision-making", "comeback"]
    },
    {
        "question": "What does placing an Observer Ward primarily help your team with?",
        "a": "It gives gold to your team",
        "b": "It damages enemy heroes",
        "c": "It reveals areas of the map you can't normally see",
        "d": "It heals nearby allies",
        mmr: 75,
        tags: ["support", "vision", "map-awareness"]
    },
    {
        "question": "Why is checking the minimap frequently important?",
        "a": "It makes your hero move faster",
        "b": "It increases your gold income",
        "c": "It helps you see enemy movements and avoid ganks",
        "d": "It gives you bonus experience",
        mmr: 90,
        tags: ["map-awareness", "safety", "fundamentals"]
    },
    {
        "question": "What is a 'gank' in Dota 2?",
        "a": "Farming jungle camps",
        "b": "Buying items from the shop",
        "c": "A surprise attack on an enemy hero by multiple players",
        "d": "Defending your tower alone",
        mmr: 70,
        tags: ["terminology", "ganking", "teamwork"]
    },
    {
        "question": "When should you generally look at the minimap?",
        "a": "Only when someone pings",
        "b": "Once every 5 minutes",
        "c": "Every few seconds to stay aware",
        "d": "Only after you die",
        mmr: 95,
        tags: ["map-awareness", "habits", "fundamentals"]
    },
    {
        "question": "What does 'missing' or 'MIA' mean?",
        "a": "You need more items",
        "b": "Your tower is low health",
        "c": "An enemy hero is not visible in their expected lane",
        "d": "Roshan is alive",
        mmr: 80,
        tags: ["terminology", "communication", "map-awareness"]
    },
    {
        "question": "What is the safest lane position to farm from?",
        "a": "Standing near enemy tower",
        "b": "In the middle of the lane",
        "c": "Near your own tower",
        "d": "In the enemy jungle",
        mmr: 85,
        tags: ["positioning", "safety", "laning"]
    },
    {
        "question": "What should you do when enemies are missing from the map?",
        "a": "Push aggressively without vision",
        "b": "Farm in enemy territory",
        "c": "Play more carefully and stay near safety",
        "d": "Dive the enemy fountain",
        mmr: 95,
        tags: ["decision-making", "safety", "map-awareness"]
    },
    {
        "question": "What is 'map control'?",
        "a": "Having more heroes than the enemy",
        "b": "Winning all teamfights",
        "c": "Having vision and presence in areas of the map",
        "d": "Having the most gold",
        mmr: 105,
        tags: ["map-awareness", "strategy", "vision"]
    },
    {
        "question": "When your team takes a tower, what advantage does it give?",
        "a": "Instant level up for all heroes",
        "b": "Free Aegis of the Immortal",
        "c": "More map control and safer farming space",
        "d": "Automatic win condition",
        mmr: 100,
        tags: ["objectives", "map-control", "strategy"]
    },
    {
        "question": "What does 'rotating' mean in Dota 2?",
        "a": "Spinning your hero in circles",
        "b": "Selling all your items",
        "c": "Moving from one lane to another to help teammates",
        "d": "Switching roles with another player",
        mmr: 90,
        tags: ["movement", "teamwork", "support"]
    },
    {
        "question": "When should you group up with your team?",
        "a": "From the very start of the game",
        "b": "Never, always farm alone",
        "c": "When taking objectives or teamfighting",
        "d": "Only when all towers are destroyed",
        mmr: 100,
        tags: ["teamwork", "objectives", "timing"]
    },
    {
        "question": "What is a good time to push a lane?",
        "a": "When your entire team is dead",
        "b": "When all enemies are alive and missing",
        "c": "When you see multiple enemies on the other side of the map",
        "d": "Only in the first 5 minutes",
        mmr: 110,
        tags: ["decision-making", "map-awareness", "pushing"]
    },
    {
        "question": "In a teamfight, what should supports generally focus on?",
        "a": "Getting all the last hits",
        "b": "Running away immediately",
        "c": "Using their spells to disable enemies and protect carries",
        "d": "Farming jungle camps nearby",
        mmr: 95,
        tags: ["teamfight", "support", "positioning"]
    },
    {
        "question": "What does 'focus fire' mean in a teamfight?",
        "a": "Setting the map on fire",
        "b": "Only using fire-based abilities",
        "c": "All team members attacking the same target",
        "d": "Spreading damage equally to all enemies",
        mmr: 100,
        tags: ["teamfight", "coordination", "strategy"]
    },
    {
        question: 'Why is positioning important in teamfights?',
        a: 'It makes your spells deal more damage',
        b: 'It gives bonus gold',
        c: 'It helps you avoid enemy abilities and use your own effectively',
        d: 'It doesn\'t matter in teamfights',
        mmr: 110,
        tags: ['teamfight', 'positioning', 'mechanics']
    },
    {
        "question": "What should you do if your team loses a teamfight badly?",
        "a": "Immediately start another fight",
        "b": "All teleport to fountain and stay there",
        "c": "Regroup, defend, and farm safely until you're stronger",
        "d": "Disconnect from the game",
        mmr: 105,
        tags: ["decision-making", "comeback", "strategy"]
    },
    {
        "question": "What does 'initiation' mean in teamfighting?",
        "a": "Buying your first item",
        "b": "Placing a ward",
        "c": "Starting the teamfight with the first move or ability",
        "d": "Farming creeps",
        mmr: 95,
        tags: ["teamfight", "terminology", "engagement"]
    },
    {
        "question": "What is the 'carry' role responsible for?",
        "a": "Buying all the wards",
        "b": "Dying first in every fight",
        "c": "Farming items and dealing damage in late game",
        "d": "Blocking all camps",
        mmr: 70,
        tags: ["roles", "carry", "fundamentals"]
    },
    {
        "question": "What is the main job of a 'support' hero?",
        "a": "Taking all the farm",
        "b": "Playing solo all game",
        "c": "Helping the team with wards, disables, and utility",
        "d": "Never buying any items",
        mmr: 70,
        tags: ["roles", "support", "fundamentals"]
    },
    {
        "question": "What does a good draft try to balance?",
        "a": "Only picking carry heroes",
        "b": "Picking 5 supports",
        "c": "Having a mix of roles, damage types, and strategies",
        "d": "Random hero selection",
        mmr: 110,
        tags: ["draft", "strategy", "team-composition"]
    },
    {
        "question": "Why might you want a 'tanky' hero on your team?",
        "a": "To steal farm from carries",
        "b": "To run away from fights",
        "c": "To absorb damage and create space for your team",
        "d": "To make the game longer",
        mmr: 100,
        tags: ["draft", "team-composition", "strategy"]
    },
    {
        "question": "What should you communicate to your team when you see an enemy?",
        "a": "Nothing, keep it secret",
        "b": "Complain about your items",
        "c": "Their location and what they're doing",
        "d": "Your favorite hero",
        mmr: 85,
        tags: ["communication", "teamwork", "map-awareness"]
    },
    {
        "question": "How should you respond when a teammate pings for help?",
        "a": "Ignore them completely",
        "b": "Mock them in chat",
        "c": "Check if you can safely help or communicate if you can't",
        "d": "Immediately teleport into a 1v5 situation",
        mmr: 100,
        tags: ["communication", "teamwork", "decision-making"]
    },
    {
        "question": "What's a good way to communicate item timings?",
        "a": "Never mention your items",
        "b": "Spam the chat constantly",
        "c": "Let your team know when you have important items ready",
        "d": "Only after the game ends",
        mmr: 105,
        tags: ["communication", "teamwork", "items"]
    },
    {
        "question": "Why is positive communication important?",
        "a": "It's not important at all",
        "b": "To make enemies angry",
        "c": "It helps team morale and coordination",
        "d": "To extend game time",
        mmr: 90,
        tags: ["communication", "mindset", "teamwork"]
    },
    {
        "question": "What should you do after making a mistake?",
        "a": "Blame your teammates",
        "b": "Give up and stop trying",
        "c": "Learn from it and focus on playing better",
        "d": "Argue in chat for 10 minutes",
        mmr: 95,
        tags: ["mindset", "improvement", "mental-game"]
    },
    {
        "question": "How can you improve at Dota 2?",
        "a": "By only blaming teammates",
        "b": "By never watching replays",
        "c": "By reviewing your games and learning from mistakes",
        "d": "By playing only one game ever",
        mmr: 100,
        tags: ["improvement", "learning", "mindset"]
    },
    {
        "question": "What's a healthy mindset when losing?",
        "a": "Flame everyone on your team",
        "b": "Destroy your items",
        "c": "Stay focused and try to learn something from the match",
        "d": "Go up and go AFK",
        mmr: 95,
        tags: ["mindset", "mental-game", "improvement"]
    },
    {
        "question": "Why is taking breaks important for consistency?",
        "a": "Breaks make you worse at the game",
        "b": "You should never take breaks",
        "c": "Breaks help prevent burnout and maintain focus",
        "d": "Breaks are only for professional players",
        mmr: 100,
        tags: ["mindset", "mental-game", "health"]
    },
    {
        "question": "What does being 'tilted' mean?",
        "a": "Playing at your best",
        "b": "Being perfectly calm",
        "c": "Being frustrated or angry which affects your play negatively",
        "d": "Having the best items",
        mmr: 90,
        tags: ["mindset", "mental-game", "terminology"]
    },
    {
        "question": "When should you consider changing your playstyle in a game?",
        "a": "Never, always play the same way",
        "b": "Only in ranked matches",
        "c": "When your current strategy isn't working",
        "d": "Every 30 seconds",
        mmr: 105,
        tags: ["adaptation", "strategy", "decision-making"]
    },
    {
        "question": "What does 'adapting' to the enemy team mean?",
        "a": "Copying their exact hero picks",
        "b": "Giving up when they're ahead",
        "c": "Adjusting your items and strategy based on what they're doing",
        "d": "Ignoring what the enemy builds",
        mmr: 110,
        tags: ["adaptation", "strategy", "items"]
    },
    {
        "question": "Why might you buy a Black King Bar (BKB)?",
        "a": "Because it looks cool",
        "b": "To move faster",
        "c": "To become immune to most magic spells",
        "d": "To increase your attack speed only",
        mmr: 90,
        tags: ["items", "mechanics", "teamfight"]
    },
    {
        "question": "When should you buy detection items (Sentry Wards/Dust)?",
        "a": "Never buy them",
        "b": "Only at the end of the game",
        "c": "When the enemy has invisible heroes",
        "d": "Only if you're the carry",
        mmr: 85,
        tags: ["items", "support", "counter-play"]
    },
    {
        "question": "What can you learn from watching professional Dota 2?",
        "a": "Nothing, pros play a different game",
        "b": "Only entertainment value",
        "c": "New strategies, itemization, and positioning",
        "d": "How to flame more effectively",
        mmr: 100,
        tags: ["improvement", "learning", "strategy"]
    },
    {
        "question": "What is 'laning stage'?",
        "a": "The final 10 minutes of the game",
        "b": "When all heroes group as 5",
        "c": "The early game when heroes are primarily in lanes",
        "d": "When Roshan spawns",
        mmr: 75,
        tags: ["terminology", "early-game", "laning"]
    },
    {
        "question": "Why is last-hitting important?",
        "a": "It's not important at all",
        "b": "It makes creeps spawn faster",
        "c": "You only get gold for landing the killing blow on a creep",
        "d": "It increases your movement speed",
        mmr: 80,
        tags: ["fundamentals", "laning", "farming"]
    },
    {
        "question": "What does 'denying' a creep do?",
        "a": "Gives you double gold",
        "b": "Kills your own hero",
        "c": "Prevents enemies from getting full experience and gold from that creep",
        "d": "Destroys enemy towers",
        mmr: 95,
        tags: ["laning", "mechanics", "lane-control"]
    },
    {
        "question": "When is it usually safe to farm aggressively?",
        "a": "When all enemies are missing",
        "b": "When your team is dead",
        "c": "When you have vision of enemy heroes on the other side of the map",
        "d": "Never farm aggressively",
        mmr: 110,
        tags: ["farming", "decision-making", "map-awareness"]
    },
    {
        "question": "What should you prioritize in the early game as a support?",
        "a": "Stealing all last hits from your carry",
        "b": "Farming jungle non-stop",
        "c": "Harassing enemies and protecting your carry",
        "d": "Building only damage items",
        mmr: 90,
        tags: ["support", "early-game", "laning"]
    },
    {
        "question": "What does 'pulling' a creep wave mean?",
        "a": "Pushing the lane forward",
        "b": "Destroying your own creeps instantly",
        "c": "Drawing neutral creeps to fight your lane creeps",
        "d": "Pulling the enemy Ancient to your base",
        mmr: 105,
        tags: ["support", "lane-control", "mechanics"]
    },
    {
        "question": "When should you use your Town Portal Scroll (TP)?",
        "a": "Never, it's a waste of gold",
        "b": "Only to go back to fountain",
        "c": "To escape danger, defend towers, or help teammates",
        "d": "Every time it's off cooldown",
        mmr: 95,
        tags: ["items", "mobility", "decision-making"]
    },
    {
        "question": "What does 'creep equilibrium' refer to?",
        "a": "All creeps having equal health",
        "b": "Having no creeps in lane",
        "c": "The position where creeps meet and fight in the lane",
        "d": "The number of neutral camps",
        mmr: 100,
        tags: ["laning", "lane-control", "terminology"]
    },
    {
        "question": "Why is it good to keep creep equilibrium near your tower?",
        "a": "It's not good, push to enemy tower always",
        "b": "Creeps give more gold there",
        "c": "It's safer to farm and enemies are more vulnerable",
        "d": "It makes creeps spawn faster",
        mmr: 110,
        tags: ["laning", "safety", "positioning"]
    },
    {
        "question": "What is 'stacking' a neutral camp?",
        "a": "Killing the camp multiple times",
        "b": "Blocking the camp with a ward",
        "c": "Pulling the camp away so multiple sets of neutrals spawn",
        "d": "Building items in your inventory",
        mmr: 95,
        tags: ["support", "farming", "mechanics"]
    },
    {
        "question": "When should you consider buying a Smoke of Deceit?",
        "a": "When you want to farm jungle safely",
        "b": "Only in the late game",
        "c": "When you want to move as a team without being seen by wards",
        "d": "Never, it's useless",
        mmr: 115,
        tags: ["items", "teamwork", "ganking"]
    },
    {
        "question": "What does 'high ground advantage' mean?",
        "a": "Having taller heroes",
        "b": "Having more gold",
        "c": "Being on elevated terrain which gives miss chance to attackers below",
        "d": "Having the most kills",
        mmr: 105,
        tags: ["mechanics", "positioning", "objectives"]
    },
    {
        "question": "Why is Roshan important?",
        "a": "He gives cosmetic items",
        "b": "He's not important",
        "c": "Killing him gives your team gold, XP, and Aegis of the Immortal",
        "d": "He destroys enemy towers automatically",
        mmr: 85,
        tags: ["objectives", "roshan", "strategy"]
    },
    {
        "question": "What does the Aegis of the Immortal do?",
        "a": "Gives permanent invisibility",
        "b": "Increases movement speed by 1000",
        "c": "Resurrects the holder once upon death",
        "d": "Destroys all enemy items",
        mmr: 80,
        tags: ["items", "roshan", "mechanics"]
    },
    {
        "question": "When is a good time to take Roshan?",
        "a": "At level 1 with one hero",
        "b": "When your entire team is dead",
        "c": "When you have a numbers advantage or have just won a teamfight",
        "d": "Never attempt Roshan",
        mmr: 105,
        tags: ["objectives", "roshan", "timing"]
    },
    {
        "question": "What information should you share when you spot an enemy ward?",
        "a": "Nothing, keep it to yourself",
        "b": "Only the hero who placed it",
        "c": "The location so your team can deward it",
        "d": "The color of the ward",
        mmr: 100,
        tags: ["communication", "vision", "teamwork"]
    },
    {
        "question": "Why is it useful to check enemy inventory during the game?",
        "a": "To admire their cosmetics",
        "b": "It has no use",
        "c": "To see what items they have and plan accordingly",
        "d": "To copy their exact build",
        mmr: 110,
        tags: ["game-sense", "items", "counter-play"]
    },
    {
        "question": "What does the day/night cycle affect in Dota 2?",
        "a": "Nothing changes between day and night",
        "b": "Gold income is doubled at night",
        "c": "Vision range and some hero abilities",
        "d": "Creep spawn rates",
        mmr: 90,
        tags: ["mechanics", "vision", "fundamentals"]
    },
    {
        "question": "What should you do when you see the enemy team grouped as 5?",
        "a": "Fight them 1v5",
        "b": "Go AFK",
        "c": "Alert your team and avoid being caught alone",
        "d": "Farm next to them",
        mmr: 100,
        tags: ["map-awareness", "communication", "safety"]
    },
    {
        "question": "What is the benefit of having vision near Roshan pit?",
        "a": "It makes Roshan weaker",
        "b": "It spawns extra bounty runes",
        "c": "You can see if enemies are attempting Roshan",
        "d": "It gives your team bonus armor",
        mmr: 105,
        tags: ["vision", "roshan", "map-control"]
    },
    {
        "question": "Why should you announce when you're going to stack camps?",
        "a": "To confuse your team",
        "b": "It's not necessary to announce",
        "c": "So your cores know there's farm available for them",
        "d": "To make enemies aware",
        mmr: 100,
        tags: ["communication", "support", "farming"]
    },
    {
        "question": "What does it mean when the enemy 'smokes'?",
        "a": "They're taking a break",
        "b": "They're going back to base",
        "c": "They're moving as a group invisible to wards",
        "d": "They're farming jungle",
        mmr: 110,
        tags: ["game-sense", "vision", "ganking"]
    },
    {
        "question": "What is an 'outpost' used for?",
        "a": "Spawning creeps",
        "b": "Storing items",
        "c": "Gaining XP and providing vision/TP location",
        "d": "Healing to full instantly",
        mmr: 85,
        tags: ["objectives", "map-control", "mechanics"]
    },
    {
        "question": "When should you consider taking the enemy's outpost?",
        "a": "Never, they're not important",
        "b": "Only at the very start of the game",
        "c": "When you have map control in that area",
        "d": "By yourself without vision",
        mmr: 105,
        tags: ["objectives", "map-control", "timing"]
    },
    {
        "question": "What does 'juking' mean?",
        "a": "Standing still in plain sight",
        "b": "Running in a straight line",
        "c": "Using fog of war and terrain to escape enemies",
        "d": "Teleporting to fountain immediately",
        mmr: 90,
        tags: ["positioning", "mechanics", "escape"]
    },
    {
        "question": "Why is the river important on the Dota 2 map?",
        "a": "It damages heroes who cross it",
        "b": "It's not important at all",
        "c": "It contains runes and connects all lanes",
        "d": "It's where the Ancient spawns",
        mmr: 85,
        tags: ["map-awareness", "objectives", "runes"]
    },
    {
        "question": "What should you do if you're being chased and low on health?",
        "a": "Turn and fight without abilities",
        "b": "Type in all-chat",
        "c": "Use abilities, items, and terrain to escape or TP away",
        "d": "Drop all your items",
        mmr: 95,
        tags: ["decision-making", "escape", "survival"]
    },
    {
        "question": "What is a 'smoke gank'?",
        "a": "Ganking while invisible permanently",
        "b": "Ganking only at night",
        "c": "Using Smoke of Deceit to gank without being seen by wards",
        "d": "Ganking without any teammates",
        mmr: 90,
        tags: ["ganking", "teamwork", "strategy"]
    },
    {
        "question": "Why is it important to destroy enemy barracks?",
        "a": "They give gold only",
        "b": "They respawn immediately",
        "c": "It makes your creeps stronger in that lane",
        "d": "It reduces your respawn time",
        mmr: 100,
        tags: ["objectives", "teamfight", "strategy"]
    },
    {
        "question": "What happens when all enemy barracks are destroyed?",
        "a": "The game ends immediately",
        "b": "Nothing changes",
        "c": "Your creeps become mega creeps in all lanes",
        "d": "Enemy heroes get stronger",
        mmr: 100,
        tags: ["objectives", "game-end", "strategy"]
    },
    {
        "question": "When is it safe to farm enemy jungle?",
        "a": "Always, it's always safe",
        "b": "When all your towers are destroyed",
        "c": "When you have vision and know where enemies are",
        "d": "Never farm enemy jungle",
        mmr: 110,
        tags: ["farming", "map-awareness", "decision-making"]
    },
    {
        "question": "What is 'backdoor protection'?",
        "a": "A player guarding the Ancient",
        "b": "Extra armor on heroes",
        "c": "Rapid regeneration on structures when no nearby creeps",
        "d": "A type of ward",
        mmr: 85,
        tags: ["mechanics", "objectives", "strategy"]
    },
    {
        "question": "Why might you want to carry a TP scroll at all times?",
        "a": "To show off to enemies",
        "b": "They provide bonus stats",
        "c": "For escape, joining fights, or defending towers quickly",
        "d": "They're required to buy other items",
        mmr: 90,
        tags: ["items", "mobility", "strategy"]
    },
    {
        "question": "What is the purpose of 'warding high ground'?",
        "a": "To make wards last longer",
        "b": "To give them more health",
        "c": "To get better vision coverage of an area",
        "d": "To make them invisible to detection",
        mmr: 100,
        tags: ["support", "vision", "map-control"]
    },
    {
        "question": "When should your team consider taking barracks?",
        "a": "At level 1",
        "b": "Only after 90 minutes",
        "c": "After winning a teamfight or when you have a significant advantage",
        "d": "Never, towers are enough",
        mmr: 110,
        tags: ["objectives", "teamfight", "strategy"]
    },
    {
        "question": "What does 'split the map' mean?",
        "a": "Deleting half the map",
        "b": "All five heroes spreading randomly",
        "c": "Controlling one side of the map while enemies control the other",
        "d": "Building a wall in the river",
        mmr: 95,
        tags: ["strategy", "map-control", "team-composition"]
    },
    {
        "question": "Why should you avoid fighting under enemy towers early game?",
        "a": "Towers do no damage",
        "b": "It gives enemies bonus gold",
        "c": "Tower damage is significant and can kill you quickly",
        "d": "It makes your abilities weaker",
        mmr: 100,
        tags: ["positioning", "teamfight", "strategy"]
    },
    {
        "question": "What should you prioritize if multiple enemies are low health in a fight?",
        "a": "Chase the tankiest hero",
        "b": "Run away immediately",
        "c": "Finish off the low health enemies to reduce their numbers",
        "d": "Stand still and do nothing",
        mmr: 105,
        tags: ["teamfight", "decision-making", "strategy"]
    },
    {
        "question": "What is 'creep aggro' in lane?",
        "a": "When creeps ignore everyone",
        "b": "When creeps heal allies",
        "c": "When enemy creeps start attacking you",
        "d": "When creeps spawn faster",
        mmr: 90,
        tags: ["mechanics", "laning", "terminology"]
    },
    {
        "question": "Why might a support hero sacrifice themselves in a fight?",
        "a": "They want to lose",
        "b": "Dying gives bonus gold",
        "c": "To save the carry or to use important abilities before dying",
        "d": "Supports should never sacrifice themselves",
        mmr: 100,
        tags: ["teamfight", "support", "decision-making"]
    },
    {
        "question": "What does 'peel' mean in teamfights?",
        "a": "Removing your armor",
        "b": "Farming creeps during the fight",
        "c": "Protecting your allies by disabling or zoning enemy threats",
        "d": "Running away from all fights",
        mmr: 95,
        tags: ["teamfight", "support", "positioning"]
    },
    {
        "question": "When should you use healing items like Salve or Clarity?",
        "a": "Only during teamfights",
        "b": "Never use them",
        "c": "When you're low on HP or mana and it's safe",
        "d": "Every time they're off cooldown in danger",
        mmr: 90,
        tags: ["items", "healing", "decision-making"]
    },
    {
        "question": "What is the purpose of the 'courier'?",
        "a": "To attack enemies",
        "b": "To provide vision",
        "c": "To deliver items from base to heroes",
        "d": "To tank tower shots",
        mmr: 85,
        tags: ["mechanics", "support", "items"]
    },
    {
        "question": "Why is it risky to dive enemy fountain?",
        "a": "The fountain does no damage",
        "b": "It gives enemies free gold",
        "c": "The fountain deals massive true damage and kills quickly",
        "d": "It's not risky at all",
        mmr: 90,
        tags: ["positioning", "risk-management", "teamfight"]
    },
    {
        "question": "What should you do when your tower is being pushed?",
        "a": "Ignore it and farm jungle",
        "b": "Fight 1v5 under tower",
        "c": "Defend if safe or call teammates to help",
        "d": "Destroy your own tower",
        mmr: 95,
        tags: ["decision-making", "teamwork", "objectives"]
    },
    {
        "question": "What is a 'buyback'?",
        "a": "Buying items from the shop",
        "b": "Buying wards",
        "c": "Spending gold to respawn immediately after death",
        "d": "Selling items back to the shop",
        mmr: 70,
        tags: ["terminology", "economy", "decision-making"]
    },
    {
        "question": "When might you use buyback?",
        "a": "Every single death",
        "b": "Never, it's wasteful",
        "c": "To defend important objectives or win crucial fights",
        "d": "Only to farm jungle faster",
        mmr: 80,
        tags: ["economy", "decision-making", "objectives"]
    },
    {
        "question": "What does 'AoE' stand for in Dota 2?",
        "a": "Attack on Enemy",
        "b": "Always on Edge",
        "c": "Area of Effect",
        "d": "Armor or Evasion",
        mmr: 70,
        tags: ["terminology", "mechanics", "abilities"]
    },
    {
        "question": "Why are AoE abilities useful in teamfights?",
        "a": "They only hit one target",
        "b": "They deal less damage than single-target",
        "c": "They can damage or disable multiple enemies at once",
        "d": "They have no cooldown",
        mmr: 85,
        tags: ["teamfight", "abilities", "mechanics"]
    },
    {
        "question": "What should you do if you're a support and your carry is being ganked?",
        "a": "Run away and save yourself always",
        "b": "Take their farm while they're dead",
        "c": "Try to save them with disables, heals, or sacrifice if needed",
        "d": "Flame them in chat",
        mmr: 90,
        tags: ["support", "teamwork", "decision-making"]
    },
    {
        "question": "What is 'stun' or 'disable'?",
        "a": "Increasing enemy damage",
        "b": "Healing enemies",
        "c": "Preventing enemies from acting or moving",
        "d": "Giving enemies bonus gold",
        mmr: 70,
        tags: ["terminology", "mechanics", "crowd-control"]
    },
    {
        "question": "Why is it important to have disables on your team?",
        "a": "Disables deal the most damage",
        "b": "They're not important",
        "c": "To control enemy heroes and set up kills",
        "d": "To farm faster",
        mmr: 75,
        tags: ["team-composition", "crowd-control", "strategy"]
    },
    {
        "question": "What should you do when Roshan is about to respawn?",
        "a": "Ignore it completely",
        "b": "Farm the opposite side of the map",
        "c": "Get vision and prepare to contest or take it",
        "d": "Disconnect from the game",
        mmr: 85,
        tags: ["roshan", "objectives", "timing"]
    },
    {
        "question": "What is a 'rune' in Dota 2?",
        "a": "A type of creep",
        "b": "A building structure",
        "c": "A power-up that spawns in the river",
        "d": "A type of ward",
        mmr: 70,
        tags: ["terminology", "runes", "power-ups"]
    },
    {
        "question": "How often do power runes spawn?",
        "a": "Every 30 seconds",
        "b": "Every 10 minutes",
        "c": "Every 2 minutes",
        "d": "They never spawn",
        mmr: 75,
        tags: ["runes", "timing", "mechanics"]
    },
    {
        "question": "What does a 'Haste' rune do?",
        "a": "Doubles your damage",
        "b": "Makes you invisible",
        "c": "Increases your movement speed to maximum",
        "d": "Restores all HP and mana",
        mmr: 80,
        tags: ["runes", "power-ups", "mobility"]
    },
    {
        "question": "What does a 'Regeneration' rune do?",
        "a": "Gives bonus gold",
        "b": "Increases attack speed",
        "c": "Rapidly restores HP and mana over time",
        "d": "Creates illusions",
        mmr: 85,
        tags: ["runes", "power-ups", "healing"]
    },
    {
        "question": "Why should you contest runes with the enemy mid?",
        "a": "Runes give no advantage",
        "b": "To waste time",
        "c": "Runes provide significant advantages like damage, speed, or regen",
        "d": "Runes belong to the enemy",
        mmr: 90,
        tags: ["runes", "mid-lane", "strategy"]
    },
    {
        "question": "What does 'last hit' mean?",
        "a": "Hitting enemies first",
        "b": "Hitting towers",
        "c": "Getting the killing blow on a creep for gold",
        "d": "Never attacking creeps",
        mmr: 75,
        tags: ["terminology", "farming", "laning"]
    },
    {
        "question": "Why is last-hitting better than just auto-attacking?",
        "a": "Auto-attacking gives more gold",
        "b": "Last-hitting does more damage",
        "c": "You only get gold from the killing blow and it controls lane position",
        "d": "Auto-attacking is always better",
        mmr: 80,
        tags: ["farming", "laning", "lane-control"]
    },
    {
        "question": "What is the 'safelane'?",
        "a": "The middle lane",
        "b": "The enemy jungle",
        "c": "The lane closest to your jungle (easier for carry to farm)",
        "d": "There is no safe lane",
        mmr: 70,
        tags: ["terminology", "map-layout", "laning"]
    },
    {
        "question": "What is the 'offlane'?",
        "a": "The middle lane",
        "b": "Your safe lane",
        "c": "The lane farthest from your jungle (harder/more dangerous)",
        "d": "The river",
        mmr: 70,
        tags: ["terminology", "map-layout", "laning"]
    },
    {
        "question": "Why do carries usually go to the safelane?",
        "a": "Because it's closer to the enemy",
        "b": "Because it has no creeps",
        "c": "Because it's safer and closer to friendly jungle and support",
        "d": "Carries should go offlane",
        mmr: 75,
        tags: ["carry", "laning", "strategy"]
    },
    {
        "question": "What should you do if you're being harassed heavily in lane?",
        "a": "Keep fighting without regen",
        "b": "Feed repeatedly",
        "c": "Play safer, use regen, ask for help, or go to jungle temporarily",
        "d": "Disconnect",
        mmr: 90,
        tags: ["laning", "decision-making", "survival"]
    },
    {
        "question": "What is 'harassment' in laning phase?",
        "a": "Ignoring the enemy completely",
        "b": "Only last-hitting creeps",
        "c": "Attacking enemy heroes to reduce their HP and pressure them",
        "d": "Typing in chat",
        mmr: 85,
        tags: ["laning", "pressure", "early-game"]
    },
    {
        "question": "When should you use your abilities to farm creeps?",
        "a": "Never use abilities on creeps",
        "b": "Every single wave at level 1",
        "c": "When it's efficient (clearing stacks, flash farming) and safe",
        "d": "Only on enemy heroes",
        mmr: 90,
        tags: ["farming", "abilities", "efficiency"]
    },
    {
        "question": "What is 'mana management'?",
        "a": "Ignoring your mana pool",
        "b": "Spamming all abilities constantly",
        "c": "Using your mana wisely so you have it when needed",
        "d": "Mana doesn't matter",
        mmr: 85,
        tags: ["mechanics", "resources", "decision-making"]
    },
    {
        "question": "Why shouldn't you spam abilities at level 1 with low mana?",
        "a": "Abilities deal no damage at level 1",
        "b": "It increases cooldowns",
        "c": "You might need that mana for important moments like kills or escapes",
        "d": "Spamming is always the best strategy",
        mmr: 90,
        tags: ["early-game", "resources", "decision-making"]
    },
    {
        "question": "What should you do when the enemy mid is missing?",
        "a": "Ignore it",
        "b": "Push forward aggressively",
        "c": "Call missing and play safer in your lane",
        "d": "Leave your lane immediately",
        mmr: 85,
        tags: ["map-awareness", "communication", "safety"]
    },
    {
        "question": "What is 'TP support' or 'TP rotation'?",
        "a": "Teleporting to fountain only",
        "b": "Never using TP scrolls",
        "c": "Using TP to quickly help a teammate in another lane",
        "d": "Selling your TP scrolls",
        mmr: 80,
        tags: ["support", "mobility", "teamwork"]
    },
    {
        "question": "Why is it important to carry detection against invisible heroes?",
        "a": "Detection does nothing against invisibility",
        "b": "Invisible heroes are immune to damage",
        "c": "You need detection to see and kill invisible heroes",
        "d": "Only supports buy detection",
        mmr: 85,
        tags: ["counter-play", "items", "vision"]
    },
    {
        "question": "What does 'Dust of Appearance' do?",
        "a": "Makes you invisible",
        "b": "Increases movement speed",
        "c": "Reveals invisible enemies in an area around you",
        "d": "Heals allies",
        mmr: 80,
        tags: ["items", "counter-play", "vision"]
    },
    {
        "question": "When should you use Dust of Appearance?",
        "a": "Randomly at any time",
        "b": "Never use it",
        "c": "When chasing or fighting invisible enemies",
        "d": "Before invisible enemies arrive",
        mmr: 85,
        tags: ["items", "counter-play", "timing"]
    },
    {
        "question": "What is 'magic immunity'?",
        "a": "Taking double damage from spells",
        "b": "Reducing physical damage",
        "c": "Being immune to most magical spells and effects",
        "d": "Healing from magic damage",
        mmr: 75,
        tags: ["terminology", "mechanics", "abilities"]
    },
    {
        "question": "What item provides magic immunity when activated?",
        "a": "Force Staff",
        "b": "Shadow Blade",
        "c": "Black King Bar (BKB)",
        "d": "Observer Ward",
        mmr: 80,
        tags: ["items", "mechanics", "teamfight"]
    },
    {
        "question": "Why might the enemy carry buy a BKB?",
        "a": "To farm faster",
        "b": "To become invisible",
        "c": "To avoid being disabled by magic spells in fights",
        "d": "To increase attack speed only",
        mmr: 85,
        tags: ["items", "carry", "counter-play"]
    },
    {
        "question": "What should you focus if the enemy carry activates BKB?",
        "a": "Continue using magic spells on them",
        "b": "Run away always",
        "c": "Use physical damage or focus other targets",
        "d": "Stand still and wait",
        mmr: 90,
        tags: ["teamfight", "counter-play", "decision-making"]
    },
    {
        "question": "What is 'vision control'?",
        "a": "Ignoring wards completely",
        "b": "Only placing wards randomly",
        "c": "Managing ward placement and dewarding to control map information",
        "d": "Vision control doesn't exist",
        mmr: 85,
        tags: ["support", "vision", "strategy"]
    },
    {
        "question": "Why should you help your team by buying wards as support?",
        "a": "Wards give you bonus damage",
        "b": "Wards are useless",
        "c": "Wards provide vision that helps the team avoid ganks and make plays",
        "d": "Only carries should buy wards",
        mmr: 90,
        tags: ["support", "vision", "teamwork"]
    },
    {
        "question": "What is the main difference between carry and support roles?",
        "a": "No difference, they're identical",
        "b": "Carries buy wards, supports farm",
        "c": "Carries focus on farming items, supports focus on helping the team with less gold",
        "d": "Supports deal more damage",
        mmr: 75,
        tags: ["roles", "fundamentals", "team-composition"]
    },
    {
        "question": "What should a carry prioritize in early game?",
        "a": "Roaming constantly",
        "b": "Buying only wards",
        "c": "Farming safely to get core items",
        "d": "Diving enemy fountain",
        mmr: 80,
        tags: ["carry", "early-game", "farming"]
    },
    {
        "question": "What is the mid lane's typical role?",
        "a": "Only farming for 60 minutes",
        "b": "Buying all the wards",
        "c": "Getting levels and items to impact other lanes mid-game",
        "d": "Never leaving mid lane",
        mmr: 85,
        tags: ["mid-lane", "roles", "strategy"]
    },
    {
        "question": "Why do teams want to take towers?",
        "a": "Towers give no gold",
        "b": "Towers respawn immediately",
        "c": "Towers give gold and open up the map for safer farming",
        "d": "Taking towers helps the enemy",
        mmr: 90,
        tags: ["objectives", "strategy", "map-control"]
    },
    {
        "question": "What happens when your team destroys an enemy tier 1 tower?",
        "a": "The game ends",
        "b": "Nothing happens",
        "c": "You get gold and can push deeper or farm safer",
        "d": "The enemy gets stronger",
        mmr: 85,
        tags: ["objectives", "economy", "map-control"]
    },
    {
        "question": "What should you do after winning a big teamfight?",
        "a": "Go back to farming jungle",
        "b": "Fountain dive immediately",
        "c": "Take objectives like towers, barracks, or Roshan",
        "d": "Type in all-chat",
        mmr: 90,
        tags: ["objectives", "teamfight", "decision-making"]
    },
    {
        "question": "Why is teamwork important in Dota 2?",
        "a": "It's not important, play solo",
        "b": "Teamwork makes you weaker",
        "c": "Coordinating with your team increases chances of winning fights and taking objectives",
        "d": "Only individual skill matters",
        mmr: 85,
        tags: ["teamwork", "fundamentals", "coordination"]
    },
    {
        "question": "What should you do if a teammate makes a mistake?",
        "a": "Flame them for the rest of the game",
        "b": "Intentionally throw the game",
        "c": "Stay positive and focus on the next play",
        "d": "Give up immediately",
        mmr: 90,
        tags: ["mindset", "teamwork", "mental-game"]
    },
    {
        "question": "How can you be a better teammate?",
        "a": "Never communicate",
        "b": "Blame everyone else",
        "c": "Communicate clearly, stay positive, and work together",
        "d": "Mute everyone immediately",
        mmr: 85,
        tags: ["teamwork", "communication", "mindset"]
    },
    {
        "question": "What is the best attitude when you're losing?",
        "a": "Give up and stop trying",
        "b": "Blame matchmaking",
        "c": "Stay focused and look for opportunities to comeback",
        "d": "Destroy your items",
        mmr: 90,
        tags: ["mindset", "comeback", "mental-game"]
    },
    {
        "question": "Why is it important to learn from your losses?",
        "a": "Losses teach you nothing",
        "b": "Only wins matter",
        "c": "Analyzing mistakes helps you improve and avoid them in future games",
        "d": "You should forget losses immediately",
        mmr: 85,
        tags: ["improvement", "learning", "mindset"]
    },
    {
        "question": "What is one way to improve your Dota 2 skills?",
        "a": "Never practice",
        "b": "Only blame teammates",
        "c": "Watch replays and learn from better players",
        "d": "Play the exact same way every game",
        mmr: 90,
        tags: ["improvement", "learning", "practice"]
    },
    {
        "question": "When should you consider changing your item build?",
        "a": "Never, always build the same items",
        "b": "Every 10 seconds",
        "c": "When the enemy team composition or game situation requires different items",
        "d": "Only after you lose",
        mmr: 100,
        tags: ["items", "adaptation", "counter-play"]
    },
    {
        "question": "What does it mean to 'counter' an enemy hero?",
        "a": "Copying their build",
        "b": "Avoiding them all game",
        "c": "Using heroes or items that are effective against them",
        "d": "Countering doesn't exist",
        mmr: 95,
        tags: ["counter-play", "strategy", "draft"]
    },
    {
        "question": "Why might you buy different items each game?",
        "a": "You shouldn't, always buy the same items",
        "b": "To confuse your own team",
        "c": "Different enemy heroes and situations require different item choices",
        "d": "Items don't matter",
        mmr: 90,
        tags: ["items", "adaptation", "decision-making"]
    },
    {
        "question": "What should you do when your strategy isn't working?",
        "a": "Keep doing the same thing",
        "b": "Give up completely",
        "c": "Adapt and try a different approach",
        "d": "Blame your team without changing anything",
        mmr: 95,
        tags: ["adaptation", "strategy", "decision-making"]
    },
    {
        "question": "What is one benefit of staying calm during games?",
        "a": "Staying calm makes you play worse",
        "b": "Emotions don't affect gameplay",
        "c": "Clear thinking helps you make better decisions",
        "d": "You should always be emotional",
        mmr: 90,
        tags: ["mindset", "mental-game", "decision-making"]
    },
    {
        "question": "Why is it good to take a break after several losses?",
        "a": "Breaks make you forget how to play",
        "b": "You should keep playing while frustrated",
        "c": "Breaks help you reset mentally and avoid playing while tilted",
        "d": "Breaks are for weak players only",
        mmr: 95,
        tags: ["mindset", "mental-game", "health"]
    },
    {
        "question": "What can you learn from watching professional players?",
        "a": "Nothing useful for your own games",
        "b": "Only entertainment",
        "c": "Better decision-making, positioning, and strategy",
        "d": "How to flame more effectively",
        mmr: 90,
        tags: ["improvement", "learning", "strategy"]
    },
    {
        "question": "What should you focus on when trying to improve?",
        "a": "Only your teammates' mistakes",
        "b": "Blaming the meta",
        "c": "Your own gameplay and decisions",
        "d": "Nothing, you're already perfect",
        mmr: 85,
        tags: ["improvement", "mindset", "self-assessment"]
    },
    {
        "question": "Why is practicing last-hitting important for carries?",
        "a": "Last-hitting is not important",
        "b": "Supports should last-hit instead",
        "c": "Better last-hitting means more gold and faster item timings",
        "d": "Last-hitting reduces your damage",
        mmr: 90,
        tags: ["carry", "farming", "practice"]
    },
    {
        "question": "What is one way to practice specific skills?",
        "a": "Never practice outside of real games",
        "b": "Only play for fun without focus",
        "c": "Use practice modes or focus on specific aspects in games",
        "d": "Practice is useless",
        mmr: 85,
        tags: ["improvement", "practice", "learning"]
    },
    {
        "question": "What does 'game sense' mean?",
        "a": "The graphics settings",
        "b": "How loud your audio is",
        "c": "Understanding what's happening and what to do next",
        "d": "Game sense doesn't exist",
        mmr: 80,
        tags: ["terminology", "game-sense", "fundamentals"]
    },
    {
        "question": "How do you develop better game sense?",
        "a": "By never thinking about the game",
        "b": "By blaming teammates",
        "c": "By playing more, watching replays, and learning patterns",
        "d": "Game sense can't be developed",
        mmr: 85,
        tags: ["game-sense", "improvement", "learning"]
    },
    {
        "question": "What should you do when you don't understand why you died?",
        "a": "Ignore it and move on",
        "b": "Blame lag",
        "c": "Watch the replay to see what happened and learn",
        "d": "Quit the game",
        mmr: 90,
        tags: ["improvement", "learning", "self-assessment"]
    },
    {
        "question": "Why is it helpful to watch your own replays?",
        "a": "Replays show nothing useful",
        "b": "Only professionals need to watch replays",
        "c": "You can spot mistakes and missed opportunities you didn't notice during the game",
        "d": "Replays make you play worse",
        mmr: 85,
        tags: ["improvement", "learning", "self-assessment"]
    },
    {
        "question": "What is a good goal for improving at Dota 2?",
        "a": "Win every single game",
        "b": "Never die in any game",
        "c": "Improve specific skills and make better decisions consistently",
        "d": "Get the most kills every game",
        mmr: 90,
        tags: ["improvement", "mindset", "goals"]
    },
    {
        "question": "Why shouldn't you only focus on your kill count?",
        "a": "Kills are the only thing that matters",
        "b": "Deaths are more important than kills",
        "c": "Winning requires objectives, farming, and teamwork, not just kills",
        "d": "Kill count determines your MMR directly",
        mmr: 85,
        tags: ["strategy", "objectives", "mindset"]
    },
    {
        "question": "What role does patience play in Dota 2?",
        "a": "Patience is useless",
        "b": "Always rush into fights without thinking",
        "c": "Waiting for the right moment to fight or engage often leads to better outcomes",
        "d": "Patience means never fighting",
        mmr: 90,
        tags: ["decision-making", "timing", "strategy"]
    },
    {
        "question": "What should you do when your team wants to fight but you're not ready?",
        "a": "Go AFK",
        "b": "Flame them for fighting",
        "c": "Communicate that you need more time and suggest waiting or play defensively",
        "d": "Let them all die without saying anything",
        mmr: 95,
        tags: ["communication", "teamwork", "decision-making"]
    }
];
exports.default = easyQuestions;
