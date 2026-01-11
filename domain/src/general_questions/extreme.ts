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
        question: 'Which statement about “HP Removal” is correct?',
        a: "It’s reduced by magic resistance like normal magical damage",
        b: 'It triggers spell lifesteal normally',
        c: 'It bypasses armor/magic resistance and doesn’t trigger lifesteal/spell lifesteal',
        d: "It’s always blocked by damage block effects"
    },
    {
        question: "You want to keep the wave frozen just outside your tower range while still pressuring the enemy offlaner. Which micro-adjustment best preserves the freeze when you notice your allied melee creeps are surviving too long?",
        "a": "Add extra right-clicks to enemy creeps to 'finish the wave' faster",
        "b": "Nuke the enemy ranged creep immediately every wave",
        "c": "Shift damage away from the wave (stop incidental auto-attacks), prioritize denying your own creeps, and use brief aggro pulls to reposition creeps without accelerating the shove",
        "d": "Tank the entire wave under your tower so it resets"
    },
    {
        question: "Your lane is stable, but the enemy support repeatedly threatens to contest every pull and turn it into double-farm. What is the most correct decision framework for whether to pull at all?",
        "a": "Always pull on cooldown because equilibrium is all that matters",
        "b": "Never pull if the enemy support is visible on the minimap",
        "c": "Pull only when your core’s 1v2 survivability is high AND you can prevent the enemy from claiming both lane creeps and the neutral camp (via contest, body position, or timing)",
        "d": "Pull only after minute 10 when catapults spawn"
    },
    {
        question: "You want to manipulate the next two waves so you can rotate while your core stays safe. Which plan best describes a fundamentals-correct setup?",
        "a": "Hard shove the lane so the enemy tower kills everything",
        "b": "Ignore lane state and rotate when you feel like it",
        "c": "Create a controlled push that reaches the enemy tower (forcing last-hits under tower) while ensuring your core won’t be stranded on a rebound wave, then rotate during the window",
        "d": "Stand afk in trees until a fight happens"
    },
    {
        question: "In a tight lane, the enemy is consistently hitting level breakpoints first. Which laning explanation best matches why this happens even if CS looks similar?",
        "a": "Levels are random within a lane",
        "b": "Only kills matter for XP early",
        "c": "They are consistently securing/denying high-XP creeps (especially ranged) and/or zoning you off XP radius at key moments",
        "d": "They are buying more small items so they gain passive XP"
    },
    {
        question: "Your core is losing last hits because the tower is 'stealing' them when the wave enters tower range. Which lane-control correction addresses the root cause most directly?",
        "a": "Tell the core to only attack heroes",
        "b": "Buy more damage items instead of regen",
        "c": "Prevent the wave from entering tower by maintaining equilibrium (deny, aggro, selective pull) so last hits happen outside tower range",
        "d": "Let the tower clear the wave every time to 'reset' it"
    },
    {
        question: "The enemy offlaner is using wave drag/creep pull tricks to break your freeze. What is the most lane-fundamentals-focused counterplay goal?",
        "a": "Chase the offlaner endlessly across the map",
        "b": "Ignore it because wave drag never matters",
        "c": "Prevent them from freely repositioning the wave by contesting the drag point, preserving your equilibrium tools (pull/unblock), and re-establishing a stable meeting point",
        "d": "Abandon lane permanently and farm jungle at level 2"
    },
    {
        question: "You and your lane partner win trades but still lose the lane state because the wave keeps pushing out. Which diagnosis best fits fundamentals?",
        "a": "Winning trades automatically freezes the lane",
        "b": "Pushing out is always correct when you’re ahead",
        "c": "Your 'winning trades' are adding excess wave damage (creep hits/spell splash), causing repeated shoves that hand the enemy safer farm and reset options",
        "d": "Equilibrium doesn’t exist in Dota 2 anymore"
    },
    {
        question: "You want to deny the enemy’s ability to reset equilibrium with their pull. Which action aligns most precisely with that objective (ignoring hero-specific spells)?",
        "a": "Place an observer ward behind your own tower",
        "b": "Stack your hard camp repeatedly",
        "c": "Body-block or ward/sentry their pull camp and/or be ready to contest the pull so they can’t convert it into a free equilibrium reset",
        "d": "Farm the nearest ancient camp instead"
    },
    {
        question: "The lane is even, but you predict the next wave will become a double wave on your side, causing a shove. Which preventative sequence is most correct?",
        "a": "Auto-attack the wave more so it 'ends sooner'",
        "b": "Use every spell on cooldown to clear creeps",
        "c": "Cut incidental wave damage, prioritize denies (especially ranged), and use controlled aggro/pull decisions to thin your wave before it stacks into a shove",
        "d": "Ignore it because double waves always help your core"
    },
    {
        question: "Your support wants to pull, but your core is in a matchup where being left alone for a few seconds is lethal. What is the most correct lane-first choice?",
        "a": "Pull anyway because supports must pull every minute",
        "b": "Tell the core to jungle at level 1",
        "c": "Delay/avoid the pull and instead stabilize the lane by trading, securing ranged creeps, and only pulling when the core can safely hold the lane",
        "d": "Teleport mid to force the enemy support to leave"
    },
    {
        question: "The enemy keeps using frequent spells to win trades. Which purchase can be a high-skill laning adjustment because it converts their spell usage into immediate sustain and swing potential?",
        "a": "Quelling Blade",
        "b": "Smoke of Deceit",
        "c": "Magic Stick/Wand",
        "d": "Divine Rapier"
    },
    {
        question: "You need to maintain a safe lane position while also keeping the enemy from freely zoning your core. What’s the most accurate description of the support’s 'lane triangle' priority?",
        "a": "Stand in fountain to reduce deaths",
        "b": "Only ward mid and never return",
        "c": "Balance three jobs: protect core’s CS/XP access, contest enemy pulls/vision, and manage equilibrium via denies/pulls without abandoning the lane at unsafe times",
        "d": "Only stack camps and ignore the creep wave"
    },
    {
        question: "Your lane plan is to hit a level timing before committing to an all-in. What’s the most precise laning behavior that supports timing-based play?",
        "a": "Take random fights regardless of XP",
        "b": "Chase supports into fog for 30 seconds",
        "c": "Secure/deny key creeps and avoid deaths so XP progression is reliable, then convert the timing into pressure",
        "d": "Spend all gold on damage and skip regen"
    },
    {
        question: "An enemy sentry is suspected to be blocking your pull camp, and your lane is drifting forward because you can’t reset it. What is the most correct fix that directly restores your equilibrium toolset?",
        "a": "Ward Roshan immediately",
        "b": "Ping your mid hero to gank",
        "c": "Use a sentry to deward/unblock the camp so pulls become available again for lane control",
        "d": "Buy a second courier"
    },
    {
        question: "Your core asks why you sometimes stop hitting creeps even when you 'could' get extra damage in. What is the most accurate lane-fundamentals explanation?",
        "a": "Because last-hitting is bad early",
        "b": "Because creeps don’t matter after 0:00",
        "c": "Extra wave damage often causes unwanted shoves, which shifts equilibrium forward and increases gank/kill risk while reducing safe CS control",
        "d": "Because supports should never attack at all"
    },
    {
        question: "You’re trying to force the enemy offlaner to miss XP even if they still get some CS. Which mechanism best explains how this is possible?",
        "a": "XP is only earned by the player with the last hit",
        "b": "XP is global across the map",
        "c": "By zoning them outside the XP radius during creep deaths at key times (especially ranged creep deaths), you can deny XP even without perfect CS denial",
        "d": "By buying more branches to reduce their XP gain"
    },
    {
        question: "You want to create a rotation window without losing your lane entirely. What’s the most correct reason to avoid rotating on a rebound wave after your tower cleared creeps?",
        "a": "Because rotations never work",
        "b": "Because tower kills give you less gold",
        "c": "A rebound wave often pushes outward, leaving your core extended and vulnerable while you’re gone, and can hand the enemy control of equilibrium",
        "d": "Because rebound waves delete neutral camps"
    },
    {
        question: "The enemy keeps contesting your attempts to stabilize with pulls. Which statement best captures the high-level risk of 'bad pulls'?",
        "a": "Bad pulls only lose you 5 gold",
        "b": "Bad pulls always win the lane anyway",
        "c": "Bad pulls can hand the enemy extra gold/XP (lane + neutrals), worsen equilibrium, and leave your core exposed to pressure or kills",
        "d": "Bad pulls make your tower invulnerable"
    },
    {
        question: "Your lane is losing because you can’t approach creeps safely. What’s the most fundamentals-correct lane recovery priority (before any fancy moves)?",
        "a": "Buy only greedy items and hope",
        "b": "Ignore regen and stay low HP",
        "c": "Restore survivability and lane access (regen, positioning, creep aggro usage), reduce deaths, and re-establish an equilibrium you can stand near",
        "d": "Abandon lane instantly and never return"
    },
    {
        question: "When playing for equilibrium, why is it sometimes correct to 'contest vision' rather than immediately contest heroes?",
        "a": "Vision has no impact on lane",
        "b": "Contesting heroes always comes first",
        "c": "Vision control affects pulls, gank angles, and whether you can safely hold a freeze—so winning the ward/sentry battle can win the lane state",
        "d": "Because wards increase your base damage"
    },
    {
        "question": "You’re a core deciding between finishing a big item and buying a smaller tempo component first. Which principle most accurately maximizes long-run farm efficiency when you’re under frequent map pressure?",
        "a": "Always rush the biggest item even if you die twice",
        "b": "Buy only defensive items regardless of game state",
        "c": "Prioritize the purchase that reduces future downtime (survivability or clear speed) so your next 5–10 minutes contain fewer resets and more uninterrupted farming loops",
        "d": "Hold all gold until you can buy everything at once"
    },
    {
        "question": "You notice your farming pattern constantly ends with you waiting on mana/HP before you can clear the next camp. What is the most correct efficiency diagnosis?",
        "a": "You need more last hits in lane, not jungle",
        "b": "Your hero is just bad at farming",
        "c": "Your limiting factor is resource uptime; adjust items, spell usage, or route so sustain/cooldowns align with each clear and reduce forced pauses",
        "d": "The solution is to fight every time you’re low"
    },
    {
        "question": "You are choosing between two farming routes: one is safer but slightly slower, the other is faster but risks a death if enemies are missing. Which option best represents high-level economy optimization?",
        "a": "Always choose the faster route because GPM is all that matters",
        "b": "Always choose the safest route even if it halves your farm",
        "c": "Choose the route that maximizes expected net worth over time by factoring death risk (lost time + gold swing) versus marginal farm speed",
        "d": "Randomly alternate routes to be unpredictable"
    },
    {
        "question": "You’re farming efficiently but your team keeps forcing skirmishes. Which decision best protects your economy without abandoning the game?",
        "a": "TP to every fight no matter what",
        "b": "Mute everyone and AFK jungle",
        "c": "Join only when your timing converts into a high-probability objective/swing, otherwise communicate and keep your farming loop tight to hit the key item timing",
        "d": "Sell items to buy more wards"
    },
    {
        "question": "Your hero clears waves quickly, but your net worth is behind because you often arrive late to farmable areas. What’s the most accurate efficiency issue?",
        "a": "You need to buy more damage items immediately",
        "b": "Your last-hitting mechanics are the only factor",
        "c": "Your pathing/transition time is too high; optimize map movement so travel overlaps with wave spawn timings and camp availability",
        "d": "The enemy is cheating"
    },
    {
        "question": "As a core, you keep dying with 1800+ unspent gold while farming. From an economy perspective, what is the most correct adjustment?",
        "a": "Never buy items until you have buyback",
        "b": "Keep saving to avoid wasting gold on small items",
        "c": "Spend earlier on components that reduce death probability or speed clears; dying with banked gold is a massive efficiency leak",
        "d": "Only buy items after 40 minutes"
    },
    {
        "question": "You’re deciding whether to show on a lane wave for guaranteed gold or stay hidden farming jungle. Which advanced economy concept best frames this?",
        "a": "Always show because lanes are worth more",
        "b": "Always hide because lanes are dangerous",
        "c": "Balance guaranteed income against information cost: showing can reveal your location and collapse your safe farm zones if enemies convert that info into a gank",
        "d": "Ignore minimap information completely"
    },
    {
        "question": "Your farming loop is efficient, but you frequently miss catapult/pressure windows that could convert farm into towers. What’s the most accurate economy explanation?",
        "a": "Towers don’t affect economy",
        "b": "Only kills create gold advantage",
        "c": "Economy is not just raw GPM—objective conversion increases map control, which increases future safe farm and team net worth",
        "d": "Objectives only matter in the last 5 minutes"
    },
    {
        "question": "You can choose to clear a neutral camp or a lane wave right now, and both are safe. Which principle most often maximizes farm efficiency over the next minute?",
        "a": "Always take neutrals first because they’re hidden",
        "b": "Always take lane waves first because they’re bigger",
        "c": "Take the option that prevents waste: prioritize the resource that will disappear or be lost to a tower/teammate soon (often lane waves), then fit camps in between",
        "d": "Stand still until your team pings you"
    },
    {
        "question": "Your team has strong wave clear, and multiple cores are competing for the same triangle/jungle. What’s the highest-level economy fix?",
        "a": "Everyone farms the same area so you can protect each other",
        "b": "Supports take all the farm to balance net worth",
        "c": "Deconflict farm by assigning zones/patterns and converting extra wave clear into pushed lanes so your team expands safe farm instead of cannibalizing it",
        "d": "Stop farming entirely and only smoke gank"
    },
    {
        "question": "You’re farming near a contested area and want to maintain maximum uptime. Which economy-oriented action best reduces your average downtime without committing to a fight?",
        "a": "Chase enemies into fog to 'test' them",
        "b": "TP base every time you take damage",
        "c": "Pre-position to exits, keep resources ready (TP, regen, cooldowns), and farm in a pattern that allows immediate disengage so you don’t lose multiple minutes to a death/reset",
        "d": "Farm the same camp repeatedly even if it’s slow"
    },
    {
        "question": "You just completed a major item timing. From a strict economy perspective, what’s the best use of that timing if the enemy can’t match it?",
        "a": "Keep farming the same jungle route forever",
        "b": "Buyback immediately to flex",
        "c": "Convert the timing into objectives or map control (tower/Roshan/vision) to increase future safe income for your team",
        "d": "Drop the item on the ground to bait enemies"
    },
    {
        "question": "Your GPM is high but your impact is low because your farm isn't translating into winning. What’s the most accurate economy-focused critique?",
        "a": "High GPM always wins games automatically",
        "b": "Impact is unrelated to items",
        "c": "Your farm is not being converted into advantage windows—items must be used to secure map objectives/control, otherwise the gold lead doesn’t compound",
        "d": "You should stop last hitting to have more impact"
    },
    {
        "question": "You repeatedly clear a lane wave at the same time as your teammate, leaving camps untouched. Which concept explains why this is inefficient?",
        "a": "Camps give no gold",
        "b": "Lane waves never matter",
        "c": "It’s farm overlap: two heroes consuming the same gold source reduces total team income and can delay multiple item timings",
        "d": "Overlapping farm increases neutral item drops"
    },
    {
        "question": "You’re considering a risky ancient stack clear that will take time and resources versus a steady lane+small camp loop. What’s the most correct economy comparison?",
        "a": "Always clear the biggest camp regardless of risk",
        "b": "Never clear ancients before 60 minutes",
        "c": "Compare expected net gain: clear time + resource cost + death risk versus consistent loop income; the best choice is the highest expected value per minute",
        "d": "Choose whichever gives more 'big numbers' on one minute of GPM"
    },
    {
        "question": "You keep missing creep waves because you are farming deep jungle when waves meet towers. What is the most correct economy adjustment?",
        "a": "Ignore lane waves; only jungle matters",
        "b": "Buy more wards as a carry",
        "c": "Sync your route to lane wave timings so you collect waves before towers/teammates do, then fill the travel gaps with camps",
        "d": "Sit in base until waves are closer"
    },
    {
        "question": "You have buyback available but it would delay your next big item by several minutes. Which economy principle best guides whether to hold buyback?",
        "a": "Always keep buyback no matter what",
        "b": "Never keep buyback because items are more fun",
        "c": "Hold buyback when a single death could lose a major objective/game state (Rosh/high ground), otherwise invest in timing power that prevents those deaths in the first place",
        "d": "Buyback is only for supports"
    },
    {
        "question": "You’re farming as a core with strong escape, and enemies are missing. Which pattern best maximizes income while minimizing catastrophic loss?",
        "a": "Farm the enemy base area because it has the best camps",
        "b": "Show on every wave to prove confidence",
        "c": "Farm the most aggressive lane/jungle you can safely exit from, using information (vision/missing heroes) to throttle risk so deaths are rare and uptime stays high",
        "d": "Stop farming whenever enemies are missing"
    },
    {
        "question": "Your item build gives huge damage but you’re still slower at farming than expected. What’s the most correct hidden economy factor?",
        "a": "Damage is the only farming stat",
        "b": "More kills always equals more farm speed",
        "c": "Clear speed includes movement time, mana sustainability, and cooldown cadence; if those don’t align, raw damage won’t fix downtime",
        "d": "Farming speed is predetermined by MMR"
    },
    {
        "question": "Your team just won a fight. From a compounding economy viewpoint, what's the most correct next action?",
        "a": "Return to jungle instantly because waves are dangerous",
        "b": "Chase supports for 30 seconds for style points",
        "c": "Take an objective or steal safe resources (tower, Roshan, enemy camps/vision) to convert the win into map control and future income",
        "d": "Split up randomly and farm your own triangle"
    },
    {
        "question": "How does understanding neutral camp spawn boxes enable advanced blocking techniques?",
        "a": "Spawn boxes don't affect blocking",
        "b": "Blocking is only done with wards",
        "c": "Knowing exact spawn box boundaries allows hero body blocking, ability placement blocking, and ward optimization to deny enemy resources",
        "d": "All blocking techniques are identical"
    },
    {
        "question": "What is 'implicit vision' and how do high-level players use it?",
        "a": "Implicit vision doesn't exist",
        "b": "It means having wards everywhere",
        "c": "Inferring enemy positions from creep movements, missing CS, ability sounds, and map pressure even without direct vision",
        "d": "Guessing randomly"
    },
    {
        "question": "How can tracking enemy courier movements reveal strategic information?",
        "a": "Couriers provide no strategic information",
        "b": "Courier tracking is impossible",
        "c": "Courier paths indicate item deliveries, ward placements, and which areas cores are farming or planning to pressure",
        "d": "Couriers move randomly"
    },
    {
        "question": "What advanced technique involves intentionally showing on the map to manipulate enemy positioning?",
        "a": "Showing on the map is always bad",
        "b": "Invisibility is always better",
        "c": "Strategic presence faking where you show in one area to draw rotations while your team acts elsewhere",
        "d": "Map presence has no psychological impact"
    },
    {
        "question": "How does 'vision pressure' differ from actual vision control?",
        "a": "They are identical concepts",
        "b": "Vision pressure doesn't exist",
        "c": "Creating the threat of vision through positioning and dewarding patterns, making enemies play scared even when vision is limited",
        "d": "Only actual wards provide any value"
    },
    {
        "question": "What is 'dead zone' vision and when is it most valuable?",
        "a": "Dead zones should never be warded",
        "b": "All vision spots are equally valuable",
        "c": "Placing vision in areas between lane and jungle to catch rotations and smokes, most valuable when contesting map control",
        "d": "Dead zone vision only works at night"
    },
    {
        "question": "How can you use creep aggro radius mechanics to farm dangerously contested waves?",
        "a": "Aggro radius doesn't help farming",
        "b": "You can't farm contested waves safely",
        "c": "Pulling creeps toward you from outside enemy vision range to secure CS without fully showing position",
        "d": "Creep aggro is random and uncontrollable"
    },
    {
        "question": "What is 'wave timing manipulation' for macro strategic advantage?",
        "a": "Wave timing can't be manipulated",
        "b": "All waves spawn simultaneously always",
        "c": "Engineering when waves crash into towers to create pressure or farming opportunities synchronized with team actions",
        "d": "Wave timing is purely random"
    },
    {
        "question": "How does 'camp efficiency routing' optimize high-level carry farming?",
        "a": "Camp routing doesn't matter",
        "b": "Farm camps in random order",
        "c": "Pathing between camps and lanes to minimize travel time, hit spawn timings, and maintain constant action for maximum GPM",
        "d": "Always farm the same route"
    },
    {
        "question": "What is 'deficit spending' in terms of buyback economy management?",
        "a": "Deficit spending doesn't exist in Dota",
        "b": "Never spend gold you don't have",
        "c": "Spending gold below buyback threshold when you can survive or when having the item immediately is worth the risk",
        "d": "Always maintain full buyback regardless of situation"
    },
    {
        "question": "How do you exploit 'power spike asymmetry' in macro play?",
        "a": "Power spikes don't create asymmetry",
        "b": "All heroes scale linearly",
        "c": "Identifying when your team is relatively stronger and forcing objectives before enemy power spikes come online",
        "d": "Play the same at all stages of the game"
    },
    {
        "question": "What is 'lane assignment fluidity' in professional play?",
        "a": "Never change lane assignments",
        "b": "Random lane swapping",
        "c": "Dynamically reassigning cores to lanes every few minutes based on enemy rotations, matchups, and objective pressure",
        "d": "Lane assignments are decided in draft only"
    },
    {
        "question": "How does 'ancients timing' factor into high-level farm optimization?",
        "a": "Ancient camps are no different from other camps",
        "b": "Ancients should be ignored",
        "c": "Timing ancient stacks for cores who can clear them efficiently provides massive gold swings at key timing windows",
        "d": "Ancients give the same gold as small camps"
    },
    {
        "question": "What is 'creep wave management' for setting up high ground pushes?",
        "a": "Push all waves simultaneously always",
        "b": "Never push waves before high ground",
        "c": "Coordinating multiple mega-waves or catapults across lanes to divide enemy attention and maximize push success",
        "d": "Wave management doesn't affect high ground"
    },
    {
        "question": "How do you calculate 'fight skew' probability to make objective calls?",
        "a": "Fight outcomes are purely luck-based",
        "b": "Never calculate probabilities",
        "c": "Assessing item/level/ability advantages, positioning, and execution to estimate win probability before committing to objectives",
        "d": "All fights are 50/50"
    },
    {
        "question": "What is 'ability sequencing optimization' in high-execution teamfights?",
        "a": "Use abilities randomly",
        "b": "Always use the same ability order",
        "c": "Ordering abilities to maximize impact by considering cast times, interrupt potential, and setup for teammates' combos",
        "d": "Ability order doesn't affect fight outcomes"
    },
    {
        "question": "How does 'positional zoning threat' work without committing abilities?",
        "a": "You must use abilities to zone",
        "b": "Positioning has no threat value",
        "c": "Standing in range to use key abilities forces enemies to respect the threat, controlling space without expending cooldowns",
        "d": "Zoning only works after abilities are used"
    },
    {
        "question": "What is 'stagger initiation' and when is it superior to coordinated initiation?",
        "a": "Stagger initiation is always inferior",
        "b": "All initiations should be simultaneous",
        "c": "Sequential initiations that bait out saves or defensive abilities before committing full team resources",
        "d": "Stagger initiation means arriving late to fights"
    },
    {
        "question": "How do you execute 'cooldown cycle management' in extended high ground defenses?",
        "a": "Cooldown cycling doesn't exist",
        "b": "Use all abilities immediately always",
        "c": "Rotating which heroes engage each wave to maintain defensive cooldown availability while waveclear rotates",
        "d": "Defense doesn't require cooldown management"
    },
    {
        "question": "What is 'focus fire discipline' and why is it mechanically challenging?",
        "a": "Hitting any target is equally good",
        "b": "Focus fire means ignoring all other targets",
        "c": "Prioritizing optimal targets while mechanically executing on them despite visual chaos and multiple enemy threats",
        "d": "Focus fire only matters in 1v1 scenarios"
    },
    {
        "question": "How does 'disable chain optimization' maximize lockdown duration?",
        "a": "Use all disables simultaneously for burst",
        "b": "Disables don't chain effectively",
        "c": "Timing successive disables to minimize overlap and maximize total duration before dispels or BKB activation",
        "d": "Disable order is irrelevant"
    },
    {
        "question": "What is 'backline access routing' in teamfight execution?",
        "a": "Always attack from the front",
        "b": "Ignore enemy backline entirely",
        "c": "Pathing through terrain, fog, or vision gaps to reach priority targets while avoiding frontline peels",
        "d": "Routing doesn't matter in teamfights"
    },
    {
        "question": "How do you exploit 'animation cancel windows' for optimized trading?",
        "a": "Animation canceling provides no advantage",
        "b": "Never cancel animations",
        "c": "Canceling backswing animations to increase attack frequency, orb-walk, or dodge abilities while trading",
        "d": "Animations are uncancelable"
    },
    {
        "question": "What is 'pick priority optimization' in draft phase?",
        "a": "Pick order doesn't matter strategically",
        "b": "Always pick your best hero first",
        "c": "Balancing revealing your strategy, getting priority picks, and denying enemy counters based on pick position analysis",
        "d": "Random pick order is optimal"
    },
    {
        "question": "How does 'meta-draft awareness' influence ban allocation?",
        "a": "Meta doesn't affect individual games",
        "b": "Always ban the same heroes",
        "c": "Targeting overperforming meta heroes, enemy comfort picks, and synergies while protecting your strategy",
        "d": "Ban the newest heroes only"
    },
    {
        "question": "What is 'role flex deception' in high-level drafting?",
        "a": "Role deception is unsportsmanlike",
        "b": "Always show your lanes in draft",
        "c": "Picking heroes that can play 2-3 roles to mask your lanes until enemy draft is locked, limiting counter-picks",
        "d": "Flexibility in draft shows weakness"
    },
    {
        "question": "How do you construct 'insurance picks' to protect your win condition?",
        "a": "Win conditions need no protection",
        "b": "Only pick heroes for your win condition",
        "c": "Selecting complementary heroes that can execute if primary win condition is countered or neutralized",
        "d": "Insurance picks waste draft slots"
    },
    {
        "question": "What is 'damage type balance' in draft construction?",
        "a": "Pure physical or magic is always better",
        "b": "Damage types don't need balancing",
        "c": "Ensuring a mix of physical, magical, and pure damage to prevent single defensive items from countering entire team",
        "d": "All damage types are identical"
    },
    {
        "question": "How does 'draft timing curve' analysis predict game trajectory?",
        "a": "Game trajectory is unpredictable",
        "b": "All drafts scale identically",
        "c": "Mapping when each team is strongest to identify critical timing windows where specific teams must act or defend",
        "d": "Timing curves don't exist"
    },
    {
        "question": "What is 'tempo generation' versus 'tempo abuse' in draft matchups?",
        "a": "Tempo is meaningless in Dota",
        "b": "All heroes have identical tempo",
        "c": "Some heroes create early pressure while others capitalize on it; drafts must understand which role they fill",
        "d": "Tempo only matters in Hearthstone"
    },
    {
        "question": "What is 'XP timing communication' and why is it critical for mid players?",
        "a": "XP timings don't need communication",
        "b": "Mid players shouldn't communicate",
        "c": "Announcing key level advantages (level 6 first, talent timings) enables team to capitalize on power spikes for ganks or fights",
        "d": "XP doesn't create power spikes"
    },
    {
        "question": "How does 'farm priority declaration' prevent inefficient resource overlap?",
        "a": "Farm priority causes team conflict",
        "b": "Everyone should take all farm they see",
        "c": "Communicating who takes which map sections prevents cores farming the same areas and maximizes total team gold",
        "d": "Farm priority doesn't affect efficiency"
    },
    {
        "question": "What is 'window communication' for coordinating aggressive plays?",
        "a": "Windows don't need communication",
        "b": "Just ping and hope",
        "c": "Announcing exact cooldowns, item timings, or enemy absences to synchronize team aggression in narrow opportunity windows",
        "d": "Communication slows down plays"
    },
    {
        "question": "How does 'negative information callout' improve map awareness?",
        "a": "Only call out positive information",
        "b": "Negative information is useless",
        "c": "Announcing where enemies aren't seen creates awareness of potential danger zones and smoke timings",
        "d": "Only direct vision matters"
    },
    {
        "question": "What is 'smoke timing coordination' at the highest level?",
        "a": "Buy smoke and go randomly",
        "b": "Smokes don't need coordination",
        "c": "Synchronizing smoke usage with power spikes, ward timings, and enemy farming patterns to maximize gank success",
        "d": "Smoke whenever it's off cooldown"
    },
    {
        "question": "How should teams communicate 'fight commitment threshold' before engagements?",
        "a": "Fight commitment doesn't need discussion",
        "b": "Always full commit regardless",
        "c": "Pre-defining conditions for committing (who gets initiated on, how many, ability cooldowns) prevents miscommunication mid-fight",
        "d": "Make decisions individually during fights"
    },
    {
        "question": "What is 'voice discipline' in high-pressure tournament moments?",
        "a": "More talking is always better",
        "b": "Silence is optimal during fights",
        "c": "Limiting comms to essential callouts to prevent clutter while maintaining critical information flow under stress",
        "d": "Voice discipline doesn't affect performance"
    },
    {
        "question": "How does 'preparation fatigue management' work in tournament settings?",
        "a": "Fatigue doesn't affect pro players",
        "b": "Practice as much as possible without breaks",
        "c": "Balancing intense preparation with adequate rest to maintain peak performance across long tournaments",
        "d": "Preparation doesn't cause fatigue"
    },
    {
        "question": "What is 'pressure inoculation' in competitive mental training?",
        "a": "Pressure inoculation isn't real",
        "b": "Avoid pressure situations in practice",
        "c": "Deliberately practicing under high-pressure simulations to build resilience and performance under tournament stress",
        "d": "Only natural talent handles pressure"
    },
    {
        "question": "How do elite players maintain 'decision-making quality' when fatigued?",
        "a": "Fatigue doesn't affect decisions",
        "b": "Decision quality always deteriorates with fatigue",
        "c": "Relying on practiced decision frameworks and processes rather than pure cognitive effort to maintain consistency",
        "d": "Elite players never get fatigued"
    },
    {
        "question": "What is 'narrative resistance' in competitive mindset?",
        "a": "Game narratives don't affect players",
        "b": "Always accept the match narrative",
        "c": "Resisting mental storylines like 'we always lose this matchup' to play each game independently based on actual game state",
        "d": "Narratives are always accurate"
    },
    {
        "question": "How does 'emotional regulation' differ from 'emotional suppression' in pro play?",
        "a": "They are identical approaches",
        "b": "Emotions should be completely suppressed",
        "c": "Regulation acknowledges emotions while controlling their expression and impact on decisions; suppression ignores them until they explode",
        "d": "Neither approach is useful"
    },
    {
        "question": "What is 'confidence calibration' and why is it important?",
        "a": "Confidence should be maximized always",
        "b": "Confidence doesn't matter",
        "c": "Maintaining realistic confidence that enables risk-taking without overextending, adjusting based on actual performance trends",
        "d": "Confidence should be minimized to avoid ego"
    },
    {
        "question": "How do you implement 'real-time adaptation' to unexpected draft or meta shifts?",
        "a": "Never adapt during tournaments",
        "b": "Stick to prepared strategies only",
        "c": "Rapidly analyzing new patterns, discussing adjustments between games, and testing adaptations in immediate practice",
        "d": "Adaptation isn't possible in real-time"
    },
    {
        "question": "What is 'enemy tendency exploitation' at the professional level?",
        "a": "Professional players have no tendencies",
        "b": "Tendencies can't be identified",
        "c": "Identifying opponent habits from replays (ward spots, rotation patterns, item preferences) and exploiting them strategically",
        "d": "Only mechanical skill matters"
    },
    {
        "question": "How does 'itemization adaptation sequencing' work in dynamic games?",
        "a": "Plan all 6 items before the game starts",
        "b": "Build items randomly as you get gold",
        "c": "Continuously reassessing next item based on evolving enemy builds, game state, and team needs each time you have gold",
        "d": "Adaptation is unnecessary"
    },
    {
        "question": "What is 'map state reading' for predicting enemy movements without vision?",
        "a": "Prediction without vision is impossible",
        "b": "Map state provides no predictive value",
        "c": "Synthesizing lane states, missing heroes, objective timings, and farm patterns to infer likely enemy positions and intentions",
        "d": "Only direct vision allows predictions"
    },
    {
        "question": "How do you execute 'playstyle morphing' within a single game?",
        "a": "Playstyle must remain constant",
        "b": "Morphing playstyle shows weakness",
        "c": "Shifting between aggressive, defensive, or split approaches dynamically based on item timings and enemy positioning",
        "d": "Players can only execute one playstyle"
    },
    {
        "question": "What is 'draft counter-adaptation' in a BO5 series?",
        "a": "Use the same draft strategy all series",
        "b": "Draft randomly each game",
        "c": "Predicting how the opponent will adapt to your previous games and pre-adapting your draft to counter their adaptation",
        "d": "Counter-adaptation is impossible"
    },
    {
        "question": "How does 'resource generation compounding' influence late-game decision trees?",
        "a": "Resource generation is linear",
        "b": "Late-game decisions don't involve resources",
        "c": "Each secured objective generates farm/map control that compounds into larger advantages, making objective prioritization critical",
        "d": "Compounding only matters in economy games"
    },
    {
        "question": "What is 'micro-adjustment execution' in high-level mechanical play?",
        "a": "Macro play is all that matters",
        "b": "Micro adjustments have no impact",
        "c": "Constant tiny positioning adjustments, camera movement, and input optimization that create meaningful edges over long games",
        "d": "Micro adjustments are only for micro heroes"
    }

]

export default extremeQuestions;