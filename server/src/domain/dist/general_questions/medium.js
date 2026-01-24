"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mediumQuestions = [
    {
        question: 'At what time does the first set of bounty runes spawn (in a normal match)?',
        a: '0:00',
        b: '2:00',
        c: '3:00',
        d: '5:00',
        mmr: 180,
        tags: ["runes", "timing", "game-knowledge"]
    },
    {
        question: 'Which item is commonly used to remove most silences and many disables from yourself?',
        a: 'Aghanim\'s Scepter',
        b: "Linken's Sphere",
        c: 'Black King Bar',
        d: 'Refresher Orb',
        mmr: 190,
        tags: ["items", "counter-play", "mechanics"]
    },
    {
        question: 'What does True Sight let you do?',
        a: 'See units through Fog of War',
        b: 'See wards through Fog of War',
        c: 'Reveal invisible units and wards in an area',
        d: 'Instantly detect Roshan\'s HP',
        mmr: 195,
        tags: ["vision", "mechanics", "detection"]
    },
    {
        question: 'What is the main reason teams fight Roshan?',
        a: 'He drops a guaranteed Divine Rapier',
        b: 'He permanently buffs your creeps',
        c: 'He can drop Aegis (and other major rewards)',
        d: 'He opens a new lane permanently',
        mmr: 185,
        tags: ["roshan", "objectives", "strategy"]
    },
    {
        question: 'Which building must be destroyed before you can damage the enemy Ancient?',
        a: 'Any Barracks',
        b: 'Any Tier 3 tower',
        c: 'Both enemy Tier 4 towers',
        d: 'Both enemy Tier 2 towers',
        mmr: 200,
        tags: ["objectives", "structures", "game-knowledge"]
    },
    {
        question: 'What does "Break" do to most heroes?',
        a: 'Stops spell casting',
        b: 'Reduces movement speed to 0',
        c: 'Disables passive abilities',
        d: 'Removes all buffs on the target',
        mmr: 210,
        tags: ["mechanics", "debuffs", "abilities"]
    },
    {
        question: 'Which of these typically cancels a Town Portal Scroll?',
        a: 'Slow',
        b: 'Silence',
        c: 'Stun',
        d: 'Attack speed reduction',
        mmr: 175,
        tags: ["mechanics", "items", "crowd-control"]
    },
    {
        question: 'What\'s the main reward for killing Roshan early/mid game?',
        a: 'A guaranteed Divine Rapier',
        b: 'Permanent team-wide stats',
        c: 'Aegis of the Immortal',
        d: 'Free buyback for everyone',
        mmr: 180,
        tags: ["roshan", "objectives", "items"]
    },
    {
        question: 'What\'s the main reward for killing Roshan early/mid game?',
        a: 'A guaranteed Divine Rapier',
        b: 'Permanent team-wide stats',
        c: 'Aegis of the Immortal',
        d: 'Free buyback for everyone',
        mmr: 180,
        tags: ["roshan", "objectives", "items"]
    },
    {
        question: 'What\'s the biggest downside of buying back?',
        a: 'You lose your items temporarily',
        b: 'You can\'t TP for 10 minutes',
        c: 'It costs a lot of gold and increases your next death timer',
        d: 'Your hero level drops by 1',
        mmr: 205,
        tags: ["economy", "mechanics", "decision-making"]
    },
    {
        question: 'Which building must fall before the enemy Ancient can be damaged?',
        a: 'Any Tier 2 tower',
        b: 'Any Barracks',
        c: 'Both Tier 4 towers',
        d: 'Both Tier 3 towers',
        mmr: 200,
        tags: ["objectives", "structures", "game-knowledge"]
    },
    {
        question: 'What does "stacking" a neutral camp mean?',
        a: 'Killing neutrals with a spell',
        b: 'Pulling lane creeps into a camp',
        c: 'Timing a pull so a new set of neutrals spawns, creating extra creeps',
        d: 'Placing wards inside the camp to block it',
        mmr: 195,
        tags: ["support", "farming", "mechanics"]
    },
    {
        question: 'What does True Sight do?',
        a: 'Reveals heroes anywhere on the map',
        b: 'Reveals only Observer Wards',
        c: 'Reveals invisible units and wards in an area',
        d: 'Doubles your ward duration',
        mmr: 195,
        tags: ["vision", "mechanics", "detection"]
    },
    {
        question: 'What does "TP rotation" usually mean?',
        a: 'Swapping lanes every minute',
        b: 'Buying two TP scrolls',
        c: 'Teleporting to a fight to help another lane quickly',
        d: 'Teleporting Roshan to your team',
        mmr: 190,
        tags: ["mobility", "teamwork", "support"]
    },
    {
        question: 'What\'s a common reason Blink Dagger goes on cooldown when you try to use it?',
        a: 'You cast a spell recently',
        b: 'You moved too quickly',
        c: 'You took player damage in the last 3 seconds',
        d: 'You used a TP scroll',
        mmr: 200,
        tags: ["items", "mechanics", "timing"]
    },
    {
        question: 'What is usually the point of "dewarding"?',
        a: 'Removing your own wards to place new ones',
        b: 'Destroying enemy Observer Wards to deny vision',
        c: 'Blocking neutral camps',
        d: 'Stacking multiple camps at once',
        mmr: 195,
        tags: ["vision", "support", "strategy"]
    },
    {
        question: 'Which lane role is most often expected to create early pressure and be durable?',
        a: 'Carry',
        b: 'Hard Support',
        c: 'Offlaner',
        d: 'Mid',
        mmr: 185,
        tags: ["roles", "offlane", "strategy"]
    },
    {
        question: 'What does "high ground" advantage most commonly refer to?',
        a: 'Being at a higher MMR',
        b: 'Elevated terrain that gives miss chance and vision benefits',
        c: 'Having taller heroes',
        d: 'Being ahead in gold',
        mmr: 200,
        tags: ["mechanics", "positioning", "terrain"]
    },
    {
        question: 'What is the main value of an Observer Ward?',
        a: 'It damages nearby enemies',
        b: 'It provides vision of an area',
        c: 'It reveals Roshan\'s HP',
        d: 'It blocks neutral camps',
        mmr: 175,
        tags: ["vision", "support", "items"]
    },
    {
        question: 'What does "lane equilibrium" mostly describe?',
        a: 'How often runes spawn',
        b: 'Where the creep waves meet in lane',
        c: 'Tower attack speed',
        d: 'Hero level balance',
        mmr: 190,
        tags: ["laning", "lane-control", "mechanics"]
    },
    {
        question: 'Why is "drawing creep aggro" toward you useful when the lane is in a bad spot?',
        a: 'It makes your creeps stronger',
        b: 'It increases tower damage',
        c: 'It can pull the wave back and help you last hit safer',
        d: 'It instantly denies a creep',
        mmr: 195,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        question: "What’s the usual goal of “freezing” a lane near your tower (but not under it)?",
        a: 'To farm jungle camps instead',
        b: 'To make the enemy get more XP',
        c: 'To force the enemy to overextend and be vulnerable',
        d: 'To make your tower take damage faster',
        mmr: 200,
        tags: ["laning", "strategy", "map-control"]
    },
    {
        question: 'Why do supports often "body-block" the small camp at the start of a lane?',
        a: 'To stop runes from spawning',
        b: 'To make neutral items drop',
        c: 'To prevent the enemy from pulling and resetting the lane',
        d: 'To increase your own creep HP',
        mmr: 185,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        question: 'If your lane is pushing and you want to stop it, which action generally helps most?',
        a: 'Keep auto-attacking the creeps',
        b: 'Aggro enemy creeps under their tower',
        c: 'Deny your ranged creep and avoid unnecessary wave damage',
        d: 'Buy a second pair of boots',
        mmr: 190,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        question: 'Why is the ranged creep often the "priority" deny in lane control?',
        a: 'It gives no XP',
        b: 'It is always magic immune',
        c: 'It provides significant XP and affects how the wave pushes',
        d: 'Denying it heals your tower',
        mmr: 195,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        question: 'What’s a common reason to do a "single pull" instead of a full pull-through?',
        a: 'You want to instantly kill Roshan',
        b: 'You want the wave to push hard',
        c: 'You want to reduce your wave size without fully resetting it',
        d: 'You want to give the enemy extra farm',
        mmr: 180,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        question: 'When you pull and your lane creeps follow neutrals, what’s the main risk if the enemy contests?',
        a: 'Your tower becomes untargetable',
        b: 'You lose your courier',
        c: 'The enemy can farm both your creeps and the neutral camp',
        d: 'Your neutral camp spawns twice',
        mmr: 195,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        question: 'What usually happens if you "double wave" (have two allied creep waves together) by accident?',
        a: 'Your wave freezes forever',
        b: 'Your hero gains bonus armor',
        c: 'Your lane will shove forward quickly and be harder to control',
        d: 'The enemy tower stops attacking creeps',
        mmr: 190,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        question: "What’s the basic laning idea behind “securing the lotus/river objective” (when relevant) during lane?",
        a: 'It permanently increases base damage',
        b: 'It spawns extra catapults',
        c: 'It provides extra sustain/value that can swing trades and pressure',
        d: 'It makes you immune to slows',
        mmr: 195,
        tags: ["objectives", "map-control", "strategy"]
    },
    {
        question: "What’s the main reason you shouldn’t spam spells on the creep wave early (unless you mean to push)?",
        a: 'It lowers your hero’s level',
        b: 'It makes your items more expensive',
        c: 'It pushes the lane and can ruin your equilibrium',
        d: 'It stops denies from working',
        mmr: 190,
        tags: ["laning", "spell-management", "strategy"]
    },
    {
        question: "If you’re a support and your core is getting zoned, what’s often the best lane-focused fix?",
        a: 'Leave lane permanently at minute 1',
        b: 'Ignore the enemy and pull no matter what',
        c: 'Help trade resources, create space, and secure key last hits',
        d: 'Buy only damage items',
        mmr: 185,
        tags: ["support", "teamwork", "strategy"]
    },
    {
        question: 'What does "lane pressure" usually mean in a practical laning sense?',
        a: 'Having more neutral items',
        b: 'Having more wards in base',
        c: 'Forcing the enemy to react (use regen, back up, miss CS)',
        d: 'Clicking the enemy tower once',
        mmr: 190,
        tags: ["laning", "strategy", "map-control"]
    },
    {
        question: 'Why do players sometimes "drag creeps" behind their tower instead of last-hitting normally?',
        a: 'To spawn extra creeps',
        b: 'To increase their movement speed',
        c: 'To reposition the wave to a safer spot and break enemy control',
        d: 'To delete the enemy creep wave instantly',
        mmr: 195,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        question: "What’s the laning purpose of “keeping a sentry ready” in many matchups?",
        a: 'To increase your spell damage',
        b: 'To reveal Roshan',
        c: 'To remove enemy vision and/or unblock your pull camp',
        d: 'To make your courier faster',
        mmr: 190,
        tags: ["support", "vision", "strategy"]
    },
    {
        question: "If the enemy offlaner keeps pulling the wave into their side camp, what’s a common response?",
        a: 'Never contest it',
        b: 'TP to the other side of the map',
        c: 'Contest or mirror the pull so they can’t freely reset the lane',
        d: 'Start jungling at level 1 always',
        mmr: 185,
        tags: ["lane-control", "strategy", "counter-play"]
    },
    {
        question: "What’s one reliable sign you should stop trading and back up for a moment?",
        a: 'You just got a last hit',
        b: 'Your creeps are winning the fight',
        c: "You’re low on regen/HP and risk dying to a small combo",
        d: 'You bought a stick',
        mmr: 190,
        tags: ["decision-making", "lane-control", "strategy"]
    },
    {
        question: 'Why is “creep advantage” important when deciding to fight in lane?',
        a: 'Creeps do no damage',
        b: 'Creeps only attack towers',
        c: 'A bigger friendly wave adds damage and makes trades better',
        d: 'It reduces your XP gain',
        mmr: 195,
        tags: ["laning", "strategy", "fighting"]
    },
    {
        question: 'What is the laning benefit of "pulling at the correct timing window"?',
        a: 'It guarantees a kill every time',
        b: 'It gives bonus gold',
        c: 'It ensures your lane creeps actually meet the neutrals and reset the wave',
        d: 'It stops the enemy from using spells',
        mmr: 190,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        question: 'When is it usually bad to pull as a support?',
        a: 'When your core is full HP',
        b: 'When your courier is alive',
        c: 'When your core will be left alone and can be killed or zoned off CS',
        d: 'When you have wards in stock',
        mmr: 185,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        question: "What’s the main laning reason to buy an early Magic Stick/Wand in many lanes?",
        a: 'It increases attack range',
        b: 'It blocks creep aggro',
        c: 'It can swing trades by giving burst sustain when spells are used',
        d: 'It makes you invisible',
        mmr: 190,
        tags: ["items", "lane-control", "strategy"]
    },
    {
        "question": "You’re a core with a small lead. What farming choice most often protects your economy while still growing it?",
        "a": "Farm the deepest enemy jungle every minute",
        "b": "Only sit in base near your fountain",
        "c": "Farm in areas you can escape from quickly while keeping lanes pushed enough to see threats coming",
        "d": "Stop farming entirely and only chase kills",
        mmr: 200,
        tags: ["farming", "economy", "map-control"]
    },
    {
        "question": "What is a common “farm efficiency” mistake right after you clear a wave?",
        "a": "Buying items at the shop",
        "b": "Using a spell to secure a last hit",
        "c": "Wandering with no plan instead of chaining into the nearest camp/objective",
        "d": "Checking the minimap",
        mmr: 195,
        tags: ["farming", "economy", "decision-making"]
    },
    {
        "question": "Why can pushing a lane wave before jungling increase your overall economy?",
        "a": "It stops neutral camps from spawning",
        "b": "It makes your hero gain bonus armor",
        "c": "It pressures towers and forces enemy heroes to show, creating safer farm and more map space",
        "d": "It guarantees Roshan dies",
        mmr: 190,
        tags: ["farming", "objectives", "map-control"]
    },
    {
        "question": "You have 2000 gold saved and you’re farming near danger. What’s usually the best economy habit?",
        "a": "Keep saving until you can buy a full item",
        "b": "Buy only consumables forever",
        "c": "Buy key components earlier to reduce the cost of dying with unspent gold and to speed up your farm/survivability",
        "d": "Sell your items to lower net worth risk",
        mmr: 195,
        tags: ["economy", "decision-making", "farming"]
    },
    {
        "question": "What does it usually mean to “optimize a farming pattern”?",
        "a": "Only farm one camp repeatedly",
        "b": "Avoid lane creeps all game",
        "c": "Clear waves/camps in a route that minimizes walking time and matches spawn timings",
        "d": "Buy random items to fill slots",
        mmr: 190,
        tags: ["farming", "economy", "strategy"]
    },
    {
        "question": "Which situation most often makes a high GPM less meaningful?",
        "a": "You are farming lane waves",
        "b": "You are buying items",
        "c": "You farm a lot but never convert it into objectives or map control, so the lead doesn’t compound",
        "d": "You last hit ranged creeps",
        mmr: 195,
        tags: ["economy", "objectives", "strategy"]
    },
    {
        "question": "Why is repeatedly dying in the same “greedy” farm area an economy disaster?",
        "a": "Deaths only matter for supports",
        "b": "Dying increases your GPM",
        "c": "It costs time, may feed streak gold, and shrinks your safe map, reducing future farm",
        "d": "It stops your courier from working",
        mmr: 200,
        tags: ["economy", "decision-making", "farming"]
    },
    {
        "question": "Your team has three cores and they keep taking the same triangle camps. What’s the best economy fix?",
        "a": "Keep doing it so you can protect each other",
        "b": "Supports should take all lane waves instead",
        "c": "Split farm zones and use wave clear to push lanes so the team expands safe areas instead of overlapping",
        "d": "Stop farming and only smoke every minute",
        mmr: 195,
        tags: ["economy", "teamwork", "strategy"]
    },
    {
        "question": "What is a common reason lane waves are more urgent than jungle camps in many moments?",
        "a": "Jungle camps give no gold",
        "b": "Lane waves are always safer",
        "c": "Lane waves can die to towers/teammates soon, so delaying them can waste guaranteed gold/XP",
        "d": "Lane waves permanently increase damage",
        mmr: 190,
        tags: ["economy", "objectives", "strategy"]
    },
    {
        "question": "What is “information cost” in the context of farming?",
        "a": "The price of items in the shop",
        "b": "The gold cost of wards",
        "c": "Showing on a lane wave reveals your location and can let enemies choose a gank or objective response",
        "d": "How much gold you lose to neutral creeps",
        mmr: 195,
        tags: ["economy", "map-control", "strategy"]
    },
    {
        "question": "When is it generally correct to stop farming and join a fight as a core?",
        "a": "Every time a teammate pings",
        "b": "Only when you are level 30",
        "c": "When the fight can lead to an objective or protects a major objective, and your presence changes the outcome",
        "d": "Never—fights are always bad for economy",
        mmr: 200,
        tags: ["decision-making", "teamwork", "objectives"]
    },
    {
        "question": "Why does taking towers often increase your farm efficiency later?",
        "a": "Towers drop neutral items",
        "b": "Towers give infinite gold",
        "c": "Towers open the map, making lanes safer to collect and letting your team farm more areas",
        "d": "Towers reduce your respawn time",
        mmr: 195,
        tags: ["objectives", "map-control", "economy"]
    },
    {
        "question": "What’s a good economy reason to keep a TP scroll available while farming?",
        "a": "It increases your base damage",
        "b": "It makes you immune to slows",
        "c": "It reduces downtime by letting you escape danger or quickly join an objective-fight window",
        "d": "It makes neutrals spawn faster",
        mmr: 190,
        tags: ["items", "economy", "map-control"]
    },
    {
        "question": "You are behind and your carry is trying to recover. What is usually the best team economy behavior?",
        "a": "Take your carry’s safest farm because you need items too",
        "b": "All five heroes farm separate lanes constantly",
        "c": "Enable the carry’s safe farm with vision and lane management, and avoid feeding more gold to the enemy",
        "d": "Force nonstop fights to “come back faster”",
        mmr: 195,
        tags: ["teamwork", "strategy", "economy"]
    },
    {
        "question": "What is 'farm overlap' on a team?",
        "a": "When two heroes buy the same item",
        "b": "When two heroes share the same courier",
        "c": "When multiple heroes take the same farm sources, reducing total team income",
        "d": "When your wave meets under your tower",
        mmr: 190,
        tags: ["economy", "teamwork", "strategy"]
    },
    {
        "question": "What’s a common way to reduce walking downtime in the midgame?",
        "a": "Walk between distant camps with no lane plan",
        "b": "Farm only the largest camp on the map",
        "c": "Chain a lane wave into nearby camps and reposition based on the next wave timing",
        "d": "Stand in fog and wait for fights",
        mmr: 195,
        tags: ["farming", "economy", "map-control"]
    },
    {
        "question": "You’re deciding whether to keep buyback. Which economy rule is most accurate?",
        "a": "Always keep buyback from minute 1",
        "b": "Never keep buyback because it delays items",
        "c": "Keep buyback when key objectives are threatened (Rosh/high ground) and a death could lose the game state; otherwise invest to hit important timings",
        "d": "Only supports should have buyback",
        mmr: 200,
        tags: ["economy", "decision-making", "strategy"]
    },
    {
        "question": "After winning a fight, which follow-up most often gives the biggest economy swing?",
        "a": "Chasing one support for 30 seconds",
        "b": "Returning to your jungle immediately",
        "c": "Taking an objective (tower/Roshan) or stealing enemy resources/vision to increase future safe farm",
        "d": "Buying extra clarities for your teammates",
        mmr: 195,
        tags: ["economy", "objectives", "strategy"]
    },
    {
        "question": "Why is repeatedly farming the same ‘safe’ small area sometimes bad even if you never die?",
        "a": "Safe farm gives no gold",
        "b": "Neutral camps stop respawning in safe areas",
        "c": "It can cap your growth and leave other lanes/resources wasted; pushing lanes and expanding map control can increase total income",
        "d": "It makes your hero slower",
        mmr: 200,
        tags: ["economy", "farming", "map-control"]
    },
    {
        "question": "What's a key reason item components can improve farm efficiency before the full item is finished?",
        "a": "Components always give more damage than full items",
        "b": "Components reduce your XP gain",
        "c": "Components can add survivability or clear speed now, reducing deaths/downtime and accelerating the rest of your farm",
        "d": "Components prevent enemies from using wards",
        mmr: 195,
        tags: ["items", "economy", "farming"]
    },
    {
        "question": "What information can you gather from seeing a ward placed on the minimap?",
        "a": "Nothing useful",
        "b": "Only enemy hero positions",
        "c": "Enemy movement patterns, gank paths, and farming locations",
        "d": "Roshan's exact health",
        mmr: 190,
        tags: ["vision", "map-awareness", "strategy"]
    },
    {
        "question": "How does tracking enemy ward cooldowns help your team?",
        "a": "It doesn't help at all",
        "b": "It makes your wards last longer",
        "c": "It tells you when enemies likely have limited vision for smoke ganks",
        "d": "It increases your movement speed",
        mmr: 195,
        tags: ["vision", "map-awareness", "strategy"]
    },
    {
        "question": "Why should you keep track of enemy item progressions?",
        "a": "To copy their builds exactly",
        "b": "For screenshot purposes",
        "c": "To anticipate power spikes and adjust your play accordingly",
        "d": "Items don't matter in Dota 2",
        mmr: 190,
        tags: ["map-awareness", "strategy", "decision-making"]
    },
    {
        "question": "What does controlling the enemy jungle provide?",
        "a": "Instant victory",
        "b": "Extra hero abilities",
        "c": "Map pressure, farm denial, and safer farming for your team",
        "d": "Respawn time reduction",
        mmr: 195,
        tags: ["map-control", "strategy", "objectives"]
    },
    {
        "question": "When should you prioritize dewarding over placing your own wards?",
        "a": "Never, always place wards first",
        "b": "Only in the late game",
        "c": "When enemy vision is limiting your team's movements or farming safety",
        "d": "Every single time",
        mmr: 190,
        tags: ["vision", "map-control", "strategy"]
    },
    {
        "question": "What is 'split pushing' and when is it effective?",
        "a": "Pushing all lanes at once with your whole team",
        "b": "Never pushing any lane",
        "c": "One or more heroes pushing a different lane while enemies are occupied elsewhere",
        "d": "Only pushing middle lane",
        mmr: 195,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "What does 'trading objectives' mean?",
        "a": "Selling items to buy new ones",
        "b": "Swapping heroes with teammates",
        "c": "Taking a tower on one side of the map while the enemy takes one on the other",
        "d": "Trading gold with enemy heroes",
        mmr: 190,
        tags: ["strategy", "objectives", "map-control"]
    },
    {
        "question": "When should your team consider taking Roshan?",
        "a": "Only when all 10 heroes are level 25",
        "b": "Randomly whenever you walk by the pit",
        "c": "After winning a teamfight or when you have draft/item advantage to do it safely",
        "d": "Never in any circumstance",
        mmr: 195,
        tags: ["roshan", "objectives", "strategy"]
    },
    {
        "question": "What is 'map pressure' and why is it important?",
        "a": "The weight of the map file",
        "b": "Having more heroes selected",
        "c": "Threatening multiple objectives to force enemy reactions and create opportunities",
        "d": "Standing still in one location",
        mmr: 190,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "How do you effectively control the tempo of the game?",
        "a": "By never taking any objectives",
        "b": "By letting the enemy dictate everything",
        "c": "By timing your aggression with power spikes and forcing fights when ahead",
        "d": "By picking only support heroes",
        mmr: 195,
        tags: ["strategy", "decision-making", "teamwork"]
    },
    {
        "question": "What should you prioritize when playing from behind?",
        "a": "Taking risky fights constantly",
        "b": "Diving tier 4 towers",
        "c": "Safe farming, vision control, and catching out-of-position enemies",
        "d": "Selling all your items",
        mmr: 200,
        tags: ["strategy", "decision-making", "teamwork"]
    },
    {
        "question": "When is it worth sacrificing a tower to gain other advantages?",
        "a": "Never sacrifice any tower",
        "b": "Always let towers fall without defending",
        "c": "When defending would cost multiple hero deaths or you can trade for a better objective",
        "d": "Only after 60 minutes",
        mmr: 195,
        tags: ["strategy", "objectives", "decision-making"]
    },
    {
        "question": "What is 'kiting' in teamfights?",
        "a": "Standing completely still",
        "b": "Running directly at enemies",
        "c": "Moving and attacking to maintain distance from melee enemies",
        "d": "Disconnecting from the game",
        mmr: 200,
        tags: ["fighting", "mechanics", "strategy"]
    },
    {
        "question": "Why is target selection important in teamfights?",
        "a": "It's not important, hit anyone",
        "b": "Always focus the tankiest hero",
        "c": "Focusing the right targets maximizes damage output and fight impact",
        "d": "You should never attack in teamfights",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What does 'saving' important abilities mean in teamfights?",
        "a": "Never using your abilities",
        "b": "Using all abilities immediately on cooldown",
        "c": "Holding key disables or ultimates for high-priority targets or crucial moments",
        "d": "Abilities don't matter",
        mmr: 190,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "When should you disengage from a teamfight?",
        "a": "Never disengage, always fight to the death",
        "b": "At the very start of every fight",
        "c": "When the fight is clearly lost and retreating saves lives for defense",
        "d": "Only after your entire team is dead",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What is 'zoning' in teamfights?",
        "a": "Falling asleep during the fight",
        "b": "Grouping all 5 heroes in one spot",
        "c": "Positioning to threaten or control space and prevent enemies from engaging freely",
        "d": "Running in circles",
        mmr: 190,
        tags: ["fighting", "positioning", "strategy"]
    },
    {
        "question": "How do you play around enemy Black King Bar (BKB) timings?",
        "a": "Ignore it completely",
        "b": "Use all magic damage on BKB targets",
        "c": "Focus on physical damage sources or wait out BKB duration before using key spells",
        "d": "Immediately surrender",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What does 'buying back' strategically mean?",
        "a": "Always buyback on cooldown",
        "b": "Never buyback under any circumstance",
        "c": "Using buyback when it can save important objectives or win crucial fights",
        "d": "Buyback only to farm jungle",
        mmr: 200,
        tags: ["economy", "strategy", "decision-making"]
    },
    {
        "question": "What makes a good team composition?",
        "a": "5 hard carries",
        "b": "5 supports with no damage",
        "c": "A balance of damage types, disables, roles, and win conditions",
        "d": "All melee or all ranged",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "Why is it important to have both magic and physical damage?",
        "a": "It's not important, one type is enough",
        "b": "To look cooler",
        "c": "To avoid being fully countered by one defensive item type like BKB or armor",
        "d": "To reduce game file size",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What is a 'counter pick' in drafting?",
        "a": "Picking the same hero as the enemy",
        "b": "Random hero selection",
        "c": "Choosing a hero that has advantages against an enemy hero's abilities or playstyle",
        "d": "Always picking the newest hero",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "When should you prioritize banning heroes?",
        "a": "Ban random heroes",
        "b": "Never use bans",
        "c": "Ban heroes that counter your strategy or are very strong in the current patch",
        "d": "Only ban heroes you personally don't like",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What does 'flex picking' mean in drafts?",
        "a": "Picking weak heroes",
        "b": "Not picking at all",
        "c": "Picking heroes that can play multiple roles to hide your strategy",
        "d": "Picking only strength heroes",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "As a mid player, what should you prioritize after winning your lane?",
        "a": "Continue farming mid for 40 minutes",
        "b": "Go AFK in fountain",
        "c": "Rotate to other lanes to create pressure and help teammates",
        "d": "Feed the enemy carry",
        mmr: 190,
        tags: ["roles", "mid", "strategy"]
    },
    {
        "question": "What should an offlaner focus on in the early game?",
        "a": "Stealing carry's farm",
        "b": "Staying in fountain",
        "c": "Getting levels, disrupting the enemy carry, and creating space",
        "d": "Farming their own jungle non-stop",
        mmr: 185,
        tags: ["roles", "offlane", "strategy"]
    },
    {
        "question": "How should you communicate when you want to initiate a fight?",
        "a": "Say nothing and hope teammates follow",
        "b": "Flame your team for not reading your mind",
        "c": "Use pings and voice/chat to signal your intention before engaging",
        "d": "Wait until after the fight to mention it",
        mmr: 190,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "What information is important to share about missing enemies?",
        "a": "Their cosmetic items",
        "b": "Nothing, keep it secret",
        "c": "Which heroes are missing, when you last saw them, and their likely direction",
        "d": "Only their hero name",
        mmr: 195,
        tags: ["communication", "map-awareness", "strategy"]
    },
    {
        "question": "Why should you communicate your ultimate cooldown status?",
        "a": "It's not important",
        "b": "To brag about your hero",
        "c": "So teammates know whether you're ready for fights or need time",
        "d": "To confuse the enemy",
        mmr: 190,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "How can you help shot-call without being bossy?",
        "a": "Scream at everyone",
        "b": "Never make any suggestions",
        "c": "Make suggestions and ask for input rather than demanding actions",
        "d": "Mute all teammates",
        mmr: 195,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "What should you do when teammates disagree on strategy?",
        "a": "Start arguing for 10 minutes",
        "b": "Intentionally feed",
        "c": "Quickly discuss and commit to one plan together",
        "d": "Each do your own thing with no coordination",
        mmr: 190,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "How can you maintain focus in a long, difficult game?",
        "a": "Give up and complain",
        "b": "Start blaming teammates",
        "c": "Take deep breaths, focus on your next objective, and stay positive",
        "d": "Alt-tab and watch videos",
        mmr: 195,
        tags: ["mental-game", "focus", "strategy"]
    },
    {
        "question": "What's a good way to handle losing streaks?",
        "a": "Play 20 more games while tilted",
        "b": "Blame matchmaking and teammates for everything",
        "c": "Take a break, review what went wrong, and come back with a clear mind",
        "d": "Make a new account every loss",
        mmr: 190,
        tags: ["mental-game", "strategy", "improvement"]
    },
    {
        "question": "How can watching your replays improve your play?",
        "a": "Replays are useless",
        "b": "They only show what you already know",
        "c": "You can spot mistakes and missed opportunities you didn't notice during the game",
        "d": "They make you worse by overthinking",
        mmr: 195,
        tags: ["improvement", "strategy", "self-analysis"]
    },
    {
        "question": "What should you focus on when trying to improve at one specific role?",
        "a": "Play every role randomly",
        "b": "Only focus on getting kills",
        "c": "Study role-specific fundamentals, timings, and decision-making",
        "d": "Copy professional players exactly without understanding why",
        mmr: 190,
        tags: ["improvement", "roles", "strategy"]
    },
    {
        "question": "Why is staying calm after early game mistakes important?",
        "a": "It's not important, flame yourself and team",
        "b": "Early mistakes guarantee losses",
        "c": "Many games are winnable with good mid and late game decisions",
        "d": "So you can make the same mistakes again",
        mmr: 195,
        tags: ["mental-game", "strategy", "decision-making"]
    },
    {
        "question": "What does 'itemizing against the enemy' mean?",
        "a": "Buying the same items as enemies",
        "b": "Selling all your items",
        "c": "Purchasing items that counter enemy heroes' abilities or damage types",
        "d": "Only buying cosmetic items",
        mmr: 190,
        tags: ["items", "strategy", "decision-making"]
    },
    {
        "question": "When should you consider getting a defensive item over a damage item?",
        "a": "Never, always buy damage",
        "b": "Only when you have 6 damage items already",
        "c": "When you're dying too quickly to use your damage effectively in fights",
        "d": "Only on support heroes",
        mmr: 195,
        tags: ["items", "strategy", "decision-making"]
    },
    {
        "question": "How can you adapt your playstyle if your lane is going poorly?",
        "a": "Keep doing the same thing and hope it works",
        "b": "Give up and feed more",
        "c": "Play safer, ask for rotations, or consider jungle/pulling to recover",
        "d": "Blame your teammates in all chat",
        mmr: 190,
        tags: ["strategy", "adaptation", "decision-making"]
    },
    {
        "question": "What should you do if the enemy is grouping as 5 and your team isn't ready to fight?",
        "a": "Fight 1v5 repeatedly",
        "b": "Complain in chat",
        "c": "Defend high ground safely, farm other lanes, and avoid being caught",
        "d": "Disconnect",
        mmr: 195,
        tags: ["strategy", "decision-making", "teamwork"]
    },
    {
        "question": "Why is learning from better players helpful?",
        "a": "It's not helpful at all",
        "b": "You should only learn from worse players",
        "c": "They can show you more efficient strategies and decision-making patterns",
        "d": "To copy them without understanding",
        mmr: 190,
        tags: ["improvement", "strategy", "learning"]
    },
    {
        "question": "What does 'understanding your win condition' mean?",
        "a": "Randomly playing without a plan",
        "b": "Always trying to get the most kills",
        "c": "Knowing what your team needs to do to win based on draft and game state",
        "d": "Hoping the enemy disconnects",
        mmr: 195,
        tags: ["strategy", "decision-making", "teamwork"]
    },
    {
        "question": "When should you prioritize farming over fighting?",
        "a": "Always fight, never farm",
        "b": "Always farm, never fight",
        "c": "When your hero needs items to be effective and there's no important objective at stake",
        "d": "Randomly decide each time",
        mmr: 190,
        tags: ["strategy", "decision-making", "farming"]
    },
    {
        "question": "What is 'wave manipulation' in laning?",
        "a": "Making creeps dance",
        "b": "Deleting creep waves",
        "c": "Controlling where creeps meet by adjusting aggro and last hits",
        "d": "Ignoring creeps completely",
        mmr: 195,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        "question": "Why might you want to push the wave before leaving lane?",
        "a": "To grief your carry",
        "b": "It's always bad to push",
        "c": "So enemies miss CS and XP to their tower while you're gone",
        "d": "To make the game harder",
        mmr: 190,
        tags: ["laning", "strategy", "map-control"]
    },
    {
        "question": "What does 'efficiency' mean in Dota 2 farming?",
        "a": "Farming as slowly as possible",
        "b": "Only killing heroes",
        "c": "Maximizing gold and experience gain per minute with minimal wasted time",
        "d": "Standing AFK in jungle",
        mmr: 195,
        tags: ["farming", "economy", "strategy"]
    },
    {
        "question": "When is it worth TP-ing to defend a tower?",
        "a": "Every single tower, always",
        "b": "Never defend any tower",
        "c": "When you can successfully defend without dying or you're trading for an equal objective",
        "d": "Only tier 4 towers",
        mmr: 190,
        tags: ["strategy", "decision-making", "teamwork"]
    },
    {
        "question": "What makes smoked ganks more effective than regular ganks?",
        "a": "They deal more damage",
        "b": "They give bonus gold",
        "c": "Smoke makes you invisible to wards, allowing unexpected positioning",
        "d": "They make you immune to all damage",
        mmr: 195,
        tags: ["strategy", "ganking", "map-control"]
    },
    {
        "question": "How do you know when your team has a timing advantage?",
        "a": "You never have timing advantages",
        "b": "Only by guessing randomly",
        "c": "When your key heroes have important items or levels before the enemy's counters come online",
        "d": "When the in-game clock shows an even number",
        mmr: 190,
        tags: ["strategy", "timing", "teamwork"]
    },
    {
        "question": "What does placing a Sentry Ward in your jungle primarily accomplish?",
        "a": "It gives bonus experience to nearby heroes",
        "b": "It increases creep spawn rates",
        "c": "It reveals enemy Observer Wards and invisible heroes in that area",
        "d": "It blocks neutral camp spawns",
        mmr: 195,
        tags: ["vision", "map-control", "strategy"]
    },
    {
        "question": "How can you estimate where enemy wards might be placed?",
        "a": "Wards are always in the same spots",
        "b": "You can't estimate ward positions",
        "c": "Observe where enemies move confidently or where your team gets ganked repeatedly",
        "d": "Only supports can estimate ward positions",
        mmr: 190,
        tags: ["vision", "map-awareness", "strategy"]
    },
    {
        "question": "Why is warding Roshan pit approaches important?",
        "a": "It makes Roshan respawn faster",
        "b": "It damages Roshan automatically",
        "c": "It lets you see enemy attempts to take Roshan and contest appropriately",
        "d": "It prevents Roshan from dropping Aegis",
        mmr: 195,
        tags: ["vision", "objectives", "strategy"]
    },
    {
        "question": "What does 'ward blocking' a camp accomplish?",
        "a": "It makes the camp spawn stronger neutrals",
        "b": "It gives you gold every minute",
        "c": "It prevents neutral creeps from spawning, denying enemy farm",
        "d": "It increases your team's vision range",
        mmr: 190,
        tags: ["vision", "map-control", "strategy"]
    },
    {
        "question": "When should you prioritize offensive wards over defensive ones?",
        "a": "Never place offensive wards",
        "b": "Always place offensive wards regardless of game state",
        "c": "When you have map control and want to set up ganks or protect your farming cores in aggressive positions",
        "d": "Only in the first 5 minutes",
        mmr: 195,
        tags: ["vision", "map-control", "strategy"]
    },
    {
        "question": "What information can you gain from seeing enemy supports missing from lanes?",
        "a": "Nothing useful",
        "b": "They're always in fountain",
        "c": "They might be warding, stacking, or setting up ganks",
        "d": "They've disconnected from the game",
        mmr: 190,
        tags: ["map-awareness", "strategy", "ganking"]
    },
    {
        "question": "How does night vision affect your map awareness strategy?",
        "a": "Night vision is identical to day vision",
        "b": "Night vision only affects supports",
        "c": "Most heroes see less at night, making positioning and ward placement more critical",
        "d": "Night vision gives bonus gold",
        mmr: 195,
        tags: ["map-awareness", "strategy", "vision"]
    },
    {
        "question": "Why should you track enemy teleport scroll usage?",
        "a": "TP scrolls don't matter",
        "b": "Tracking TPs is impossible",
        "c": "Knowing who used TP helps predict who can respond to ganks or defend towers",
        "d": "TP usage gives you bonus experience",
        mmr: 190,
        tags: ["map-awareness", "strategy", "decision-making"]
    },
    {
        "question": "What does 'playing around vision' mean?",
        "a": "Ignoring where wards might be",
        "b": "Only moving at night",
        "c": "Adjusting your movements and positioning based on likely enemy ward locations",
        "d": "Standing still to avoid detection",
        mmr: 195,
        tags: ["map-awareness", "strategy", "positioning"]
    },
    {
        "question": "How can you use the fog of war to your advantage when escaping?",
        "a": "Fog of war doesn't help escapes",
        "b": "Always run in straight lines",
        "c": "Break line of sight and juke through trees or terrain to lose pursuers",
        "d": "Fog of war only affects enemies",
        mmr: 190,
        tags: ["mechanics", "strategy", "escape"]
    },
    {
        "question": "What is the benefit of placing deep wards in enemy territory?",
        "a": "Deep wards give bonus gold",
        "b": "They make enemy heroes weaker",
        "c": "They provide early warning of enemy movements and rotations from their safe areas",
        "d": "Deep wards never get dewarded",
        mmr: 195,
        tags: ["vision", "map-control", "strategy"]
    },
    {
        "question": "Why is it important to note when you deward enemy observers?",
        "a": "Dewarding gives no information",
        "b": "It only matters for your own statistics",
        "c": "It tells you the enemy likely has reduced vision in that area for the next few minutes",
        "d": "Dewarding makes your wards last longer",
        mmr: 190,
        tags: ["vision", "map-control", "strategy"]
    },
    {
        "question": "What should you do when you suspect an area is warded but can't deward immediately?",
        "a": "Keep moving through that area carelessly",
        "b": "Give up on that part of the map",
        "c": "Avoid showing there or use smoke to move through without being seen",
        "d": "Stand in the warded area and wait",
        mmr: 195,
        tags: ["strategy", "map-control", "decision-making"]
    },
    {
        "question": "How does controlling both outposts affect your map awareness?",
        "a": "Outposts provide no vision",
        "b": "Only one outpost matters",
        "c": "Controlling outposts provides vision and TP points, making map movement and awareness easier",
        "d": "Outposts only give experience",
        mmr: 190,
        tags: ["map-control", "strategy", "vision"]
    },
    {
        "question": "What does 'baiting vision' mean in advanced play?",
        "a": "Vision can't be baited",
        "b": "It means never showing on the map",
        "c": "Intentionally showing in one area while your team moves elsewhere to create false assumptions",
        "d": "Placing fake wards",
        mmr: 195,
        tags: ["strategy", "map-control", "deception"]
    },
    {
        "question": "When should you consider taking the enemy's tier 2 tower?",
        "a": "Immediately at the start of the game",
        "b": "Never take tier 2 towers",
        "c": "After securing tier 1 and when you have enough control to push safely",
        "d": "Only after destroying all barracks",
        mmr: 190,
        tags: ["objectives", "strategy", "map-control"]
    },
    {
        "question": "What is 'wave cutting' behind enemy lines?",
        "a": "Attacking your own creeps",
        "b": "It's an illegal strategy",
        "c": "Killing the enemy creep wave before it reaches their tower to apply pressure and deny farm",
        "d": "Cutting waves gives the enemy bonus gold",
        mmr: 195,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "Why might you want to take all three tier 1 towers before pushing tier 2?",
        "a": "You can't take tier 2 until all tier 1 are down",
        "b": "Tier 1 towers respawn",
        "c": "It opens the entire map for your team to farm safely and denies enemy safe farming areas",
        "d": "Tier 1 towers give more gold than tier 2",
        mmr: 190,
        tags: ["objectives", "strategy", "map-control"]
    },
    {
        "question": "What does 'pressuring multiple lanes' accomplish?",
        "a": "It weakens your own position",
        "b": "It gives enemies more gold",
        "c": "It forces enemies to split up or choose which objective to defend, creating opportunities",
        "d": "It only works with five heroes together",
        mmr: 195,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "When should you trade your tier 1 tower for an enemy objective?",
        "a": "Never trade any tower",
        "b": "Trade towers randomly",
        "c": "When you can get a better objective like their tier 1, Roshan, or multiple kills",
        "d": "Only after 60 minutes",
        mmr: 190,
        tags: ["strategy", "objectives", "decision-making"]
    },
    {
        "question": "What is the purpose of 'showing' on one side of the map as a team?",
        "a": "Showing provides no strategic value",
        "b": "To farm all together inefficiently",
        "c": "To draw enemy attention while a split pusher applies pressure elsewhere",
        "d": "To confuse your own team",
        mmr: 195,
        tags: ["strategy", "map-control", "deception"]
    },
    {
        "question": "How do you effectively defend against a split push strategy?",
        "a": "Ignore the split pusher completely",
        "b": "Send all five heroes to catch them",
        "c": "Send one or two heroes to match the split push while others defend or pressure elsewhere",
        "d": "Give up all towers",
        mmr: 190,
        tags: ["strategy", "map-control", "defense"]
    },
    {
        "question": "What is 'objective priority' in mid-game decision making?",
        "a": "All objectives are equally valuable",
        "b": "Only kills matter",
        "c": "Determining which towers, Roshan, or map control is most valuable to take at that moment",
        "d": "Objective priority doesn't exist",
        mmr: 195,
        tags: ["strategy", "decision-making", "objectives"]
    },
    {
        "question": "Why might you smoke to enter the enemy jungle?",
        "a": "Smokes give bonus damage",
        "b": "To make your heroes move faster permanently",
        "c": "To avoid enemy wards and catch farming heroes or set up ganks safely",
        "d": "Smoking in the jungle blocks camps",
        mmr: 190,
        tags: ["strategy", "ganking", "map-control"]
    },
    {
        "question": "What does 'controlling the triangle' mean?",
        "a": "Drawing shapes on the map",
        "b": "A specific hero ability",
        "c": "Securing the area between your jungle and nearest lane for safe farming",
        "d": "Controlling three heroes at once",
        mmr: 195,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "When is it worth forcing a fight at Roshan even if you don't want it?",
        "a": "Never contest Roshan",
        "b": "Always fight at Roshan regardless",
        "c": "When the enemy is taking it and getting Aegis would give them too large an advantage",
        "d": "Only if all your heroes are alive",
        mmr: 190,
        tags: ["strategy", "objectives", "decision-making"]
    },
    {
        "question": "What is 'map starvation' as a strategy?",
        "a": "Reducing the map file size",
        "b": "Deleting parts of the map",
        "c": "Taking map control to limit where enemies can safely farm, choking their economy",
        "d": "Map starvation doesn't exist",
        mmr: 195,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "How does taking barracks in one lane change your macro strategy?",
        "a": "It doesn't change anything",
        "b": "It makes that lane weaker",
        "c": "It creates constant pressure in that lane with super creeps, allowing your team to focus elsewhere",
        "d": "Barracks respawn immediately",
        mmr: 190,
        tags: ["strategy", "map-control", "objectives"]
    },
    {
        "question": "What is the risk of over-committing to high ground pushes?",
        "a": "There is no risk",
        "b": "High ground pushes always succeed",
        "c": "Defending team has vision and positioning advantages, making failed pushes costly",
        "d": "You gain extra gold for failing",
        mmr: 195,
        tags: ["strategy", "decision-making", "fighting"]
    },
    {
        "question": "Why might you bait the enemy into fighting you near Roshan pit?",
        "a": "Roshan helps you fight",
        "b": "Fighting near Roshan gives bonus armor",
        "c": "You can quickly take Roshan after winning the fight, or use pit terrain to your advantage",
        "d": "Roshan pit fights are always bad",
        mmr: 190,
        tags: ["strategy", "objectives", "fighting"]
    },
    {
        "question": "What does 'applying pressure without showing' mean?",
        "a": "Being invisible permanently",
        "b": "Never pushing any lanes",
        "c": "Pushing lanes with creeps while your heroes stay hidden, forcing enemy responses",
        "d": "Pressure requires showing all five heroes",
        mmr: 195,
        tags: ["strategy", "map-control", "deception"]
    },
    {
        "question": "What is a 'lineup initiator' in teamfight context?",
        "a": "The first hero picked in draft",
        "b": "The carry hero",
        "c": "A hero with abilities that can start teamfights effectively, often with AoE disable",
        "d": "Any support hero",
        mmr: 190,
        tags: ["fighting", "strategy", "team-composition"]
    },
    {
        "question": "Why is it important to track enemy buyback status?",
        "a": "Buyback status doesn't matter",
        "b": "Only your own buyback matters",
        "c": "Knowing who can buyback affects whether you should push high ground or take fights",
        "d": "Buyback status is always visible",
        mmr: 195,
        tags: ["strategy", "decision-making", "team-composition"]
    },
    {
        "question": "What does 'fighting with creeps' mean?",
        "a": "Never fight near creeps",
        "b": "Creeps don't affect fights",
        "c": "Timing teamfights when you have a strong creep wave adds damage and tankiness",
        "d": "Only fight when no creeps are present",
        mmr: 190,
        tags: ["fighting", "strategy", "lane-control"]
    },
    {
        "question": "How do you approach teamfights when your team has better late game?",
        "a": "Fight constantly from minute 1",
        "b": "Never take any fights",
        "c": "Avoid unnecessary fights early, scale with farm, then fight when strong",
        "d": "Late game doesn't matter",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What is 'counter-initiation' in teamfights?",
        "a": "Never initiating fights",
        "b": "Running away before fights start",
        "c": "Responding to enemy initiation with your own powerful abilities to turn the fight",
        "d": "Counter-initiation isn't a real concept",
        mmr: 190,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "Why might you want to split your team during a siege?",
        "a": "Splitting always weakens your team",
        "b": "To make calling easier",
        "c": "To threaten multiple lanes and spread out against AoE abilities",
        "d": "Splitting only works with 10 heroes",
        mmr: 195,
        tags: ["strategy", "map-control", "team-composition"]
    },
    {
        "question": "What does 'baiting cooldowns' before a fight mean?",
        "a": "Cooldowns can't be baited",
        "b": "Using all your abilities first",
        "c": "Forcing enemies to use important abilities before you fully commit to the teamfight",
        "d": "Waiting for your own cooldowns indefinitely",
        mmr: 190,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "When should you focus enemy supports in a teamfight?",
        "a": "Always ignore supports",
        "b": "Always focus supports first",
        "c": "When they're out of position and easy to kill, or to remove key disables/saves",
        "d": "Supports are unkillable",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What is 'repositioning' during a teamfight?",
        "a": "Standing completely still",
        "b": "Running away from all fights",
        "c": "Moving to better positions to use abilities, avoid damage, or threaten priority targets",
        "d": "Repositioning means teleporting to base",
        mmr: 190,
        tags: ["fighting", "strategy", "positioning"]
    },
    {
        "question": "How do you play teamfights when the enemy has a Faceless Void with Chronosphere?",
        "a": "Group tightly together always",
        "b": "Stand still and wait for Chronosphere",
        "c": "Spread out to avoid multiple heroes getting caught, and save key abilities for after Chrono",
        "d": "Chronosphere can't be played around",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What does 'peeling' for your carry specifically involve?",
        "a": "Running away and leaving your carry",
        "b": "Taking your carry's farm",
        "c": "Using disables and positioning to keep enemy divers away from your carry",
        "d": "Peeling only works on support heroes",
        mmr: 190,
        tags: ["fighting", "strategy", "teamwork"]
    },
    {
        "question": "When should you use AoE abilities in teamfights?",
        "a": "Only when hitting one enemy",
        "b": "Never use AoE abilities",
        "c": "When you can hit multiple enemies or control key areas during the fight",
        "d": "Immediately at the start regardless of positioning",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What is 'fight spacing' as a team?",
        "a": "Standing in one spot as five heroes",
        "b": "Fighting one at a time",
        "c": "Positioning to avoid AoE while staying close enough to support each other",
        "d": "Spacing means fighting in different lanes",
        mmr: 190,
        tags: ["fighting", "strategy", "positioning"]
    },
    {
        "question": "Why might you retreat and reset during a teamfight?",
        "a": "Retreating is always giving up",
        "b": "Never retreat once a fight starts",
        "c": "To wait for cooldowns, avoid bad terrain, or reposition for a better re-engagement",
        "d": "Resetting means abandoning the game",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What does 'playing the backline' mean for certain heroes?",
        "a": "Always staying in fountain",
        "b": "Never entering fights",
        "c": "Positioning behind your frontline to safely deal damage or use key abilities",
        "d": "Backline play is only for ranged heroes",
        mmr: 190,
        tags: ["fighting", "strategy", "positioning"]
    },
    {
        "question": "How should you approach teamfights when you have a big area ultimate like Ravage?",
        "a": "Use it on cooldown on one hero",
        "b": "Never use your ultimate",
        "c": "Wait for enemies to group or commit before using it for maximum impact",
        "d": "Use it before the fight starts",
        mmr: 195,
        tags: ["fighting", "strategy", "decision-making"]
    },
    {
        "question": "What is the purpose of 'fighting from fog' as a team?",
        "a": "Fog provides no advantage",
        "b": "To confuse your own team",
        "c": "To initiate with the element of surprise before enemies can react or position",
        "d": "Fighting from fog reduces damage",
        mmr: 190,
        tags: ["fighting", "strategy", "deception"]
    },
    {
        "question": "What makes a draft 'timing-dependent'?",
        "a": "All drafts have the same timing",
        "b": "Timing doesn't matter in drafts",
        "c": "The draft is strongest at specific stages and must win before enemies scale",
        "d": "Timing-dependent means playing faster",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "Why is having 'catch' important in a draft?",
        "a": "Catch refers to farming neutrals",
        "b": "Catch means catching the courier",
        "c": "Having abilities to catch and lock down mobile or elusive enemy heroes",
        "d": "Catch is only for professional players",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What does 'draft synergy' mean?",
        "a": "Picking the same attribute heroes",
        "b": "Random hero selection",
        "c": "Picking heroes whose abilities and timings work well together",
        "d": "Synergy means picking all carries",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "When should you pick heroes with 'global presence' like Nature's Prophet?",
        "a": "Never pick global heroes",
        "b": "Only in turbo mode",
        "c": "When you want to apply pressure across the map and help lanes from anywhere",
        "d": "Global presence doesn't provide advantages",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What is a 'scaling draft' designed to do?",
        "a": "Win in the first 10 minutes",
        "b": "Never fight",
        "c": "Survive the early game and become stronger in the late game",
        "d": "Scaling drafts are always weaker",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "Why might you draft multiple heroes that can push lanes?",
        "a": "Pushing is always bad",
        "b": "Only one pusher is allowed",
        "c": "To apply pressure on multiple lanes simultaneously and take objectives faster",
        "d": "Pushing heroes can't fight",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What does 'first pick priority' mean in drafting?",
        "a": "The first pick always loses",
        "b": "Pick order doesn't matter",
        "c": "Securing strong heroes early before they can be banned or picked by the enemy",
        "d": "First pick is always a support",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "How does having both burst and sustained damage benefit a draft?",
        "a": "Only one damage type is needed",
        "b": "Damage types don't matter",
        "c": "Allows you to kill quickly or grind down tanky heroes depending on the situation",
        "d": "Burst and sustain can't coexist",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What is a 'win condition' in draft terminology?",
        "a": "Getting the most kills",
        "b": "Picking the newest heroes",
        "c": "The primary strategy or heroes your team relies on to win the game",
        "d": "Win conditions are random",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "Why might you draft a 'tanky frontline' hero?",
        "a": "Tanky heroes deal the most damage",
        "b": "To lose fights faster",
        "c": "To absorb damage, create space, and enable your damage dealers to operate safely",
        "d": "Frontline heroes are useless",
        mmr: 190,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "What does 'outdrafting' the enemy mean?",
        "a": "Drafting faster than them",
        "b": "Picking random heroes",
        "c": "Creating a team composition that has inherent advantages against their draft",
        "d": "Outdrafting doesn't exist",
        mmr: 195,
        tags: ["drafting", "strategy", "team-composition"]
    },
    {
        "question": "As a position 5 support, what should you prioritize after the laning phase?",
        "a": "Farming all the lanes",
        "b": "Staying in fountain",
        "c": "Providing vision, enabling cores, and setting up plays with utility",
        "d": "Building only damage items",
        mmr: 190,
        tags: ["roles", "support", "strategy"]
    },
    {
        "question": "What should a position 4 support focus on compared to position 5?",
        "a": "They have identical roles",
        "b": "Position 4 never buys items",
        "c": "Position 4 typically has higher farm priority and focuses more on playmaking and roaming",
        "d": "Position 4 stays in lane the entire game",
        mmr: 195,
        tags: ["roles", "support", "strategy"]
    },
    {
        "question": "How should a carry player respond when their team is fighting but they're not ready?",
        "a": "Join every fight regardless",
        "b": "Never communicate",
        "c": "Communicate that you need more time and suggest disengaging or stalling",
        "d": "Let the team die without saying anything",
        mmr: 190,
        tags: ["roles", "carry", "strategy"]
    },
    {
        "question": "What is the mid player's role during the midgame?",
        "a": "Stay in mid lane until the game ends",
        "b": "Never leave mid",
        "c": "Use level and item advantages to pressure side lanes and create space",
        "d": "Farm jungle exclusively",
        mmr: 195,
        tags: ["roles", "mid", "strategy"]
    },
    {
        "question": "When should an offlaner prioritize joining fights over farming?",
        "a": "Never join fights",
        "b": "Join every single fight",
        "c": "When their impact in the fight outweighs the farm they'd get, especially early-mid game",
        "d": "Offlaners can't fight",
        mmr: 190,
        tags: ["roles", "offlane", "strategy"]
    },
    {
        "question": "What does 'creating space' mean for an offlaner?",
        "a": "Destroying terrain",
        "b": "Standing in one spot",
        "c": "Drawing enemy attention and resources to allow carries to farm safely",
        "d": "Space creation gives bonus gold",
        mmr: 195,
        tags: ["strategy", "offlane", "teamwork"]
    },
    {
        "question": "How should a support player handle limited gold income?",
        "a": "Steal carry's farm",
        "b": "Buy only expensive items",
        "c": "Prioritize cost-effective items that provide utility and help the team",
        "d": "Never buy items",
        mmr: 190,
        tags: ["support", "economy", "strategy"]
    },
    {
        "question": "What is 'role flexibility' and why is it valuable?",
        "a": "Flexibility means playing badly",
        "b": "Only play one role forever",
        "c": "Being able to play multiple roles helps you understand team dynamics and draft better",
        "d": "Flexibility confuses your teammates",
        mmr: 195,
        tags: ["strategy", "team-composition", "adaptability"]
    },
    {
        "question": "When should a carry consider buying team-oriented items over pure damage?",
        "a": "Never buy utility items",
        "b": "Always buy only damage",
        "c": "When the team lacks crucial utility like detection, saves, or disables",
        "d": "Carries should never help the team",
        mmr: 190,
        tags: ["items", "strategy", "team-composition"]
    },
    {
        "question": "What should you communicate when you're about to use a major ultimate?",
        "a": "Nothing, keep it secret",
        "b": "Only after you've used it",
        "c": "Alert your team so they can position and follow up appropriately",
        "d": "Communication wastes time",
        mmr: 195,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "How can you effectively communicate Roshan timing to your team?",
        "a": "Never mention Roshan",
        "b": "Spam chat constantly",
        "c": "Use chat wheel or voice to announce when Roshan respawns or is low",
        "d": "Assume everyone tracks it themselves",
        mmr: 190,
        tags: ["communication", "objectives", "strategy"]
    },
    {
        "question": "What is the benefit of using pings effectively?",
        "a": "Pings annoy teammates",
        "b": "Pings do nothing",
        "c": "Pings quickly draw attention to important information without cluttering voice chat",
        "d": "Spam pings for everything",
        mmr: 195,
        tags: ["communication", "strategy", "teamwork"]
    },
    {
        "question": "How should you respond when a teammate suggests a questionable play?",
        "a": "Flame them immediately",
        "b": "Ignore them completely",
        "c": "Discuss briefly and either commit together or suggest an alternative",
        "d": "Report them",
        mmr: 190,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "Why is it important to communicate your item timings?",
        "a": "Item timings are secret information",
        "b": "Items don't affect team strategy",
        "c": "Teammates can plan around your power spikes and coordinate fights or objectives",
        "d": "Only professionals need to communicate items",
        mmr: 195,
        tags: ["communication", "strategy", "teamwork"]
    },
    {
        "question": "What should you do when multiple teammates are calling different shots?",
        "a": "Do nothing and wait",
        "b": "Split up and try all plans",
        "c": "Quickly decide on one plan together and commit as a team",
        "d": "Argue for 5 minutes",
        mmr: 190,
        tags: ["communication", "teamwork", "strategy"]
    },
    {
        "question": "How can you maintain positive communication when losing?",
        "a": "Blame everyone",
        "b": "Give up and stay silent",
        "c": "Focus on what you can still do to win and encourage the team",
        "d": "Spam surrender vote",
        mmr: 195,
        tags: ["mental-game", "communication", "strategy"]
    },
    {
        "question": "What is 'efficient communication' in Dota 2?",
        "a": "Never communicating",
        "b": "Talking constantly about everything",
        "c": "Sharing critical information concisely without cluttering comms",
        "d": "Only using all-chat",
        mmr: 190,
        tags: ["communication", "strategy", "teamwork"]
    },
    {
        "question": "Why should you call out enemy ability cooldowns?",
        "a": "Cooldowns don't matter",
        "b": "Enemy abilities are always available",
        "c": "Knowing when key abilities are down creates windows for your team to engage safely",
        "d": "Tracking cooldowns is impossible",
        mmr: 195,
        tags: ["communication", "strategy", "teamwork"]
    },
    {
        "question": "How can you communicate your lack of resources without sounding negative?",
        "a": "Stay silent and hope for the best",
        "b": "Flame your team for not helping",
        "c": "Clearly state you need time or resources and suggest how the team can adjust",
        "d": "Give up and stop playing",
        mmr: 190,
        tags: ["communication", "strategy", "teamwork"]
    },
    {
        "question": "What is 'performance review' after a loss?",
        "a": "Blaming teammates post-game",
        "b": "Ignoring what happened",
        "c": "Analyzing what went wrong and what you could improve individually",
        "d": "Only reviewing wins",
        mmr: 195,
        tags: ["improvement", "strategy", "self-analysis"]
    },
    {
        "question": "How does maintaining a consistent sleep schedule help Dota performance?",
        "a": "Sleep doesn't affect gaming",
        "b": "Less sleep makes you play better",
        "c": "Proper rest improves reaction time, decision-making, and focus",
        "d": "Only physical sports require sleep",
        mmr: 190,
        tags: ["mental-game", "improvement", "strategy"]
    },
    {
        "question": "What is 'mental reset' between games?",
        "a": "Forgetting everything you learned",
        "b": "Playing immediately without break",
        "c": "Taking a moment to clear your mind and approach the next game fresh",
        "d": "Mental resets make you worse",
        mmr: 195,
        tags: ["mental-game", "strategy", "focus"]
    },
    {
        "question": "Why is setting small, achievable goals important for improvement?",
        "a": "Goals don't help improvement",
        "b": "Only set impossible goals",
        "c": "Small goals provide clear direction and measurable progress, maintaining motivation",
        "d": "Goals create pressure only",
        mmr: 190,
        tags: ["improvement", "strategy", "goal-setting"]
    },
    {
        "question": "How can you avoid burnout in Dota 2?",
        "a": "Play 20 hours straight daily",
        "b": "Never take breaks",
        "c": "Balance playing with breaks, other activities, and don't force yourself when frustrated",
        "d": "Burnout doesn't exist",
        mmr: 195,
        tags: ["mental-game", "improvement", "strategy"]
    },
    {
        "question": "What is 'emotional momentum' in a match?",
        "a": "Momentum is a myth",
        "b": "Only physical momentum matters",
        "c": "How confidence and morale shifts during a game can affect performance",
        "d": "Emotions don't affect gameplay",
        mmr: 190,
        tags: ["mental-game", "strategy", "performance"]
    },
    {
        "question": "How should you handle a teammate who's playing poorly?",
        "a": "Flame them the entire game",
        "b": "Give up immediately",
        "c": "Stay supportive and focus on what the team can still do together",
        "d": "Report them during the game",
        mmr: 195,
        tags: ["teamwork", "strategy", "mental-game"]
    },
    {
        "question": "What is 'result-oriented thinking' and why is it problematic?",
        "a": "Results are all that matters",
        "b": "Results don't matter at all",
        "c": "Judging decisions only by outcomes ignores correct play that had bad luck",
        "d": "Result-oriented thinking improves learning",
        mmr: 190,
        tags: ["mental-game", "strategy", "decision-making"]
    },
    {
        "question": "Why is focusing on personal improvement better than focusing on MMR?",
        "a": "MMR is the only thing that matters",
        "b": "Personal improvement doesn't affect MMR",
        "c": "Improving skills naturally leads to MMR gains while reducing frustration from losses",
        "d": "MMR and skill are unrelated",
        mmr: 195,
        tags: ["mental-game", "strategy", "improvement"]
    },
    {
        "question": "How does watching professional matches help you improve?",
        "a": "Pro matches are entertainment only",
        "b": "You can't learn from pros",
        "c": "Observing high-level decision-making, positioning, and strategies provides learning opportunities",
        "d": "Pro play is completely different from pubs",
        mmr: 190,
        tags: ["improvement", "strategy", "learning"]
    },
    {
        "question": "What should you learn from dying in an unusual way?",
        "a": "Nothing, it was just bad luck",
        "b": "Blame the game balance",
        "c": "Understand what combination killed you and how to avoid or counter it next time",
        "d": "Deaths teach nothing",
        mmr: 195,
        tags: ["improvement", "strategy", "self-analysis"]
    },
    {
        "question": "Why is adapting your skill build situationally important?",
        "a": "Always skill the same way",
        "b": "Skill builds don't matter",
        "c": "Different matchups and game states benefit from different skill priorities",
        "d": "Only one skill build works per hero",
        mmr: 190,
        tags: ["strategy", "adaptation", "decision-making"]
    },
    {
        "question": "When should you consider changing your starting item build?",
        "a": "Never change starting items",
        "b": "Change randomly every game",
        "c": "When facing different lane matchups that require different sustain or stats",
        "d": "Starting items are fixed",
        mmr: 195,
        tags: ["items", "strategy", "adaptation"]
    },
    {
        "question": "What does 'reading the game state' mean?",
        "a": "Looking at the screen",
        "b": "Reading patch notes",
        "c": "Assessing the current situation to determine optimal next actions",
        "d": "Game state can't be read",
        mmr: 190,
        tags: ["strategy", "decision-making", "awareness"]
    },
    {
        "question": "How can you adapt when your team's early game plan fails?",
        "a": "Give up immediately",
        "b": "Keep forcing the same plan",
        "c": "Shift to a defensive farming strategy and look for different win conditions",
        "d": "Blame draft and stop trying",
        mmr: 195,
        tags: ["strategy", "adaptation", "decision-making"]
    },
    {
        "question": "Why might you buy different items on the same hero in different games?",
        "a": "Items should always be identical",
        "b": "To confuse yourself",
        "c": "Different enemy heroes and situations require different item responses",
        "d": "Item builds are permanently fixed",
        mmr: 190,
        tags: ["items", "strategy", "adaptation"]
    },
    {
        "question": "What is 'matchup knowledge' and how do you develop it?",
        "a": "Matchups don't exist",
        "b": "All matchups are the same",
        "c": "Understanding hero interactions through experience, research, and analysis",
        "d": "Matchup knowledge is innate only",
        mmr: 195,
        tags: ["strategy", "learning", "improvement"]
    },
    {
        "question": "When should you adapt your positioning in fights?",
        "a": "Never change positioning",
        "b": "Position randomly each fight",
        "c": "Adjust based on enemy threat priorities and your role in that specific fight",
        "d": "Positioning doesn't matter",
        mmr: 190,
        tags: ["fighting", "strategy", "positioning"]
    },
    {
        "question": "How does learning from losses differ from learning from wins?",
        "a": "You can't learn from losses",
        "b": "Only wins teach you anything",
        "c": "Losses reveal mistakes and weaknesses more clearly than wins",
        "d": "Learning is identical in both cases",
        mmr: 195,
        tags: ["improvement", "strategy", "self-analysis"]
    },
    {
        "question": "What is the value of understanding patch changes?",
        "a": "Patches don't affect gameplay",
        "b": "Ignore all patch notes",
        "c": "Knowing changes helps you adapt strategies and understand meta shifts",
        "d": "Patches only affect professional play",
        mmr: 190,
        tags: ["strategy", "adaptation", "game-knowledge"]
    }
];
exports.default = mediumQuestions;
