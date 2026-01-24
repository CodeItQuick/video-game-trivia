"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const hardQuestions = [
    {
        question: 'A "basic dispel" will not remove which of these effects?',
        a: 'A silence (e.g., Orchid)',
        b: 'A slow (e.g., Diffusal slow)',
        c: 'A stun (e.g., Magic Missile)',
        d: 'A root (e.g., Rod of Atos)',
        mmr: 310,
        tags: ["mechanics", "dispels", "advanced"]
    },
    {
        question: 'An enemy is already channeling a Town Portal Scroll. Which of these will reliably cancel it?',
        a: 'A movement slow',
        b: "A silence",
        c: 'A stun',
        d: 'A root',
        mmr: 280,
        tags: ["mechanics", "crowd-control", "items"]
    },
    {
        question: 'Which item passive typically does not work on illusions?',
        a: 'Bonus attributes (e.g., from Skadi)',
        b: 'Bonus attack speed (e.g., from Butterfly)',
        c: 'Critical Strike (e.g., from Daedalus)',
        d: 'Bonus armor (e.g., from Assault Cuirass aura)',
        mmr: 305,
        tags: ["mechanics", "illusions", "items"]
    },
    {
        question: 'How do multiple independent sources of evasion generally combine?',
        a: 'They add together (simple addition)',
        b: 'Only the highest evasion counts',
        c: 'Multiplicatively (chance-to-hit is multiplied; evasion doesn\'t just add)',
        d: 'They alternate randomly between sources',
        mmr: 320,
        tags: ["mechanics", "evasion", "calculations"]
    },
    {
        question: 'How do most armor bonuses/reductions (from multiple sources) stack in Dota 2?',
        a: 'Only the strongest one applies',
        b: 'Multiplicatively',
        c: 'Additively (they sum together as one net armor change)',
        d: 'They don\'t stack at all',
        mmr: 300,
        tags: ["mechanics", "armor", "calculations"]
    },
    {
        question: 'Which damage type is reduced by armor?',
        a: 'Magical',
        b: 'Pure',
        c: 'Physical',
        d: 'HP Removal',
        mmr: 275,
        tags: ["mechanics", "damage-types", "fundamentals"]
    },
    {
        question: 'How do multiple sources of magic resistance generally stack?',
        a: 'Additively',
        b: 'Only the highest applies',
        c: 'Multiplicatively',
        d: 'They don\'t stack',
        mmr: 315,
        tags: ["mechanics", "magic-resistance", "calculations"]
    },
    {
        question: 'How do most armor bonuses/reductions stack?',
        a: 'Multiplicatively',
        b: 'Only the strongest applies',
        c: 'Additively',
        d: 'Randomly',
        mmr: 300,
        tags: ["mechanics", "armor", "calculations"]
    },
    {
        question: 'How do independent sources of evasion generally combine?',
        a: 'Additively',
        b: 'Only the highest applies',
        c: 'Multiplicatively (chance-to-hit is multiplied)',
        d: 'They cancel each other out',
        mmr: 320,
        tags: ["mechanics", "evasion", "calculations"]
    },
    {
        question: 'Which effect lets attacks ignore evasion?',
        a: 'Spell immunity',
        b: 'True Sight',
        c: 'True Strike',
        d: 'Cleave',
        mmr: 290,
        tags: ["mechanics", "evasion", "counter-play"]
    },
    {
        question: 'What does True Sight actually do?',
        a: 'Reveals units through Fog of War',
        b: 'Reveals only Observer Wards',
        c: 'Reveals invisible units and wards in an area',
        d: 'Reveals Roshan\'s exact HP globally',
        mmr: 280,
        tags: ["vision", "mechanics", "detection"]
    },
    {
        question: 'What is the main reason teams use Smoke of Deceit?',
        a: 'To become permanently invisible',
        b: 'To increase gold income',
        c: 'To move unseen by enemy wards and set up plays',
        d: 'To disable enemy towers',
        mmr: 285,
        tags: ["items", "vision", "strategy"]
    },
    {
        question: 'Which statement about "HP Removal" is correct?',
        a: 'It\'s reduced by magic resistance',
        b: 'It triggers spell lifesteal normally',
        c: 'It bypasses armor/magic resistance and doesn\'t trigger lifesteal/spell lifesteal',
        d: 'It\'s always blocked by damage block',
        mmr: 325,
        tags: ["mechanics", "damage-types", "advanced"]
    },
    {
        question: 'Which action is required to damage the enemy Ancient?',
        a: 'Destroy any Tier 2 tower',
        b: 'Destroy any Barracks',
        c: 'Destroy both Tier 4 towers',
        d: 'Kill Roshan twice',
        mmr: 280,
        tags: ["objectives", "structures", "game-knowledge"]
    },
    {
        question: 'What does "stacking" a neutral camp mean?',
        a: 'Killing it with a spell',
        b: 'Pulling lane creeps into it',
        c: 'Timing a pull so a new camp spawns, creating extra neutrals',
        d: 'Warding it so it spawns faster',
        mmr: 285,
        tags: ["support", "farming", "mechanics"]
    },
    {
        question: 'Which is the most consistent way to reveal an invisible hero without True Sight?',
        a: 'Observer Ward',
        b: 'Smoke of Deceit',
        c: 'Dust of Appearance',
        d: 'Clarity',
        mmr: 275,
        tags: ["items", "counter-play", "detection"]
    },
    {
        question: 'Which statement about spell immunity is generally true?',
        a: 'It makes you immune to all physical damage',
        b: 'It prevents you from attacking',
        c: 'Physical right-click attacks still deal damage normally',
        d: 'It removes all cooldowns on cast',
        mmr: 295,
        tags: ["mechanics", "spell-immunity", "advanced"]
    },
    {
        question: 'Which of these most directly prevents an enemy from blinking with Blink Dagger?',
        a: 'Silence',
        b: 'Root',
        c: 'Taking damage from an enemy source',
        d: 'Having low mana',
        mmr: 290,
        tags: ["items", "mechanics", "counter-play"]
    },
    {
        question: 'Which is the most common reason a neutral camp fails to spawn?',
        a: 'It was stacked too many times',
        b: 'A hero is nearby',
        c: 'The camp is blocked by a unit/ward inside the spawn box',
        d: 'It\'s nighttime',
        mmr: 285,
        tags: ["mechanics", "farming", "camp-blocking"]
    },
    {
        question: 'What\'s the key reward that makes Roshan fights so game-deciding?',
        a: 'A guaranteed Divine Rapier',
        b: 'Permanent lane creep upgrades',
        c: 'Aegis of the Immortal (and other major drops later)',
        d: 'Instant tower destruction',
        mmr: 280,
        tags: ["roshan", "objectives", "strategy"]
    },
    {
        "question": "You want to pull the lane back without giving the enemy an easy contest. Which option best describes the safest laning-first approach?",
        "a": "Auto-attack your own wave to speed up the next one",
        "b": "Nuke the entire enemy wave so it reaches your tower faster",
        "c": "Use creep aggro/denies to reduce your wave's damage output and subtly drag the meeting point back",
        "d": "Tank the creep wave under the enemy tower to reset it",
        mmr: 310,
        tags: ["laning", "creep-control", "advanced"]
    },
    {
        "question": "Your lane is stable near your tower, but your wave is about to become a double wave. What's the most accurate laning-fundamental concern?",
        "a": "Double waves always freeze perfectly",
        "b": "Double waves make it easier to last-hit under your tower",
        "c": "Double waves usually cause a fast shove that breaks equilibrium and invites enemy pulls/rotations",
        "d": "Double waves prevent the enemy from getting XP",
        mmr: 315,
        tags: ["laning", "wave-management", "strategy"]
    },
    {
        "question": "As a support, you suspect your pull camp is blocked. What's the highest-value lane action to confirm and fix it without wasting too much tempo?",
        "a": "Ward the enemy triangle immediately",
        "b": "Use your courier to check every camp",
        "c": "Place a sentry to deward/unblock so your pull option remains available for equilibrium control",
        "d": "Ignore it and only roam mid",
        mmr: 305,
        tags: ["support", "vision", "lane-control"]
    },
    {
        "question": "You're trying to keep the wave just outside your tower range. Which mistake most commonly ruins this lane setup?",
        "a": "Not buying boots first",
        "b": "Only hitting heroes and never creeps",
        "c": "Over-hitting the wave (auto-attacks/spells) so your creeps push and the meeting point drifts forward",
        "d": "Standing on high ground too often",
        mmr: 300,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        "question": "Why is it often correct to prioritize ranged-creep control (secure/deny) over extra harass in a tight lane?",
        "a": "Ranged creeps are immune to denies",
        "b": "Harass never matters in lane",
        "c": "Ranged creep XP matters a lot and its survival can change how the wave pushes and who hits level timings first",
        "d": "Ranged creeps drop neutral items",
        mmr: 310,
        tags: ["laning", "creep-control", "strategy"]
    },
    {
        "question": "Enemy support keeps threatening to contest your pull. Which statement best matches good pull fundamentals?",
        "a": "Always pull no matter what, even if you lose the camp and lane creeps",
        "b": "Never pull if the enemy is alive",
        "c": "Pull only when your core is safe (can't be easily killed/zoned) and you can prevent the enemy from farming both neutrals and lane creeps",
        "d": "Pulling is only for mid lane",
        mmr: 305,
        tags: ["support", "lane-control", "decision-making"]
    },
    {
        "question": "You want to trade aggressively, but you're taking a lot of creep damage. Which laning-fundamental adjustment is most correct?",
        "a": "Stand still inside the enemy wave to assert dominance",
        "b": "Ignore creep damage because it's negligible",
        "c": "Trade around creep advantage and use aggro management so enemy creeps aren't hitting you during the exchange",
        "d": "Only trade when your tower is hitting you",
        mmr: 315,
        tags: ["laning", "trading", "mechanics"]
    },
    {
        "question": "Your core is weak early and needs the lane to stay near your tower. Which support behavior most directly supports that goal?",
        "a": "Constantly shove the wave so you can hit the enemy tower",
        "b": "Leave lane to farm jungle camps",
        "c": "Limit wave damage, secure/deny key creeps, and use pulls selectively to prevent the lane from drifting forward",
        "d": "Buy only damage items and never regen",
        mmr: 300,
        tags: ["support", "lane-control", "teamwork"]
    },
    {
        "question": "You pulled and now the enemy is trying to farm both your lane creeps and the neutral camp. What laning concept explains why this is bad?",
        "a": "It gives you bonus armor",
        "b": "It spawns more runes",
        "c": "It means the enemy is getting double value (your lane creeps and neutral gold/XP), making your pull backfire",
        "d": "It blocks their pull camp",
        mmr: 310,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        "question": "Your lane is pushing because your creeps are healthier and you have more units. What's the most correct lane-control idea to prevent runaway shove?",
        "a": "Hit the enemy creeps even more to finish them faster",
        "b": "Ignore denies entirely",
        "c": "Reduce your wave size via denies and avoid unnecessary extra damage so the wave doesn't snowball forward",
        "d": "Stand in fountain until the wave resets",
        mmr: 295,
        tags: ["laning", "wave-management", "strategy"]
    },
    {
        "question": "When deciding whether to pull, which factor is most important from a laning-fundamentals perspective?",
        "a": "Your hero's cosmetic set",
        "b": "Whether you already used a taunt",
        "c": "Whether your core can be punished 1v2 (killed or zoned off the wave) while you're gone",
        "d": "Whether mid lane is winning",
        mmr: 300,
        tags: ["support", "lane-control", "decision-making"]
    },
    {
        "question": "You want to 'fix' a lane that's stuck too close to the enemy tower. Which method aligns best with fundamentals without overcommitting?",
        "a": "Dive the tower at level 1",
        "b": "Spam spells on the wave every time",
        "c": "Use controlled actions (aggro, denies, selective pull) to shift the meeting point back rather than blindly shoving",
        "d": "Abandon lane permanently",
        mmr: 310,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        "question": "Enemy keeps dewarding your pull camp and controlling equilibrium. What's a fundamentals-based response that targets lane control directly?",
        "a": "Buy a Rapier to scare them",
        "b": "Stop placing vision forever",
        "c": "Invest in sentries/positioning to keep your pull camp usable so you can contest equilibrium and deny free resets",
        "d": "Only farm ancient camps",
        mmr: 305,
        tags: ["support", "vision", "lane-control"]
    },
    {
        "question": "Your lane plan is to pressure the enemy offlaner without pushing the wave. Which choice best fits that plan?",
        "a": "Auto-attack creeps between every hero hit",
        "b": "Use AoE nukes on the full wave constantly",
        "c": "Trade using right-click/spells on heroes while minimizing creep damage to the wave and using aggro to keep creeps off you",
        "d": "Stand under the enemy tower and tank creeps",
        mmr: 290,
        tags: ["laning", "pressure", "strategy"]
    },
    {
        "question": "You see your wave is about to meet inside your tower range. What's the main problem with that lane state?",
        "a": "It makes last-hitting impossible forever",
        "b": "It gives you free neutral items",
        "c": "Tower can 'steal' last hits and the wave may bounce/push out afterward, weakening long-term equilibrium",
        "d": "It disables denies",
        mmr: 280,
        tags: ["laning", "wave-management", "objectives"]
    },
    {
        "question": "Your core is trying to hit a fast level timing, and the enemy is contesting XP hard. Which laning-fundamental priority best supports your core's timing?",
        "a": "Chasing the enemy support around trees nonstop",
        "b": "Ignoring the creep wave entirely",
        "c": "Securing/denying key creeps and keeping the wave in a safe spot so your core reliably gains XP without dying",
        "d": "Stacking only the hardest camp on the map every minute",
        mmr: 290,
        tags: ["laning", "xp-control", "strategy"]
    },
    {
        "question": "In a tough lane, what is the most accurate reason to keep the wave near your tower but not under it?",
        "a": "Because towers heal heroes",
        "b": "Because it increases rune spawns",
        "c": "It maximizes safety while still allowing consistent CS/denies and reduces enemy kill angles compared to overextending",
        "d": "Because it makes neutral camps spawn faster",
        mmr: 300,
        tags: ["laning", "wave-management", "strategy"]
    },
    {
        "question": "You're winning trades but losing the lane because the wave keeps shoving. Which explanation best matches laning fundamentals?",
        "a": "Winning trades always guarantees lane control",
        "b": "Shoving is always good no matter what",
        "c": "If you win trades by over-damaging the wave, you can still lose equilibrium and give the enemy safer farm or stronger pull options",
        "d": "Equilibrium only matters after 20 minutes",
        mmr: 310,
        tags: ["laning", "trading", "strategy"]
    },
    {
        "question": "You want to contest the enemy's attempt to 'reset' the lane with a pull. What's the most lane-focused response?",
        "a": "Go farm the opposite jungle and hope they stop",
        "b": "TP mid to gank without telling anyone",
        "c": "Contest or mirror the pull so they can't freely fix equilibrium and farm extra gold/XP",
        "d": "Buy only wards and never use them",
        mmr: 305,
        tags: ["support", "lane-control", "strategy"]
    },
    {
        "question": "Why can an early Magic Stick/Wand purchase be a lane-winning fundamentals play in some matchups?",
        "a": "It increases your attack range",
        "b": "It makes your creeps deal more damage",
        "c": "It converts frequent enemy spell use into burst sustain that can flip trades and prevent being forced out of lane",
        "d": "It permanently reveals invisible units",
        mmr: 315,
        tags: ["items", "lane-control", "mechanics"]
    },
    {
        "question": "You're a carry with a small net-worth lead. Which decision best maximizes expected net worth over the next 3 minutes when enemy heroes are missing?",
        "a": "Farm the deepest enemy jungle because it has more camps",
        "b": "Show on every lane wave to speed up tower pressure",
        "c": "Farm the most aggressive area you can safely exit from, factoring death risk and minimizing downtime if a gank comes",
        "d": "Stop farming entirely until enemies show on the map",
        mmr: 290,
        tags: ["farming", "decision-making", "risk-assessment"]
    },
    {
        "question": "Your farming speed is high in tests, but in real games your GPM drops. What's the most accurate economy diagnosis?",
        "a": "Your hero's base damage is too low to farm",
        "b": "GPM is mostly random and depends on luck",
        "c": "Your real bottleneck is transition time and resets (walking, healing, dying), not raw clear speed",
        "d": "You need to ignore lane waves and only jungle",
        mmr: 310,
        tags: ["economy", "farming", "game-knowledge"]
    },
    {
        "question": "You keep dying with 1500-2500 unspent gold while farming. What is the strongest economy adjustment?",
        "a": "Never spend gold unless you can complete a full item",
        "b": "Buyback immediately after each death to avoid losing gold",
        "c": "Purchase earlier components that reduce death probability or accelerate clears, because banked gold amplifies the cost of dying",
        "d": "Sell your boots so you have less gold to lose",
        mmr: 325,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "Two cores repeatedly arrive to the same lane wave and clear it together while camps sit idle. What concept explains why this lowers team net worth growth?",
        "a": "Lane waves give less gold when two heroes are nearby",
        "b": "Neutral camps only spawn if lane waves are ignored",
        "c": "Farm overlap causes cannibalization of limited gold sources and delays multiple item timings",
        "d": "Clearing waves together increases neutral item drop rates",
        mmr: 300,
        tags: ["economy", "team-play", "farming"]
    },
    {
        "question": "You have a major item coming soon, but a fight is starting far away. Which framework best preserves economy without throwing the game?",
        "a": "Always join every fight regardless of timing",
        "b": "Never join fights as a carry, even at high ground",
        "c": "Join when your presence changes a high-stakes objective outcome; otherwise finish the timing and convert it into a stronger objective play",
        "d": "Sell items to buy smoke and force a random gank",
        mmr: 310,
        tags: ["economy", "decision-making", "game-sense"]
    },
    {
        "question": "You're deciding between a safer slower route and a faster riskier route. What is the highest-level economy interpretation of this choice?",
        "a": "Always pick the faster route because GPM is everything",
        "b": "Always pick the safer route because deaths don't matter much",
        "c": "Compare expected value per minute by incorporating death probability and the time+gold swing of a death, not just raw camp value",
        "d": "Pick whichever route feels more fun",
        mmr: 300,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "You keep arriving to waves after your tower has already killed them. What's the best economy fix?",
        "a": "Stay in jungle forever because lane waves are unreliable",
        "b": "Stand in base until creeps reach your tier 3",
        "c": "Synchronize pathing to wave timings so you collect waves before towers/teammates do, filling gaps with nearby camps",
        "d": "Only farm ancients because they respawn slower",
        mmr: 290,
        tags: ["economy", "farming", "game-knowledge"]
    },
    {
        "question": "Your team wins a fight but immediately spreads out to farm its own side of the map. From an economy compounding viewpoint, what is the best alternative?",
        "a": "Chase one support for 40 seconds",
        "b": "All return to base to heal and reset",
        "c": "Convert the fight into an objective or resource denial (tower/Roshan/enemy camps/vision) to expand safe farm and reduce enemy income",
        "d": "Buy all the wards in the shop as a carry",
        mmr: 310,
        tags: ["economy", "team-play", "objectives"]
    },
    {
        "question": "You're farming a lane wave that is safe, but doing so reveals your location. What economy concept describes this tradeoff?",
        "a": "Gold inflation",
        "b": "Critical strike variance",
        "c": "Information cost: showing can let enemies collapse on you and shrink your future safe farm, even if the wave itself is profitable",
        "d": "Armor scaling",
        mmr: 300,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "You have strong wave clear and can keep lanes pushed, but your team is still poor. What is the most likely economy-level mistake?",
        "a": "Your supports are buying too many consumables",
        "b": "Your cores are last-hitting too well",
        "c": "You aren't converting lane pressure into map control (towers/vision), so safe farm zones don't expand and overlap persists",
        "d": "You need to stop pushing lanes entirely",
        mmr: 310,
        tags: ["economy", "team-play", "objectives"]
    },
    {
        "question": "A neutral-stack clear is available, but it will use significant resources and exposes you to a smoke. What is the best economy-driven way to choose?",
        "a": "Always take stacks because they are the biggest gold source",
        "b": "Never take stacks because they are always bait",
        "c": "Evaluate clear time + resource cost + positioning risk; choose the option with higher expected net gain per minute after accounting for death/reset risk",
        "d": "Flip a coin to stay unpredictable",
        mmr: 300,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "Your farm pattern repeatedly ends with you waiting for mana before the next camp. Which fix best improves economy uptime?",
        "a": "Use all spells on every camp anyway",
        "b": "Stop using spells completely and only right-click",
        "c": "Adjust spell usage, items, and route so sustain/cooldowns align with each clear and reduce forced pauses",
        "d": "Teleport to base after every camp",
        mmr: 290,
        tags: ["economy", "farming", "mechanics"]
    },
    {
        "question": "You are behind and trying to recover. Which approach most often improves your economy without feeding more?",
        "a": "Farm the deepest lane because it has the most creeps",
        "b": "Force constant fights to 'come back faster'",
        "c": "Prioritize safe, consistent income and avoid deaths, using vision and tight routes to stabilize before taking higher-risk farm",
        "d": "Buy only damage items and ignore defensive options",
        mmr: 310,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "Your net worth lead isn't translating into wins because enemy cores keep finding farm too. What economy lever most directly reduces enemy income?",
        "a": "Buying more neutral items",
        "b": "Farming your own triangle repeatedly",
        "c": "Taking map control: towers + vision + lane pressure that denies safe areas and forces enemy cores into dangerous, inefficient patterns",
        "d": "Saving gold for a bigger item before doing anything",
        mmr: 300,
        tags: ["economy", "map-control", "objectives"]
    },
    {
        "question": "You have buyback available but it delays your next item timing by several minutes. Which rule best guides the economy decision?",
        "a": "Always keep buyback no matter what",
        "b": "Never keep buyback because items are better",
        "c": "Keep buyback when a single death could lose a major objective/state (Rosh/high ground); otherwise invest to hit a timing that prevents those losses",
        "d": "Only supports should consider buyback",
        mmr: 310,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "You're farming efficiently but your team keeps bleeding towers. Which statement best links economy and objectives?",
        "a": "Towers only matter for bragging rights",
        "b": "Losing towers doesn't affect farming at all",
        "c": "Objectives change future economy by altering map safety and access to waves/camps; losing towers shrinks safe income and increases death risk",
        "d": "Objectives only matter after 60 minutes",
        mmr: 300,
        tags: ["economy", "objectives", "game-knowledge"]
    },
    {
        "question": "Your team's total net worth is stagnating despite good individual GPMs. What is the most likely team economy issue?",
        "a": "Everyone is buying too many TP scrolls",
        "b": "No one is buying enough slippers of agility",
        "c": "Gold sources aren't being distributed efficiently (overlap) and lanes aren't being pushed to unlock more safe areas to farm",
        "d": "Neutral camps are not spawning because of low MMR",
        mmr: 310,
        tags: ["economy", "team-play", "farming"]
    },
    {
        "question": "You can either clear a lane wave now or take a nearby camp, both safe. Which decision rule most often maximizes total income?",
        "a": "Always take the camp first because it's closer",
        "b": "Always take the camp first because lanes are dangerous",
        "c": "Prioritize the resource most likely to be wasted soon (often the lane wave) then use camps to fill travel gaps between waves",
        "d": "Wait until the next wave spawns to decide",
        mmr: 300,
        tags: ["economy", "decision-making", "farming"]
    },
    {
        "question": "You win a skirmish and have 20 seconds before enemies respawn. What is the best economy-optimized action set?",
        "a": "Walk in circles to avoid showing on the map",
        "b": "Return to base even if you're healthy",
        "c": "Take guaranteed value that compounds: hit an objective, steal enemy resources, or place deep vision to expand safe farm and shrink theirs",
        "d": "Chase a hero into fog with no vision",
        mmr: 310,
        tags: ["economy", "decision-making", "objectives"]
    },
    {
        "question": "Why can repeatedly farming only jungle camps (and ignoring lanes) reduce your farm efficiency even if you never die?",
        "a": "Jungle camps give zero XP",
        "b": "Jungle camps stop respawning after 15 minutes",
        "c": "You miss reliable lane gold/XP and may waste waves to towers/teammates; good patterns weave lanes for steady income and map pressure",
        "d": "Lane creeps give less gold the longer the game goes",
        mmr: 300,
        tags: ["economy", "farming", "game-knowledge"]
    },
    {
        "question": "How can you use ward placement to predict enemy smoke ganks?",
        "a": "You can't predict smoke ganks with wards",
        "b": "Wards see through smoke automatically",
        "c": "Strategic ward placement on common smoke paths shows enemy absence, indicating possible smoke movement",
        "d": "Smoke ganks are visible to all wards",
        mmr: 310,
        tags: ["vision", "map-awareness", "strategy"]
    },
    {
        "question": "What advanced information can you gain from enemy support positioning on the map?",
        "a": "Nothing beyond their current location",
        "b": "Only their hero level",
        "c": "Ward placement locations, team intentions, and core farming patterns based on where they're creating space",
        "d": "Roshan's exact respawn timer",
        mmr: 315,
        tags: ["map-awareness", "enemy-reads", "strategy"]
    },
    {
        "question": "How does tracking shrine and defensive spell cooldowns impact high-level play?",
        "a": "Shrines are no longer in the game",
        "b": "It has no impact at all",
        "c": "Knowing when defensive resources are down creates windows for aggressive plays and dives",
        "d": "Shrines cooldown instantly",
        mmr: 300,
        tags: ["game-knowledge", "strategy", "advanced"]
    },
    {
        "question": "Why is vision denial around Roshan more important than just having vision?",
        "a": "It's not more important",
        "b": "Vision denial gives bonus gold",
        "c": "Preventing enemy vision creates uncertainty and allows sneaky Roshan attempts or baits",
        "d": "You can't deward around Roshan",
        mmr: 310,
        tags: ["vision", "map-control", "roshan"]
    },
    {
        "question": "What is 'fog of war advantage' and how do you exploit it?",
        "a": "There's no fog of war in Dota 2",
        "b": "It means having better graphics settings",
        "c": "Using areas where enemies lack vision to juke, initiate unexpectedly, or reposition safely",
        "d": "It only applies in night time",
        mmr: 300,
        tags: ["vision", "map-awareness", "strategy"]
    },
    {
        "question": "How can you identify enemy ward spots without detection items?",
        "a": "You can't identify them without detection",
        "b": "All wards are visible naturally",
        "c": "Observing where enemies feel safe farming or move confidently without seeing you indicates likely ward coverage",
        "d": "Enemy wards appear on the minimap",
        mmr: 310,
        tags: ["vision", "map-awareness", "strategy"]
    },
    {
        "question": "What is the '4-1' or '3-2' farming pattern and when should you use it?",
        "a": "Random number combinations with no meaning",
        "b": "Score predictions",
        "c": "Distributing heroes across the map (4 together, 1 split or 3-2 split) to maximize farm and pressure while staying safe",
        "d": "Hotkey configurations",
        mmr: 290,
        tags: ["farming", "map-control", "team-play"]
    },
    {
        "question": "When should you execute a 'triangle farming' pattern?",
        "a": "Triangle farming doesn't exist",
        "b": "Only in the first 5 minutes",
        "c": "When you control your jungle and want to efficiently farm lane + nearby jungle camps in rotation",
        "d": "Only when playing support",
        mmr: 295,
        tags: ["farming", "map-control", "team-play"]
    },
    {
        "question": "What does 'tempo control' mean in relation to power spikes?",
        "a": "Playing at the same speed all game",
        "b": "Ignoring item timings completely",
        "c": "Forcing objectives when your team is strong and avoiding fights when the enemy has their key timings",
        "d": "Always playing defensively",
        mmr: 300,
        tags: ["strategy", "game-knowledge", "advanced"]
    },
    {
        "question": "How do you properly execute a 'bait play' at Roshan?",
        "a": "Just stand in the pit and hope",
        "b": "Start Roshan with no vision",
        "c": "Position some heroes for initiation while appearing to do Roshan, punishing enemy response",
        "d": "Bait plays are impossible to execute",
        mmr: 310,
        tags: ["roshan", "strategy", "advanced"]
    },
    {
        "question": "What is 'lane assignment optimization' in the mid-game?",
        "a": "Everyone farms mid lane together",
        "b": "Random lane choices",
        "c": "Putting heroes in lanes where they can farm safely while threatening objectives and avoiding bad matchups",
        "d": "Never changing lanes after laning phase",
        mmr: 295,
        tags: ["strategy", "map-control", "team-play"]
    },
    {
        "question": "When should you sacrifice map control to secure safe farm?",
        "a": "Never sacrifice map control",
        "b": "Always play only in your base",
        "c": "When you're significantly behind and need items to fight, trading space for time to catch up",
        "d": "Only in the first 10 minutes",
        mmr: 310,
        tags: ["strategy", "map-control", "risk-assessment"]
    },
    {
        "question": "What is 'creep cutting' and when is it strategically valuable?",
        "a": "Destroying your own creeps for no reason",
        "b": "Cutting creeps is always bad",
        "c": "Intercepting enemy creep waves behind towers to deny farm, stall pushes, or create dangerous farm for enemies",
        "d": "Only supports should cut creeps",
        mmr: 300,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "How do you identify and play around enemy 'win conditions'?",
        "a": "Ignore what the enemy wants to do",
        "b": "Win conditions don't exist",
        "c": "Identify what the enemy needs to win (late game scaling, teamfight, pick-offs) and deny those opportunities",
        "d": "Always play the same strategy",
        mmr: 310,
        tags: ["strategy", "enemy-reads", "advanced"]
    },
    {
        "question": "What is 'positional stacking' in teamfights and why is it dangerous?",
        "a": "Stacking neutral camps during fights",
        "b": "Having more heroes than the enemy",
        "c": "Multiple heroes standing close together, making them vulnerable to AoE abilities",
        "d": "It's the safest positioning",
        mmr: 300,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "How should you approach teamfights when you have an Enigma or Tidehunter's Black Hole/Ravage?",
        "a": "Use ultimate immediately on one hero",
        "b": "Never use the ultimate",
        "c": "Position patiently for a high-impact multi-hero ultimate while the team creates space and forces cooldowns",
        "d": "Always solo initiate without team backup",
        mmr: 310,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "What is 'cooldown trading' in extended teamfights?",
        "a": "Selling items on cooldown",
        "b": "Trading heroes with enemies",
        "c": "Forcing enemy teams to use important spells, then re-engaging when yours are available and theirs aren't",
        "d": "Cooldowns don't matter in teamfights",
        mmr: 300,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "When should you commit buyback in a losing game?",
        "a": "Always buyback immediately after every death",
        "b": "Never buyback when losing",
        "c": "Only when defending crucial objectives like barracks where a successful defense can swing momentum",
        "d": "Buyback to farm jungle",
        mmr: 310,
        tags: ["economy", "decision-making", "risk-assessment"]
    },
    {
        "question": "What is 'layering disables' and why is it important?",
        "a": "Using all stuns at once",
        "b": "Never using stuns in sequence",
        "c": "Chaining disables sequentially to maximize total lockdown duration and prevent escapes",
        "d": "Disables don't stack or extend control",
        mmr: 315,
        tags: ["teamfights", "crowd-control", "advanced"]
    },
    {
        "question": "How do you counter split-push strategies in teamfights?",
        "a": "Ignore the split pusher completely",
        "b": "Send all 5 heroes to catch the split pusher",
        "c": "Either force a fight the split pusher must TP to or send a counter-split pusher to match pressure",
        "d": "Split push can't be countered",
        mmr: 310,
        tags: ["teamfights", "strategy", "advanced"]
    },
    {
        "question": "What does 'saving lanes' mean in competitive play?",
        "a": "Never pushing any lane",
        "b": "Pushing all lanes constantly",
        "c": "Avoiding fully pushing a lane so the wave stays in a favorable position for future farming or strategic timing",
        "d": "Saving is not a real concept",
        mmr: 300,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "How should you approach teamfights with a massive gold lead?",
        "a": "Dive fountain immediately",
        "b": "Play overly scared and never fight",
        "c": "Take calculated fights with focus on minimizing deaths while pressing your advantage and closing the game",
        "d": "Give the enemy your items",
        mmr: 310,
        tags: ["teamfights", "decision-making", "risk-assessment"]
    },
    {
        "question": "What is a 'win condition mismatch' in drafting?",
        "a": "When both teams have the same win condition",
        "b": "Drafts don't have win conditions",
        "c": "When your draft's strengths occur at different timings than the enemy's, creating clear windows to push advantage",
        "d": "When heroes have different colors",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'flex picking' in the first phase protect your draft strategy?",
        "a": "It doesn't protect anything",
        "b": "Flex picks are always weak",
        "c": "Heroes that can play multiple positions prevent the enemy from accurately counter-picking or banning",
        "d": "You should always reveal your strategy early",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What makes a draft 'greedy' and when is it appropriate?",
        "a": "Having any core heroes",
        "b": "Picking expensive cosmetics",
        "c": "Picking multiple cores that need farm, appropriate when you can secure safe farm and scale better late",
        "d": "Greedy drafts are never appropriate",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How do you draft around a signature hero pick?",
        "a": "Ignore the signature pick completely",
        "b": "Always ban signature heroes",
        "c": "Build a team composition that enables and protects that hero's strengths while covering weaknesses",
        "d": "Signature picks are meaningless",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'attribute advantage' in drafting and laning?",
        "a": "All attributes are identical",
        "b": "Attributes don't exist",
        "c": "Understanding hero stat scaling and matchups based on strength/agi/int advantages for trading and all-ins",
        "d": "Only cosmetic differences",
        mmr: 300,
        tags: ["drafting", "laning", "advanced"]
    },
    {
        "question": "When should a mid player prioritize rune control over lane farm?",
        "a": "Never, always farm lane",
        "b": "Every single rune spawn",
        "c": "When the rune provides significant value (DD, Haste, Regen) and lane state allows it without major loss",
        "d": "Runes don't matter",
        mmr: 310,
        tags: ["mid-lane", "runes", "game-knowledge"]
    },
    {
        "question": "As an offlaner, how do you create space when you're being pressured hard?",
        "a": "Give up and leave the lane immediately",
        "b": "Feed repeatedly trying to contest",
        "c": "Maintain XP range, survive, and force enemy resources while your team farms safely elsewhere",
        "d": "Space creation is only for supports",
        mmr: 300,
        tags: ["offlane", "space-creation", "advanced"]
    },
    {
        "question": "What is 'rotational efficiency' for support players?",
        "a": "Spinning in circles",
        "b": "Never leaving your lane",
        "c": "Maximizing impact by rotating at times that secure kills/save cores while maintaining ward/stack timings",
        "d": "Rotating randomly without purpose",
        mmr: 310,
        tags: ["support", "rotation", "advanced"]
    },
    {
        "question": "How should carries communicate farming patterns to avoid team conflicts?",
        "a": "Take all farm without communication",
        "b": "Never farm any camps",
        "c": "Indicate which areas you're farming so teammates can take other resources efficiently",
        "d": "Farm patterns don't need communication",
        mmr: 300,
        tags: ["team-play", "communication", "farming"]
    },
    {
        "question": "What is 'information discipline' in team communication?",
        "a": "Never sharing any information",
        "b": "Constantly talking about irrelevant topics",
        "c": "Providing concise, relevant information without cluttering comms during crucial moments",
        "d": "Information doesn't matter",
        mmr: 310,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "How can you use communication to bait enemy responses?",
        "a": "You can't bait with communication",
        "b": "All-chat your plans honestly",
        "c": "Fake intentions through visible actions (starting Roshan, showing on one side) while planning something else",
        "d": "Baiting is unsportsmanlike",
        mmr: 315,
        tags: ["communication", "strategy", "advanced"]
    },
    {
        "question": "When should you call for a timeout in professional matches?",
        "a": "Timeouts aren't allowed",
        "b": "Randomly whenever",
        "c": "When team coordination is breaking down or you need to reset mentality and clarify strategy",
        "d": "Only for technical issues",
        mmr: 300,
        tags: ["communication", "team-play", "strategy"]
    },
    {
        "question": "What is 'shot-calling hierarchy' and why is it important?",
        "a": "Everyone should talk over each other",
        "b": "No one should make calls",
        "c": "Designating primary shot-callers for different phases prevents confusion and improves decisive execution",
        "d": "Hierarchy creates toxicity always",
        mmr: 310,
        tags: ["communication", "team-play", "strategy"]
    },
    {
        "question": "How can you maintain performance during a high-stakes series?",
        "a": "Get more nervous each game",
        "b": "Stop caring about results completely",
        "c": "Focus on process and execution rather than outcomes, stay hydrated, and maintain routines",
        "d": "Performance management doesn't work",
        mmr: 300,
        tags: ["mental-game", "performance", "tournament"]
    },
    {
        "question": "What is 'momentum management' in a BO3 or BO5 series?",
        "a": "Momentum doesn't exist in Dota",
        "b": "Let the series play out passively",
        "c": "Recognizing when confidence/energy shifts and actively working to regain or maintain positive momentum",
        "d": "Only the first game matters",
        mmr: 310,
        tags: ["mental-game", "tournament", "strategy"]
    },
    {
        "question": "How should you mentally approach playing from a 1-2 deficit in a BO5?",
        "a": "Assume you've already lost",
        "b": "Blame draft or teammates",
        "c": "Focus on what you can control, trust your preparation, and play each game independently",
        "d": "Give up and save energy",
        mmr: 300,
        tags: ["mental-game", "tournament", "strategy"]
    },
    {
        "question": "What is 'tilt recognition' and how do you counter it?",
        "a": "Tilt is permanent and can't be fixed",
        "b": "Ignore emotional state completely",
        "c": "Noticing when frustration affects decisions and actively resetting through breathing, breaks, or perspective shifts",
        "d": "Tilt only happens to bad players",
        mmr: 310,
        tags: ["mental-game", "self-awareness", "advanced"]
    },
    {
        "question": "Why is 'process over results' important for consistency?",
        "a": "Results are all that matters",
        "b": "Process doesn't affect outcomes",
        "c": "Focusing on correct decisions maintains good play regardless of short-term variance or luck",
        "d": "You should only care about winning",
        mmr: 300,
        tags: ["mental-game", "decision-making", "advanced"]
    },
    {
        "question": "How do you adapt item builds mid-game based on enemy itemization?",
        "a": "Never change your planned build",
        "b": "Sell all items and start over",
        "c": "Adjust next items to counter enemy purchases (e.g., MKB vs evasion, BKB vs disables)",
        "d": "Item builds should be completely random",
        mmr: 310,
        tags: ["itemization", "strategy", "advanced"]
    },
    {
        "question": "What is 'draft adaptation' between games in a series?",
        "a": "Play the same draft every game",
        "b": "Pick completely random heroes",
        "c": "Adjusting picks/bans based on what worked, what didn't, and what the opponent showed in previous games",
        "d": "Adaptation shows weakness",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "When should you change your farming patterns during a game?",
        "a": "Never change farming patterns",
        "b": "Every 30 seconds randomly",
        "c": "When enemies show they're targeting those areas or you need to apply pressure elsewhere",
        "d": "Farming patterns are fixed at game start",
        mmr: 310,
        tags: ["farming", "decision-making", "advanced"]
    },
    {
        "question": "How do you adapt your target priority when enemies buy defensive items?",
        "a": "Keep targeting the same hero regardless",
        "b": "Stop fighting completely",
        "c": "Shift focus to heroes you can still effectively kill or wait out defensive item timings",
        "d": "Defensive items don't change anything",
        mmr: 300,
        tags: ["teamfights", "decision-making", "advanced"]
    },
    {
        "question": "What is 'playstyle reading' and how does it help adaptation?",
        "a": "Reading is for books, not Dota",
        "b": "All players play identically",
        "c": "Identifying enemy tendencies (aggressive, defensive, greedy) and exploiting their patterns",
        "d": "You can't predict player behavior",
        mmr: 310,
        tags: ["enemy-reads", "adaptation", "advanced"]
    },
    {
        "question": "How should you adjust your aggression level when ahead versus behind?",
        "a": "Always play the same aggression level",
        "b": "Be more aggressive when behind",
        "c": "Generally more aggressive when ahead to press advantage, more calculated when behind to find specific windows",
        "d": "Aggression doesn't correlate with game state",
        mmr: 300,
        tags: ["decision-making", "game-sense", "advanced"]
    },
    {
        "question": "What is 'lane equilibrium manipulation' at high level play?",
        "a": "Letting the lane play out naturally always",
        "b": "Constantly pushing the lane",
        "c": "Deliberately controlling creep meeting position through aggro, denies, and last hits to optimize safety and farm",
        "d": "Equilibrium can't be controlled",
        mmr: 310,
        tags: ["laning", "wave-management", "advanced"]
    },
    {
        "question": "How does 'stacking efficiency' factor into jungle farming optimization?",
        "a": "Stacking is inefficient always",
        "b": "Never stack camps",
        "c": "Stacked camps allow cores to farm multiple camp spawns at once, accelerating farm if they have clearing abilities",
        "d": "Stacking gives no benefits",
        mmr: 300,
        tags: ["farming", "jungle", "advanced"]
    },
    {
        "question": "What is 'vision trading' in terms of ward placement?",
        "a": "Selling your wards to enemies",
        "b": "Never placing wards",
        "c": "Accepting one ward dies to gain information or secure more important vision elsewhere",
        "d": "All wards must survive full duration",
        mmr: 310,
        tags: ["vision", "map-control", "advanced"]
    },
    {
        "question": "How do you exploit 'ability cooldown windows' in high-level fights?",
        "a": "Cooldowns don't create windows",
        "b": "Abilities are always available",
        "c": "Tracking when key enemy abilities are used and playing aggressively during those windows before they return",
        "d": "Never engage after enemies use abilities",
        mmr: 300,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "What advanced purpose does 'creep aggro manipulation' serve beyond basic laning?",
        "a": "Aggro manipulation only works in lane",
        "b": "It has no purpose",
        "c": "Drawing creeps for last hits while zoning enemies, controlling equilibrium, and kiting jungle camps efficiently",
        "d": "Aggro is completely random",
        mmr: 310,
        tags: ["farming", "mechanics", "advanced"]
    },
    {
        "question": "How does ward placement timing relative to smoke cooldowns affect vision strategy?",
        "a": "Smoke and wards are unrelated",
        "b": "Always ward immediately when wards come off cooldown",
        "c": "Coordinating deep wards with smoke availability maximizes placement safety and map information gain",
        "d": "Ward timing doesn't matter",
        mmr: 300,
        tags: ["vision", "map-control", "advanced"]
    },
    {
        "question": "What is 'creep wave timing' manipulation for objective takes?",
        "a": "Waves spawn randomly",
        "b": "Wave timing can't be manipulated",
        "c": "Controlling when waves crash to synchronize pressure with team movements for coordinated pushes",
        "d": "Only mid wave timing matters",
        mmr: 310,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "How does enemyTP scroll count tracking inform your gank decisions?",
        "a": "TP counts are impossible to track",
        "b": "TP availability doesn't affect ganks",
        "c": "Knowing who lacks TPs identifies isolated targets and predicts rotation capabilities for dive safety",
        "d": "Everyone always has TP scrolls",
        mmr: 300,
        tags: ["map-awareness", "ganking", "advanced"]
    },
    {
        "question": "What information does tracking enemy courier movement patterns reveal?",
        "a": "Courier patterns are random and meaningless",
        "b": "Couriers only deliver cosmetics",
        "c": "Courier paths indicate item timings, ward deliveries, and which areas cores are prioritizing",
        "d": "Couriers are invisible to all players",
        mmr: 310,
        tags: ["map-awareness", "enemy-reads", "advanced"]
    },
    {
        "question": "How does 'false vision' through map presence manipulation work?",
        "a": "False vision doesn't exist",
        "b": "All map presence is equally informative",
        "c": "Deliberately showing in areas to make enemies assume your team's location while others operate elsewhere",
        "d": "Vision can't be manipulated psychologically",
        mmr: 300,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "What is the strategic value of timing your wards to expire just before major objectives?",
        "a": "Ward timing relative to objectives is irrelevant",
        "b": "Wards should always last full duration",
        "c": "Fresh wards during objective contests ensure critical vision availability rather than expiring mid-fight",
        "d": "Objectives and wards are unrelated",
        mmr: 310,
        tags: ["vision", "objectives", "advanced"]
    },
    {
        "question": "How can observing enemy positioning confidence reveal ward locations?",
        "a": "Positioning confidence reveals nothing",
        "b": "All players position randomly",
        "c": "Enemy confidence farming or moving through areas without seeing you suggests ward coverage in those spots",
        "d": "Ward locations are always obvious",
        mmr: 300,
        tags: ["map-awareness", "enemy-reads", "advanced"]
    },
    {
        "question": "What does 'shadow mapping' mean in vision strategy?",
        "a": "Placing wards in shadows only",
        "b": "Shadow mapping doesn't exist",
        "c": "Using ward sightlines to cover multiple approach paths simultaneously with minimal wards",
        "d": "Only placing wards at night",
        mmr: 310,
        tags: ["vision", "map-control", "advanced"]
    },
    {
        "question": "How does tracking enemy Observer Ward stock influence your deward timing?",
        "a": "Ward stock tracking is impossible",
        "b": "Stock doesn't affect deward timing",
        "c": "When enemies are low on wards, dewarding forces longer vision gaps and creates windows for plays",
        "d": "Wards restock instantly",
        mmr: 300,
        tags: ["vision", "map-control", "advanced"]
    },
    {
        "question": "What is 'vision layering' in defensive setups?",
        "a": "Placing all wards in one spot",
        "b": "Vision layering is meaningless",
        "c": "Positioning multiple wards at different depths to provide early warning at multiple stages of enemy approach",
        "d": "Only one ward is needed for defense",
        mmr: 310,
        tags: ["vision", "map-control", "advanced"]
    },
    {
        "question": "How does neutral camp spawn box knowledge affect blocking efficiency?",
        "a": "Spawn boxes are all identical",
        "b": "Spawn boxes don't affect blocking",
        "c": "Understanding exact spawn box boundaries allows precise ward placement to block camps while maintaining vision",
        "d": "Blocking camps provides no strategic value",
        mmr: 300,
        tags: ["farming", "map-control", "advanced"]
    },
    {
        "question": "What is 'glyph timing' consideration in push execution?",
        "a": "Glyph is always available",
        "b": "Glyph timing doesn't matter",
        "c": "Tracking glyph cooldown determines whether you can burst towers safely or need to back without enemy fortification",
        "d": "Glyph only affects tier 1 towers",
        mmr: 310,
        tags: ["objectives", "strategy", "advanced"]
    },
    {
        "question": "How does 'lane assignment fluidity' between cores optimize farm distribution?",
        "a": "Cores should never switch lanes",
        "b": "Lane assignments are decided at draft",
        "c": "Rotating cores between lanes every few minutes based on safety and matchups maximizes team-wide farm efficiency",
        "d": "Only one core can farm lanes",
        mmr: 300,
        tags: ["strategy", "map-control", "team-play"]
    },
    {
        "question": "What is 'creep wave collision timing' in split push execution?",
        "a": "Creep collisions are random",
        "b": "Collision timing can't be controlled",
        "c": "Synchronizing when multiple lane waves hit towers simultaneously to divide enemy response and maximize pressure",
        "d": "Only one lane should push at a time",
        mmr: 310,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "How does understanding 'backdoor threshold' mechanics affect split push decisions?",
        "a": "Backdoor protection is permanent",
        "b": "Backdoor mechanics are random",
        "c": "Knowing when structures have backdoor protection vs vulnerability determines if solo pushes can succeed or require creeps",
        "d": "Backdoor protection doesn't exist",
        mmr: 300,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "What is 'tier 2 timing window' in macro strategy?",
        "a": "Tier 2 towers can be taken anytime",
        "b": "Timing windows don't exist",
        "c": "The period after tier 1 falls but before enemies get key items to defend, creating an optimal push window",
        "d": "Always take tier 2 immediately after tier 1",
        mmr: 310,
        tags: ["strategy", "objectives", "advanced"]
    },
    {
        "question": "How does 'ancient camp timing' create farm efficiency spikes?",
        "a": "Ancient camps give the same gold as small camps",
        "b": "Ancient timing doesn't matter",
        "c": "Clearing stacked ancients at power spike timings (level/item threshold) provides massive gold injections efficiently",
        "d": "Ancients should never be stacked",
        mmr: 300,
        tags: ["farming", "economy", "advanced"]
    },
    {
        "question": "What is 'buyback cascade' risk in teamfights?",
        "a": "Buybacks don't affect each other",
        "b": "Cascade risk doesn't exist",
        "c": "When multiple cores buyback sequentially, each death forces the next buyback, depleting all buybacks without winning",
        "d": "Buyback is always correct",
        mmr: 310,
        tags: ["teamfights", "economy", "advanced"]
    },
    {
        "question": "How does 'high ground vision disparity' affect siege approaches?",
        "a": "Vision is equal on high ground",
        "b": "Vision disparity doesn't matter",
        "c": "Defenders see attackers but not vice versa, requiring vision tools or risky positioning to initiate effectively",
        "d": "High ground provides no advantages",
        mmr: 300,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "What is 'lane denial' through aggressive warding in enemy territory?",
        "a": "Aggressive wards only provide vision",
        "b": "Lane denial doesn't exist",
        "c": "Deep wards that block key camps and reveal movements deny safe farm areas and force dangerous farming",
        "d": "Wards can't deny farm",
        mmr: 310,
        tags: ["vision", "map-control", "advanced"]
    },
    {
        "question": "How does 'Roshan pit control' differ from 'Roshan taking'?",
        "a": "They are identical concepts",
        "b": "Pit control has no value",
        "c": "Controlling pit area (vision, positioning) enables taking Roshan safely or contesting enemy attempts even without taking it immediately",
        "d": "Only taking Roshan matters",
        mmr: 300,
        tags: ["roshan", "map-control", "advanced"]
    },
    {
        "question": "What is 'power spike desynchronization' in draft timing analysis?",
        "a": "All heroes spike at the same time",
        "b": "Power spikes don't exist",
        "c": "When your team's strongest timing doesn't overlap with enemy timings, creating clear windows to press advantages",
        "d": "Desynchronization is always bad",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'shrine timing' (before removal) or current outpost timing create tactical windows?",
        "a": "Outpost timing is irrelevant",
        "b": "Timing doesn't create windows",
        "c": "Tracking when enemies used healing resources creates windows to pressure before they recover or can defend",
        "d": "Outposts provide instant healing always",
        mmr: 300,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "What is 'economy denial' through map control?",
        "a": "Map control doesn't affect economy",
        "b": "Economy can't be denied",
        "c": "Taking map control restricts enemy safe farming areas, reducing their gold income growth rate",
        "d": "Enemies can always farm safely",
        mmr: 310,
        tags: ["strategy", "map-control", "advanced"]
    },
    {
        "question": "How does 'disable chain efficiency' maximize control duration?",
        "a": "Chain all disables simultaneously",
        "b": "Disable chaining has no benefit",
        "c": "Spacing disables to minimize overlap while preventing gaps maximizes total control time before dispels or escapes",
        "d": "Overlapping disables is optimal",
        mmr: 315,
        tags: ["teamfights", "crowd-control", "advanced"]
    },
    {
        "question": "What is 'burst sequence optimization' in teamfight execution?",
        "a": "Burst order doesn't matter",
        "b": "Use abilities randomly",
        "c": "Ordering burst damage to account for resistances, cast times, and kill thresholds to secure kills before enemies can react",
        "d": "Burst sequence is always the same",
        mmr: 310,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "How does 'fog positioning' before initiation improve teamfight outcomes?",
        "a": "Fog provides no advantage",
        "b": "Always fight in full vision",
        "c": "Initiating from fog denies enemies time to preemptively position or use defensive abilities, increasing surprise factor",
        "d": "Fog positioning confuses your own team",
        mmr: 315,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "What is 'save ability prioritization' in teamfight coordination?",
        "a": "Use all saves immediately",
        "b": "Never use save abilities",
        "c": "Coordinating who saves which cores prevents wasting multiple saves on one hero while another dies",
        "d": "Save prioritization doesn't matter",
        mmr: 310,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "How does 'terrain utilization' in fights create advantages?",
        "a": "Terrain has no impact on fights",
        "b": "Always fight in open areas",
        "c": "Using chokepoints, high ground, and tree lines to limit enemy positioning options and force favorable engagements",
        "d": "Terrain only matters for aesthetics",
        mmr: 310,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "What is 'ability trading' in poke-based teamfights?",
        "a": "Trading abilities means selling them",
        "b": "Ability trading doesn't exist",
        "c": "Exchanging lower-cooldown abilities to force out enemy key cooldowns before fully committing to teamfights",
        "d": "Always hold all abilities",
        mmr: 300,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "How does 'reposition timing' between damage instances affect survival?",
        "a": "Repositioning during fights is impossible",
        "b": "Stand still always for maximum damage",
        "c": "Moving between attacks or spells to dodge abilities while maintaining damage output increases survival and effectiveness",
        "d": "Repositioning wastes time",
        mmr: 310,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "What is 'peel rotation' in extended teamfights?",
        "a": "Peel rotation doesn't exist",
        "b": "Only one hero should peel",
        "c": "Multiple heroes taking turns protecting carries as their cooldowns rotate maintains continuous protection throughout the fight",
        "d": "Peel rotation confuses teammates",
        mmr: 300,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "How does 'focus fire discipline' differ from general target selection?",
        "a": "They are identical",
        "b": "Focus fire means hitting random targets",
        "c": "Entire team committing to killing one target before switching, rather than spreading damage inefficiently",
        "d": "Focus fire is only for carries",
        mmr: 310,
        tags: ["teamfights", "target-selection", "advanced"]
    },
    {
        "question": "What is 'reengage timing' after a failed initiation attempt?",
        "a": "Never reengage after failing",
        "b": "Reengage immediately always",
        "c": "Waiting for key cooldowns and repositioning before attempting another fight rather than trickling in",
        "d": "Reengage timing is random",
        mmr: 300,
        tags: ["teamfights", "decision-making", "advanced"]
    },
    {
        "question": "How does 'backline pressure' without full commitment affect teamfight dynamics?",
        "a": "Backline pressure requires full commitment",
        "b": "Pressure has no effect",
        "c": "Threatening enemy backline forces defensive positioning and cooldown usage without fully committing your team",
        "d": "Backline pressure only works with invisible heroes",
        mmr: 310,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "What is 'ability animation canceling' for fake-outs in fights?",
        "a": "Animation canceling is exploiting",
        "b": "You can't cancel animations",
        "c": "Starting ability animations to bait enemy reactions then canceling before casting to waste their defensive cooldowns",
        "d": "Animation canceling deals bonus damage",
        mmr: 315,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "How does 'summon micro' in teamfights multiply your effective hero count?",
        "a": "Summons are useless in fights",
        "b": "Summons can't be controlled",
        "c": "Properly controlling summons to body block, tank, and deal damage effectively adds additional units to your team's fighting power",
        "d": "Summons only provide vision",
        mmr: 300,
        tags: ["teamfights", "micro-management", "advanced"]
    },
    {
        "question": "What is 'zone control denial' using ability threat?",
        "a": "Zone control doesn't exist",
        "b": "Abilities don't control zones",
        "c": "Positioning to threaten key AoE abilities forces enemies out of areas without using the abilities, controlling space efficiently",
        "d": "Zone control requires using all abilities",
        mmr: 310,
        tags: ["teamfights", "positioning", "advanced"]
    },
    {
        "question": "How does 'spell immunity timing' affect ability sequencing?",
        "a": "Spell immunity doesn't affect sequencing",
        "b": "Always use abilities before BKB",
        "c": "Saving key magical disables for after BKB duration expires or using them on non-BKB targets maximizes control",
        "d": "Spell immunity makes all abilities useless",
        mmr: 315,
        tags: ["teamfights", "ability-usage", "advanced"]
    },
    {
        "question": "What is 'first pick security' in draft strategy?",
        "a": "First pick is always weak",
        "b": "First pick doesn't matter",
        "c": "Picking strong, flexible heroes early that are hard to counter and don't reveal your strategy",
        "d": "First pick should always be a hard carry",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'last pick advantage' maximize draft quality?",
        "a": "Last pick has no advantage",
        "b": "Last pick is a disadvantage",
        "c": "Seeing enemy draft before your last pick allows perfect counter-picking for a specific role or matchup",
        "d": "Last pick should be random",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'comfort vs. counter' balance in drafting?",
        "a": "Always pick counters regardless of comfort",
        "b": "Always pick comfort regardless of matchup",
        "c": "Weighing player proficiency on comfort picks against theoretical counter-pick advantages to optimize performance",
        "d": "Comfort and counters are unrelated",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'ban phase targeting' differ from pick phase strategy?",
        "a": "Bans and picks use identical strategy",
        "b": "Bans don't matter",
        "c": "Bans remove opponent strengths or protect your strategy, while picks build your team composition actively",
        "d": "Ban phase is random guessing",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'meta-flex' picking to counter meta expectations?",
        "a": "Meta-flex doesn't exist",
        "b": "Never counter the meta",
        "c": "Picking unexpected hero positions or builds that counter meta strategies opponents assume you'll follow",
        "d": "Meta-flex means picking randomly",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'initiation diversity' strengthen draft resilience?",
        "a": "Only one initiator is needed",
        "b": "Multiple initiators weaken the draft",
        "c": "Having multiple initiation options prevents enemy from shutting down your entire fight start with one counter",
        "d": "Initiation diversity confuses your team",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'scaling overlap' optimization in draft?",
        "a": "All cores should scale identically",
        "b": "Scaling overlap is always bad",
        "c": "Ensuring cores have different power spike timings creates multiple windows to pressure rather than all-in one timing",
        "d": "Scaling doesn't affect draft quality",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'damage type diversification' prevent itemization counters?",
        "a": "Damage type doesn't matter",
        "b": "Pure physical is always best",
        "c": "Mixing physical, magical, and pure damage prevents enemies from countering your entire team with one defensive item type",
        "d": "Damage diversification weakens your draft",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'crowd control depth' in draft construction?",
        "a": "Only one disable is needed",
        "b": "Too many disables is wasteful",
        "c": "Having multiple layers of disables ensures control even if some are dispelled, dodged, or on cooldown",
        "d": "Crowd control doesn't affect team fights",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'lane dominance drafting' create early advantages?",
        "a": "Lane dominance doesn't matter",
        "b": "Lanes are decided by luck",
        "c": "Drafting heroes with strong laning matchups to secure early farm and pressure, converting to midgame advantages",
        "d": "Lane dominance only matters in professional play",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'anti-synergy avoidance' in team composition?",
        "a": "Anti-synergy doesn't exist",
        "b": "All heroes work together equally",
        "c": "Avoiding heroes whose abilities conflict (e.g., both need same position, or one disrupts another's setup)",
        "d": "Anti-synergy makes drafts stronger",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'position-specific counterpicking' differ from general counters?",
        "a": "Position doesn't matter in counters",
        "b": "All counters are equal",
        "c": "Targeting specific role matchups (mid vs mid, offlane vs safelane) to ensure your cores win their lanes",
        "d": "Position-specific countering is ineffective",
        mmr: 300,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "What is 'farm priority signaling' as a carry?",
        "a": "Take all farm without communicating",
        "b": "Farm priority doesn't need signals",
        "c": "Announcing which map areas you're farming so team distributes efficiently without overlap or waiting",
        "d": "Signaling confuses teammates",
        mmr: 310,
        tags: ["team-play", "communication", "farming"]
    },
    {
        "question": "How does 'powerspike coordination' between mid and carry optimize pressure?",
        "a": "Power spikes should be ignored",
        "b": "Mid and carry never coordinate",
        "c": "Timing when both cores have key items to force objectives together maximizes pressure window effectiveness",
        "d": "Power spike coordination is impossible",
        mmr: 300,
        tags: ["team-play", "strategy", "advanced"]
    },
    {
        "question": "What is 'rotation calling efficiency' for supports?",
        "a": "Rotations should be silent",
        "b": "Call rotations after they're complete",
        "c": "Announcing rotations in advance so cores can setup waves/positioning and maximize rotation success probability",
        "d": "Rotation calling wastes time",
        mmr: 310,
        tags: ["support", "communication", "advanced"]
    },
    {
        "question": "How does 'defensive item timing communication' affect team safety?",
        "a": "Defensive items don't need communication",
        "b": "Only offensive items matter",
        "c": "Announcing when you get BKB, Linken's, etc. allows team to play more aggressively knowing you can survive",
        "d": "Defensive items make you weaker",
        mmr: 300,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "What is 'cooldown cycling communication' in extended fights?",
        "a": "Cooldowns don't need communication",
        "b": "Use all abilities silently",
        "c": "Calling when key abilities are used or available helps team time reengages and ability combinations",
        "d": "Cooldown communication clutters comms",
        mmr: 310,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "How does 'enemy cooldown tracking callouts' enable counter-plays?",
        "a": "Enemy cooldowns can't be tracked",
        "b": "Tracking enemy cooldowns is useless",
        "c": "Announcing when enemy key abilities are down creates windows for team to engage or push safely",
        "d": "Only track your own cooldowns",
        mmr: 300,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "What is 'vision gap communication' for proactive movement?",
        "a": "Vision gaps should not be mentioned",
        "b": "Vision is always complete",
        "c": "Alerting team when vision expires or areas go dark prevents walking into unwarded danger zones",
        "d": "Gap communication creates paranoia",
        mmr: 310,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "How does 'resource availability broadcasting' improve coordination?",
        "a": "Resources should be secret",
        "b": "Resource communication wastes time",
        "c": "Announcing mana, HP, ultimate status helps team decide whether to engage or wait for resources to recover",
        "d": "Resource availability is always obvious",
        mmr: 300,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "What is 'play-type declaration' before engagements?",
        "a": "Play intentions should be secret",
        "b": "Just go without planning",
        "c": "Stating whether you're going for pick-off, teamfight, or objective aligns team expectations and execution",
        "d": "Declaration confuses teammates",
        mmr: 310,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "How does 'negative communication mitigation' maintain team cohesion?",
        "a": "Negative communication has no impact",
        "b": "More negativity improves performance",
        "c": "Reframing mistakes as learning opportunities and focusing on solutions prevents tilt cascade across team",
        "d": "Negativity mitigation is unnecessary",
        mmr: 300,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "What is 'lane swap communication protocol' in difficult matchups?",
        "a": "Lane swaps should be surprise",
        "b": "Never swap lanes",
        "c": "Coordinating lane swaps early with team ensures everyone adjusts farming patterns and support rotations appropriately",
        "d": "Swap protocol wastes time",
        mmr: 310,
        tags: ["communication", "team-play", "advanced"]
    },
    {
        "question": "How does 'objective timing consensus' prevent team splits?",
        "a": "Objective timing doesn't need agreement",
        "b": "Teams should split randomly",
        "c": "Getting team agreement on when to take objectives prevents some members farming while others fight",
        "d": "Consensus slows decision making too much",
        mmr: 300,
        tags: ["communication", "team-play", "strategy"]
    },
    {
        "question": "What is 'series momentum reading' between games?",
        "a": "Momentum doesn't exist between games",
        "b": "Each game is completely independent",
        "c": "Recognizing confidence and energy shifts in series to adjust mental approach and draft aggression",
        "d": "Momentum reading is superstition",
        mmr: 310,
        tags: ["mental-game", "tournament", "advanced"]
    },
    {
        "question": "How does 'variance acceptance' improve long-term consistency?",
        "a": "Variance should be eliminated",
        "b": "Variance doesn't exist in Dota",
        "c": "Accepting that correct plays sometimes fail due to variance prevents tilt and maintains good decision-making",
        "d": "Variance acceptance encourages bad plays",
        mmr: 300,
        tags: ["mental-game", "self-awareness", "advanced"]
    },
    {
        "question": "What is 'meta-fatigue management' in tournament grinds?",
        "a": "Fatigue doesn't affect performance",
        "b": "Push through fatigue always",
        "c": "Recognizing when fatigue impacts decisions and proactively managing rest to maintain peak cognitive function",
        "d": "Meta-fatigue only affects physical sports",
        mmr: 310,
        tags: ["mental-game", "tournament", "advanced"]
    },
    {
        "question": "How does 'loss streak analysis' differ from single game review?",
        "a": "Loss streaks need no special analysis",
        "b": "Each loss is completely unrelated",
        "c": "Identifying patterns across multiple losses reveals systemic issues rather than game-specific mistakes",
        "d": "Analysis makes streaks worse",
        mmr: 300,
        tags: ["mental-game", "self-improvement", "advanced"]
    },
    {
        "question": "What is 'confidence calibration' after dominant wins?",
        "a": "Wins always mean you're playing perfectly",
        "b": "Ignore all wins",
        "c": "Analyzing wins critically to distinguish genuine improvement from opponent mistakes or luck prevents overconfidence",
        "d": "Calibration after wins is unnecessary",
        mmr: 310,
        tags: ["mental-game", "self-awareness", "advanced"]
    },
    {
        "question": "How does 'pressure tolerance training' improve clutch performance?",
        "a": "Pressure can't be trained for",
        "b": "Avoid all pressure situations",
        "c": "Deliberately practicing in high-stakes or simulated pressure builds mental resilience for tournament moments",
        "d": "Pressure tolerance is innate only",
        mmr: 300,
        tags: ["mental-game", "performance", "advanced"]
    },
    {
        "question": "What is 'result independence' in decision validation?",
        "a": "Results are the only measure of decisions",
        "b": "Results don't matter at all",
        "c": "Evaluating decision quality by process and available information rather than outcome to avoid results-oriented bias",
        "d": "Independence means ignoring results completely",
        mmr: 310,
        tags: ["mental-game", "decision-making", "advanced"]
    },
    {
        "question": "How does 'emotional state tracking' enable performance optimization?",
        "a": "Emotions don't affect gameplay",
        "b": "Emotional tracking creates anxiety",
        "c": "Monitoring emotional patterns helps identify when you play best and when to take breaks for consistency",
        "d": "Emotional tracking is overthinking",
        mmr: 300,
        tags: ["mental-game", "self-awareness", "advanced"]
    },
    {
        "question": "What is 'perspective maintenance' during comebacks?",
        "a": "Perspective doesn't matter when behind",
        "b": "Always assume the game is lost",
        "c": "Recognizing that many games are winnable despite deficits maintains effort and enables comeback opportunities",
        "d": "Perspective maintenance is false hope",
        mmr: 310,
        tags: ["mental-game", "strategy", "advanced"]
    },
    {
        "question": "How does 'routine consistency' improve tournament performance?",
        "a": "Routines create rigidity",
        "b": "Random approaches are better",
        "c": "Consistent pre-game and between-game routines reduce variables and create mental stability under pressure",
        "d": "Routines only work for physical sports",
        mmr: 300,
        tags: ["mental-game", "performance", "advanced"]
    },
    {
        "question": "What is 'tilt trigger identification' in self-awareness?",
        "a": "Tilt triggers can't be identified",
        "b": "Everyone tilts from the same things",
        "c": "Recognizing personal patterns that lead to tilt enables proactive mitigation before emotional state degrades",
        "d": "Identification makes tilt worse",
        mmr: 310,
        tags: ["mental-game", "self-awareness", "advanced"]
    },
    {
        "question": "How does 'meta-adaptation speed' affect competitive success?",
        "a": "Meta adaptation doesn't matter",
        "b": "Never adapt to meta changes",
        "c": "Quickly identifying and adapting to patch changes or emerging strategies before opponents creates temporary edges",
        "d": "Adaptation speed has no competitive value",
        mmr: 300,
        tags: ["mental-game", "adaptation", "advanced"]
    },
    {
        "question": "What is 'itemization flexibility' in response to game flow?",
        "a": "Item builds should be fixed",
        "b": "Flexibility means random items",
        "c": "Adjusting item progression each game based on actual threats and opportunities rather than following static guides",
        "d": "Flexibility weakens your builds",
        mmr: 310,
        tags: ["itemization", "adaptation", "advanced"]
    },
    {
        "question": "How does 'skill build adaptation' optimize laning outcomes?",
        "a": "Skill builds never change",
        "b": "Always max the same skill",
        "c": "Adjusting skill priority based on lane matchup (more defensive, aggressive, or farming-focused) improves lane results",
        "d": "Skill adaptation has no impact",
        mmr: 300,
        tags: ["skill-builds", "laning", "advanced"]
    },
    {
        "question": "What is 'role flexibility development' for draft advantage?",
        "a": "Only play one role",
        "b": "Role flexibility confuses your improvement",
        "c": "Developing competence in multiple roles enables better draft flexibility and team understanding",
        "d": "Flexibility means mastering nothing",
        mmr: 310,
        tags: ["drafting", "strategy", "advanced"]
    },
    {
        "question": "How does 'matchup database building' accelerate learning?",
        "a": "Matchup knowledge can't be systematized",
        "b": "Each matchup is completely unique",
        "c": "Cataloging matchup patterns and solutions creates quick-reference knowledge for faster in-game adaptation",
        "d": "Database building wastes practice time",
        mmr: 300,
        tags: ["self-improvement", "learning", "advanced"]
    },
    {
        "question": "What is 'counter-strategy preparation' in series play?",
        "a": "Counter-strategies can't be prepared",
        "b": "Use the same strategy every game",
        "c": "Preparing backup plans for when opponents adapt to your initial strategy in best-of series",
        "d": "Preparation shows your strategy is weak",
        mmr: 310,
        tags: ["strategy", "drafting", "advanced"]
    },
    {
        "question": "How does 'opponent tendency profiling' create edges?",
        "a": "Tendencies are random and unpredictable",
        "b": "Profiling is unsportsmanlike",
        "c": "Studying opponent habits in replays reveals exploitable patterns in their playstyle and decision-making",
        "d": "Tendency profiling provides no advantage",
        mmr: 300,
        tags: ["enemy-reads", "strategy", "advanced"]
    },
    {
        "question": "What is 'weakness identification' through replay analysis?",
        "a": "You have no weaknesses to identify",
        "b": "Watching replays shows nothing new",
        "c": "Reviewing your deaths and lost fights reveals specific skill gaps or decision patterns to target in improvement",
        "d": "Weakness identification destroys confidence",
        mmr: 310,
        tags: ["self-improvement", "analysis", "advanced"]
    },
    {
        "question": "How does 'strength maximization' differ from weakness fixing?",
        "a": "They are identical approaches",
        "b": "Only fix weaknesses, never improve strengths",
        "c": "Amplifying existing strengths can provide more impact than fixing weaknesses, depending on role and playstyle",
        "d": "Strength maximization is arrogant",
        mmr: 300,
        tags: ["self-improvement", "strategy", "advanced"]
    },
    {
        "question": "What is 'practice structure' for efficient improvement?",
        "a": "Practice should be unstructured",
        "b": "Structure limits creativity",
        "c": "Dedicating practice time to specific skills or scenarios rather than only playing full games improves focus and growth rate",
        "d": "Structure is only for beginners",
        mmr: 310,
        tags: ["practice", "self-improvement", "advanced"]
    },
    {
        "question": "How does 'feedback integration' accelerate skill development?",
        "a": "Feedback should be ignored",
        "b": "Only trust your own analysis",
        "c": "Actively seeking and incorporating external feedback reveals blind spots in your self-assessment",
        "d": "Feedback integration is unnecessary at high skill",
        mmr: 300,
        tags: ["self-improvement", "feedback", "advanced"]
    },
    {
        "question": "What is 'concept application' from professional analysis?",
        "a": "Pro concepts don't apply to pubs",
        "b": "Concepts can't be applied",
        "c": "Taking strategic concepts from pro games and adapting them to your skill level and pub context for improvement",
        "d": "Application requires identical execution",
        mmr: 310,
        tags: ["strategy", "self-improvement", "advanced"]
    },
    {
        "question": "How does 'micro-skill isolation' enable mechanical improvement?",
        "a": "Micro-skills can't be isolated",
        "b": "Only practice full games",
        "c": "Drilling specific mechanical sequences (combos, farming patterns) separately builds muscle memory faster than game-only practice",
        "d": "Isolation wastes time",
        mmr: 300,
        tags: ["mechanics", "self-improvement", "advanced"]
    },
    {
        "question": "What is 'game state reading' for adaptive playstyle shifts?",
        "a": "Game state can't be read",
        "b": "Play the same way all game",
        "c": "Continuously assessing power dynamics to shift between aggressive, defensive, or farm-focused play as needed",
        "d": "Reading game state is guesswork",
        mmr: 310,
        tags: ["game-sense", "adaptation", "advanced"]
    },
    {
        "question": "How does 'enemy pattern exploitation' work at high levels?",
        "a": "High-level players have no patterns",
        "b": "Patterns can't be exploited",
        "c": "Identifying repeated behaviors (farming routes, ward spots, ability usage) and specifically countering them in real-time",
        "d": "Pattern exploitation is luck",
        mmr: 300,
        tags: ["enemy-reads", "strategy", "advanced"]
    },
];
exports.default = hardQuestions;
