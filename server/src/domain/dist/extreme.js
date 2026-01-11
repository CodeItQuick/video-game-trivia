"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const extremeQuestions = [
    {
        question: 'You have two sources of Status Resistance: 30% and 20%. What’s the effective Status Resistance?',
        a: '50%',
        b: '36%',
        c: '44%',
        d: '10%'
    },
    {
        question: 'You have 25% magic resistance and gain another 20% from a separate source. What’s the effective magic resistance?',
        a: '45%',
        b: "5%",
        c: '40%',
        d: '20%'
    },
    {
        question: 'You have two evasion sources: 35% and 20%. What’s your effective chance to evade (miss chance) against attacks?',
        a: '55%',
        b: '42%',
        c: '48%',
        d: '15%'
    },
    {
        question: 'A hero has 10 armor. Approximately what % of physical damage do they take?',
        a: '37.5%',
        b: '75%',
        c: '62.5%',
        d: '50%'
    },
    {
        question: 'A hero has Base Attack Time (BAT) = 1.7 and +100 Attack Speed bonus (so 200 total attack speed). ' +
            'What’s their attack interval (time per attack), ignoring caps?',
        a: '1.70s',
        b: '1.13s',
        c: '0.85s',
        d: '0.57s'
    },
    {
        question: 'Target has -20% magic resistance (i.e., takes extra magic damage). You have +25% Spell Amp. Final damage multiplier is:',
        a: '1.05×',
        b: '0.95×',
        c: '1.50×',
        d: '1.20×'
    },
    {
        question: 'You have two independent sources of cooldown reduction: 20% and 25%. What’s effective CDR?',
        a: '45%',
        b: '35%',
        c: '40%',
        d: '5%'
    },
    {
        question: 'An ability has 120s cooldown. With 40% effective CDR, its cooldown becomes:',
        a: '96s',
        b: '84s',
        c: '72s',
        d: '60s'
    },
    {
        question: 'You have three separate CDR sources: 25%, 15%, and 10%. What’s effective CDR?',
        a: '50%',
        b: '35%',
        c: '42.625%',
        d: '40%'
    },
    {
        question: 'You have two evasion sources: 35% and 20%. What’s effective evasion (miss chance) vs attacks?',
        a: '55%',
        b: '42%',
        c: '48%',
        d: '15%'
    },
    {
        question: 'You have 30% evasion and are also affected by a 20% blind (miss chance). What’s the effective miss chance?',
        a: '50%',
        b: '44.0%',
        c: '44.0%',
        d: '36%'
    },
    {
        question: 'Using the modern armor formula, a hero with 10 armor takes approximately what % of physical damage?',
        a: '37.7%',
        b: '75.0%',
        c: '62.3%',
        d: '50.0%'
    },
    {
        question: 'Using the modern armor formula, a hero with 20 armor takes approximately what % of physical damage?',
        a: '55.9%',
        b: '50.0%',
        c: '44.1%',
        d: '25.0%'
    },
    {
        question: 'A hero has 10 armor. Approximately what is their effective physical EHP multiplier vs physical damage (relative to 0 armor)?',
        a: '1.38×',
        b: '1.25×',
        c: '1.60×',
        d: '2.00×'
    },
    {
        question: 'A hero has BAT = 1.7 and +100 attack speed bonus (200 total attack speed). Ignoring caps, the attack interval is:',
        a: '1.38×',
        b: '1.25×',
        c: '1.60×',
        d: '2.00×'
    },
    {
        question: 'You have two independent sources of Spell Amplification: 8% and 12%. Total Spell Amp is:',
        a: '18%',
        b: '21%',
        c: '20%',
        d: '29%'
    },
    {
        question: 'Your spell base damage is 400. You have +15% Spell Amp. Target has 25% magic resistance. Final damage is:',
        a: '460',
        b: '300',
        c: '345',
        d: '320'
    },
    {
        question: 'Using the previous scenario (final damage 345), if you have 20% spell lifesteal, how much do you heal?',
        a: '80',
        b: '60',
        c: '69',
        d: '45'
    },
    {
        question: 'Which statement about “HP Removal” is correct?\n',
        a: "It’s reduced by magic resistance like normal magical damage",
        b: 'It triggers spell lifesteal normally',
        c: 'It bypasses armor/magic resistance and doesn’t trigger lifesteal/spell lifesteal\n',
        d: "It’s always blocked by damage block effects"
    },
    {
        "question": "You want to keep the wave frozen just outside your tower range while still pressuring the enemy offlaner. Which micro-adjustment best preserves the freeze when you notice your allied melee creeps are surviving too long?",
        "a": "Add extra right-clicks to enemy creeps to 'finish the wave' faster",
        "b": "Nuke the enemy ranged creep immediately every wave",
        "c": "Shift damage away from the wave (stop incidental auto-attacks), prioritize denying your own creeps, and use brief aggro pulls to reposition creeps without accelerating the shove",
        "d": "Tank the entire wave under your tower so it resets"
    },
    {
        "question": "Your lane is stable, but the enemy support repeatedly threatens to contest every pull and turn it into double-farm. What is the most correct decision framework for whether to pull at all?",
        "a": "Always pull on cooldown because equilibrium is all that matters",
        "b": "Never pull if the enemy support is visible on the minimap",
        "c": "Pull only when your core’s 1v2 survivability is high AND you can prevent the enemy from claiming both lane creeps and the neutral camp (via contest, body position, or timing)",
        "d": "Pull only after minute 10 when catapults spawn"
    },
    {
        "question": "You want to manipulate the next two waves so you can rotate while your core stays safe. Which plan best describes a fundamentals-correct setup?",
        "a": "Hard shove the lane so the enemy tower kills everything",
        "b": "Ignore lane state and rotate when you feel like it",
        "c": "Create a controlled push that reaches the enemy tower (forcing last-hits under tower) while ensuring your core won’t be stranded on a rebound wave, then rotate during the window",
        "d": "Stand afk in trees until a fight happens"
    },
    {
        "question": "In a tight lane, the enemy is consistently hitting level breakpoints first. Which laning explanation best matches why this happens even if CS looks similar?",
        "a": "Levels are random within a lane",
        "b": "Only kills matter for XP early",
        "c": "They are consistently securing/denying high-XP creeps (especially ranged) and/or zoning you off XP radius at key moments",
        "d": "They are buying more small items so they gain passive XP"
    },
    {
        "question": "Your core is losing last hits because the tower is 'stealing' them when the wave enters tower range. Which lane-control correction addresses the root cause most directly?",
        "a": "Tell the core to only attack heroes",
        "b": "Buy more damage items instead of regen",
        "c": "Prevent the wave from entering tower by maintaining equilibrium (deny, aggro, selective pull) so last hits happen outside tower range",
        "d": "Let the tower clear the wave every time to 'reset' it"
    },
    {
        "question": "The enemy offlaner is using wave drag/creep pull tricks to break your freeze. What is the most lane-fundamentals-focused counterplay goal?",
        "a": "Chase the offlaner endlessly across the map",
        "b": "Ignore it because wave drag never matters",
        "c": "Prevent them from freely repositioning the wave by contesting the drag point, preserving your equilibrium tools (pull/unblock), and re-establishing a stable meeting point",
        "d": "Abandon lane permanently and farm jungle at level 2"
    },
    {
        "question": "You and your lane partner win trades but still lose the lane state because the wave keeps pushing out. Which diagnosis best fits fundamentals?",
        "a": "Winning trades automatically freezes the lane",
        "b": "Pushing out is always correct when you’re ahead",
        "c": "Your 'winning trades' are adding excess wave damage (creep hits/spell splash), causing repeated shoves that hand the enemy safer farm and reset options",
        "d": "Equilibrium doesn’t exist in Dota 2 anymore"
    },
    {
        "question": "You want to deny the enemy’s ability to reset equilibrium with their pull. Which action aligns most precisely with that objective (ignoring hero-specific spells)?",
        "a": "Place an observer ward behind your own tower",
        "b": "Stack your hard camp repeatedly",
        "c": "Body-block or ward/sentry their pull camp and/or be ready to contest the pull so they can’t convert it into a free equilibrium reset",
        "d": "Farm the nearest ancient camp instead"
    },
    {
        "question": "The lane is even, but you predict the next wave will become a double wave on your side, causing a shove. Which preventative sequence is most correct?",
        "a": "Auto-attack the wave more so it 'ends sooner'",
        "b": "Use every spell on cooldown to clear creeps",
        "c": "Cut incidental wave damage, prioritize denies (especially ranged), and use controlled aggro/pull decisions to thin your wave before it stacks into a shove",
        "d": "Ignore it because double waves always help your core"
    },
    {
        "question": "Your support wants to pull, but your core is in a matchup where being left alone for a few seconds is lethal. What is the most correct lane-first choice?",
        "a": "Pull anyway because supports must pull every minute",
        "b": "Tell the core to jungle at level 1",
        "c": "Delay/avoid the pull and instead stabilize the lane by trading, securing ranged creeps, and only pulling when the core can safely hold the lane",
        "d": "Teleport mid to force the enemy support to leave"
    },
    {
        "question": "The enemy keeps using frequent spells to win trades. Which purchase can be a high-skill laning adjustment because it converts their spell usage into immediate sustain and swing potential?",
        "a": "Quelling Blade",
        "b": "Smoke of Deceit",
        "c": "Magic Stick/Wand",
        "d": "Divine Rapier"
    },
    {
        "question": "You need to maintain a safe lane position while also keeping the enemy from freely zoning your core. What’s the most accurate description of the support’s 'lane triangle' priority?",
        "a": "Stand in fountain to reduce deaths",
        "b": "Only ward mid and never return",
        "c": "Balance three jobs: protect core’s CS/XP access, contest enemy pulls/vision, and manage equilibrium via denies/pulls without abandoning the lane at unsafe times",
        "d": "Only stack camps and ignore the creep wave"
    },
    {
        "question": "Your lane plan is to hit a level timing before committing to an all-in. What’s the most precise laning behavior that supports timing-based play?",
        "a": "Take random fights regardless of XP",
        "b": "Chase supports into fog for 30 seconds",
        "c": "Secure/deny key creeps and avoid deaths so XP progression is reliable, then convert the timing into pressure",
        "d": "Spend all gold on damage and skip regen"
    },
    {
        "question": "An enemy sentry is suspected to be blocking your pull camp, and your lane is drifting forward because you can’t reset it. What is the most correct fix that directly restores your equilibrium toolset?",
        "a": "Ward Roshan immediately",
        "b": "Ping your mid hero to gank",
        "c": "Use a sentry to deward/unblock the camp so pulls become available again for lane control",
        "d": "Buy a second courier"
    },
    {
        "question": "Your core asks why you sometimes stop hitting creeps even when you 'could' get extra damage in. What is the most accurate lane-fundamentals explanation?",
        "a": "Because last-hitting is bad early",
        "b": "Because creeps don’t matter after 0:00",
        "c": "Extra wave damage often causes unwanted shoves, which shifts equilibrium forward and increases gank/kill risk while reducing safe CS control",
        "d": "Because supports should never attack at all"
    },
    {
        "question": "You’re trying to force the enemy offlaner to miss XP even if they still get some CS. Which mechanism best explains how this is possible?",
        "a": "XP is only earned by the player with the last hit",
        "b": "XP is global across the map",
        "c": "By zoning them outside the XP radius during creep deaths at key times (especially ranged creep deaths), you can deny XP even without perfect CS denial",
        "d": "By buying more branches to reduce their XP gain"
    },
    {
        "question": "You want to create a rotation window without losing your lane entirely. What’s the most correct reason to avoid rotating on a rebound wave after your tower cleared creeps?",
        "a": "Because rotations never work",
        "b": "Because tower kills give you less gold",
        "c": "A rebound wave often pushes outward, leaving your core extended and vulnerable while you’re gone, and can hand the enemy control of equilibrium",
        "d": "Because rebound waves delete neutral camps"
    },
    {
        "question": "The enemy keeps contesting your attempts to stabilize with pulls. Which statement best captures the high-level risk of 'bad pulls'?",
        "a": "Bad pulls only lose you 5 gold",
        "b": "Bad pulls always win the lane anyway",
        "c": "Bad pulls can hand the enemy extra gold/XP (lane + neutrals), worsen equilibrium, and leave your core exposed to pressure or kills",
        "d": "Bad pulls make your tower invulnerable"
    },
    {
        "question": "Your lane is losing because you can’t approach creeps safely. What’s the most fundamentals-correct lane recovery priority (before any fancy moves)?",
        "a": "Buy only greedy items and hope",
        "b": "Ignore regen and stay low HP",
        "c": "Restore survivability and lane access (regen, positioning, creep aggro usage), reduce deaths, and re-establish an equilibrium you can stand near",
        "d": "Abandon lane instantly and never return"
    },
    {
        "question": "When playing for equilibrium, why is it sometimes correct to 'contest vision' rather than immediately contest heroes?",
        "a": "Vision has no impact on lane",
        "b": "Contesting heroes always comes first",
        "c": "Vision control affects pulls, gank angles, and whether you can safely hold a freeze—so winning the ward/sentry battle can win the lane state",
        "d": "Because wards increase your base damage"
    }
];
exports.default = extremeQuestions;
