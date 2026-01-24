"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const extremeQuestions = [
    {
        question: 'You have two sources of Status Resistance: 30% and 20%. What’s the effective Status Resistance?',
        a: '50%',
        b: '36%',
        c: '44%',
        d: '10%',
        mmr: 420,
        tags: ['mechanics', 'status-resistance', 'calculation', 'advanced-math']
    },
    {
        question: 'You have 25% magic resistance and gain another 20% from a separate source. What’s the effective magic resistance?',
        a: '45%',
        b: "5%",
        c: '40%',
        d: '20%',
        mmr: 410,
        tags: ['mechanics', 'magic-resistance', 'calculation', 'advanced-math']
    },
    {
        question: 'You have two evasion sources: 35% and 20%. What’s your effective chance to evade (miss chance) against attacks?',
        a: '55%',
        b: '42%',
        c: '48%',
        d: '15%',
        mmr: 415,
        tags: ['mechanics', 'evasion', 'calculation', 'advanced-math']
    },
    {
        question: 'A hero has 10 armor. Approximately what % of physical damage do they take?',
        a: '37.5%',
        b: '75%',
        c: '62.5%',
        d: '50%',
        mmr: 405,
        tags: ['mechanics', 'armor', 'damage-calculation', 'advanced-math']
    },
    {
        question: 'A hero has Base Attack Time (BAT) = 1.7 and +100 Attack Speed bonus (so 200 total attack speed). ' +
            'What’s their attack interval (time per attack), ignoring caps?',
        a: '1.70s',
        b: '1.13s',
        c: '0.85s',
        d: '0.57s',
        mmr: 425,
        tags: ['mechanics', 'attack-speed', 'calculation', 'advanced-math']
    },
    {
        question: 'Target has -20% magic resistance (i.e., takes extra magic damage). You have +25% Spell Amp. Final damage multiplier is:',
        a: '1.05×',
        b: '0.95×',
        c: '1.50×',
        d: '1.20×',
        mmr: 430,
        tags: ['mechanics', 'spell-amp', 'magic-resistance', 'calculation', 'advanced-math']
    },
    {
        question: 'You have two independent sources of cooldown reduction: 20% and 25%. What’s effective CDR?',
        a: '45%',
        b: '35%',
        c: '40%',
        d: '5%',
        mmr: 415,
        tags: ['mechanics', 'cooldown-reduction', 'calculation', 'advanced-math']
    },
    {
        question: 'An ability has 120s cooldown. With 40% effective CDR, its cooldown becomes:',
        a: '96s',
        b: '84s',
        c: '72s',
        d: '60s',
        mmr: 395,
        tags: ['mechanics', 'cooldown-reduction', 'calculation']
    },
    {
        question: 'You have three separate CDR sources: 25%, 15%, and 10%. What’s effective CDR?',
        a: '50%',
        b: '35%',
        c: '42.625%',
        d: '40%',
        mmr: 435,
        tags: ['mechanics', 'cooldown-reduction', 'calculation', 'advanced-math']
    },
    {
        question: 'You have two evasion sources: 35% and 20%. What’s effective evasion (miss chance) vs attacks?',
        a: '55%',
        b: '42%',
        c: '48%',
        d: '15%',
        mmr: 415,
        tags: ['mechanics', 'evasion', 'calculation', 'advanced-math']
    },
    {
        question: 'You have 30% evasion and are also affected by a 20% blind (miss chance). What’s the effective miss chance?',
        a: '50%',
        b: '44.0%',
        c: '44.0%',
        d: '36%',
        mmr: 425,
        tags: ['mechanics', 'evasion', 'blind', 'calculation', 'advanced-math']
    },
    {
        question: 'Using the modern armor formula, a hero with 10 armor takes approximately what % of physical damage?',
        a: '37.7%',
        b: '75.0%',
        c: '62.3%',
        d: '50.0%',
        mmr: 410,
        tags: ['mechanics', 'armor', 'damage-calculation', 'advanced-math']
    },
    {
        question: 'Using the modern armor formula, a hero with 20 armor takes approximately what % of physical damage?',
        a: '55.9%',
        b: '50.0%',
        c: '44.1%',
        d: '25.0%',
        mmr: 420,
        tags: ['mechanics', 'armor', 'damage-calculation', 'advanced-math']
    },
    {
        question: 'A hero has 10 armor. Approximately what is their effective physical EHP multiplier vs physical damage (relative to 0 armor)?',
        a: '1.38×',
        b: '1.25×',
        c: '1.60×',
        d: '2.00×',
        mmr: 430,
        tags: ['mechanics', 'armor', 'ehp', 'calculation', 'advanced-math']
    },
    {
        question: 'A hero has BAT = 1.7 and +100 attack speed bonus (200 total attack speed). Ignoring caps, the attack interval is:',
        a: '1.38×',
        b: '1.25×',
        c: '1.60×',
        d: '2.00×',
        mmr: 430,
        tags: ['mechanics', 'attack-speed', 'calculation', 'advanced-math']
    },
    {
        question: 'You have two independent sources of Spell Amplification: 8% and 12%. Total Spell Amp is:',
        a: '18%',
        b: '21%',
        c: '20%',
        d: '29%',
        mmr: 410,
        tags: ['mechanics', 'spell-amp', 'calculation', 'advanced-math']
    },
    {
        question: 'Your spell base damage is 400. You have +15% Spell Amp. Target has 25% magic resistance. Final damage is:',
        a: '460',
        b: '300',
        c: '345',
        d: '320',
        mmr: 405,
        tags: ['mechanics', 'spell-amp', 'magic-resistance', 'calculation', 'advanced-math']
    },
    {
        question: 'Using the previous scenario (final damage 345), if you have 20% spell lifesteal, how much do you heal?',
        a: '80',
        b: '60',
        c: '69',
        d: '45',
        mmr: 400,
        tags: ['mechanics', 'spell-lifesteal', 'calculation', 'advanced-math']
    },
    {
        question: 'Which statement about “HP Removal” is correct?',
        a: "It’s reduced by magic resistance like normal magical damage",
        b: 'It triggers spell lifesteal normally',
        c: 'It bypasses armor/magic resistance and doesn’t trigger lifesteal/spell lifesteal',
        d: "It’s always blocked by damage block effects",
        mmr: 415,
        tags: ['mechanics', 'hp-removal', 'calculation', 'advanced-math']
    },
    {
        question: "You want to keep the wave frozen just outside your tower range while still pressuring the enemy offlaner. Which micro-adjustment best preserves the freeze when you notice your allied melee creeps are surviving too long?",
        "a": "Add extra right-clicks to enemy creeps to 'finish the wave' faster",
        "b": "Nuke the enemy ranged creep immediately every wave",
        "c": "Shift damage away from the wave (stop incidental auto-attacks), prioritize denying your own creeps, and use brief aggro pulls to reposition creeps without accelerating the shove",
        "d": "Tank the entire wave under your tower so it resets",
        mmr: 400,
        tags: ['wave-management', 'freezing', 'aggro-control', 'advanced-math']
    },
    {
        question: "Your lane is stable, but the enemy support repeatedly threatens to contest every pull and turn it into double-farm. What is the most correct decision framework for whether to pull at all?",
        "a": "Always pull on cooldown because equilibrium is all that matters",
        "b": "Never pull if the enemy support is visible on the minimap",
        "c": "Pull only when your core’s 1v2 survivability is high AND you can prevent the enemy from claiming both lane creeps and the neutral camp (via contest, body position, or timing)",
        "d": "Pull only after minute 10 when catapults spawn",
        mmr: 410,
        tags: ['lane-stability', 'pull-timing', 'decision-making', 'advanced-math']
    },
    {
        question: "You want to manipulate the next two waves so you can rotate while your core stays safe. Which plan best describes a fundamentals-correct setup?",
        "a": "Hard shove the lane so the enemy tower kills everything",
        "b": "Ignore lane state and rotate when you feel like it",
        "c": "Create a controlled push that reaches the enemy tower (forcing last-hits under tower) while ensuring your core won’t be stranded on a rebound wave, then rotate during the window",
        "d": "Stand afk in trees until a fight happens",
        mmr: 415,
        tags: ['wave-manipulation', 'rotation-timing', 'map-awareness', 'advanced-math']
    },
    {
        question: "In a tight lane, the enemy is consistently hitting level breakpoints first. Which laning explanation best matches why this happens even if CS looks similar?",
        "a": "Levels are random within a lane",
        "b": "Only kills matter for XP early",
        "c": "They are consistently securing/denying high-XP creeps (especially ranged) and/or zoning you off XP radius at key moments",
        "d": "They are buying more small items so they gain passive XP",
        mmr: 405,
        tags: ['lane-dynamics', 'xp-gain', 'creep-control', 'advanced-math']
    },
    {
        question: "Your core is losing last hits because the tower is 'stealing' them when the wave enters tower range. Which lane-control correction addresses the root cause most directly?",
        "a": "Tell the core to only attack heroes",
        "b": "Buy more damage items instead of regen",
        "c": "Prevent the wave from entering tower by maintaining equilibrium (deny, aggro, selective pull) so last hits happen outside tower range",
        "d": "Let the tower clear the wave every time to 'reset' it",
        mmr: 410,
        tags: ['lane-control', 'last-hitting', 'tower-aggression', 'advanced-math']
    },
    {
        question: "The enemy offlaner is using wave drag/creep pull tricks to break your freeze. What is the most lane-fundamentals-focused counterplay goal?",
        "a": "Chase the offlaner endlessly across the map",
        "b": "Ignore it because wave drag never matters",
        "c": "Prevent them from freely repositioning the wave by contesting the drag point, preserving your equilibrium tools (pull/unblock), and re-establishing a stable meeting point",
        "d": "Abandon lane permanently and farm jungle at level 2",
        mmr: 405,
        tags: ['wave-drag', 'creep-pull', 'lane-control', 'advanced-math']
    },
    {
        question: "You and your lane partner win trades but still lose the lane state because the wave keeps pushing out. Which diagnosis best fits fundamentals?",
        "a": "Winning trades automatically freezes the lane",
        "b": "Pushing out is always correct when you’re ahead",
        "c": "Your 'winning trades' are adding excess wave damage (creep hits/spell splash), causing repeated shoves that hand the enemy safer farm and reset options",
        "d": "Equilibrium doesn’t exist in Dota 2 anymore",
        mmr: 400,
        tags: ['lane-state', 'trading', 'wave-control', 'advanced-math']
    },
    {
        question: "You want to deny the enemy’s ability to reset equilibrium with their pull. Which action aligns most precisely with that objective (ignoring hero-specific spells)?",
        "a": "Place an observer ward behind your own tower",
        "b": "Stack your hard camp repeatedly",
        "c": "Body-block or ward/sentry their pull camp and/or be ready to contest the pull so they can’t convert it into a free equilibrium reset",
        "d": "Farm the nearest ancient camp instead",
        mmr: 415,
        tags: ['equilibrium', 'pull-denial', 'vision-control', 'advanced-math']
    },
    {
        question: "The lane is even, but you predict the next wave will become a double wave on your side, causing a shove. Which preventative sequence is most correct?",
        "a": "Auto-attack the wave more so it 'ends sooner'",
        "b": "Use every spell on cooldown to clear creeps",
        "c": "Cut incidental wave damage, prioritize denies (especially ranged), and use controlled aggro/pull decisions to thin your wave before it stacks into a shove",
        "d": "Ignore it because double waves always help your core",
        mmr: 410,
        tags: ['wave-prediction', 'shove-prevention', 'lane-control', 'advanced-math']
    },
    {
        question: "Your support wants to pull, but your core is in a matchup where being left alone for a few seconds is lethal. What is the most correct lane-first choice?",
        "a": "Pull anyway because supports must pull every minute",
        "b": "Tell the core to jungle at level 1",
        "c": "Delay/avoid the pull and instead stabilize the lane by trading, securing ranged creeps, and only pulling when the core can safely hold the lane",
        "d": "Teleport mid to force the enemy support to leave",
        mmr: 405,
        tags: ['lane-prioritization', 'pull-timing', 'core-survivability', 'advanced-math']
    },
    {
        question: "The enemy keeps using frequent spells to win trades. Which purchase can be a high-skill laning adjustment because it converts their spell usage into immediate sustain and swing potential?",
        "a": "Quelling Blade",
        "b": "Smoke of Deceit",
        "c": "Magic Stick/Wand",
        "d": "Divine Rapier",
        mmr: 400,
        tags: ['itemization', 'spell-trade', 'lane-sustain', 'advanced-math']
    },
    {
        question: "You need to maintain a safe lane position while also keeping the enemy from freely zoning your core. What’s the most accurate description of the support’s 'lane triangle' priority?",
        "a": "Stand in fountain to reduce deaths",
        "b": "Only ward mid and never return",
        "c": "Balance three jobs: protect core’s CS/XP access, contest enemy pulls/vision, and manage equilibrium via denies/pulls without abandoning the lane at unsafe times",
        "d": "Only stack camps and ignore the creep wave",
        mmr: 415,
        tags: ['lane-support', 'positioning', 'vision-control', 'advanced-math']
    },
    {
        question: "Your lane plan is to hit a level timing before committing to an all-in. What’s the most precise laning behavior that supports timing-based play?",
        "a": "Take random fights regardless of XP",
        "b": "Chase supports into fog for 30 seconds",
        "c": "Secure/deny key creeps and avoid deaths so XP progression is reliable, then convert the timing into pressure",
        "d": "Spend all gold on damage and skip regen",
        mmr: 410,
        tags: ['timing-attunement', 'xp-management', 'pressure-application', 'advanced-math']
    },
    {
        question: "An enemy sentry is suspected to be blocking your pull camp, and your lane is drifting forward because you can’t reset it. What is the most correct fix that directly restores your equilibrium toolset?",
        "a": "Ward Roshan immediately",
        "b": "Ping your mid hero to gank",
        "c": "Use a sentry to deward/unblock the camp so pulls become available again for lane control",
        "d": "Buy a second courier",
        mmr: 405,
        tags: ['equilibrium', 'pull-control', 'vision-denial', 'advanced-math']
    },
    {
        question: "Your core asks why you sometimes stop hitting creeps even when you 'could' get extra damage in. What is the most accurate lane-fundamentals explanation?",
        "a": "Because last-hitting is bad early",
        "b": "Because creeps don’t matter after 0:00",
        "c": "Extra wave damage often causes unwanted shoves, which shifts equilibrium forward and increases gank/kill risk while reducing safe CS control",
        "d": "Because supports should never attack at all",
        mmr: 400,
        tags: ['last-hitting', 'wave-management', 'equilibrium', 'advanced-math']
    },
    {
        question: "You’re trying to force the enemy offlaner to miss XP even if they still get some CS. Which mechanism best explains how this is possible?",
        "a": "XP is only earned by the player with the last hit",
        "b": "XP is global across the map",
        "c": "By zoning them outside the XP radius during creep deaths at key times (especially ranged creep deaths), you can deny XP even without perfect CS denial",
        "d": "By buying more branches to reduce their XP gain",
        mmr: 405,
        tags: ['xp-denial', 'zoning', 'creep-control', 'advanced-math']
    },
    {
        question: "You want to create a rotation window without losing your lane entirely. What’s the most correct reason to avoid rotating on a rebound wave after your tower cleared creeps?",
        "a": "Because rotations never work",
        "b": "Because tower kills give you less gold",
        "c": "A rebound wave often pushes outward, leaving your core extended and vulnerable while you’re gone, and can hand the enemy control of equilibrium",
        "d": "Because rebound waves delete neutral camps",
        mmr: 410,
        tags: ['rotation-timing', 'lane-control', 'map-awareness', 'advanced-math']
    },
    {
        question: "The enemy keeps contesting your attempts to stabilize with pulls. Which statement best captures the high-level risk of 'bad pulls'?",
        "a": "Bad pulls only lose you 5 gold",
        "b": "Bad pulls always win the lane anyway",
        "c": "Bad pulls can hand the enemy extra gold/XP (lane + neutrals), worsen equilibrium, and leave your core exposed to pressure or kills",
        "d": "Bad pulls make your tower invulnerable",
        mmr: 405,
        tags: ['pull-risk', 'equilibrium', 'gold-xp-swing', 'advanced-math']
    },
    {
        question: "Your lane is losing because you can’t approach creeps safely. What’s the most fundamentals-correct lane recovery priority (before any fancy moves)?",
        "a": "Buy only greedy items and hope",
        "b": "Ignore regen and stay low HP",
        "c": "Restore survivability and lane access (regen, positioning, creep aggro usage), reduce deaths, and re-establish an equilibrium you can stand near",
        "d": "Abandon lane instantly and never return",
        mmr: 400,
        tags: ['lane-recovery', 'survivability', 'equilibrium', 'advanced-math']
    },
    {
        question: "When playing for equilibrium, why is it sometimes correct to 'contest vision' rather than immediately contest heroes?",
        "a": "Vision has no impact on lane",
        "b": "Contesting heroes always comes first",
        "c": "Vision control affects pulls, gank angles, and whether you can safely hold a freeze—so winning the ward/sentry battle can win the lane state",
        "d": "Because wards increase your base damage",
        mmr: 405,
        tags: ['vision-control', 'pull-denial', 'gank-prevention', 'advanced-math']
    },
    {
        "question": "You’re a core deciding between finishing a big item and buying a smaller tempo component first. Which principle most accurately maximizes long-run farm efficiency when you’re under frequent map pressure?",
        "a": "Always rush the biggest item even if you die twice",
        "b": "Buy only defensive items regardless of game state",
        "c": "Prioritize the purchase that reduces future downtime (survivability or clear speed) so your next 5–10 minutes contain fewer resets and more uninterrupted farming loops",
        "d": "Hold all gold until you can buy everything at once",
        mmr: 410,
        tags: ['itemization', 'farm-efficiency', 'map-pressure', 'advanced-math']
    },
    {
        "question": "You notice your farming pattern constantly ends with you waiting on mana/HP before you can clear the next camp. What is the most correct efficiency diagnosis?",
        "a": "You need more last hits in lane, not jungle",
        "b": "Your hero is just bad at farming",
        "c": "Your limiting factor is resource uptime; adjust items, spell usage, or route so sustain/cooldowns align with each clear and reduce forced pauses",
        "d": "The solution is to fight every time you’re low",
        mmr: 405,
        tags: ['farming-efficiency', 'resource-management', 'camp-clear', 'advanced-math']
    },
    {
        "question": "You are choosing between two farming routes: one is safer but slightly slower, the other is faster but risks a death if enemies are missing. Which option best represents high-level economy optimization?",
        "a": "Always choose the faster route because GPM is all that matters",
        "b": "Always choose the safest route even if it halves your farm",
        "c": "Choose the route that maximizes expected net worth over time by factoring death risk (lost time + gold swing) versus marginal farm speed",
        "d": "Randomly alternate routes to be unpredictable",
        mmr: 410,
        tags: ['farming-route', 'economy-optimization', 'risk-management', 'advanced-math']
    },
    {
        "question": "You’re farming efficiently but your team keeps forcing skirmishes. Which decision best protects your economy without abandoning the game?",
        "a": "TP to every fight no matter what",
        "b": "Mute everyone and AFK jungle",
        "c": "Join only when your timing converts into a high-probability objective/swing, otherwise communicate and keep your farming loop tight to hit the key item timing",
        "d": "Sell items to buy more wards",
        mmr: 405,
        tags: ['economy-protection', 'farming-efficiency', 'team-fights', 'advanced-math']
    },
    {
        "question": "Your hero clears waves quickly, but your net worth is behind because you often arrive late to farmable areas. What’s the most accurate efficiency issue?",
        "a": "You need to buy more damage items immediately",
        "b": "Your last-hitting mechanics are the only factor",
        "c": "Your pathing/transition time is too high; optimize map movement so travel overlaps with wave spawn timings and camp availability",
        "d": "The enemy is cheating",
        mmr: 400,
        tags: ['farming-efficiency', 'map-awareness', 'transition-timing', 'advanced-math']
    },
    {
        "question": "As a core, you keep dying with 1800+ unspent gold while farming. From an economy perspective, what is the most correct adjustment?",
        "a": "Never buy items until you have buyback",
        "b": "Keep saving to avoid wasting gold on small items",
        "c": "Spend earlier on components that reduce death probability or speed clears; dying with banked gold is a massive efficiency leak",
        "d": "Only buy items after 40 minutes",
        mmr: 405,
        tags: ['economy-adjustment', 'itemization', 'death-punishment', 'advanced-math']
    },
    {
        "question": "You’re deciding whether to show on a lane wave for guaranteed gold or stay hidden farming jungle. Which advanced economy concept best frames this?",
        "a": "Always show because lanes are worth more",
        "b": "Always hide because lanes are dangerous",
        "c": "Balance guaranteed income against information cost: showing can reveal your location and collapse your safe farm zones if enemies convert that info into a gank",
        "d": "Ignore minimap information completely",
        mmr: 410,
        tags: ['lane-pressure', 'jungling', 'map-awareness', 'advanced-math']
    },
    {
        "question": "Your farming loop is efficient, but you frequently miss catapult/pressure windows that could convert farm into towers. What’s the most accurate economy explanation?",
        "a": "Towers don’t affect economy",
        "b": "Only kills create gold advantage",
        "c": "Economy is not just raw GPM—objective conversion increases map control, which increases future safe farm and team net worth",
        "d": "Objectives only matter in the last 5 minutes",
        mmr: 405,
        tags: ['objective-prioritization', 'farming-efficiency', 'map-control', 'advanced-math']
    },
    {
        "question": "You can choose to clear a neutral camp or a lane wave right now, and both are safe. Which principle most often maximizes farm efficiency over the next minute?",
        "a": "Always take neutrals first because they’re hidden",
        "b": "Always take lane waves first because they’re bigger",
        "c": "Take the option that prevents waste: prioritize the resource that will disappear or be lost to a tower/teammate soon (often lane waves), then fit camps in between",
        "d": "Stand still until your team pings you",
        mmr: 410,
        tags: ['farming-prioritization', 'resource-management', 'wave-clear', 'advanced-math']
    },
    {
        "question": "Your team has strong wave clear, and multiple cores are competing for the same triangle/jungle. What’s the highest-level economy fix?",
        "a": "Everyone farms the same area so you can protect each other",
        "b": "Supports take all the farm to balance net worth",
        "c": "Deconflict farm by assigning zones/patterns and converting extra wave clear into pushed lanes so your team expands safe farm instead of cannibalizing it",
        "d": "Stop farming entirely and only smoke gank",
        mmr: 405,
        tags: ['farm-distribution', 'wave-clear', 'team-coordination', 'advanced-math']
    },
    {
        "question": "You’re farming near a contested area and want to maintain maximum uptime. Which economy-oriented action best reduces your average downtime without committing to a fight?",
        "a": "Chase enemies into fog to 'test' them",
        "b": "TP base every time you take damage",
        "c": "Pre-position to exits, keep resources ready (TP, regen, cooldowns), and farm in a pattern that allows immediate disengage so you don’t lose multiple minutes to a death/reset",
        "d": "Farm the same camp repeatedly even if it’s slow",
        mmr: 410,
        tags: ['uptime-maximization', 'farming-efficiency', 'risk-management', 'advanced-math']
    },
    {
        "question": "You just completed a major item timing. From a strict economy perspective, what’s the best use of that timing if the enemy can’t match it?",
        "a": "Keep farming the same jungle route forever",
        "b": "Buyback immediately to flex",
        "c": "Convert the timing into objectives or map control (tower/Roshan/vision) to increase future safe income for your team",
        "d": "Drop the item on the ground to bait enemies",
        mmr: 415,
        tags: ['item-timing', 'objective-prioritization', 'map-control', 'advanced-math']
    },
    {
        "question": "Your GPM is high but your impact is low because your farm isn't translating into winning. What’s the most accurate economy-focused critique?",
        "a": "High GPM always wins games automatically",
        "b": "Impact is unrelated to items",
        "c": "Your farm is not being converted into advantage windows—items must be used to secure map objectives/control, otherwise the gold lead doesn’t compound",
        "d": "You should stop last hitting to have more impact",
        mmr: 410,
        tags: ['gpm-impact', 'farm-conversion', 'objective-control', 'advanced-math']
    },
    {
        "question": "You repeatedly clear a lane wave at the same time as your teammate, leaving camps untouched. Which concept explains why this is inefficient?",
        "a": "Camps give no gold",
        "b": "Lane waves never matter",
        "c": "It’s farm overlap: two heroes consuming the same gold source reduces total team income and can delay multiple item timings",
        "d": "Overlapping farm increases neutral item drops",
        mmr: 405,
        tags: ['farm-efficiency', 'team-coordination', 'neutral-items', 'advanced-math']
    },
    {
        "question": "You’re considering a risky ancient stack clear that will take time and resources versus a steady lane+small camp loop. What’s the most correct economy comparison?",
        "a": "Always clear the biggest camp regardless of risk",
        "b": "Never clear ancients before 60 minutes",
        "c": "Compare expected net gain: clear time + resource cost + death risk versus consistent loop income; the best choice is the highest expected value per minute",
        "d": "Choose whichever gives more 'big numbers' on one minute of GPM",
        mmr: 410,
        tags: ['risk-reward', 'farming-routes', 'economy-optimization', 'advanced-math']
    },
    {
        "question": "You keep missing creep waves because you are farming deep jungle when waves meet towers. What is the most correct economy adjustment?",
        "a": "Ignore lane waves; only jungle matters",
        "b": "Buy more wards as a carry",
        "c": "Sync your route to lane wave timings so you collect waves before towers/teammates do, then fill the travel gaps with camps",
        "d": "Sit in base until waves are closer",
        mmr: 405,
        tags: ['wave-timing', 'jungling', 'economy-adjustment', 'advanced-math']
    },
    {
        "question": "You have buyback available but it would delay your next big item by several minutes. Which economy principle best guides whether to hold buyback?",
        "a": "Always keep buyback no matter what",
        "b": "Never keep buyback because items are more fun",
        "c": "Hold buyback when a single death could lose a major objective/game state (Rosh/high ground), otherwise invest in timing power that prevents those deaths in the first place",
        "d": "Buyback is only for supports",
        mmr: 410,
        tags: ['buyback-timing', 'economy-prioritization', 'objective-control', 'advanced-math']
    },
    {
        "question": "You’re farming as a core with strong escape, and enemies are missing. Which pattern best maximizes income while minimizing catastrophic loss?",
        "a": "Farm the enemy base area because it has the best camps",
        "b": "Show on every wave to prove confidence",
        "c": "Farm the most aggressive lane/jungle you can safely exit from, using information (vision/missing heroes) to throttle risk so deaths are rare and uptime stays high",
        "d": "Stop farming whenever enemies are missing",
        mmr: 415,
        tags: ['farming-pattern', 'risk-management', 'map-awareness', 'advanced-math']
    },
    {
        "question": "Your item build gives huge damage but you’re still slower at farming than expected. What’s the most correct hidden economy factor?",
        "a": "Damage is the only farming stat",
        "b": "More kills always equals more farm speed",
        "c": "Clear speed includes movement time, mana sustainability, and cooldown cadence; if those don’t align, raw damage won’t fix downtime",
        "d": "Farming speed is predetermined by MMR",
        mmr: 410,
        tags: ['farming-efficiency', 'itemization', 'hidden-economy', 'advanced-math']
    },
    {
        "question": "Your team just won a fight. From a compounding economy viewpoint, what's the most correct next action?",
        "a": "Return to jungle instantly because waves are dangerous",
        "b": "Chase supports for 30 seconds for style points",
        "c": "Take an objective or steal safe resources (tower, Roshan, enemy camps/vision) to convert the win into map control and future income",
        "d": "Split up randomly and farm your own triangle",
        mmr: 415,
        tags: ['post-fight', 'objective-prioritization', 'map-control', 'advanced-math']
    },
    {
        "question": "How does understanding neutral camp spawn boxes enable advanced blocking techniques?",
        "a": "Spawn boxes don't affect blocking",
        "b": "Blocking is only done with wards",
        "c": "Knowing exact spawn box boundaries allows hero body blocking, ability placement blocking, and ward optimization to deny enemy resources",
        "d": "All blocking techniques are identical",
        mmr: 400,
        tags: ['blocking-techniques', 'neutral-camps', 'map-control', 'advanced-math']
    },
    {
        "question": "What is 'implicit vision' and how do high-level players use it?",
        "a": "Implicit vision doesn't exist",
        "b": "It means having wards everywhere",
        "c": "Inferring enemy positions from creep movements, missing CS, ability sounds, and map pressure even without direct vision",
        "d": "Guessing randomly",
        mmr: 405,
        tags: ['vision-mechanics', 'map-awareness', 'enemy-tracking', 'advanced-math']
    },
    {
        "question": "How can tracking enemy courier movements reveal strategic information?",
        "a": "Couriers provide no strategic information",
        "b": "Courier tracking is impossible",
        "c": "Courier paths indicate item deliveries, ward placements, and which areas cores are farming or planning to pressure",
        "d": "Couriers move randomly",
        mmr: 410,
        tags: ['courier-tracking', 'strategic-information', 'map-awareness', 'advanced-math']
    },
    {
        "question": "What advanced technique involves intentionally showing on the map to manipulate enemy positioning?",
        "a": "Showing on the map is always bad",
        "b": "Invisibility is always better",
        "c": "Strategic presence faking where you show in one area to draw rotations while your team acts elsewhere",
        "d": "Map presence has no psychological impact",
        mmr: 415,
        tags: ['map-manipulation', 'enemy-mislead', 'positioning', 'advanced-math']
    },
    {
        "question": "How does 'vision pressure' differ from actual vision control?",
        "a": "They are identical concepts",
        "b": "Vision pressure doesn't exist",
        "c": "Creating the threat of vision through positioning and dewarding patterns, making enemies play scared even when vision is limited",
        "d": "Only actual wards provide any value",
        mmr: 410,
        tags: ['vision-pressure', 'map-control', 'enemy-psychology', 'advanced-math']
    },
    {
        "question": "What is 'dead zone' vision and when is it most valuable?",
        "a": "Dead zones should never be warded",
        "b": "All vision spots are equally valuable",
        "c": "Placing vision in areas between lane and jungle to catch rotations and smokes, most valuable when contesting map control",
        "d": "Dead zone vision only works at night",
        mmr: 405,
        tags: ['vision-placement', 'map-control', 'enemy-tracking', 'advanced-math']
    },
    {
        "question": "How can you use creep aggro radius mechanics to farm dangerously contested waves?",
        "a": "Aggro radius doesn't help farming",
        "b": "You can't farm contested waves safely",
        "c": "Pulling creeps toward you from outside enemy vision range to secure CS without fully showing position",
        "d": "Creep aggro is random and uncontrollable",
        mmr: 410,
        tags: ['creep-mechanics', 'farming-techniques', 'map-awareness', 'advanced-math']
    },
    {
        "question": "What is 'wave timing manipulation' for macro strategic advantage?",
        "a": "Wave timing can't be manipulated",
        "b": "All waves spawn simultaneously always",
        "c": "Engineering when waves crash into towers to create pressure or farming opportunities synchronized with team actions",
        "d": "Wave timing is purely random",
        mmr: 415,
        tags: ['wave-manipulation', 'macro-play', 'strategic-timing', 'advanced-math']
    },
    {
        "question": "How does 'camp efficiency routing' optimize high-level carry farming?",
        "a": "Camp routing doesn't matter",
        "b": "Farm camps in random order",
        "c": "Pathing between camps and lanes to minimize travel time, hit spawn timings, and maintain constant action for maximum GPM",
        "d": "Always farm the same route",
        mmr: 410,
        tags: ['farming-efficiency', 'route-optimization', 'map-awareness', 'advanced-math']
    },
    {
        "question": "What is 'deficit spending' in terms of buyback economy management?",
        "a": "Deficit spending doesn't exist in Dota",
        "b": "Never spend gold you don't have",
        "c": "Spending gold below buyback threshold when you can survive or when having the item immediately is worth the risk",
        "d": "Always maintain full buyback regardless of situation",
        mmr: 405,
        tags: ['buyback-mechanics', 'economy-management', 'risk-reward', 'advanced-math']
    },
    {
        "question": "How do you exploit 'power spike asymmetry' in macro play?",
        "a": "Power spikes don't create asymmetry",
        "b": "All heroes scale linearly",
        "c": "Identifying when your team is relatively stronger and forcing objectives before enemy power spikes come online",
        "d": "Play the same at all stages of the game",
        mmr: 410,
        tags: ['power-spikes', 'macro-play', 'objective-timing', 'advanced-math']
    },
    {
        "question": "What is 'lane assignment fluidity' in professional play?",
        "a": "Never change lane assignments",
        "b": "Random lane swapping",
        "c": "Dynamically reassigning cores to lanes every few minutes based on enemy rotations, matchups, and objective pressure",
        "d": "Lane assignments are decided in draft only",
        mmr: 415,
        tags: ['lane-assignments', 'dynamic-strategy', 'professional-play', 'advanced-math']
    },
    {
        "question": "How does 'ancients timing' factor into high-level farm optimization?",
        "a": "Ancient camps are no different from other camps",
        "b": "Ancients should be ignored",
        "c": "Timing ancient stacks for cores who can clear them efficiently provides massive gold swings at key timing windows",
        "d": "Ancients give the same gold as small camps",
        mmr: 410,
        tags: ['ancients-timing', 'farm-optimization', 'objective-control', 'advanced-math']
    },
    {
        "question": "What is 'creep wave management' for setting up high ground pushes?",
        "a": "Push all waves simultaneously always",
        "b": "Never push waves before high ground",
        "c": "Coordinating multiple mega-waves or catapults across lanes to divide enemy attention and maximize push success",
        "d": "Wave management doesn't affect high ground",
        mmr: 415,
        tags: ['wave-management', 'high-ground-push', 'objective-timing', 'advanced-math']
    },
    {
        "question": "How do you calculate 'fight skew' probability to make objective calls?",
        "a": "Fight outcomes are purely luck-based",
        "b": "Never calculate probabilities",
        "c": "Assessing item/level/ability advantages, positioning, and execution to estimate win probability before committing to objectives",
        "d": "All fights are 50/50",
        mmr: 410,
        tags: ['fight-calculation', 'objective-prioritization', 'risk-assessment', 'advanced-math']
    },
    {
        "question": "What is 'ability sequencing optimization' in high-execution teamfights?",
        "a": "Use abilities randomly",
        "b": "Always use the same ability order",
        "c": "Ordering abilities to maximize impact by considering cast times, interrupt potential, and setup for teammates' combos",
        "d": "Ability order doesn't affect fight outcomes",
        mmr: 415,
        tags: ['ability-sequencing', 'teamfight-execution', 'combo-setup', 'advanced-math']
    },
    {
        "question": "How does 'positional zoning threat' work without committing abilities?",
        "a": "You must use abilities to zone",
        "b": "Positioning has no threat value",
        "c": "Standing in range to use key abilities forces enemies to respect the threat, controlling space without expending cooldowns",
        "d": "Zoning only works after abilities are used",
        mmr: 410,
        tags: ['positional-zoning', 'threat-creation', 'space-control', 'advanced-math']
    },
    {
        "question": "What is 'stagger initiation' and when is it superior to coordinated initiation?",
        "a": "Stagger initiation is always inferior",
        "b": "All initiations should be simultaneous",
        "c": "Sequential initiations that bait out saves or defensive abilities before committing full team resources",
        "d": "Stagger initiation means arriving late to fights",
        mmr: 415,
        tags: ['initiation-tactics', 'teamfight-control', 'baiting', 'advanced-math']
    },
    {
        "question": "How do you execute 'cooldown cycle management' in extended high ground defenses?",
        "a": "Cooldown cycling doesn't exist",
        "b": "Use all abilities immediately always",
        "c": "Rotating which heroes engage each wave to maintain defensive cooldown availability while waveclear rotates",
        "d": "Defense doesn't require cooldown management",
        mmr: 410,
        tags: ['cooldown-management', 'high-ground-defense', 'wave-clear', 'advanced-math']
    },
    {
        "question": "What is 'focus fire discipline' and why is it mechanically challenging?",
        "a": "Hitting any target is equally good",
        "b": "Focus fire means ignoring all other targets",
        "c": "Prioritizing optimal targets while mechanically executing on them despite visual chaos and multiple enemy threats",
        "d": "Focus fire only matters in 1v1 scenarios",
        mmr: 415,
        tags: ['focus-fire', 'target-prioritization', 'mechanical-skill', 'advanced-math']
    },
    {
        "question": "How does 'disable chain optimization' maximize lockdown duration?",
        "a": "Use all disables simultaneously for burst",
        "b": "Disables don't chain effectively",
        "c": "Timing successive disables to minimize overlap and maximize total duration before dispels or BKB activation",
        "d": "Disable order is irrelevant",
        mmr: 410,
        tags: ['disable-chaining', 'lockdown-optimization', 'crowd-control', 'advanced-math']
    },
    {
        "question": "What is 'backline access routing' in teamfight execution?",
        "a": "Always attack from the front",
        "b": "Ignore enemy backline entirely",
        "c": "Pathing through terrain, fog, or vision gaps to reach priority targets while avoiding frontline peels",
        "d": "Routing doesn't matter in teamfights",
        mmr: 415,
        tags: ['backline-access', 'teamfight-routing', 'target-priority', 'advanced-math']
    },
    {
        "question": "How do you exploit 'animation cancel windows' for optimized trading?",
        "a": "Animation canceling provides no advantage",
        "b": "Never cancel animations",
        "c": "Canceling backswing animations to increase attack frequency, orb-walk, or dodge abilities while trading",
        "d": "Animations are uncancelable",
        mmr: 410,
        tags: ['animation-cancel', 'trading-optimization', 'mechanical-skill', 'advanced-math']
    },
    {
        "question": "What is 'pick priority optimization' in draft phase?",
        "a": "Pick order doesn't matter strategically",
        "b": "Always pick your best hero first",
        "c": "Balancing revealing your strategy, getting priority picks, and denying enemy counters based on pick position analysis",
        "d": "Random pick order is optimal",
        mmr: 415,
        tags: ['draft-strategy', 'pick-priority', 'hero-pool', 'advanced-math']
    },
    {
        "question": "How does 'meta-draft awareness' influence ban allocation?",
        "a": "Meta doesn't affect individual games",
        "b": "Always ban the same heroes",
        "c": "Targeting overperforming meta heroes, enemy comfort picks, and synergies while protecting your strategy",
        "d": "Ban the newest heroes only",
        mmr: 410,
        tags: ['draft-bans', 'meta-awareness', 'strategic-planning', 'advanced-math']
    },
    {
        "question": "What is 'role flex deception' in high-level drafting?",
        "a": "Role deception is unsportsmanlike",
        "b": "Always show your lanes in draft",
        "c": "Picking heroes that can play 2-3 roles to mask your lanes until enemy draft is locked, limiting counter-picks",
        "d": "Flexibility in draft shows weakness",
        mmr: 415,
        tags: ['draft-strategy', 'hero-flexibility', 'lane-masking', 'advanced-math']
    },
    {
        "question": "How do you construct 'insurance picks' to protect your win condition?",
        "a": "Win conditions need no protection",
        "b": "Only pick heroes for your win condition",
        "c": "Selecting complementary heroes that can execute if primary win condition is countered or neutralized",
        "d": "Insurance picks waste draft slots",
        mmr: 410,
        tags: ['draft-picks', 'win-condition', 'strategic-planning', 'advanced-math']
    },
    {
        "question": "What is 'damage type balance' in draft construction?",
        "a": "Pure physical or magic is always better",
        "b": "Damage types don't need balancing",
        "c": "Ensuring a mix of physical, magical, and pure damage to prevent single defensive items from countering entire team",
        "d": "All damage types are identical",
        mmr: 410,
        tags: ['draft-construction', 'damage-types', 'team-composition', 'advanced-math']
    },
    {
        "question": "How does 'draft timing curve' analysis predict game trajectory?",
        "a": "Game trajectory is unpredictable",
        "b": "All drafts scale identically",
        "c": "Mapping when each team is strongest to identify critical timing windows where specific teams must act or defend",
        "d": "Timing curves don't exist",
        mmr: 415,
        tags: ['draft-analysis', 'timing-curves', 'game-trajectory', 'advanced-math']
    },
    {
        "question": "What is 'tempo generation' versus 'tempo abuse' in draft matchups?",
        "a": "Tempo is meaningless in Dota",
        "b": "All heroes have identical tempo",
        "c": "Some heroes create early pressure while others capitalize on it; drafts must understand which role they fill",
        "d": "Tempo only matters in Hearthstone",
        mmr: 410,
        tags: ['draft-tempo', 'pressure-creation', 'matchup-strategy', 'advanced-math']
    },
    {
        "question": "What is 'XP timing communication' and why is it critical for mid players?",
        "a": "XP timings don't need communication",
        "b": "Mid players shouldn't communicate",
        "c": "Announcing key level advantages (level 6 first, talent timings) enables team to capitalize on power spikes for ganks or fights",
        "d": "XP doesn't create power spikes",
        mmr: 405,
        tags: ['mid-game', 'xp-timings', 'team-communication', 'advanced-math']
    },
    {
        "question": "How does 'farm priority declaration' prevent inefficient resource overlap?",
        "a": "Farm priority causes team conflict",
        "b": "Everyone should take all farm they see",
        "c": "Communicating who takes which map sections prevents cores farming the same areas and maximizes total team gold",
        "d": "Farm priority doesn't affect efficiency",
        mmr: 410,
        tags: ['farm-priority', 'resource-allocation', 'team-coordination', 'advanced-math']
    },
    {
        "question": "What is 'window communication' for coordinating aggressive plays?",
        "a": "Windows don't need communication",
        "b": "Just ping and hope",
        "c": "Announcing exact cooldowns, item timings, or enemy absences to synchronize team aggression in narrow opportunity windows",
        "d": "Communication slows down plays",
        mmr: 405,
        tags: ['team-communication', 'aggression-timing', 'coordinated-attacks', 'advanced-math']
    },
    {
        "question": "How does 'negative information callout' improve map awareness?",
        "a": "Only call out positive information",
        "b": "Negative information is useless",
        "c": "Announcing where enemies aren't seen creates awareness of potential danger zones and smoke timings",
        "d": "Only direct vision matters",
        mmr: 410,
        tags: ['map-awareness', 'enemy-tracking', 'communication', 'advanced-math']
    },
    {
        "question": "What is 'smoke timing coordination' at the highest level?",
        "a": "Buy smoke and go randomly",
        "b": "Smokes don't need coordination",
        "c": "Synchronizing smoke usage with power spikes, ward timings, and enemy farming patterns to maximize gank success",
        "d": "Smoke whenever it's off cooldown",
        mmr: 415,
        tags: ['smoke-coordination', 'gank-timing', 'map-control', 'advanced-math']
    },
    {
        "question": "How should teams communicate 'fight commitment threshold' before engagements?",
        "a": "Fight commitment doesn't need discussion",
        "b": "Always full commit regardless",
        "c": "Pre-defining conditions for committing (who gets initiated on, how many, ability cooldowns) prevents miscommunication mid-fight",
        "d": "Make decisions individually during fights",
        mmr: 410,
        tags: ['fight-communication', 'commitment-threshold', 'team-coordination', 'advanced-math']
    },
    {
        "question": "What is 'voice discipline' in high-pressure tournament moments?",
        "a": "More talking is always better",
        "b": "Silence is optimal during fights",
        "c": "Limiting comms to essential callouts to prevent clutter while maintaining critical information flow under stress",
        "d": "Voice discipline doesn't affect performance",
        mmr: 405,
        tags: ['communication', 'tournament-play', 'stress-management', 'advanced-math']
    },
    {
        "question": "How does 'preparation fatigue management' work in tournament settings?",
        "a": "Fatigue doesn't affect pro players",
        "b": "Practice as much as possible without breaks",
        "c": "Balancing intense preparation with adequate rest to maintain peak performance across long tournaments",
        "d": "Preparation doesn't cause fatigue",
        mmr: 410,
        tags: ['preparation', 'fatigue-management', 'tournament-performance', 'advanced-math']
    },
    {
        "question": "What is 'pressure inoculation' in competitive mental training?",
        "a": "Pressure inoculation isn't real",
        "b": "Avoid pressure situations in practice",
        "c": "Deliberately practicing under high-pressure simulations to build resilience and performance under tournament stress",
        "d": "Only natural talent handles pressure",
        mmr: 405,
        tags: ['mental-training', 'pressure-management', 'competitive-play', 'advanced-math']
    },
    {
        "question": "How do elite players maintain 'decision-making quality' when fatigued?",
        "a": "Fatigue doesn't affect decisions",
        "b": "Decision quality always deteriorates with fatigue",
        "c": "Relying on practiced decision frameworks and processes rather than pure cognitive effort to maintain consistency",
        "d": "Elite players never get fatigued",
        mmr: 410,
        tags: ['decision-making', 'fatigue-management', 'elite-performance', 'advanced-math']
    },
    {
        "question": "What is 'narrative resistance' in competitive mindset?",
        "a": "Game narratives don't affect players",
        "b": "Always accept the match narrative",
        "c": "Resisting mental storylines like 'we always lose this matchup' to play each game independently based on actual game state",
        "d": "Narratives are always accurate",
        mmr: 405,
        tags: ['mindset', 'narrative-resistance', 'competitive-play', 'advanced-math']
    },
    {
        "question": "How does 'emotional regulation' differ from 'emotional suppression' in pro play?",
        "a": "They are identical approaches",
        "b": "Emotions should be completely suppressed",
        "c": "Regulation acknowledges emotions while controlling their expression and impact on decisions; suppression ignores them until they explode",
        "d": "Neither approach is useful",
        mmr: 410,
        tags: ['emotional-intelligence', 'pro-play', 'decision-making', 'advanced-math']
    },
    {
        "question": "What is 'confidence calibration' and why is it important?",
        "a": "Confidence should be maximized always",
        "b": "Confidence doesn't matter",
        "c": "Maintaining realistic confidence that enables risk-taking without overextending, adjusting based on actual performance trends",
        "d": "Confidence should be minimized to avoid ego",
        mmr: 405,
        tags: ['confidence', 'risk-management', 'performance', 'advanced-math']
    },
    {
        "question": "How do you implement 'real-time adaptation' to unexpected draft or meta shifts?",
        "a": "Never adapt during tournaments",
        "b": "Stick to prepared strategies only",
        "c": "Rapidly analyzing new patterns, discussing adjustments between games, and testing adaptations in immediate practice",
        "d": "Adaptation isn't possible in real-time",
        mmr: 410,
        tags: ['adaptation', 'draft-strategy', 'meta-awareness', 'advanced-math']
    },
    {
        "question": "What is 'enemy tendency exploitation' at the professional level?",
        "a": "Professional players have no tendencies",
        "b": "Tendencies can't be identified",
        "c": "Identifying opponent habits from replays (ward spots, rotation patterns, item preferences) and exploiting them strategically",
        "d": "Only mechanical skill matters",
        mmr: 405,
        tags: ['enemy-analysis', 'exploitation', 'professional-play', 'advanced-math']
    },
    {
        "question": "How does 'itemization adaptation sequencing' work in dynamic games?",
        "a": "Plan all 6 items before the game starts",
        "b": "Build items randomly as you get gold",
        "c": "Continuously reassessing next item based on evolving enemy builds, game state, and team needs each time you have gold",
        "d": "Adaptation is unnecessary",
        mmr: 410,
        tags: ['itemization', 'adaptation', 'game-dynamics', 'advanced-math']
    },
    {
        "question": "What is 'map state reading' for predicting enemy movements without vision?",
        "a": "Prediction without vision is impossible",
        "b": "Map state provides no predictive value",
        "c": "Synthesizing lane states, missing heroes, objective timings, and farm patterns to infer likely enemy positions and intentions",
        "d": "Only direct vision allows predictions",
        mmr: 405,
        tags: ['map-reading', 'enemy-prediction', 'strategic-planning', 'advanced-math']
    },
    {
        "question": "How do you execute 'playstyle morphing' within a single game?",
        "a": "Playstyle must remain constant",
        "b": "Morphing playstyle shows weakness",
        "c": "Shifting between aggressive, defensive, or split approaches dynamically based on item timings and enemy positioning",
        "d": "Players can only execute one playstyle",
        mmr: 410,
        tags: ['playstyle-adaptation', 'item-timings', 'enemy-positioning', 'advanced-math']
    },
    {
        "question": "What is 'draft counter-adaptation' in a BO5 series?",
        "a": "Use the same draft strategy all series",
        "b": "Draft randomly each game",
        "c": "Predicting how the opponent will adapt to your previous games and pre-adapting your draft to counter their adaptation",
        "d": "Counter-adaptation is impossible",
        mmr: 415,
        tags: ['draft-strategy', 'adaptation', 'bo5-series', 'advanced-math']
    },
    {
        "question": "How does 'resource generation compounding' influence late-game decision trees?",
        "a": "Resource generation is linear",
        "b": "Late-game decisions don't involve resources",
        "c": "Each secured objective generates farm/map control that compounds into larger advantages, making objective prioritization critical",
        "d": "Compounding only matters in economy games",
        mmr: 410,
        tags: ['resource-generation', 'objective-prioritization', 'late-game', 'advanced-math']
    },
    {
        "question": "What is 'micro-adjustment execution' in high-level mechanical play?",
        "a": "Macro play is all that matters",
        "b": "Micro adjustments have no impact",
        "c": "Constant tiny positioning adjustments, camera movement, and input optimization that create meaningful edges over long games",
        "d": "Micro adjustments are only for micro heroes",
        mmr: 415,
        tags: ['mechanical-play', 'micro-adjustments', 'positioning', 'advanced-math']
    },
    {
        "question": "How does 'creep equilibrium freeze' differ from standard equilibrium control?",
        "a": "Freezing is identical to normal equilibrium",
        "b": "Equilibrium can't be frozen",
        "c": "Maintaining creeps just outside tower range indefinitely through precise deny/aggro timing to deny enemy farm completely",
        "d": "Freezing only works in specific patches",
        mmr: 410,
        tags: ['creep-control', 'equilibrium', 'tower-range', 'advanced-math']
    },
    {
        "question": "What is 'vision prediction modeling' based on support movement?",
        "a": "Support movement is random",
        "b": "Vision can't be predicted",
        "c": "Inferring ward placement locations by analyzing support pathing, timing disappearances, and courier usage patterns",
        "d": "Prediction requires seeing the ward placement",
        mmr: 405,
        tags: ['vision-prediction', 'support-movement', 'ward-placement', 'advanced-math']
    },
    {
        "question": "How does 'neutral spawn manipulation' through body blocking optimize farming?",
        "a": "Body blocking prevents spawns only",
        "b": "Manipulation provides no advantage",
        "c": "Timing hero positioning to block specific camp spawns while allowing others creates favorable neutral distributions for farm efficiency",
        "d": "Spawn manipulation is random",
        mmr: 410,
        tags: ['body-blocking', 'neutral-camps', 'farming-optimization', 'advanced-math']
    },
    {
        "question": "What is 'information asymmetry exploitation' in smoke ganks?",
        "a": "Information asymmetry doesn't exist",
        "b": "Both teams always have equal information",
        "c": "Leveraging your knowledge of enemy positions while they lack knowledge of yours to force unfavorable trades or responses",
        "d": "Asymmetry exploitation is luck-based",
        mmr: 415,
        tags: ['smoke-ganks', 'information-asymmetry', 'trading-advantage', 'advanced-math']
    },
    {
        "question": "How does 'ward efficiency optimization' maximize vision per ward?",
        "a": "All ward spots provide equal value",
        "b": "Efficiency can't be optimized",
        "c": "Placing single wards at locations covering multiple approach vectors, objective vision, and farming safety simultaneously",
        "d": "Optimization requires more wards always",
        mmr: 410,
        tags: ['ward-efficiency', 'vision-control', 'map-awareness', 'advanced-math']
    },
    {
        "question": "What is 'counter-vision timing' in competitive ward wars?",
        "a": "Counter-vision doesn't require timing",
        "b": "Place sentries randomly",
        "c": "Timing sentry placement immediately after enemy ward cooldown expires to catch fresh observer placements",
        "d": "Counter-vision timing is irrelevant",
        mmr: 405,
        tags: ['vision-wars', 'sentry-timing', 'map-control', 'advanced-math']
    },
    {
        "question": "How does 'map quadrant control phasing' optimize resource distribution?",
        "a": "Quadrant control is binary",
        "b": "Phasing doesn't exist in map control",
        "c": "Rotating map control focus between quadrants cyclically to maximize total team farm while maintaining objective threat",
        "d": "Phasing confuses your team",
        mmr: 410,
        tags: ['map-control', 'resource-distribution', 'team-coordination', 'advanced-math']
    },
    {
        "question": "What is 'deceptive TP usage' for strategic misdirection?",
        "a": "TPs can't be deceptive",
        "b": "TP usage is always visible and obvious",
        "c": "TPing to locations then immediately moving elsewhere or showing on map to fake presence while team acts opposite side",
        "d": "Deceptive TPs waste time only",
        mmr: 405,
        tags: ['teleportation', 'map-manipulation', 'strategic-misdirection', 'advanced-math']
    },
    {
        "question": "How does 'bounce wave engineering' accelerate tower pressure?",
        "a": "Wave bouncing is uncontrollable",
        "b": "Bouncing has no strategic value",
        "c": "Creating large creep waves that crash into tower, bounce back, then crash again to maintain pressure with minimal hero exposure",
        "d": "Bounce engineering only works on one lane",
        mmr: 410,
        tags: ['wave-engineering', 'tower-pressure', 'strategic-manipulation', 'advanced-math']
    },
    {
        "question": "What is 'tempo theft' through neutral camp denial?",
        "a": "Tempo can't be stolen",
        "b": "Camp denial doesn't affect tempo",
        "c": "Blocking or farming enemy jungle camps to deny gold/time efficiency and slow their power spike timings",
        "d": "Tempo theft is a meaningless concept",
        mmr: 405,
        tags: ['tempo-control', 'neutral-camp-denial', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "How does 'layered deward strategy' break enemy vision systematically?",
        "a": "Dewarding should be random",
        "b": "Layered strategy provides no benefit",
        "c": "Progressively dewarding from safe to deep areas to systematically blind enemies while minimizing deward attempt risks",
        "d": "One deward wave is sufficient",
        mmr: 410,
        tags: ['vision-control', 'dewarding-strategy', 'map-awareness', 'advanced-math']
    },
    {
        "question": "What is 'map state checksum calculation' for decision trees?",
        "a": "Map state can't be calculated",
        "b": "Checksum calculation doesn't exist",
        "c": "Mentally aggregating all visible/inferred information to compute optimal next action based on complete state assessment",
        "d": "Calculation requires software tools",
        mmr: 405,
        tags: ['decision-making', 'map-awareness', 'information-synthesis', 'advanced-math']
    },
    {
        "question": "How does 'courier sniping timing' disrupt enemy item progression?",
        "a": "Courier sniping is ineffective",
        "b": "Timing doesn't matter for sniping",
        "c": "Targeting courier during key item deliveries based on shop purchase timing and courier path prediction to delay critical power spikes",
        "d": "Sniping couriers wastes time",
        mmr: 410,
        tags: ['courier-snipe', 'item-progression', 'timing-manipulation', 'advanced-math']
    },
    {
        "question": "What is 'lane pressure gradient optimization' across three lanes?",
        "a": "All lanes should have equal pressure",
        "b": "Gradient optimization doesn't exist",
        "c": "Distributing varying pressure levels across lanes to manipulate enemy rotation priorities and create exploitable gaps",
        "d": "Lane pressure is binary",
        mmr: 405,
        tags: ['lane-pressure', 'map-control', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "How does 'creep aggro chain manipulation' enable advanced zoning?",
        "a": "Aggro chains can't be manipulated",
        "b": "Chaining provides no advantage",
        "c": "Sequencing aggro draws across multiple creep waves to maintain enemy distance while preserving last-hit access",
        "d": "Aggro manipulation only works once per wave",
        mmr: 410,
        tags: ['creep-manipulation', 'zoning', 'wave-control', 'advanced-math']
    },
    {
        "question": "What is 'dynamic camp efficiency routing' in jungle farming?",
        "a": "Routing should be static and memorized",
        "b": "Dynamic routing is slower",
        "c": "Adapting camp clear order in real-time based on spawn results, enemy positions, and ability cooldowns to minimize travel time",
        "d": "Efficiency routing is impossible during gameplay",
        mmr: 405,
        tags: ['jungling', 'route-optimization', 'dynamic-farming', 'advanced-math']
    },
    {
        "question": "How does 'vision-based bluff execution' create false threats?",
        "a": "Bluffs don't work in Dota",
        "b": "Vision and bluffs are unrelated",
        "c": "Positioning near enemy vision to appear threatening without committing resources, forcing defensive reactions and creating space",
        "d": "Bluffs always backfire",
        mmr: 410,
        tags: ['bluffing', 'map-manipulation', 'enemy-mislead', 'advanced-math']
    },
    {
        "question": "What is 'buyback chain prevention' through stagger kills?",
        "a": "Buyback chains can't be prevented",
        "b": "Kill timing doesn't affect buybacks",
        "c": "Spacing out kills to prevent sequential buybacks from arriving together and turning fights",
        "d": "Stagger kills reduces total kills",
        mmr: 405,
        tags: ['buyback-mechanics', 'kill-timing', 'fight-control', 'advanced-math']
    },
    {
        "question": "How does 'ultimate economy management' optimize fight preparation?",
        "a": "Ultimate economy doesn't exist",
        "b": "Always use ultimates immediately",
        "c": "Balancing when to use ultimates to secure objectives versus saving them for defensive needs based on respawn timings",
        "d": "Management wastes ultimate value",
        mmr: 410,
        tags: ['ultimate-management', 'fight-preparation', 'economy-optimization', 'advanced-math']
    },
    {
        "question": "What is 'outpost timing coordination' for synchronized map takes?",
        "a": "Outpost timing is random",
        "b": "Coordination provides no benefit",
        "c": "Timing outpost captures with power spikes to gain experience advantages exactly when they enable key level thresholds",
        "d": "Outposts should be taken immediately when available",
        mmr: 405,
        tags: ['outpost-control', 'timing-coordination', 'map-strategy', 'advanced-math']
    },
    {
        "question": "How does 'tier 3 tower timing calculation' determine high ground windows?",
        "a": "Tier 3 timing is always the same",
        "b": "Calculation is impossible",
        "c": "Assessing when your team's items/levels create sufficient advantage to overcome high ground defense disadvantage",
        "d": "High ground should be taken at any timing",
        mmr: 410,
        tags: ['tower-timing', 'high-ground-push', 'objective-control', 'advanced-math']
    },
    {
        "question": "What is 'resource generation rate comparison' for macro pacing?",
        "a": "Resource rates don't need comparison",
        "b": "Both teams generate resources identically",
        "c": "Comparing your team's gold/xp gain rate versus enemy's to determine whether to force pace or slow down",
        "d": "Comparison has no strategic value",
        mmr: 405,
        tags: ['resource-generation', 'macro-pacing', 'strategic-comparison', 'advanced-math']
    },
    {
        "question": "How does 'observer ward bait placement' expose enemy deward patterns?",
        "a": "Bait placement wastes wards",
        "b": "Patterns can't be exposed",
        "c": "Placing obvious wards to waste enemy sentries and reveal their deward priority zones for future placement optimization",
        "d": "Bait placement helps the enemy",
        mmr: 410,
        tags: ['ward-placement', 'baiting', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "What is 'creep wave synchronization' across multiple lanes?",
        "a": "Waves can't be synchronized",
        "b": "Synchronization provides no advantage",
        "c": "Timing pushes so large waves hit multiple towers simultaneously to overwhelm enemy defensive ability",
        "d": "Synchronization wastes resources",
        mmr: 405,
        tags: ['wave-synchronization', 'multi-lane-pressure', 'objective-timing', 'advanced-math']
    },
    {
        "question": "How does 'death timing optimization' minimize impact when deaths are unavoidable?",
        "a": "Death timing can't be optimized",
        "b": "All death timings are equally bad",
        "c": "If death is certain, dying before key objectives or fights rather than during them to minimize missed participation",
        "d": "Optimization means feeding intentionally",
        mmr: 410,
        tags: ['death-timing', 'impact-minimization', 'objective-control', 'advanced-math']
    },
    {
        "question": "What is 'smoke timing triangulation' based on enemy absence?",
        "a": "Triangulation is impossible without vision",
        "b": "Smoke timing is random",
        "c": "Deducing enemy smoke timing by correlating when multiple enemies disappear simultaneously without visible movement",
        "d": "Triangulation requires detecting the smoke",
        mmr: 405,
        tags: ['smoke-timing', 'enemy-prediction', 'map-awareness', 'advanced-math']
    },
    {
        "question": "How does 'ability interaction mastery' enable combo optimization?",
        "a": "Ability interactions are all documented",
        "b": "Interactions don't require mastery",
        "c": "Understanding subtle interaction mechanics (cast points, projectile speed, buff durations) to maximize combo reliability and damage",
        "d": "Interactions are purely theoretical",
        mmr: 410,
        tags: ['ability-interactions', 'combo-optimization', 'mechanical-skill', 'advanced-math']
    },
    {
        "question": "What is 'lane assignment arbitrage' in core positioning?",
        "a": "Arbitrage doesn't apply to lane assignment",
        "b": "Cores should never swap lanes",
        "c": "Exploiting temporary farm efficiency differences by rotating cores to highest-value available farm while maintaining map coverage",
        "d": "Arbitrage confuses team coordination",
        mmr: 405,
        tags: ['lane-assignment', 'core-positioning', 'farm-efficiency', 'advanced-math']
    },
    {
        "question": "How does 'glyph baiting' waste enemy defensive resources?",
        "a": "Glyph can't be baited",
        "b": "Baiting wastes your own time",
        "c": "Threatening towers with partial commitment to force glyph usage, then backing off to take tower later without glyph protection",
        "d": "Glyph baiting never works",
        mmr: 410,
        tags: ['glyph-baiting', 'tower-pressure', 'enemy-resources', 'advanced-math']
    },
    {
        "question": "What is 'mana pool tracking' for ability prediction?",
        "a": "Mana tracking is impossible",
        "b": "Mana doesn't affect ability availability",
        "c": "Monitoring enemy mana bars to predict which abilities they can cast, enabling aggressive plays when key spells are unavailable",
        "d": "Tracking mana wastes focus",
        mmr: 405,
        tags: ['mana-tracking', 'ability-prediction', 'aggression-timing', 'advanced-math']
    },
    {
        "question": "How does 'forced rotation baiting' create farm space?",
        "a": "Rotations can't be forced",
        "b": "Baiting rotations hurts your team",
        "c": "Threatening one area with visible pressure to draw enemy rotations, creating safe farm windows elsewhere on map",
        "d": "Forced rotation is a myth",
        mmr: 410,
        tags: ['rotation-baiting', 'map-pressure', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "What is 'compound decision-tree pruning' in real-time strategy?",
        "a": "Decision trees can't be pruned in-game",
        "b": "Pruning wastes decision quality",
        "c": "Rapidly eliminating suboptimal action branches to focus cognitive resources on most viable strategic paths under time pressure",
        "d": "Pruning requires pausing the game",
        mmr: 405,
        tags: ['decision-making', 'strategy-pruning', 'cognitive-load', 'advanced-math']
    },
    {
        "question": "How does 'sustain-war attrition' win extended sieges?",
        "a": "Attrition doesn't work in Dota",
        "b": "Sieges are decided by single fights",
        "c": "Repeatedly poking and healing to slowly deplete enemy resources without full commits until siege becomes undefendable",
        "d": "Sustain wars always favor defenders",
        mmr: 410,
        tags: ['siege-strategy', 'attrition', 'sustain-war', 'advanced-math']
    },
    {
        "question": "What is 'cooldown window exploitation chaining' in teamfights?",
        "a": "Cooldown windows don't chain",
        "b": "Chaining provides no benefit",
        "c": "Sequencing aggressive actions during successive enemy cooldown windows to maintain continuous pressure without risk",
        "d": "Exploitation chaining is too complex",
        mmr: 415,
        tags: ['cooldown-exploitation', 'teamfight-strategy', 'pressure-maintenance', 'advanced-math']
    },
    {
        "question": "How does 'draft phase tempo control' influence opponent decisions?",
        "a": "Tempo control doesn't exist in draft",
        "b": "Drafting speed doesn't matter",
        "c": "Using full pick time or picking quickly to manipulate opponent thinking time and force rushed or premature decisions",
        "d": "Tempo control is time wasting",
        mmr: 410,
        tags: ['draft-tempo', 'opponent-manipulation', 'strategic-picking', 'advanced-math']
    },
    {
        "question": "What is 'layered initiation sequencing' for fight control?",
        "a": "All initiation should be simultaneous",
        "b": "Layering is inferior to coordinated initiation",
        "c": "Staggering initiation tools across fight duration to maintain continuous control as enemies use defensive cooldowns or respawn",
        "d": "Sequencing confuses your own team",
        mmr: 415,
        tags: ['initiation-sequencing', 'fight-control', 'crowd-control', 'advanced-math']
    },
    {
        "question": "How does 'percentage-based decision making' optimize risk-reward?",
        "a": "Decisions should be binary",
        "b": "Percentages don't apply to Dota",
        "c": "Mentally estimating success probability and required win rate to make +EV decisions rather than feeling-based choices",
        "d": "Percentage thinking is overthinking",
        mmr: 410,
        tags: ['decision-making', 'risk-reward', 'probability-estimation', 'advanced-math']
    },
    {
        "question": "What is 'enemy itemization prediction' for preemptive counters?",
        "a": "Itemization can't be predicted",
        "b": "Wait to see items before countering",
        "c": "Anticipating enemy item purchases based on game state and buying counters before they complete their items",
        "d": "Prediction wastes gold on wrong items",
        mmr: 405,
        tags: ['item-prediction', 'counter-itemization', 'game-awareness', 'advanced-math']
    },
    {
        "question": "How does 'experience zone manipulation' deny enemy levels?",
        "a": "Experience zones are fixed",
        "b": "Zone manipulation doesn't deny XP",
        "c": "Positioning to zone enemies outside the 1500 XP radius while taking last hits to maximize level difference",
        "d": "Manipulation is impossible during laning",
        mmr: 410,
        tags: ['xp-denial', 'zone-control', 'lane-manipulation', 'advanced-math']
    },
    {
        "question": "What is 'item timing interference' through targeted pressure?",
        "a": "Timings can't be interfered with",
        "b": "Interference provides no advantage",
        "c": "Identifying which enemy core is closest to key item and applying pressure to delay that item specifically",
        "d": "Interference helps all enemies equally",
        mmr: 405,
        tags: ['item-timing', 'targeted-pressure', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "How does 'neutral item timing optimization' create power spikes?",
        "a": "Neutral items spawn randomly",
        "b": "Timing doesn't affect neutral item value",
        "c": "Prioritizing jungle clear and timing fights around neutral item tier unlocks to maximize temporary advantages",
        "d": "Neutral items have no timing component",
        mmr: 410,
        tags: ['neutral-items', 'timing-optimization', 'power-spikes', 'advanced-math']
    },
    {
        "question": "What is 'save ability sequencing' to counter chain kills?",
        "a": "All saves should be used immediately",
        "b": "Sequencing wastes save value",
        "c": "Ordering defensive abilities to keep cores alive through multiple kill attempts rather than stacking saves on first threat",
        "d": "Chain kills can't be countered",
        mmr: 405,
        tags: ['ability-sequencing', 'defensive-play', 'survivability', 'advanced-math']
    },
    {
        "question": "How does 'fog abuse timing' maximize escape probability?",
        "a": "Fog timing is irrelevant to escapes",
        "b": "Always run in straight lines",
        "c": "Timing fog entry exactly when enemy vision breaks to create maximum position uncertainty for juking",
        "d": "Fog abuse is exploiting bugs",
        mmr: 410,
        tags: ['fog-of-war', 'escape-mechanics', 'timing', 'advanced-math']
    },
    {
        "question": "What is 'cumulative advantage stacking' across micro-decisions?",
        "a": "Micro-decisions have no cumulative effect",
        "b": "Only major decisions matter",
        "c": "Optimizing hundreds of small decisions throughout the game to accumulate significant total advantage",
        "d": "Stacking advantages is impossible",
        mmr: 405,
        tags: ['micro-decisions', 'cumulative-advantage', 'optimization', 'advanced-math']
    },
    {
        "question": "How does 'counter-pick anticipation' in late draft enable adaptation?",
        "a": "Anticipation is guessing randomly",
        "b": "Counter-picks can't be anticipated",
        "c": "Predicting enemy counter-pick strategy to adjust your own picks proactively rather than reactively",
        "d": "Anticipation wastes draft flexibility",
        mmr: 410,
        tags: ['draft-strategy', 'counter-picks', 'adaptation', 'advanced-math']
    },
    {
        "question": "What is 'multi-variable optimization' in item build decisions?",
        "a": "Optimize only for one variable",
        "b": "Optimization is too complex in-game",
        "c": "Balancing multiple factors (timing, safety, power spike, team needs) simultaneously to determine optimal item choice",
        "d": "Multi-variable decisions should be pre-planned",
        mmr: 405,
        tags: ['itemization', 'optimization', 'decision-making', 'advanced-math']
    },
    {
        "question": "How does 'psychological pressure application' through positioning affect enemy decisions?",
        "a": "Positioning has no psychological impact",
        "b": "Psychological pressure doesn't exist in Dota",
        "c": "Maintaining threatening positions that force enemies into defensive choices even without ability to execute kills",
        "d": "Pressure application is mind games only",
        mmr: 410,
        tags: ['psychological-pressure', 'positioning', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "What is 'respawn timer coordination' for objective windows?",
        "a": "Respawn timers don't create windows",
        "b": "Timer coordination is unnecessary",
        "c": "Calculating exact enemy respawn timings to identify precise duration windows for taking objectives before defense arrives",
        "d": "Coordination requires pausing",
        mmr: 405,
        tags: ['respawn-timers', 'objective-windows', 'timing', 'advanced-math']
    },
    {
        "question": "How does 'ability value proposition analysis' determine spell usage priority?",
        "a": "All abilities have equal value",
        "b": "Analysis paralysis prevents usage",
        "c": "Rapidly assessing ability value versus cooldown cost in current context to optimize which spells to use",
        "d": "Proposition analysis is academic only",
        mmr: 410,
        tags: ['ability-value', 'spell-priority', 'decision-making', 'advanced-math']
    },
    {
        "question": "What is 'enemy psychology profiling' in competitive series?",
        "a": "Psychology profiling is unethical",
        "b": "Enemy psychology is unknowable",
        "c": "Identifying opponent tilt triggers, confidence patterns, and decision-making under pressure to exploit in critical moments",
        "d": "Profiling provides no competitive advantage",
        mmr: 405,
        tags: ['enemy-analysis', 'psychology', 'competitive-play', 'advanced-math']
    },
    {
        "question": "How does 'ability pixel-range understanding' enable edge-case outplays?",
        "a": "Ability ranges are approximate only",
        "b": "Pixel-perfect knowledge is unnecessary",
        "c": "Knowing exact ability ranges to position at maximum efficiency or just outside danger zones for consistent edges",
        "d": "Pixel-range understanding is impossible without tools",
        mmr: 410,
        tags: ['ability-ranges', 'positioning', 'mechanical-skill', 'advanced-math']
    },
    {
        "question": "What is 'momentum shift recognition' within single teamfights?",
        "a": "Momentum doesn't shift mid-fight",
        "b": "Recognition doesn't enable counter-action",
        "c": "Identifying when fight dynamics change to either commit harder or disengage before full resources are wasted",
        "d": "Shift recognition is hindsight bias",
        mmr: 405,
        tags: ['momentum-recognition', 'teamfight-dynamics', 'resource-management', 'advanced-math']
    },
    {
        "question": "How does 'draft-based timing curve prediction' inform game pace?",
        "a": "Timing curves can't be predicted from draft",
        "b": "Game pace should be constant",
        "c": "Analyzing draft compositions to predict exactly when each team is strongest and pacing aggression accordingly",
        "d": "Prediction is guesswork without playing",
        mmr: 410,
        tags: ['draft-analysis', 'timing-curves', 'game-pace', 'advanced-math']
    },
    {
        "question": "What is 'selective information denial' through calculated plays?",
        "a": "Information denial is impossible",
        "b": "All plays reveal information equally",
        "c": "Making specific plays to avoid revealing key information (item timings, ability cooldowns, positioning patterns) to enemies",
        "d": "Denial hurts your own decision-making",
        mmr: 405,
        tags: ['information-denial', 'strategic-plays', 'enemy-manipulation', 'advanced-math']
    },
    {
        "question": "How does 'compound interest theory' apply to Dota economy?",
        "a": "Compound interest doesn't apply to Dota",
        "b": "Economy is linear in Dota",
        "c": "Small early advantages compound through better items enabling faster farm and map control, exponentially growing leads",
        "d": "Interest theory is academic only",
        mmr: 410,
        tags: ['economy-theory', 'compound-interest', 'early-advantage', 'advanced-math']
    },
    {
        "question": "What is 'defensive cooldown rotation' in prolonged base defense?",
        "a": "Defensive cooldowns should be used together",
        "b": "Rotation provides no benefit",
        "c": "Cycling which heroes engage each push wave to ensure defensive spells are always available rather than all on cooldown",
        "d": "Cooldown rotation is too complex under pressure",
        mmr: 410,
        tags: ['cooldown-management', 'base-defense', 'wave-control', 'advanced-math']
    },
    {
        "question": "How does 'micro-positioning variance' prevent predictable patterns?",
        "a": "Positioning should be consistent for reliability",
        "b": "Variance creates confusion",
        "c": "Varying exact positioning while maintaining role to prevent enemies from predicting and pre-casting abilities on expected locations",
        "d": "Variance is randomness without value",
        mmr: 405,
        tags: ['positioning', 'predictability', 'enemy-mislead', 'advanced-math']
    },
    {
        "question": "What is 'camp spawn optimization' through partial clearing?",
        "a": "Camps should always be fully cleared",
        "b": "Partial clearing is inefficient",
        "c": "Leaving weak neutrals alive selectively to prevent unfavorable spawns while maintaining spawn timing for favorable camps",
        "d": "Spawn optimization is luck-based",
        mmr: 410,
        tags: ['camp-clearing', 'spawn-timing', 'farming-optimization', 'advanced-math']
    },
    {
        "question": "How does 'enemy resource pool tracking' enable calculated aggression?",
        "a": "Resource tracking is impossible",
        "b": "Enemy resources are unknowable",
        "c": "Monitoring approximate enemy mana, HP, and cooldown states across their team to identify windows where they can't respond effectively",
        "d": "Tracking resources wastes your own resources",
        mmr: 405,
        tags: ['resource-tracking', 'enemy-analysis', 'aggression-timing', 'advanced-math']
    },
    {
        "question": "What is 'ability queue optimization' for combo reliability?",
        "a": "Queue optimization doesn't exist in Dota",
        "b": "Queuing abilities is always slower",
        "c": "Using shift-queue and proper input timing to guarantee ability sequences execute without gaps or manual timing errors",
        "d": "Optimization requires scripts",
        mmr: 410,
        tags: ['ability-queue', 'combo-reliability', 'mechanical-skill', 'advanced-math']
    },
    {
        "question": "How does 'false commitment reading' enable counter-initiation?",
        "a": "Commitment reading is impossible",
        "b": "All engagements are full commitments",
        "c": "Distinguishing between pokes and true initiations to avoid wasting counter-initiation tools on feints",
        "d": "Reading commitment is guessing",
        mmr: 405,
        tags: ['commitment-reading', 'counter-initiation', 'teamfight-strategy', 'advanced-math']
    },
    {
        "question": "What is 'vision priority matrix' for limited ward resources?",
        "a": "All vision spots are equally important",
        "b": "Priority matrices are too complex",
        "c": "Ranking ward locations by current strategic value (objectives, farm safety, gank prevention) to optimize limited wards",
        "d": "Matrix calculation wastes placement time",
        mmr: 410,
        tags: ['vision-priority', 'ward-placement', 'strategic-planning', 'advanced-math']
    },
    {
        "question": "How does 'item component timing' affect temporary power levels?",
        "a": "Components provide no temporary power",
        "b": "Only full items matter",
        "c": "Recognizing that item components provide immediate stats enabling earlier aggression before full item completion",
        "d": "Component timing is irrelevant",
        mmr: 405,
        tags: ['itemization', 'timing', 'power-spikes', 'advanced-math']
    },
    {
        "question": "What is 'macro-pattern interrupt' to disrupt enemy rhythm?",
        "a": "Patterns can't be interrupted",
        "b": "Rhythm doesn't exist in Dota",
        "c": "Deliberately changing game pace or making unexpected plays to disrupt enemy's established farming or rotation patterns",
        "d": "Interrupts hurt your own rhythm equally",
        mmr: 410,
        tags: ['macro-play', 'game-pace', 'enemy-disruption', 'advanced-math']
    },
    {
        "question": "How does 'kill threshold calculation' optimize burst attempts?",
        "a": "Thresholds can't be calculated in real-time",
        "b": "Burst attempts should be random",
        "c": "Mentally calculating if available burst damage exceeds enemy HP plus likely heals to determine kill probability before committing",
        "d": "Calculation wastes kill windows",
        mmr: 405,
        tags: ['kill-calculation', 'burst-damage', 'decision-making', 'advanced-math']
    },
    {
        "question": "What is 'ability cooldown desynchronization' in sustained fights?",
        "a": "Cooldowns naturally desynchronize",
        "b": "Desynchronization is harmful",
        "c": "Deliberately staggering ability usage so team always has impactful spells available rather than cycling all together",
        "d": "Desynchronization reduces burst damage too much",
        mmr: 410,
        tags: ['cooldown-management', 'sustained-fights', 'ability-usage', 'advanced-math']
    },
    {
        "question": "How does 'neutral objective priority weighting' optimize team focus?",
        "a": "All objectives are equally valuable",
        "b": "Weighting is subjective guessing",
        "c": "Assessing current value of towers, Roshan, and map control relative to risks and directing team to highest-value targets",
        "d": "Priority changes too rapidly to weight",
        mmr: 405,
        tags: ['objective-prioritization', 'team-focus', 'strategic-planning', 'advanced-math']
    },
    {
        "question": "What is 'lane freeze-break timing' to punish enemy positioning?",
        "a": "Freeze-breaks are random",
        "b": "Breaking freezes is always bad",
        "c": "Timing when to break frozen waves precisely when enemy is out of position to crash waves and deny farm or create gank windows",
        "d": "Freeze-break timing provides no advantage",
        mmr: 410,
        tags: ['lane-control', 'timing', 'enemy-punishment', 'advanced-math']
    },
    {
        "question": "How does 'enemy item slot limitation' inform late-game strategy?",
        "a": "Item slots don't limit strategies",
        "b": "Enemies can always have optimal items",
        "c": "Recognizing enemy must choose between items forces them into tradeoffs you can exploit (BKB vs damage vs mobility)",
        "d": "Slot limitation only affects supports",
        mmr: 405,
        tags: ['itemization', 'enemy-analysis', 'late-game-strategy', 'advanced-math']
    },
    {
        "question": "What is 'communication bandwidth optimization' in high-stakes moments?",
        "a": "More communication is always better",
        "b": "Bandwidth optimization is unnecessary",
        "c": "Limiting communication to highest-priority information during critical fights to prevent information overload and maintain clarity",
        "d": "Optimization means less communication",
        mmr: 405,
        tags: ['communication', 'high-pressure', 'information-management', 'advanced-math']
    },
    {
        "question": "How does 'buyback threat pressure' function without actual buyback usage?",
        "a": "Buyback threat has no value",
        "b": "Threats only work if used",
        "c": "Having buyback available forces enemies to play more conservatively even without using it, creating space through threat alone",
        "d": "Threat pressure is psychological placebo",
        mmr: 410,
        tags: ['buyback-mechanics', 'enemy-manipulation', 'map-control', 'advanced-math']
    },
    {
        "question": "What is 'meta-game theory application' in draft mind-games?",
        "a": "Game theory doesn't apply to Dota drafts",
        "b": "Mind-games are unprofessional",
        "c": "Using game theory concepts to predict and counter enemy draft expectations, ban priorities, and flex-pick assumptions",
        "d": "Theory application requires academic background",
        mmr: 405,
        tags: ['draft-strategy', 'game-theory', 'mind-games', 'advanced-math']
    },
    {
        "question": "How does 'animation length exploitation' create trading advantages?",
        "a": "Animation lengths are negligible",
        "b": "Exploitation is bug abuse",
        "c": "Understanding attack and spell animation durations to maximize damage output while minimizing return damage windows",
        "d": "Animation exploitation only works on specific heroes",
        mmr: 410,
        tags: ['animation-exploitation', 'trading-advantage', 'mechanical-skill', 'advanced-math']
    },
    {
        "question": "What is 'resource allocation efficiency' across team members?",
        "a": "Resources should be distributed equally",
        "b": "Efficiency doesn't apply to resource distribution",
        "c": "Optimizing which cores receive farm/xp priority based on scaling, current items, and win condition needs",
        "d": "Allocation efficiency creates team conflict",
        mmr: 405,
        tags: ['resource-allocation', 'team-coordination', 'farming-priority', 'advanced-math']
    },
    {
        "question": "How does 'crowd control overlap minimization' maximize lockdown?",
        "a": "Overlapping control is optimal",
        "b": "Minimization reduces total control",
        "c": "Spacing disables to avoid wasted overlap while ensuring no gaps creates longest possible control duration",
        "d": "Minimization requires impossible coordination",
        mmr: 410,
        tags: ['crowd-control', 'disable-overlap', 'teamfight-strategy', 'advanced-math']
    },
    {
        "question": "What is 'enemy win-condition identification' in real-time?",
        "a": "Win conditions are only analyzable post-game",
        "b": "Identification provides no tactical value",
        "c": "Recognizing what enemy team needs to win allows targeted denial of those conditions rather than generic play",
        "d": "Win conditions can't change during game",
        mmr: 405,
        tags: ['enemy-analysis', 'win-conditions', 'strategic-play', 'advanced-math']
    },
    {
        "question": "How does 'ability value decay' over game duration affect usage?",
        "a": "Abilities maintain constant value",
        "b": "Decay doesn't affect decision-making",
        "c": "Understanding which abilities become less valuable late-game to reprioritize item builds and playstyle accordingly",
        "d": "Decay only affects support abilities",
        mmr: 410,
        tags: ['ability-value', 'game-duration', 'itemization', 'advanced-math']
    },
    {
        "question": "What is 'information-based positioning' to avoid revealing presence?",
        "a": "Positioning always reveals presence",
        "b": "Information-based positioning is passive play",
        "c": "Positioning in areas likely to be unwarded based on enemy support movements to maintain hidden threat",
        "d": "Positioning for concealment reduces map impact",
        mmr: 405,
        tags: ['positioning', 'information-denial', 'map-awareness', 'advanced-math']
    },
    {
        "question": "How does 'respawn-wave synchronization' optimize comeback opportunities?",
        "a": "Respawn timing is fixed and uncontrollable",
        "b": "Synchronization provides no benefit",
        "c": "Timing deaths so team respawns together for coordinated fights rather than dying sequentially and trickling",
        "d": "Synchronization means intentional feeding",
        mmr: 410,
        tags: ['respawn-timing', 'team-coordination', 'comeback-mechanics', 'advanced-math']
    },
    {
        "question": "What is 'micro-efficiency accumulation' in mechanical execution?",
        "a": "Micro-efficiencies don't accumulate",
        "b": "Accumulation is too small to matter",
        "c": "Optimizing every small mechanical action (attack move, ability targeting, camera snaps) compounds into significant advantages",
        "d": "Accumulation requires inhuman consistency",
        mmr: 405,
        tags: ['mechanical-execution', 'micro-efficiencies', 'farming-optimization', 'advanced-math']
    },
    {
        "question": "How does 'adaptive camera positioning' improve information gathering?",
        "a": "Camera should be locked on your hero",
        "b": "Positioning camera doesn't affect information",
        "c": "Dynamically adjusting camera focus to gather maximum relevant information while maintaining control over your hero",
        "d": "Adaptive positioning causes control errors",
        mmr: 410,
        tags: ['camera-control', 'information-gathering', 'adaptive-play', 'advanced-math']
    },
    {
        "question": "What is 'probability-weighted skill leveling' in variable matchups?",
        "a": "Skill builds should be predetermined",
        "b": "Probability doesn't affect skill decisions",
        "c": "Adjusting skill point allocation based on likely scenarios within the lane to maximize expected value",
        "d": "Weighted leveling is overthinking",
        mmr: 405,
        tags: ['skill-building', 'lane-matchups', 'probability-weighting', 'advanced-math']
    },
    {
        "question": "How does 'compound positioning error' multiply through teamfights?",
        "a": "Positioning errors don't compound",
        "b": "Each error is independent",
        "c": "Initial positioning mistakes force subsequent suboptimal positions, cascading into fight-losing situations",
        "d": "Compound errors are unlucky coincidence",
        mmr: 410,
        tags: ['positioning-errors', 'teamfight-strategy', 'error-cascade', 'advanced-math']
    },
    {
        "question": "What is 'lane equilibrium recovery timing' after disruption?",
        "a": "Equilibrium can't be recovered",
        "b": "Recovery timing doesn't matter",
        "c": "Calculating exactly when and how to manipulate creeps to restore favorable equilibrium after ganks or ability usage disrupts it",
        "d": "Recovery is random and uncontrollable",
        mmr: 405,
        tags: ['equilibrium-recovery', 'lane-manipulation', 'timing', 'advanced-math']
    },
    {
        "question": "How does 'strategic ambiguity maintenance' in draft protect plans?",
        "a": "Ambiguity shows weak strategy",
        "b": "Drafts should be obvious",
        "c": "Keeping lane assignments and role distributions unclear until late in draft to prevent counter-picks targeting specific matchups",
        "d": "Ambiguity confuses your own team equally",
        mmr: 410,
        tags: ['draft-strategy', 'ambiguity', 'counter-picks', 'advanced-math']
    },
    {
        "question": "What is 'enemy mistake capitalization speed' as a skill?",
        "a": "Capitalization speed is innate only",
        "b": "Mistakes don't need fast capitalization",
        "c": "Rapidly recognizing and exploiting enemy errors before they can recover or teammates can save them",
        "d": "Speed creates its own mistakes",
        mmr: 405,
        tags: ['enemy-mistakes', 'capitalization-speed', 'reaction-time', 'advanced-math']
    },
    {
        "question": "How does 'damage-type rotation' in extended fights prevent itemization counters?",
        "a": "Damage type doesn't need rotation",
        "b": "Focus on one damage type always",
        "c": "Switching damage dealers as targets activate BKB/defensive items to maintain pressure throughout fight duration",
        "d": "Rotation reduces burst potential too much",
        mmr: 410,
        tags: ['damage-types', 'itemization-counters', 'extended-fights', 'advanced-math']
    },
    {
        "question": "What is 'neutral item priority assignment' based on team composition?",
        "a": "Neutral items should be random distribution",
        "b": "First pick always gets neutral items",
        "c": "Allocating neutral items to heroes who gain maximum value based on abilities, scaling, and current role needs",
        "d": "Priority assignment creates team conflict",
        mmr: 405,
        tags: ['neutral-items', 'team-composition', 'item-priority', 'advanced-math']
    },
    {
        "question": "How does 'enemy resource exhaustion tracking' enable decisive engagements?",
        "a": "Resource exhaustion is invisible",
        "b": "Tracking exhaustion is impossible in real-time",
        "c": "Monitoring cumulative enemy resource usage over multiple skirmishes to identify when they lack reserves for defense",
        "d": "Exhaustion tracking distracts from your own play",
        mmr: 410,
        tags: ['resource-exhaustion', 'enemy-tracking', 'engagement-timing', 'advanced-math']
    },
    {
        "question": "What is 'optimal action sequencing' under time constraint?",
        "a": "Optimal sequencing requires unlimited time",
        "b": "Constraints prevent optimization",
        "c": "Rapidly identifying and executing the highest-value action sequence possible within available time window",
        "d": "Sequencing optimization causes analysis paralysis",
        mmr: 405,
        tags: ['action-sequencing', 'time-management', 'decision-making', 'advanced-math']
    },
    {
        "question": "How does 'anticipatory positioning' for predicted fights improve outcomes?",
        "a": "Positioning should be reactive only",
        "b": "Anticipation is guessing",
        "c": "Pre-positioning based on fight probability to have optimal angles when fights occur rather than repositioning after initiation",
        "d": "Anticipatory positioning wastes time if fights don't happen",
        mmr: 410,
        tags: ['positioning', 'fight-prediction', 'map-awareness', 'advanced-math']
    },
    {
        "question": "What is 'draft counter-stratification' in best-of series?",
        "a": "Stratification doesn't apply to drafts",
        "b": "Same strategy should be used all games",
        "c": "Preparing multiple strategic layers where each game's draft responds to opponent's previous adaptation",
        "d": "Counter-stratification is too complex for real-time execution",
        mmr: 415,
        tags: ['draft-strategy', 'stratification', 'bo5-series', 'advanced-math']
    },
    {
        "question": "How does 'mental load distribution' improve consistency across long games?",
        "a": "Mental load should be maximized always",
        "b": "Distribution reduces decision quality",
        "c": "Automating routine decisions through practice to preserve cognitive resources for novel complex situations",
        "d": "Load distribution is mental weakness",
        mmr: 410,
        tags: ['mental-load', 'decision-making', 'practice', 'advanced-math']
    },
    {
        "question": "What is 'comeback mechanic exploitation' in deficit situations?",
        "a": "Comeback mechanics don't exist",
        "b": "Exploitation is abusing the system",
        "c": "Understanding kill bounty, map control, and objective values when behind to maximize comeback potential per successful play",
        "d": "Mechanics only help if you're winning",
        mmr: 405,
        tags: ['comeback-mechanics', 'deficit-play', 'objective-prioritization', 'advanced-math']
    },
    {
        "question": "How does 'temporal advantage analysis' determine when to force pace?",
        "a": "Temporal advantage doesn't exist",
        "b": "Pace should be constant throughout",
        "c": "Calculating rate of relative team improvement to determine if accelerating or decelerating game pace favors your team",
        "d": "Analysis requires mathematical calculation mid-game",
        mmr: 410,
        tags: ['temporal-advantage', 'game-pace', 'analysis', 'advanced-math']
    }
];
exports.default = extremeQuestions;
