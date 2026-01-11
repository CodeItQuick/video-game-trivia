const hardQuestions = [
    {
        question: 'A “basic dispel” will not remove which of these effects?',
        a: 'A silence (e.g., Orchid)',
        b: 'A slow (e.g., Diffusal slow)',
        c: 'A stun (e.g., Magic Missile)',
        d: 'A root (e.g., Rod of Atos)'
    },
    {
        question: 'An enemy is already channeling a Town Portal Scroll. Which of these will reliably cancel it?',
        a: 'A movement slow',
        b: "A silence",
        c: 'A stun',
        d: 'A root'
    },
    {
        question: 'Which item passive typically does not work on illusions?',
        a: 'Bonus attributes (e.g., from Skadi)',
        b: 'Bonus attack speed (e.g., from Butterfly)',
        c: 'Critical Strike (e.g., from Daedalus)',
        d: 'Bonus armor (e.g., from Assault Cuirass aura)'
    },
    {
        question: 'How do multiple independent sources of evasion generally combine?',
        a: 'They add together (simple addition)',
        b: 'Only the highest evasion counts',
        c: 'Multiplicatively (chance-to-hit is multiplied; evasion doesn’t just add)',
        d: 'They alternate randomly between sources'
    },
    {
        question: 'How do most armor bonuses/reductions (from multiple sources) stack in Dota 2?',
        a: 'Only the strongest one applies',
        b: 'Multiplicatively',
        c: 'Additively (they sum together as one net armor change)',
        d: 'They don’t stack at all'
    },
    {
        question: 'Which damage type is reduced by armor?',
        a: 'Magical',
        b: 'Pure',
        c: 'Physical',
        d: 'HP Removal'
    },
    {
        question: 'How do multiple sources of magic resistance generally stack?',
        a: 'Additively',
        b: 'Only the highest applies',
        c: 'Multiplicatively',
        d: 'They don’t stack'
    },
    {
        question: 'How do most armor bonuses/reductions stack?',
        a: 'Multiplicatively',
        b: 'Only the strongest applies',
        c: 'Additively',
        d: 'Randomly'
    },
    {
        question: 'How do independent sources of evasion generally combine?',
        a: 'Additively',
        b: 'Only the highest applies',
        c: 'Multiplicatively (chance-to-hit is multiplied)',
        d: 'They cancel each other out'
    },
    {
        question: 'Which effect lets attacks ignore evasion?',
        a: 'Spell immunity',
        b: 'True Sight',
        c: 'True Strike',
        d: 'Cleave'
    },
    {
        question: 'What does True Sight actually do?',
        a: 'Reveals units through Fog of War',
        b: 'Reveals only Observer Wards',
        c: 'Reveals invisible units and wards in an area',
        d: 'Reveals Roshan’s exact HP globally'
    },
    {
        question: 'What is the main reason teams use Smoke of Deceit?',
        a: 'To become permanently invisible',
        b: 'To increase gold income',
        c: 'To move unseen by enemy wards and set up plays',
        d: 'To disable enemy towers'
    },
    {
        question: 'Which statement about “HP Removal” is correct?',
        a: 'It’s reduced by magic resistance',
        b: 'It triggers spell lifesteal normally',
        c: 'It bypasses armor/magic resistance and doesn’t trigger lifesteal/spell lifesteal',
        d: 'It’s always blocked by damage block'
    },
    {
        question: 'Which action is required to damage the enemy Ancient?',
        a: 'Destroy any Tier 2 tower',
        b: 'Destroy any Barracks',
        c: 'Destroy both Tier 4 towers',
        d: 'Kill Roshan twice'
    },
    {
        question: 'What does “stacking” a neutral camp mean?',
        a: 'Killing it with a spell',
        b: 'Pulling lane creeps into it',
        c: 'Timing a pull so a new camp spawns, creating extra neutrals',
        d: 'Warding it so it spawns faster'
    },
    {
        question: 'Which is the most consistent way to reveal an invisible hero without True Sight?',
        a: 'Observer Ward',
        b: 'Smoke of Deceit',
        c: 'Dust of Appearance',
        d: 'Clarity'
    },
    {
        question: 'Which statement about spell immunity is generally true?',
        a: 'It makes you immune to all physical damage',
        b: 'It prevents you from attacking',
        c: 'Physical right-click attacks still deal damage normally',
        d: 'It removes all cooldowns on cast'
    },
    {
        question: 'Which of these most directly prevents an enemy from blinking with Blink Dagger?',
        a: 'Silence',
        b: 'Root',
        c: 'Taking damage from an enemy source',
        d: 'Having low mana'
    },
    {
        question: 'Which is the most common reason a neutral camp fails to spawn?',
        a: 'It was stacked too many times',
        b: 'A hero is nearby',
        c: 'The camp is blocked by a unit/ward inside the spawn box',
        d: 'It’s nighttime'
    },
    {
        question: 'What’s the key reward that makes Roshan fights so game-deciding?',
        a: 'A guaranteed Divine Rapier',
        b: 'Permanent lane creep upgrades',
        c: 'Aegis of the Immortal (and other major drops later)',
        d: 'Instant tower destruction'
    },
    {
        "question": "You want to pull the lane back without giving the enemy an easy contest. Which option best describes the safest laning-first approach?",
        "a": "Auto-attack your own wave to speed up the next one",
        "b": "Nuke the entire enemy wave so it reaches your tower faster",
        "c": "Use creep aggro/denies to reduce your wave’s damage output and subtly drag the meeting point back",
        "d": "Tank the creep wave under the enemy tower to reset it"
    },
    {
        "question": "Your lane is stable near your tower, but your wave is about to become a double wave. What’s the most accurate laning-fundamental concern?",
        "a": "Double waves always freeze perfectly",
        "b": "Double waves make it easier to last-hit under your tower",
        "c": "Double waves usually cause a fast shove that breaks equilibrium and invites enemy pulls/rotations",
        "d": "Double waves prevent the enemy from getting XP"
    },
    {
        "question": "As a support, you suspect your pull camp is blocked. What’s the highest-value lane action to confirm and fix it without wasting too much tempo?",
        "a": "Ward the enemy triangle immediately",
        "b": "Use your courier to check every camp",
        "c": "Place a sentry to deward/unblock so your pull option remains available for equilibrium control",
        "d": "Ignore it and only roam mid"
    },
    {
        "question": "You’re trying to keep the wave just outside your tower range. Which mistake most commonly ruins this lane setup?",
        "a": "Not buying boots first",
        "b": "Only hitting heroes and never creeps",
        "c": "Over-hitting the wave (auto-attacks/spells) so your creeps push and the meeting point drifts forward",
        "d": "Standing on high ground too often"
    },
    {
        "question": "Why is it often correct to prioritize ranged-creep control (secure/deny) over extra harass in a tight lane?",
        "a": "Ranged creeps are immune to denies",
        "b": "Harass never matters in lane",
        "c": "Ranged creep XP matters a lot and its survival can change how the wave pushes and who hits level timings first",
        "d": "Ranged creeps drop neutral items"
    },
    {
        "question": "Enemy support keeps threatening to contest your pull. Which statement best matches good pull fundamentals?",
        "a": "Always pull no matter what, even if you lose the camp and lane creeps",
        "b": "Never pull if the enemy is alive",
        "c": "Pull only when your core is safe (can’t be easily killed/zoned) and you can prevent the enemy from farming both neutrals and lane creeps",
        "d": "Pulling is only for mid lane"
    },
    {
        "question": "You want to trade aggressively, but you’re taking a lot of creep damage. Which laning-fundamental adjustment is most correct?",
        "a": "Stand still inside the enemy wave to assert dominance",
        "b": "Ignore creep damage because it’s negligible",
        "c": "Trade around creep advantage and use aggro management so enemy creeps aren’t hitting you during the exchange",
        "d": "Only trade when your tower is hitting you"
    },
    {
        "question": "Your core is weak early and needs the lane to stay near your tower. Which support behavior most directly supports that goal?",
        "a": "Constantly shove the wave so you can hit the enemy tower",
        "b": "Leave lane to farm jungle camps",
        "c": "Limit wave damage, secure/deny key creeps, and use pulls selectively to prevent the lane from drifting forward",
        "d": "Buy only damage items and never regen"
    },
    {
        "question": "You pulled and now the enemy is trying to farm both your lane creeps and the neutral camp. What laning concept explains why this is bad?",
        "a": "It gives you bonus armor",
        "b": "It reduces your XP gain to zero permanently",
        "c": "It’s a pull contest outcome where the enemy gets extra gold/XP while your core may be left vulnerable and the lane state worsens",
        "d": "It causes Roshan to respawn"
    },
    {
        "question": "Your lane is pushing because your creeps are healthier and you have more units. What’s the most correct lane-control idea to prevent runaway shove?",
        "a": "Hit the enemy creeps even more to finish them faster",
        "b": "Ignore denies entirely",
        "c": "Reduce your wave size via denies and avoid unnecessary extra damage so the wave doesn’t snowball forward",
        "d": "Stand in fountain until the wave resets"
    },
    {
        "question": "When deciding whether to pull, which factor is most important from a laning-fundamentals perspective?",
        "a": "Your hero’s cosmetic set",
        "b": "Whether you already used a taunt",
        "c": "Whether your core can be punished 1v2 (killed or zoned off the wave) while you’re gone",
        "d": "Whether mid lane is winning"
    },
    {
        "question": "You want to ‘fix’ a lane that’s stuck too close to the enemy tower. Which method aligns best with fundamentals without overcommitting?",
        "a": "Dive the tower at level 1",
        "b": "Spam spells on the wave every time",
        "c": "Use controlled actions (aggro, denies, selective pull) to shift the meeting point back rather than blindly shoving",
        "d": "Abandon lane permanently"
    },
    {
        "question": "Enemy keeps dewarding your pull camp and controlling equilibrium. What’s a fundamentals-based response that targets lane control directly?",
        "a": "Buy a Rapier to scare them",
        "b": "Stop placing vision forever",
        "c": "Invest in sentries/positioning to keep your pull camp usable so you can contest equilibrium and deny free resets",
        "d": "Only farm ancient camps"
    },
    {
        "question": "Your lane plan is to pressure the enemy offlaner without pushing the wave. Which choice best fits that plan?",
        "a": "Auto-attack creeps between every hero hit",
        "b": "Use AoE nukes on the full wave constantly",
        "c": "Trade using right-click/spells on heroes while minimizing creep damage to the wave and using aggro to keep creeps off you",
        "d": "Stand under the enemy tower and tank creeps"
    },
    {
        "question": "You see your wave is about to meet inside your tower range. What’s the main problem with that lane state?",
        "a": "It makes last-hitting impossible forever",
        "b": "It gives you free neutral items",
        "c": "Tower can ‘steal’ last hits and the wave may bounce/push out afterward, weakening long-term equilibrium",
        "d": "It disables denies"
    },
    {
        "question": "Your core is trying to hit a fast level timing, and the enemy is contesting XP hard. Which laning-fundamental priority best supports your core’s timing?",
        "a": "Chasing the enemy support around trees nonstop",
        "b": "Ignoring the creep wave entirely",
        "c": "Securing/denying key creeps and keeping the wave in a safe spot so your core reliably gains XP without dying",
        "d": "Stacking only the hardest camp on the map every minute"
    },
    {
        "question": "In a tough lane, what is the most accurate reason to keep the wave near your tower but not under it?",
        "a": "Because towers heal heroes",
        "b": "Because it increases rune spawns",
        "c": "It maximizes safety while still allowing consistent CS/denies and reduces enemy kill angles compared to overextending",
        "d": "Because it makes neutral camps spawn faster"
    },
    {
        "question": "You’re winning trades but losing the lane because the wave keeps shoving. Which explanation best matches laning fundamentals?",
        "a": "Winning trades always guarantees lane control",
        "b": "Shoving is always good no matter what",
        "c": "If you win trades by over-damaging the wave, you can still lose equilibrium and give the enemy safer farm or stronger pull options",
        "d": "Equilibrium only matters after 20 minutes"
    },
    {
        "question": "You want to contest the enemy’s attempt to ‘reset’ the lane with a pull. What’s the most lane-focused response?",
        "a": "Go farm the opposite jungle and hope they stop",
        "b": "TP mid to gank without telling anyone",
        "c": "Contest or mirror the pull so they can’t freely fix equilibrium and farm extra gold/XP",
        "d": "Buy only wards and never use them"
    },
    {
        "question": "Why can an early Magic Stick/Wand purchase be a lane-winning fundamentals play in some matchups?",
        "a": "It increases your attack range",
        "b": "It makes your creeps deal more damage",
        "c": "It converts frequent enemy spell use into burst sustain that can flip trades and prevent being forced out of lane",
        "d": "It permanently reveals invisible units"
    },
    {
        "question": "You’re a carry with a small net-worth lead. Which decision best maximizes expected net worth over the next 3 minutes when enemy heroes are missing?",
        "a": "Farm the deepest enemy jungle because it has more camps",
        "b": "Show on every lane wave to speed up tower pressure",
        "c": "Farm the most aggressive area you can safely exit from, factoring death risk and minimizing downtime if a gank comes",
        "d": "Stop farming entirely until enemies show on the map"
    },
    {
        "question": "Your farming speed is high in tests, but in real games your GPM drops. What’s the most accurate economy diagnosis?",
        "a": "Your hero’s base damage is too low to farm",
        "b": "GPM is mostly random and depends on luck",
        "c": "Your real bottleneck is transition time and resets (walking, healing, dying), not raw clear speed",
        "d": "You need to ignore lane waves and only jungle"
    },
    {
        "question": "You keep dying with 1500–2500 unspent gold while farming. What is the strongest economy adjustment?",
        "a": "Never spend gold unless you can complete a full item",
        "b": "Buyback immediately after each death to avoid losing gold",
        "c": "Purchase earlier components that reduce death probability or accelerate clears, because banked gold amplifies the cost of dying",
        "d": "Sell your boots so you have less gold to lose"
    },
    {
        "question": "Two cores repeatedly arrive to the same lane wave and clear it together while camps sit idle. What concept explains why this lowers team net worth growth?",
        "a": "Lane waves give less gold when two heroes are nearby",
        "b": "Neutral camps only spawn if lane waves are ignored",
        "c": "Farm overlap causes cannibalization of limited gold sources and delays multiple item timings",
        "d": "Clearing waves together increases neutral item drop rates"
    },
    {
        "question": "You have a major item coming soon, but a fight is starting far away. Which framework best preserves economy without throwing the game?",
        "a": "Always join every fight regardless of timing",
        "b": "Never join fights as a carry, even at high ground",
        "c": "Join when your presence changes a high-stakes objective outcome; otherwise finish the timing and convert it into a stronger objective play",
        "d": "Sell items to buy smoke and force a random gank"
    },
    {
        "question": "You’re deciding between a safer slower route and a faster riskier route. What is the highest-level economy interpretation of this choice?",
        "a": "Always pick the faster route because GPM is everything",
        "b": "Always pick the safer route because deaths don’t matter much",
        "c": "Compare expected value per minute by incorporating death probability and the time+gold swing of a death, not just raw camp value",
        "d": "Pick whichever route feels more fun"
    },
    {
        "question": "You keep arriving to waves after your tower has already killed them. What’s the best economy fix?",
        "a": "Stay in jungle forever because lane waves are unreliable",
        "b": "Stand in base until creeps reach your tier 3",
        "c": "Synchronize pathing to wave timings so you collect waves before towers/teammates do, filling gaps with nearby camps",
        "d": "Only farm ancients because they respawn slower"
    },
    {
        "question": "Your team wins a fight but immediately spreads out to farm its own side of the map. From an economy compounding viewpoint, what is the best alternative?",
        "a": "Chase one support for 40 seconds",
        "b": "All return to base to heal and reset",
        "c": "Convert the fight into an objective or resource denial (tower/Roshan/enemy camps/vision) to expand safe farm and reduce enemy income",
        "d": "Buy all the wards in the shop as a carry"
    },
    {
        "question": "You’re farming a lane wave that is safe, but doing so reveals your location. What economy concept describes this tradeoff?",
        "a": "Gold inflation",
        "b": "Critical strike variance",
        "c": "Information cost: showing can let enemies collapse on you and shrink your future safe farm, even if the wave itself is profitable",
        "d": "Armor scaling"
    },
    {
        "question": "You have strong wave clear and can keep lanes pushed, but your team is still poor. What is the most likely economy-level mistake?",
        "a": "Your supports are buying too many consumables",
        "b": "Your cores are last-hitting too well",
        "c": "You aren’t converting lane pressure into map control (towers/vision), so safe farm zones don’t expand and overlap persists",
        "d": "You need to stop pushing lanes entirely"
    },
    {
        "question": "A neutral-stack clear is available, but it will use significant resources and exposes you to a smoke. What is the best economy-driven way to choose?",
        "a": "Always take stacks because they are the biggest gold source",
        "b": "Never take stacks because they are always bait",
        "c": "Evaluate clear time + resource cost + positioning risk; choose the option with higher expected net gain per minute after accounting for death/reset risk",
        "d": "Flip a coin to stay unpredictable"
    },
    {
        "question": "Your farm pattern repeatedly ends with you waiting for mana before the next camp. Which fix best improves economy uptime?",
        "a": "Use all spells on every camp anyway",
        "b": "Stop using spells completely and only right-click",
        "c": "Adjust spell usage, items, and route so sustain/cooldowns align with each clear and reduce forced pauses",
        "d": "Teleport to base after every camp"
    },
    {
        "question": "You are behind and trying to recover. Which approach most often improves your economy without feeding more?",
        "a": "Farm the deepest lane because it has the most creeps",
        "b": "Force constant fights to “come back faster”",
        "c": "Prioritize safe, consistent income and avoid deaths, using vision and tight routes to stabilize before taking higher-risk farm",
        "d": "Buy only damage items and ignore defensive options"
    },
    {
        "question": "Your net worth lead isn’t translating into wins because enemy cores keep finding farm too. What economy lever most directly reduces enemy income?",
        "a": "Buying more neutral items",
        "b": "Farming your own triangle repeatedly",
        "c": "Taking map control: towers + vision + lane pressure that denies safe areas and forces enemy cores into dangerous, inefficient patterns",
        "d": "Saving gold for a bigger item before doing anything"
    },
    {
        "question": "You have buyback available but it delays your next item timing by several minutes. Which rule best guides the economy decision?",
        "a": "Always keep buyback no matter what",
        "b": "Never keep buyback because items are better",
        "c": "Keep buyback when a single death could lose a major objective/state (Rosh/high ground); otherwise invest to hit a timing that prevents those losses",
        "d": "Only supports should consider buyback"
    },
    {
        "question": "You’re farming efficiently but your team keeps bleeding towers. Which statement best links economy and objectives?",
        "a": "Towers only matter for bragging rights",
        "b": "Losing towers doesn’t affect farming at all",
        "c": "Objectives change future economy by altering map safety and access to waves/camps; losing towers shrinks safe income and increases death risk",
        "d": "Objectives only matter after 60 minutes"
    },
    {
        "question": "Your team’s total net worth is stagnating despite good individual GPMs. What is the most likely team economy issue?",
        "a": "Everyone is buying too many TP scrolls",
        "b": "No one is buying enough slippers of agility",
        "c": "Gold sources aren’t being distributed efficiently (overlap) and lanes aren’t being pushed to unlock more safe areas to farm",
        "d": "Neutral camps are not spawning because of low MMR"
    },
    {
        "question": "You can either clear a lane wave now or take a nearby camp, both safe. Which decision rule most often maximizes total income?",
        "a": "Always take the camp first because it’s closer",
        "b": "Always take the camp first because lanes are dangerous",
        "c": "Prioritize the resource most likely to be wasted soon (often the lane wave) then use camps to fill travel gaps between waves",
        "d": "Wait until the next wave spawns to decide"
    },
    {
        "question": "You win a skirmish and have 20 seconds before enemies respawn. What is the best economy-optimized action set?",
        "a": "Walk in circles to avoid showing on the map",
        "b": "Return to base even if you’re healthy",
        "c": "Take guaranteed value that compounds: hit an objective, steal enemy resources, or place deep vision to expand safe farm and shrink theirs",
        "d": "Chase a hero into fog with no vision"
    },
    {
        "question": "Why can repeatedly farming only jungle camps (and ignoring lanes) reduce your farm efficiency even if you never die?",
        "a": "Jungle camps give zero XP",
        "b": "Jungle camps stop respawning after 15 minutes",
        "c": "You miss reliable lane gold/XP and may waste waves to towers/teammates; good patterns weave lanes for steady income and map pressure",
        "d": "Lane creeps give less gold the longer the game goes"
    },
    {
        "question": "How can you use ward placement to predict enemy smoke ganks?",
        "a": "You can't predict smoke ganks with wards",
        "b": "Wards see through smoke automatically",
        "c": "Strategic ward placement on common smoke paths shows enemy absence, indicating possible smoke movement",
        "d": "Smoke ganks are visible to all wards"
    },
    {
        "question": "What advanced information can you gain from enemy support positioning on the map?",
        "a": "Nothing beyond their current location",
        "b": "Only their hero level",
        "c": "Ward placement locations, team intentions, and core farming patterns based on where they're creating space",
        "d": "Roshan's exact respawn timer"
    },
    {
        "question": "How does tracking shrine and defensive spell cooldowns impact high-level play?",
        "a": "Shrines are no longer in the game",
        "b": "It has no impact at all",
        "c": "Knowing when defensive resources are down creates windows for aggressive plays and dives",
        "d": "Shrines cooldown instantly"
    },
    {
        "question": "Why is vision denial around Roshan more important than just having vision?",
        "a": "It's not more important",
        "b": "Vision denial gives bonus gold",
        "c": "Preventing enemy vision creates uncertainty and allows sneaky Roshan attempts or baits",
        "d": "You can't deward around Roshan"
    },
    {
        "question": "What is 'fog of war advantage' and how do you exploit it?",
        "a": "There's no fog of war in Dota 2",
        "b": "It means having better graphics settings",
        "c": "Using areas where enemies lack vision to juke, initiate unexpectedly, or reposition safely",
        "d": "It only applies in night time"
    },
    {
        "question": "How can you identify enemy ward spots without detection items?",
        "a": "You can't identify them without detection",
        "b": "All wards are visible naturally",
        "c": "Observing where enemies feel safe farming or move confidently without seeing you indicates likely ward coverage",
        "d": "Enemy wards appear on the minimap"
    },
    {
        "question": "What is the '4-1' or '3-2' farming pattern and when should you use it?",
        "a": "Random number combinations with no meaning",
        "b": "Score predictions",
        "c": "Distributing heroes across the map (4 together, 1 split or 3-2 split) to maximize farm and pressure while staying safe",
        "d": "Hotkey configurations"
    },
    {
        "question": "When should you execute a 'triangle farming' pattern?",
        "a": "Triangle farming doesn't exist",
        "b": "Only in the first 5 minutes",
        "c": "When you control your jungle and want to efficiently farm lane + nearby jungle camps in rotation",
        "d": "Only when playing support"
    },
    {
        "question": "What does 'tempo control' mean in relation to power spikes?",
        "a": "Playing at the same speed all game",
        "b": "Ignoring item timings completely",
        "c": "Forcing objectives when your team is strong and avoiding fights when the enemy has their key timings",
        "d": "Always playing defensively"
    },
    {
        "question": "How do you properly execute a 'bait play' at Roshan?",
        "a": "Just stand in the pit and hope",
        "b": "Start Roshan with no vision",
        "c": "Position some heroes for initiation while appearing to do Roshan, punishing enemy response",
        "d": "Bait plays are impossible to execute"
    },
    {
        "question": "What is 'lane assignment optimization' in the mid-game?",
        "a": "Everyone farms mid lane together",
        "b": "Random lane choices",
        "c": "Putting heroes in lanes where they can farm safely while threatening objectives and avoiding bad matchups",
        "d": "Never changing lanes after laning phase"
    },
    {
        "question": "When should you sacrifice map control to secure safe farm?",
        "a": "Never sacrifice map control",
        "b": "Always play only in your base",
        "c": "When you're significantly behind and need items to fight, trading space for time to catch up",
        "d": "Only in the first 10 minutes"
    },
    {
        "question": "What is 'creep cutting' and when is it strategically valuable?",
        "a": "Destroying your own creeps for no reason",
        "b": "Cutting creeps is always bad",
        "c": "Intercepting enemy creep waves behind towers to deny farm, stall pushes, or create dangerous farm for enemies",
        "d": "Only supports should cut creeps"
    },
    {
        "question": "How do you identify and play around enemy 'win conditions'?",
        "a": "Ignore what the enemy wants to do",
        "b": "Win conditions don't exist",
        "c": "Identify what the enemy needs to win (late game scaling, teamfight, pick-offs) and deny those opportunities",
        "d": "Always play the same strategy"
    },
    {
        "question": "What is 'positional stacking' in teamfights and why is it dangerous?",
        "a": "Stacking neutral camps during fights",
        "b": "Having more heroes than the enemy",
        "c": "Multiple heroes standing close together, making them vulnerable to AoE abilities",
        "d": "It's the safest positioning"
    },
    {
        "question": "How should you approach teamfights when you have an Enigma or Tidehunter's Black Hole/Ravage?",
        "a": "Use ultimate immediately on one hero",
        "b": "Never use the ultimate",
        "c": "Position patiently for a high-impact multi-hero ultimate while the team creates space and forces cooldowns",
        "d": "Always solo initiate without team backup"
    },
    {
        "question": "What is 'cooldown trading' in extended teamfights?",
        "a": "Selling items on cooldown",
        "b": "Trading heroes with enemies",
        "c": "Forcing enemy teams to use important spells, then re-engaging when yours are available and theirs aren't",
        "d": "Cooldowns don't matter in teamfights"
    },
    {
        "question": "When should you commit buyback in a losing game?",
        "a": "Always buyback immediately after every death",
        "b": "Never buyback when losing",
        "c": "Only when defending crucial objectives like barracks where a successful defense can swing momentum",
        "d": "Buyback to farm jungle"
    },
    {
        "question": "What is 'layering disables' and why is it important?",
        "a": "Using all stuns at once",
        "b": "Never using stuns in sequence",
        "c": "Chaining disables sequentially to maximize total lockdown duration and prevent escapes",
        "d": "Disables don't stack or extend control"
    },
    {
        "question": "How do you counter split-push strategies in teamfights?",
        "a": "Ignore the split pusher completely",
        "b": "Send all 5 heroes to catch the split pusher",
        "c": "Either force a fight the split pusher must TP to or send a counter-split pusher to match pressure",
        "d": "Split push can't be countered"
    },
    {
        "question": "What does 'saving lanes' mean in competitive play?",
        "a": "Never pushing any lane",
        "b": "Pushing all lanes constantly",
        "c": "Avoiding fully pushing a lane so the wave stays in a favorable position for future farming or strategic timing",
        "d": "Saving is not a real concept"
    },
    {
        "question": "How should you approach teamfights with a massive gold lead?",
        "a": "Dive fountain immediately",
        "b": "Play overly scared and never fight",
        "c": "Take calculated fights with focus on minimizing deaths while pressing your advantage and closing the game",
        "d": "Give the enemy your items"
    },
    {
        "question": "What is a 'win condition mismatch' in drafting?",
        "a": "When both teams have the same win condition",
        "b": "Drafts don't have win conditions",
        "c": "When your draft's strengths occur at different timings than the enemy's, creating clear windows to push advantage",
        "d": "When heroes have different colors"
    },
    {
        "question": "How does 'flex picking' in the first phase protect your draft strategy?",
        "a": "It doesn't protect anything",
        "b": "Flex picks are always weak",
        "c": "Heroes that can play multiple positions prevent the enemy from accurately counter-picking or banning",
        "d": "You should always reveal your strategy early"
    },
    {
        "question": "What makes a draft 'greedy' and when is it appropriate?",
        "a": "Having any core heroes",
        "b": "Picking expensive cosmetics",
        "c": "Picking multiple cores that need farm, appropriate when you can secure safe farm and scale better late",
        "d": "Greedy drafts are never appropriate"
    },
    {
        "question": "How do you draft around a signature hero pick?",
        "a": "Ignore the signature pick completely",
        "b": "Always ban signature heroes",
        "c": "Build a team composition that enables and protects that hero's strengths while covering weaknesses",
        "d": "Signature picks are meaningless"
    },
    {
        "question": "What is 'attribute advantage' in drafting and laning?",
        "a": "All attributes are identical",
        "b": "Attributes don't exist",
        "c": "Understanding hero stat scaling and matchups based on strength/agi/int advantages for trading and all-ins",
        "d": "Only cosmetic differences"
    },
    {
        "question": "When should a mid player prioritize rune control over lane farm?",
        "a": "Never, always farm lane",
        "b": "Every single rune spawn",
        "c": "When the rune provides significant value (DD, Haste, Regen) and lane state allows it without major loss",
        "d": "Runes don't matter"
    },
    {
        "question": "As an offlaner, how do you create space when you're being pressured hard?",
        "a": "Give up and leave the lane immediately",
        "b": "Feed repeatedly trying to contest",
        "c": "Maintain XP range, survive, and force enemy resources while your team farms safely elsewhere",
        "d": "Space creation is only for supports"
    },
    {
        "question": "What is 'rotational efficiency' for support players?",
        "a": "Spinning in circles",
        "b": "Never leaving your lane",
        "c": "Maximizing impact by rotating at times that secure kills/save cores while maintaining ward/stack timings",
        "d": "Rotating randomly without purpose"
    },
    {
        "question": "How should carries communicate farming patterns to avoid team conflicts?",
        "a": "Take all farm without communication",
        "b": "Never farm any camps",
        "c": "Indicate which areas you're farming so teammates can take other resources efficiently",
        "d": "Farm patterns don't need communication"
    },
    {
        "question": "What is 'information discipline' in team communication?",
        "a": "Never sharing any information",
        "b": "Constantly talking about irrelevant topics",
        "c": "Providing concise, relevant information without cluttering comms during crucial moments",
        "d": "Information doesn't matter"
    },
    {
        "question": "How can you use communication to bait enemy responses?",
        "a": "You can't bait with communication",
        "b": "All-chat your plans honestly",
        "c": "Fake intentions through visible actions (starting Roshan, showing on one side) while planning something else",
        "d": "Baiting is unsportsmanlike"
    },
    {
        "question": "When should you call for a timeout in professional matches?",
        "a": "Timeouts aren't allowed",
        "b": "Randomly whenever",
        "c": "When team coordination is breaking down or you need to reset mentality and clarify strategy",
        "d": "Only for technical issues"
    },
    {
        "question": "What is 'shot-calling hierarchy' and why is it important?",
        "a": "Everyone should talk over each other",
        "b": "No one should make calls",
        "c": "Designating primary shot-callers for different phases prevents confusion and improves decisive execution",
        "d": "Hierarchy creates toxicity always"
    },
    {
        "question": "How can you maintain performance during a high-stakes series?",
        "a": "Get more nervous each game",
        "b": "Stop caring about results completely",
        "c": "Focus on process and execution rather than outcomes, stay hydrated, and maintain routines",
        "d": "Performance management doesn't work"
    },
    {
        "question": "What is 'momentum management' in a BO3 or BO5 series?",
        "a": "Momentum doesn't exist in Dota",
        "b": "Let the series play out passively",
        "c": "Recognizing when confidence/energy shifts and actively working to regain or maintain positive momentum",
        "d": "Only the first game matters"
    },
    {
        "question": "How should you mentally approach playing from a 1-2 deficit in a BO5?",
        "a": "Assume you've already lost",
        "b": "Blame draft or teammates",
        "c": "Focus on what you can control, trust your preparation, and play each game independently",
        "d": "Give up and save energy"
    },
    {
        "question": "What is 'tilt recognition' and how do you counter it?",
        "a": "Tilt is permanent and can't be fixed",
        "b": "Ignore emotional state completely",
        "c": "Noticing when frustration affects decisions and actively resetting through breathing, breaks, or perspective shifts",
        "d": "Tilt only happens to bad players"
    },
    {
        "question": "Why is 'process over results' important for consistency?",
        "a": "Results are all that matters",
        "b": "Process doesn't affect outcomes",
        "c": "Focusing on correct decisions maintains good play regardless of short-term variance or luck",
        "d": "You should only care about winning"
    },
    {
        "question": "How do you adapt item builds mid-game based on enemy itemization?",
        "a": "Never change your planned build",
        "b": "Sell all items and start over",
        "c": "Adjust next items to counter enemy purchases (e.g., MKB vs evasion, BKB vs disables)",
        "d": "Item builds should be completely random"
    },
    {
        "question": "What is 'draft adaptation' between games in a series?",
        "a": "Play the same draft every game",
        "b": "Pick completely random heroes",
        "c": "Adjusting picks/bans based on what worked, what didn't, and what the opponent showed in previous games",
        "d": "Adaptation shows weakness"
    },
    {
        "question": "When should you change your farming patterns during a game?",
        "a": "Never change farming patterns",
        "b": "Every 30 seconds randomly",
        "c": "When enemies show they're targeting those areas or you need to apply pressure elsewhere",
        "d": "Farming patterns are fixed at game start"
    },
    {
        "question": "How do you adapt your target priority when enemies buy defensive items?",
        "a": "Keep targeting the same hero regardless",
        "b": "Stop fighting completely",
        "c": "Shift focus to heroes you can still effectively kill or wait out defensive item timings",
        "d": "Defensive items don't change anything"
    },
    {
        "question": "What is 'playstyle reading' and how does it help adaptation?",
        "a": "Reading is for books, not Dota",
        "b": "All players play identically",
        "c": "Identifying enemy tendencies (aggressive, defensive, greedy) and exploiting their patterns",
        "d": "You can't predict player behavior"
    },
    {
        "question": "How should you adjust your aggression level when ahead versus behind?",
        "a": "Always play the same aggression level",
        "b": "Be more aggressive when behind",
        "c": "Generally more aggressive when ahead to press advantage, more calculated when behind to find specific windows",
        "d": "Aggression doesn't correlate with game state"
    },
    {
        "question": "What is 'lane equilibrium manipulation' at high level play?",
        "a": "Letting the lane play out naturally always",
        "b": "Constantly pushing the lane",
        "c": "Deliberately controlling creep meeting position through aggro, denies, and last hits to optimize safety and farm",
        "d": "Equilibrium can't be controlled"
    },
    {
        "question": "How does 'stacking efficiency' factor into jungle farming optimization?",
        "a": "Stacking is inefficient always",
        "b": "Never stack camps",
        "c": "Stacked camps allow cores to farm multiple camp spawns at once, accelerating farm if they have clearing abilities",
        "d": "Stacking gives no benefits"
    },
    {
        "question": "What is 'vision trading' in terms of ward placement?",
        "a": "Selling your wards to enemies",
        "b": "Never placing wards",
        "c": "Accepting one ward dies to gain information or secure more important vision elsewhere",
        "d": "All wards must survive full duration"
    },
    {
        "question": "How do you exploit 'ability cooldown windows' in high-level fights?",
        "a": "Cooldowns don't create windows",
        "b": "Abilities are always available",
        "c": "Tracking when key enemy abilities are used and playing aggressively during those windows before they return",
        "d": "Never engage after enemies use abilities"
    },
    {
        "question": "What advanced purpose does 'creep aggro manipulation' serve beyond basic laning?",
        "a": "Aggro manipulation only works in lane",
        "b": "It has no purpose",
        "c": "Drawing creeps for last hits while zoning enemies, controlling equilibrium, and kiting jungle camps efficiently",
        "d": "Aggro is completely random"
    }

]

export default hardQuestions;