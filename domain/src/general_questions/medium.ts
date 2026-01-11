const mediumQuestions = [
    {
        question: 'At what time does the first set of bounty runes spawn (in a normal match)?',
        a: '0:00',
        b: '2:00',
        c: '3:00',
        d: '5:00'
    },
    {
        question: 'Which item is commonly used to remove most silences and many disables from yourself?',
        a: 'Aghanim’s Scepter',
        b: "Linken’s Sphere",
        c: 'Black King Bar',
        d: 'Refresher Orb'
    },
    {
        question: 'What does True Sight let you do?',
        a: 'See units through Fog of War',
        b: 'See wards through Fog of War',
        c: 'Reveal invisible units and wards in an area',
        d: 'Instantly detect Roshan’s HP'
    },
    {
        question: 'What is the main reason teams fight Roshan?',
        a: 'He drops a guaranteed Divine Rapier',
        b: 'He permanently buffs your creeps',
        c: 'He can drop Aegis (and other major rewards)',
        d: 'He opens a new lane permanently'
    },
    {
        question: 'Which building must be destroyed before you can damage the enemy Ancient?',
        a: 'Any Barracks',
        b: 'Any Tier 3 tower',
        c: 'Both enemy Tier 4 towers',
        d: 'Both enemy Tier 2 towers'
    },
    {
        question: 'What does “Break” do to most heroes?',
        a: 'Stops spell casting',
        b: 'Reduces movement speed to 0',
        c: 'Disables passive abilities',
        d: 'Removes all buffs on the target'
    },
    {
        question: 'Which of these typically cancels a Town Portal Scroll?',
        a: 'Slow',
        b: 'Silence',
        c: 'Stun',
        d: 'Attack speed reduction'
    },
    {
        question: 'What’s the main reward for killing Roshan early/mid game?',
        a: 'A guaranteed Divine Rapier',
        b: 'Permanent team-wide stats',
        c: 'Aegis of the Immortal',
        d: 'Free buyback for everyone'
    },
    {
        question: 'What’s the main reward for killing Roshan early/mid game?',
        a: 'A guaranteed Divine Rapier',
        b: 'Permanent team-wide stats',
        c: 'Aegis of the Immortal',
        d: 'Free buyback for everyone'
    },
    {
        question: 'What’s the biggest downside of buying back?',
        a: 'You lose your items temporarily',
        b: 'You can’t TP for 10 minutes',
        c: 'It costs a lot of gold and increases your next death timer',
        d: 'Your hero level drops by 1'
    },
    {
        question: 'Which building must fall before the enemy Ancient can be damaged?',
        a: 'Any Tier 2 tower',
        b: 'Any Barracks',
        c: 'Both Tier 4 towers',
        d: 'Both Tier 3 towers'
    },
    {
        question: 'What does “stacking” a neutral camp mean?',
        a: 'Killing neutrals with a spell',
        b: 'Pulling lane creeps into a camp',
        c: 'Timing a pull so a new set of neutrals spawns, creating extra creeps',
        d: 'Placing wards inside the camp to block it'
    },
    {
        question: 'What does True Sight do?',
        a: 'Reveals heroes anywhere on the map',
        b: 'Reveals only Observer Wards',
        c: 'Reveals invisible units and wards in an area',
        d: 'Doubles your ward duration'
    },
    {
        question: 'What does “TP rotation” usually mean?',
        a: 'Swapping lanes every minute',
        b: 'Buying two TP scrolls',
        c: 'Teleporting to a fight to help another lane quickly',
        d: 'Teleporting Roshan to your team'
    },
    {
        question: 'What’s a common reason Blink Dagger goes on cooldown when you try to use it?',
        a: 'You’re silenced',
        b: 'You’re rooted',
        c: 'You took damage from an enemy source recently',
        d: 'It’s daytime'
    },
    {
        question: 'What is usually the point of “dewarding”?',
        a: 'To increase your spell damage',
        b: 'To make neutrals stronger',
        c: 'To remove enemy vision by killing their wards',
        d: 'To reduce your death timer'
    },
    {
        question: 'Which lane role is most often expected to create early pressure and be durable?',
        a: 'Safe lane carry',
        b: 'Mid',
        c: 'Offlaner',
        d: 'Hard support'
    },
    {
        question: 'What does “high ground” advantage most commonly refer to?',
        a: 'Extra gold per minute',
        b: 'Faster courier speed',
        c: 'Defenders having a vision/attack advantage when enemies push uphill',
        d: 'Guaranteed critical strikes'
    },
    {
        question: 'What is the main value of an Observer Ward?',
        a: 'Reveals invisibility',
        b: 'Gives bonus armor',
        c: 'Provides vision in an area',
        d: 'Blocks neutral camps'
    },
    {
        question: 'What does “lane equilibrium” mostly describe?',
        a: 'How many runes are on the map',
        b: 'The gold difference between teams',
        c: 'Where the creep wave meets and stays in the lane',
        d: 'How fast Roshan respawns'
    },
    {
        question: 'Why is “drawing creep aggro” toward you useful when the lane is in a bad spot?',
        a: 'It makes your creeps stronger',
        b: 'It increases tower damage',
        c: 'It can pull the wave back and help you last hit safer',
        d: 'It instantly denies a creep'
    },
    {
        question: "What’s the usual goal of “freezing” a lane near your tower (but not under it)?",
        a: 'To farm jungle camps instead',
        b: 'To make the enemy get more XP',
        c: 'To force the enemy to overextend and be vulnerable',
        d: 'To make your tower take damage faster'
    },
    {
        question: 'Why do supports often “body-block” the small camp at the start of a lane?',
        a: 'To stop runes from spawning',
        b: 'To make neutral items drop',
        c: 'To prevent the enemy from pulling and resetting the lane',
        d: 'To increase your own creep HP'
    },
    {
        question: 'If your lane is pushing and you want to stop it, which action generally helps most?',
        a: 'Keep auto-attacking the creeps',
        b: 'Aggro enemy creeps under their tower',
        c: 'Deny your ranged creep and avoid unnecessary wave damage',
        d: 'Buy a second pair of boots'
    },
    {
        question: 'Why is the ranged creep often the “priority” deny in lane control?',
        a: 'It gives no XP',
        b: 'It is always magic immune',
        c: 'It provides significant XP and affects how the wave pushes',
        d: 'Denying it heals your tower'
    },
    {
        question: 'What’s a common reason to do a “single pull” instead of a full pull-through?',
        a: 'You want to instantly kill Roshan',
        b: 'You want the wave to push hard',
        c: 'You want to reduce your wave size without fully resetting it',
        d: 'You want to give the enemy extra farm'
    },
    {
        question: 'When you pull and your lane creeps follow neutrals, what’s the main risk if the enemy contests?',
        a: 'Your tower becomes untargetable',
        b: 'You lose your courier',
        c: 'The enemy can farm both your creeps and the neutral camp',
        d: 'Your neutral camp spawns twice'
    },
    {
        question: 'What usually happens if you “double wave” (have two allied creep waves together) by accident?',
        a: 'Your wave freezes forever',
        b: 'Your hero gains bonus armor',
        c: 'Your lane will shove forward quickly and be harder to control',
        d: 'The enemy tower stops attacking creeps'
    },
    {
        question: "What’s the basic laning idea behind “securing the lotus/river objective” (when relevant) during lane?",
        a: 'It permanently increases base damage',
        b: 'It spawns extra catapults',
        c: 'It provides extra sustain/value that can swing trades and pressure',
        d: 'It makes you immune to slows'
    },
    {
        question: "What’s the main reason you shouldn’t spam spells on the creep wave early (unless you mean to push)?",
        a: 'It lowers your hero’s level',
        b: 'It makes your items more expensive',
        c: 'It pushes the lane and can ruin your equilibrium',
        d: 'It stops denies from working'
    },
    {
        question: "If you’re a support and your core is getting zoned, what’s often the best lane-focused fix?",
        a: 'Leave lane permanently at minute 1',
        b: 'Ignore the enemy and pull no matter what',
        c: 'Help trade resources, create space, and secure key last hits',
        d: 'Buy only damage items'
    },
    {
        question: 'What does “lane pressure” usually mean in a practical laning sense?',
        a: 'Having more neutral items',
        b: 'Having more wards in base',
        c: 'Forcing the enemy to react (use regen, back up, miss CS)',
        d: 'Clicking the enemy tower once'
    },
    {
        question: 'Why do players sometimes “drag creeps” behind their tower instead of last-hitting normally?',
        a: 'To spawn extra creeps',
        b: 'To increase their movement speed',
        c: 'To reposition the wave to a safer spot and break enemy control',
        d: 'To delete the enemy creep wave instantly'
    },
    {
        question: "What’s the laning purpose of “keeping a sentry ready” in many matchups?",
        a: 'To increase your spell damage',
        b: 'To reveal Roshan',
        c: 'To remove enemy vision and/or unblock your pull camp',
        d: 'To make your courier faster'
    },
    {
        question: "If the enemy offlaner keeps pulling the wave into their side camp, what’s a common response?",
        a: 'Never contest it',
        b: 'TP to the other side of the map',
        c: 'Contest or mirror the pull so they can’t freely reset the lane',
        d: 'Start jungling at level 1 always'
    },
    {
        question: "What’s one reliable sign you should stop trading and back up for a moment?",
        a: 'You just got a last hit',
        b: 'Your creeps are winning the fight',
        c: "You’re low on regen/HP and risk dying to a small combo",
        d: 'You bought a stick'
    },
    {
        question: 'Why is “creep advantage” important when deciding to fight in lane?',
        a: 'Creeps do no damage',
        b: 'Creeps only attack towers',
        c: 'A bigger friendly wave adds damage and makes trades better',
        d: 'It reduces your XP gain'
    },
    {
        question: 'What is the laning benefit of “pulling at the correct timing window”?',
        a: 'It guarantees a kill every time',
        b: 'It gives bonus gold',
        c: 'It ensures your lane creeps actually meet the neutrals and reset the wave',
        d: 'It stops the enemy from using spells'
    },
    {
        question: 'When is it usually bad to pull as a support?',
        a: 'When your core is full HP',
        b: 'When your courier is alive',
        c: 'When your core will be left alone and can be killed or zoned off CS',
        d: 'When you have wards in stock'
    },
    {
        question: "What’s the main laning reason to buy an early Magic Stick/Wand in many lanes?",
        a: 'It increases attack range',
        b: 'It blocks creep aggro',
        c: 'It can swing trades by giving burst sustain when spells are used',
        d: 'It makes you invisible'
    },
    {
        "question": "You’re a core with a small lead. What farming choice most often protects your economy while still growing it?",
        "a": "Farm the deepest enemy jungle every minute",
        "b": "Only sit in base near your fountain",
        "c": "Farm in areas you can escape from quickly while keeping lanes pushed enough to see threats coming",
        "d": "Stop farming entirely and only chase kills"
    },
    {
        "question": "What is a common “farm efficiency” mistake right after you clear a wave?",
        "a": "Buying items at the shop",
        "b": "Using a spell to secure a last hit",
        "c": "Wandering with no plan instead of chaining into the nearest camp/objective",
        "d": "Checking the minimap"
    },
    {
        "question": "Why can pushing a lane wave before jungling increase your overall economy?",
        "a": "It stops neutral camps from spawning",
        "b": "It makes your hero gain bonus armor",
        "c": "It pressures towers and forces enemy heroes to show, creating safer farm and more map space",
        "d": "It guarantees Roshan dies"
    },
    {
        "question": "You have 2000 gold saved and you’re farming near danger. What’s usually the best economy habit?",
        "a": "Keep saving until you can buy a full item",
        "b": "Buy only consumables forever",
        "c": "Buy key components earlier to reduce the cost of dying with unspent gold and to speed up your farm/survivability",
        "d": "Sell your items to lower net worth risk"
    },
    {
        "question": "What does it usually mean to “optimize a farming pattern”?",
        "a": "Only farm one camp repeatedly",
        "b": "Avoid lane creeps all game",
        "c": "Clear waves/camps in a route that minimizes walking time and matches spawn timings",
        "d": "Buy random items to fill slots"
    },
    {
        "question": "Which situation most often makes a high GPM less meaningful?",
        "a": "You are farming lane waves",
        "b": "You are buying items",
        "c": "You farm a lot but never convert it into objectives or map control, so the lead doesn’t compound",
        "d": "You last hit ranged creeps"
    },
    {
        "question": "Why is repeatedly dying in the same “greedy” farm area an economy disaster?",
        "a": "Deaths only matter for supports",
        "b": "Dying increases your GPM",
        "c": "It costs time, may feed streak gold, and shrinks your safe map, reducing future farm",
        "d": "It stops your courier from working"
    },
    {
        "question": "Your team has three cores and they keep taking the same triangle camps. What’s the best economy fix?",
        "a": "Keep doing it so you can protect each other",
        "b": "Supports should take all lane waves instead",
        "c": "Split farm zones and use wave clear to push lanes so the team expands safe areas instead of overlapping",
        "d": "Stop farming and only smoke every minute"
    },
    {
        "question": "What is a common reason lane waves are more urgent than jungle camps in many moments?",
        "a": "Jungle camps give no gold",
        "b": "Lane waves are always safer",
        "c": "Lane waves can die to towers/teammates soon, so delaying them can waste guaranteed gold/XP",
        "d": "Lane waves permanently increase damage"
    },
    {
        "question": "What is “information cost” in the context of farming?",
        "a": "The price of items in the shop",
        "b": "The gold cost of wards",
        "c": "Showing on a lane wave reveals your location and can let enemies choose a gank or objective response",
        "d": "How much gold you lose to neutral creeps"
    },
    {
        "question": "When is it generally correct to stop farming and join a fight as a core?",
        "a": "Every time a teammate pings",
        "b": "Only when you are level 30",
        "c": "When the fight can lead to an objective or protects a major objective, and your presence changes the outcome",
        "d": "Never—fights are always bad for economy"
    },
    {
        "question": "Why does taking towers often increase your farm efficiency later?",
        "a": "Towers drop neutral items",
        "b": "Towers give infinite gold",
        "c": "Towers open the map, making lanes safer to collect and letting your team farm more areas",
        "d": "Towers reduce your respawn time"
    },
    {
        "question": "What’s a good economy reason to keep a TP scroll available while farming?",
        "a": "It increases your base damage",
        "b": "It makes you immune to slows",
        "c": "It reduces downtime by letting you escape danger or quickly join an objective-fight window",
        "d": "It makes neutrals spawn faster"
    },
    {
        "question": "You are behind and your carry is trying to recover. What is usually the best team economy behavior?",
        "a": "Take your carry’s safest farm because you need items too",
        "b": "All five heroes farm separate lanes constantly",
        "c": "Enable the carry’s safe farm with vision and lane management, and avoid feeding more gold to the enemy",
        "d": "Force nonstop fights to “come back faster”"
    },
    {
        "question": "What is “farm overlap” on a team?",
        "a": "When two heroes buy the same item",
        "b": "When two heroes share the same courier",
        "c": "When multiple heroes take the same farm sources, reducing total team income",
        "d": "When your wave meets under your tower"
    },
    {
        "question": "What’s a common way to reduce walking downtime in the midgame?",
        "a": "Walk between distant camps with no lane plan",
        "b": "Farm only the largest camp on the map",
        "c": "Chain a lane wave into nearby camps and reposition based on the next wave timing",
        "d": "Stand in fog and wait for fights"
    },
    {
        "question": "You’re deciding whether to keep buyback. Which economy rule is most accurate?",
        "a": "Always keep buyback from minute 1",
        "b": "Never keep buyback because it delays items",
        "c": "Keep buyback when key objectives are threatened (Rosh/high ground) and a death could lose the game state; otherwise invest to hit important timings",
        "d": "Only supports should have buyback"
    },
    {
        "question": "After winning a fight, which follow-up most often gives the biggest economy swing?",
        "a": "Chasing one support for 30 seconds",
        "b": "Returning to your jungle immediately",
        "c": "Taking an objective (tower/Roshan) or stealing enemy resources/vision to increase future safe farm",
        "d": "Buying extra clarities for your teammates"
    },
    {
        "question": "Why is repeatedly farming the same ‘safe’ small area sometimes bad even if you never die?",
        "a": "Safe farm gives no gold",
        "b": "Neutral camps stop respawning in safe areas",
        "c": "It can cap your growth and leave other lanes/resources wasted; pushing lanes and expanding map control can increase total income",
        "d": "It makes your hero slower"
    },
    {
        "question": "What's a key reason item components can improve farm efficiency before the full item is finished?",
        "a": "Components always give more damage than full items",
        "b": "Components reduce your XP gain",
        "c": "Components can add survivability or clear speed now, reducing deaths/downtime and accelerating the rest of your farm",
        "d": "Components prevent enemies from using wards"
    },
    {
        "question": "What information can you gather from seeing a ward placed on the minimap?",
        "a": "Nothing useful",
        "b": "Only enemy hero positions",
        "c": "Enemy movement patterns, gank paths, and farming locations",
        "d": "Roshan's exact health"
    },
    {
        "question": "How does tracking enemy ward cooldowns help your team?",
        "a": "It doesn't help at all",
        "b": "It makes your wards last longer",
        "c": "It tells you when enemies likely have limited vision for smoke ganks",
        "d": "It increases your movement speed"
    },
    {
        "question": "Why should you keep track of enemy item progressions?",
        "a": "To copy their builds exactly",
        "b": "For screenshot purposes",
        "c": "To anticipate power spikes and adjust your play accordingly",
        "d": "Items don't matter in Dota 2"
    },
    {
        "question": "What does controlling the enemy jungle provide?",
        "a": "Instant victory",
        "b": "Extra hero abilities",
        "c": "Map pressure, farm denial, and safer farming for your team",
        "d": "Respawn time reduction"
    },
    {
        "question": "When should you prioritize dewarding over placing your own wards?",
        "a": "Never, always place wards first",
        "b": "Only in the late game",
        "c": "When enemy vision is limiting your team's movements or farming safety",
        "d": "Every single time"
    },
    {
        "question": "What is 'split pushing' and when is it effective?",
        "a": "Pushing all lanes at once with your whole team",
        "b": "Never pushing any lane",
        "c": "One or more heroes pushing a different lane while enemies are occupied elsewhere",
        "d": "Only pushing middle lane"
    },
    {
        "question": "What does 'trading objectives' mean?",
        "a": "Selling items to buy new ones",
        "b": "Swapping heroes with teammates",
        "c": "Taking a tower on one side of the map while the enemy takes one on the other",
        "d": "Trading gold with enemy heroes"
    },
    {
        "question": "When should your team consider taking Roshan?",
        "a": "Only when all 10 heroes are level 25",
        "b": "Randomly whenever you walk by the pit",
        "c": "After winning a teamfight or when you have draft/item advantage to do it safely",
        "d": "Never in any circumstance"
    },
    {
        "question": "What is 'map pressure' and why is it important?",
        "a": "The weight of the map file",
        "b": "Having more heroes selected",
        "c": "Threatening multiple objectives to force enemy reactions and create opportunities",
        "d": "Standing still in one location"
    },
    {
        "question": "How do you effectively control the tempo of the game?",
        "a": "By never taking any objectives",
        "b": "By letting the enemy dictate everything",
        "c": "By timing your aggression with power spikes and forcing fights when ahead",
        "d": "By picking only support heroes"
    },
    {
        "question": "What should you prioritize when playing from behind?",
        "a": "Taking risky fights constantly",
        "b": "Diving tier 4 towers",
        "c": "Safe farming, vision control, and catching out-of-position enemies",
        "d": "Selling all your items"
    },
    {
        "question": "When is it worth sacrificing a tower to gain other advantages?",
        "a": "Never sacrifice any tower",
        "b": "Always let towers fall without defending",
        "c": "When defending would cost multiple hero deaths or you can trade for a better objective",
        "d": "Only after 60 minutes"
    },
    {
        "question": "What is 'kiting' in teamfights?",
        "a": "Standing completely still",
        "b": "Running directly at enemies",
        "c": "Moving and attacking to maintain distance from melee enemies",
        "d": "Disconnecting from the game"
    },
    {
        "question": "Why is target selection important in teamfights?",
        "a": "It's not important, hit anyone",
        "b": "Always focus the tankiest hero",
        "c": "Focusing the right targets maximizes damage output and fight impact",
        "d": "You should never attack in teamfights"
    },
    {
        "question": "What does 'saving' important abilities mean in teamfights?",
        "a": "Never using your abilities",
        "b": "Using all abilities immediately on cooldown",
        "c": "Holding key disables or ultimates for high-priority targets or crucial moments",
        "d": "Abilities don't matter"
    },
    {
        "question": "When should you disengage from a teamfight?",
        "a": "Never disengage, always fight to the death",
        "b": "At the very start of every fight",
        "c": "When the fight is clearly lost and retreating saves lives for defense",
        "d": "Only after your entire team is dead"
    },
    {
        "question": "What is 'zoning' in teamfights?",
        "a": "Falling asleep during the fight",
        "b": "Grouping all 5 heroes in one spot",
        "c": "Positioning to threaten or control space and prevent enemies from engaging freely",
        "d": "Running in circles"
    },
    {
        "question": "How do you play around enemy Black King Bar (BKB) timings?",
        "a": "Ignore it completely",
        "b": "Use all magic damage on BKB targets",
        "c": "Focus on physical damage sources or wait out BKB duration before using key spells",
        "d": "Immediately surrender"
    },
    {
        "question": "What does 'buying back' strategically mean?",
        "a": "Always buyback on cooldown",
        "b": "Never buyback under any circumstance",
        "c": "Using buyback when it can save important objectives or win crucial fights",
        "d": "Buyback only to farm jungle"
    },
    {
        "question": "What makes a good team composition?",
        "a": "5 hard carries",
        "b": "5 supports with no damage",
        "c": "A balance of damage types, disables, roles, and win conditions",
        "d": "All melee or all ranged"
    },
    {
        "question": "Why is it important to have both magic and physical damage?",
        "a": "It's not important, one type is enough",
        "b": "To look cooler",
        "c": "To avoid being fully countered by one defensive item type like BKB or armor",
        "d": "To reduce game file size"
    },
    {
        "question": "What is a 'counter pick' in drafting?",
        "a": "Picking the same hero as the enemy",
        "b": "Random hero selection",
        "c": "Choosing a hero that has advantages against an enemy hero's abilities or playstyle",
        "d": "Always picking the newest hero"
    },
    {
        "question": "When should you prioritize banning heroes?",
        "a": "Ban random heroes",
        "b": "Never use bans",
        "c": "Ban heroes that counter your strategy or are very strong in the current patch",
        "d": "Only ban heroes you personally don't like"
    },
    {
        "question": "What does 'flex picking' mean in drafts?",
        "a": "Picking weak heroes",
        "b": "Not picking at all",
        "c": "Picking heroes that can play multiple roles to hide your strategy",
        "d": "Picking only strength heroes"
    },
    {
        "question": "As a mid player, what should you prioritize after winning your lane?",
        "a": "Continue farming mid for 40 minutes",
        "b": "Go AFK in fountain",
        "c": "Rotate to other lanes to create pressure and help teammates",
        "d": "Feed the enemy carry"
    },
    {
        "question": "What should an offlaner focus on in the early game?",
        "a": "Stealing carry's farm",
        "b": "Staying in fountain",
        "c": "Getting levels, disrupting the enemy carry, and creating space",
        "d": "Farming their own jungle non-stop"
    },
    {
        "question": "How should you communicate when you want to initiate a fight?",
        "a": "Say nothing and hope teammates follow",
        "b": "Flame your team for not reading your mind",
        "c": "Use pings and voice/chat to signal your intention before engaging",
        "d": "Wait until after the fight to mention it"
    },
    {
        "question": "What information is important to share about missing enemies?",
        "a": "Their cosmetic items",
        "b": "Nothing, keep it secret",
        "c": "Which heroes are missing, when you last saw them, and their likely direction",
        "d": "Only their hero name"
    },
    {
        "question": "Why should you communicate your ultimate cooldown status?",
        "a": "It's not important",
        "b": "To brag about your hero",
        "c": "So teammates know whether you're ready for fights or need time",
        "d": "To confuse the enemy"
    },
    {
        "question": "How can you help shot-call without being bossy?",
        "a": "Scream at everyone",
        "b": "Never make any suggestions",
        "c": "Make suggestions and ask for input rather than demanding actions",
        "d": "Mute all teammates"
    },
    {
        "question": "What should you do when teammates disagree on strategy?",
        "a": "Start arguing for 10 minutes",
        "b": "Intentionally feed",
        "c": "Quickly discuss and commit to one plan together",
        "d": "Each do your own thing with no coordination"
    },
    {
        "question": "How can you maintain focus in a long, difficult game?",
        "a": "Give up and complain",
        "b": "Start blaming teammates",
        "c": "Take deep breaths, focus on your next objective, and stay positive",
        "d": "Alt-tab and watch videos"
    },
    {
        "question": "What's a good way to handle losing streaks?",
        "a": "Play 20 more games while tilted",
        "b": "Blame matchmaking and teammates for everything",
        "c": "Take a break, review what went wrong, and come back with a clear mind",
        "d": "Make a new account every loss"
    },
    {
        "question": "How can watching your replays improve your play?",
        "a": "Replays are useless",
        "b": "They only show what you already know",
        "c": "You can spot mistakes and missed opportunities you didn't notice during the game",
        "d": "They make you worse by overthinking"
    },
    {
        "question": "What should you focus on when trying to improve at one specific role?",
        "a": "Play every role randomly",
        "b": "Only focus on getting kills",
        "c": "Study role-specific fundamentals, timings, and decision-making",
        "d": "Copy professional players exactly without understanding why"
    },
    {
        "question": "Why is staying calm after early game mistakes important?",
        "a": "It's not important, flame yourself and team",
        "b": "Early mistakes guarantee losses",
        "c": "Many games are winnable with good mid and late game decisions",
        "d": "So you can make the same mistakes again"
    },
    {
        "question": "What does 'itemizing against the enemy' mean?",
        "a": "Buying the same items as enemies",
        "b": "Selling all your items",
        "c": "Purchasing items that counter enemy heroes' abilities or damage types",
        "d": "Only buying cosmetic items"
    },
    {
        "question": "When should you consider getting a defensive item over a damage item?",
        "a": "Never, always buy damage",
        "b": "Only when you have 6 damage items already",
        "c": "When you're dying too quickly to use your damage effectively in fights",
        "d": "Only on support heroes"
    },
    {
        "question": "How can you adapt your playstyle if your lane is going poorly?",
        "a": "Keep doing the same thing and hope it works",
        "b": "Give up and feed more",
        "c": "Play safer, ask for rotations, or consider jungle/pulling to recover",
        "d": "Blame your teammates in all chat"
    },
    {
        "question": "What should you do if the enemy is grouping as 5 and your team isn't ready to fight?",
        "a": "Fight 1v5 repeatedly",
        "b": "Complain in chat",
        "c": "Defend high ground safely, farm other lanes, and avoid being caught",
        "d": "Disconnect"
    },
    {
        "question": "Why is learning from better players helpful?",
        "a": "It's not helpful at all",
        "b": "You should only learn from worse players",
        "c": "They can show you more efficient strategies and decision-making patterns",
        "d": "To copy them without understanding"
    },
    {
        "question": "What does 'understanding your win condition' mean?",
        "a": "Randomly playing without a plan",
        "b": "Always trying to get the most kills",
        "c": "Knowing what your team needs to do to win based on draft and game state",
        "d": "Hoping the enemy disconnects"
    },
    {
        "question": "When should you prioritize farming over fighting?",
        "a": "Always fight, never farm",
        "b": "Always farm, never fight",
        "c": "When your hero needs items to be effective and there's no important objective at stake",
        "d": "Randomly decide each time"
    },
    {
        "question": "What is 'wave manipulation' in laning?",
        "a": "Making creeps dance",
        "b": "Deleting creep waves",
        "c": "Controlling where creeps meet by adjusting aggro and last hits",
        "d": "Ignoring creeps completely"
    },
    {
        "question": "Why might you want to push the wave before leaving lane?",
        "a": "To grief your carry",
        "b": "It's always bad to push",
        "c": "So enemies miss CS and XP to their tower while you're gone",
        "d": "To make the game harder"
    },
    {
        "question": "What does 'efficiency' mean in Dota 2 farming?",
        "a": "Farming as slowly as possible",
        "b": "Only killing heroes",
        "c": "Maximizing gold and experience gain per minute with minimal wasted time",
        "d": "Standing AFK in jungle"
    },
    {
        "question": "When is it worth TP-ing to defend a tower?",
        "a": "Every single tower, always",
        "b": "Never defend any tower",
        "c": "When you can successfully defend without dying or you're trading for an equal objective",
        "d": "Only tier 4 towers"
    },
    {
        "question": "What makes smoked ganks more effective than regular ganks?",
        "a": "They deal more damage",
        "b": "They give bonus gold",
        "c": "Smoke makes you invisible to wards, allowing unexpected positioning",
        "d": "They make you immune to all damage"
    },
    {
        "question": "How do you know when your team has a timing advantage?",
        "a": "You never have timing advantages",
        "b": "Only by guessing randomly",
        "c": "When your key heroes have important items or levels before the enemy's counters come online",
        "d": "When the in-game clock shows an even number"
    }

]

export default mediumQuestions;