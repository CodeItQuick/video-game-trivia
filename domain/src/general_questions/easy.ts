const easyQuestions = [
    {
        question: 'What’s the max team size in a standard Dota 2 match?',
        a: '4',
        b: '6',
        c: '5',
        d: '3'
    },
    {
        question: 'What is the main objective needed to win the game?',
        a: 'Capture all outposts',
        b: 'Get the most kills',
        c: 'Destroy the enemy Ancient',
        d: 'Destroy the enemy Roshan'
    },
    {
        question: 'How many lanes are there on the default Dota 2 map?',
        a: '2',
        b: '4',
        c: '3',
        d: '5'
    },
    {
        question: 'Which role most commonly buys wards and detection early?',
        a: 'Mid',
        b: 'Carry',
        c: 'Support',
        d: 'Offlaner'
    },
    {
        question: 'Which of these is a “creep” type that spawns every wave?',
        a: 'Roshan',
        b: 'Courier',
        c: 'Lane creeps',
        d: 'Neutral ancients'
    },
    {
        question: 'What item lets you teleport to friendly buildings?',
        a: 'Smoke of Deceit',
        b: 'Observer Ward',
        c: 'Town Portal Scroll',
        d: 'Tango'
    },
    {
        question: 'What do you get for last-hitting enemy creeps?',
        a: 'Free vision',
        b: 'Mana regeneration',
        c: 'Gold',
        d: 'Bonus movement speed'
    },
    {
        question: 'What is the small flying unit that delivers items called?',
        a: 'Sentry',
        b: 'Neutral',
        c: 'Courier',
        d: 'Illusion'
    },
    {
        question: 'Which rune type gives extra gold to the whole team when picked up?',
        a: 'Haste',
        b: 'Double Damage',
        c: 'Bounty',
        d: 'Illusion'
    },
    {
        question: 'Which stat is shown in green on the HUD?',
        a: 'Mana',
        b: 'Experience',
        c: 'Health',
        d: 'Armor'
    },
    {
        question: 'What structure attacks enemy creeps and heroes and is the main defense of lanes?',
        a: 'Barracks',
        b: 'Outpost',
        c: 'Tower',
        d: 'Shrine'
    },
    {
        question: 'What item provides True Sight to reveal invisible units in an area?',
        a: 'Smoke of Deceit',
        b: 'Observer Ward',
        c: 'Sentry Ward',
        d: 'Clarity'
    },
    {
        question: 'What happens when you deny one of your own creeps?',
        a: 'You gain full gold for it',
        b: 'The enemy gains full gold for it',
        c: 'The enemy gets less experience than if they last-hit it',
        d: 'The creep respawns immediately'
    },
    {
        question: 'What is it called when a hero becomes unseen but can still be detected?',
        a: 'Phased',
        b: 'Ethereal',
        c: 'Invisible',
        d: 'Silenced'
    },
    {
        question: 'What’s the name of the building that spawns lane creeps?',
        a: 'Outpost',
        b: 'Barracks',
        c: 'Ancient',
        d: 'Fountain'
    },
    {
        question: 'Which role usually farms the most gold to become strongest late game?',
        a: 'Hard Support',
        b: 'Offlaner',
        c: 'Carry',
        d: 'Roamer'
    },
    {
        question: 'What is the name of the area where heroes heal quickly and respawn?',
        a: 'Jungle',
        b: 'Roshan Pit',
        c: 'Fountain',
        d: 'River'
    },
    {
        question: 'Which consumable is commonly used to heal HP over time early game?',
        a: 'Clarity',
        b: 'Smoke of Deceit',
        c: 'Tango',
        d: 'Dust of Appearance'
    },
    {
        question: 'What is the term for killing an enemy hero repeatedly without dying much yourself?',
        a: 'Denying',
        b: 'Stacking',
        c: 'Snowballing',
        d: 'Pulling'
    },
    {
        question: 'What is the name of the item that makes you briefly invisible and increases move speed?',
        a: 'Black King Bar',
        b: 'Blink Dagger',
        c: 'Shadow Blade',
        d: 'Force Staff'
    },
    {
        question: "What’s the name of the big neutral monsters that are tougher and give more gold/XP than normal neutrals?",
        a: 'Lane creeps',
        b: 'Catapults',
        c: 'Ancients',
        d: 'Wards'
    },
    {
        question: 'What’s the main reason you “pull” a neutral camp as a support?',
        a: 'To make your lane push faster',
        b: 'To give the enemy more gold',
        c: 'To help reset lane equilibrium closer to your tower',
        d: 'To make creeps ignore heroes'
    },
    {
        question: 'What does “creep equilibrium” mean?',
        a: 'How fast heroes run in lane',
        b: 'The number of wards on the map',
        c: 'Where the creep wave meets and stays most of the time',
        d: 'The amount of damage towers do'
    },
    {
        question: 'Why do players “deny” their own creeps?',
        a: 'To give the enemy bonus XP',
        b: 'To increase your tower damage',
        c: 'To reduce enemy XP and control the lane',
        d: 'To instantly heal the denied creep'
    },
    {
        question: 'When is a good time to use creep aggro on purpose?',
        a: 'Only after minute 10',
        b: 'When you want to lose HP quickly',
        c: 'When you want to drag enemy creeps toward you to farm safer',
        d: 'When you want neutrals to chase you'
    },
    {
        question: 'What happens if you keep auto-attacking the creep wave a lot?',
        a: 'The wave always freezes at your tower',
        b: 'Your tower becomes stronger',
        c: 'The lane usually pushes forward toward the enemy',
        d: 'You gain extra denies automatically'
    },
    {
        question: "What’s the simplest way to “secure” a ranged creep last hit?",
        a: 'Ignore it and hit melee creeps',
        b: 'Use a TP scroll',
        c: 'Use a spell or a strong attack at the right time',
        d: 'Stand behind your tower'
    },
    {
        question: 'Why is the ranged creep important in lane?',
        a: 'It gives no gold',
        b: 'It heals nearby heroes',
        c: 'It’s worth a lot of XP and can affect lane control',
        d: 'It makes your hero invisible'
    },
    {
        question: 'What is the point of “harassing” the enemy in lane?',
        a: 'To make your creeps die faster',
        b: 'To give them free regen',
        c: 'To pressure them so they miss last hits or have to use regen',
        d: 'To make neutral camps stronger'
    },
    {
        question: 'What does it usually mean to “trade” in lane?',
        a: 'Selling your items',
        b: 'Swapping heroes with your teammate',
        c: 'Exchanging hits/spells with the enemy to gain an advantage',
        d: 'Dropping gold on the ground'
    },
    {
        question: 'Why do supports often “stack” neutral camps?',
        a: 'To stop creeps from spawning forever',
        b: 'To give enemies more farm',
        c: 'To create more farm for their cores later',
        d: 'To instantly kill the camp'
    },
    {
        question: 'What is one benefit of keeping the lane closer to your tower (but not under it)?',
        a: 'You take more damage from creeps',
        b: 'You lose the ability to last hit',
        c: 'It is safer and makes ganks harder for the enemy',
        d: 'It makes your tower die faster'
    },
    {
        question: 'What does “pulling through” usually mean?',
        a: 'Pulling creeps into your fountain',
        b: 'Pulling your teammate with a spell',
        c: 'Continuing a pull by connecting to another neutral camp',
        d: 'Pulling Roshan out of his pit'
    },
    {
        question: 'When should you usually block your own creep wave (at the start)?',
        a: 'To make the lane meet closer to your side',
        b: 'To get extra bounty gold',
        c: 'To make the lane meet closer to your side',
        d: 'To make the enemy tower stronger'
    },
    {
        question: 'What does “zone” mean in laning?',
        a: 'Standing AFK in the jungle',
        b: 'Buying only defensive items',
        c: 'Forcing an enemy hero to stay away from creeps/area',
        d: 'Teleporting to another lane'
    },
    {
        question: 'Why is “regen management” important in lane?',
        a: 'Regen gives no benefit',
        b: 'Regen only works in the jungle',
        c: 'Running out of regen can make you lose the lane',
        d: 'Regen stops you from last hitting'
    },
    {
        question: 'What is a simple way to reduce damage you take from enemy creeps while trading?',
        a: 'Hit the enemy creeps first always',
        b: 'Stand still in the wave',
        c: 'Pull creep aggro away from yourself before trading',
        d: 'Buy Divine Rapier'
    },
    {
        question: 'What is a common reason to “salve” (Healing Salve) behind the lane?',
        a: 'Because it works faster when enemies hit you',
        b: 'Because it gives mana',
        c: 'To heal safely without the enemy cancelling it',
        d: 'To remove stuns'
    },
    {
        question: 'What does “resetting the lane” usually involve?',
        a: 'Deleting your items',
        b: 'Respawning creeps early',
        c: 'Using pulls/denies to bring the wave back to a safer spot',
        d: 'Turning off your minimap'
    },
    {
        question: 'Why do players care about “lane levels” early on?',
        a: "Levels don’t affect spells",
        b: 'Levels only matter after 30 minutes',
        c: 'Early levels can decide who wins trades and gets kills',
        d: 'Levels reduce your gold'
    },
    {
        question: 'If you’re getting heavily pressured in lane, what’s a basic good idea?',
        a: 'Keep fighting nonstop with no regen',
        b: 'Ignore creeps and chase heroes',
        c: 'Play safer, use regen, and avoid unnecessary deaths',
        d: 'Stand under the enemy tower'
    },
    {
        "question": "What does “farm efficiency” mainly mean in Dota 2?",
        "a": "Buying only expensive items",
        "b": "Fighting nonstop",
        "c": "Getting gold and XP quickly with little wasted time",
        "d": "Only farming neutral camps"
    },
    {
        "question": "What is a common sign you are farming inefficiently?",
        "a": "You have a Quelling Blade",
        "b": "You bought boots",
        "c": "You spend lots of time walking without getting gold or XP",
        "d": "You deny creeps often"
    },
    {
        "question": "What should you usually do after clearing a creep wave safely?",
        "a": "Stand still and wait",
        "b": "Teleport back to base immediately",
        "c": "Move to the next nearby farm source (camp/objective) with minimal downtime",
        "d": "Drop your items on the ground"
    },
    {
        "question": "Why are lane creep waves often very valuable for gold and XP?",
        "a": "They drop neutral items",
        "b": "They heal your hero",
        "c": "They spawn regularly and give reliable income",
        "d": "They are always uncontested"
    },
    {
        "question": "What is “downtime” in farming?",
        "a": "Buying items in the shop",
        "b": "Hitting a tower",
        "c": "Time spent not gaining gold/XP (walking, waiting, dead, or healing too long)",
        "d": "Getting a kill"
    },
    {
        "question": "If you keep dying with lots of gold saved up, what is a good economy habit?",
        "a": "Never buy items until you are full build",
        "b": "Keep saving so you can buy one big item",
        "c": "Spend gold earlier on useful components so dying wastes less progress",
        "d": "Sell your items to buy wards"
    },
    {
        "question": "What’s a simple way to increase your farming speed as a core?",
        "a": "Avoid all neutral camps forever",
        "b": "Only hit heroes and ignore creeps",
        "c": "Use a consistent pattern: lane wave, then nearby camp, then next wave",
        "d": "Stay in base to be safe"
    },
    {
        "question": "What is one reason to push out a lane wave before going to farm jungle camps?",
        "a": "It makes your hero invisible",
        "b": "It guarantees a rampage",
        "c": "It can make the lane safer and prevents the wave from dying to your tower",
        "d": "It stops neutrals from spawning"
    },
    {
        "question": "What is “GPM” most closely measuring?",
        "a": "Damage per minute",
        "b": "Wards per minute",
        "c": "Gold per minute",
        "d": "Kills per minute"
    },
    {
        "question": "What is usually a good reason to farm closer to your team when enemies are missing?",
        "a": "So you can steal your teammate’s last hits",
        "b": "So you can buy more cosmetics",
        "c": "It reduces the chance of getting ganked and losing time to death",
        "d": "Because jungle camps stop giving gold"
    },
    {
        "question": "What does it generally mean to “hit an item timing”?",
        "a": "Dropping your items to show teammates",
        "b": "Buying wards as a carry",
        "c": "Getting a key item at an important time that enables stronger plays",
        "d": "Buying random items to fill slots"
    },
    {
        "question": "Why can farming lane waves be risky sometimes?",
        "a": "Lane creeps do no damage",
        "b": "Waves stop spawning after 10 minutes",
        "c": "Showing in lane reveals your position to the enemy",
        "d": "Lane creeps reduce your movement speed"
    },
    {
        "question": "What is a simple economy tip for supports to help cores farm?",
        "a": "Take all lane creeps first",
        "b": "Never place wards",
        "c": "Create safe areas with vision so cores can farm without dying",
        "d": "Buy only damage items"
    },
    {
        "question": "What usually happens to your farm efficiency if you die?",
        "a": "It increases because you respawn stronger",
        "b": "It stays exactly the same",
        "c": "It drops because you lose time and may lose gold streaks/map control",
        "d": "It only affects supports"
    },
    {
        "question": "If two cores farm the same camp area at the same time, what is the usual problem?",
        "a": "They gain double gold",
        "b": "Neutral camps respawn instantly",
        "c": "They waste potential farm by overlapping instead of spreading out",
        "d": "They get bonus XP from teamwork"
    },
    {
        "question": "What is the main benefit of stacking neutral camps?",
        "a": "It makes towers stronger",
        "b": "It stops enemy smokes",
        "c": "It creates extra farm to be cleared later for more gold/XP",
        "d": "It deletes enemy wards"
    },
    {
        "question": "When is it often good to stop farming and take an objective?",
        "a": "Whenever you feel bored",
        "b": "Before creeps spawn",
        "c": "After winning a fight when you can turn it into tower/Roshan/map control",
        "d": "Only at 60 minutes"
    },
    {
        "question": "What is a basic rule for improving farm efficiency with movement?",
        "a": "Walk back and forth between the same two camps",
        "b": "Use TP scrolls randomly",
        "c": "Plan routes so you’re rarely walking without hitting creeps or camps",
        "d": "Avoid using the minimap"
    },
    {
        "question": "What does “economy” usually refer to in Dota 2?",
        "a": "Only how many kills you have",
        "b": "Only how many wards are placed",
        "c": "Gold and XP income and how it translates into items/strength",
        "d": "How fast Roshan attacks"
    },
    {
        "question": "What is a simple reason to farm safer instead of greedier when behind?",
        "a": "Because safer farm gives less gold forever",
        "b": "Because neutrals disappear when behind",
        "c": "Because dying again makes it harder to recover and wastes time",
        "d": "Because items don't matter when behind"
    },
    {
        "question": "What does placing an Observer Ward primarily help your team with?",
        "a": "It gives gold to your team",
        "b": "It damages enemy heroes",
        "c": "It reveals areas of the map you can't normally see",
        "d": "It heals nearby allies"
    },
    {
        "question": "Why is checking the minimap frequently important?",
        "a": "It makes your hero move faster",
        "b": "It increases your gold income",
        "c": "It helps you see enemy movements and avoid ganks",
        "d": "It gives you bonus experience"
    },
    {
        "question": "What is a 'gank' in Dota 2?",
        "a": "Farming jungle camps",
        "b": "Buying items from the shop",
        "c": "A surprise attack on an enemy hero by multiple players",
        "d": "Defending your tower alone"
    },
    {
        "question": "When should you generally look at the minimap?",
        "a": "Only when someone pings",
        "b": "Once every 5 minutes",
        "c": "Every few seconds to stay aware",
        "d": "Only after you die"
    },
    {
        "question": "What does 'missing' or 'MIA' mean?",
        "a": "You need more items",
        "b": "Your tower is low health",
        "c": "An enemy hero is not visible in their expected lane",
        "d": "Roshan is alive"
    },
    {
        "question": "What is the safest lane position to farm from?",
        "a": "Standing near enemy tower",
        "b": "In the middle of the lane",
        "c": "Near your own tower",
        "d": "In the enemy jungle"
    },
    {
        "question": "What should you do when enemies are missing from the map?",
        "a": "Push aggressively without vision",
        "b": "Farm in enemy territory",
        "c": "Play more carefully and stay near safety",
        "d": "Dive the enemy fountain"
    },
    {
        "question": "What is 'map control'?",
        "a": "Having more heroes than the enemy",
        "b": "Winning all teamfights",
        "c": "Having vision and presence in areas of the map",
        "d": "Having the most gold"
    },
    {
        "question": "When your team takes a tower, what advantage does it give?",
        "a": "Instant level up for all heroes",
        "b": "Free Aegis of the Immortal",
        "c": "More map control and safer farming space",
        "d": "Automatic win condition"
    },
    {
        "question": "What does 'rotating' mean in Dota 2?",
        "a": "Spinning your hero in circles",
        "b": "Selling all your items",
        "c": "Moving from one lane to another to help teammates",
        "d": "Switching roles with another player"
    },
    {
        "question": "When should you group up with your team?",
        "a": "From the very start of the game",
        "b": "Never, always farm alone",
        "c": "When taking objectives or teamfighting",
        "d": "Only when all towers are destroyed"
    },
    {
        "question": "What is a good time to push a lane?",
        "a": "When your entire team is dead",
        "b": "When all enemies are alive and missing",
        "c": "When you see multiple enemies on the other side of the map",
        "d": "Only in the first 5 minutes"
    },
    {
        "question": "In a teamfight, what should supports generally focus on?",
        "a": "Getting all the last hits",
        "b": "Running away immediately",
        "c": "Using their spells to disable enemies and protect carries",
        "d": "Farming jungle camps nearby"
    },
    {
        "question": "What does 'focus fire' mean in a teamfight?",
        "a": "Setting the map on fire",
        "b": "Only using fire-based abilities",
        "c": "All team members attacking the same target",
        "d": "Spreading damage equally to all enemies"
    },
    {
        "question": "Why is positioning important in teamfights?",
        "a": "It makes your spells deal more damage",
        "b": "It gives bonus gold",
        "c": "It helps you avoid enemy abilities and use your own effectively",
        "d": "It doesn't matter in teamfights"
    },
    {
        "question": "What should you do if your team loses a teamfight badly?",
        "a": "Immediately start another fight",
        "b": "All teleport to fountain and stay there",
        "c": "Regroup, defend, and farm safely until you're stronger",
        "d": "Disconnect from the game"
    },
    {
        "question": "What does 'initiation' mean in teamfighting?",
        "a": "Buying your first item",
        "b": "Placing a ward",
        "c": "Starting the teamfight with the first move or ability",
        "d": "Farming creeps"
    },
    {
        "question": "What is the 'carry' role responsible for?",
        "a": "Buying all the wards",
        "b": "Dying first in every fight",
        "c": "Farming items and dealing damage in late game",
        "d": "Blocking all camps"
    },
    {
        "question": "What is the main job of a 'support' hero?",
        "a": "Taking all the farm",
        "b": "Playing solo all game",
        "c": "Helping the team with wards, disables, and utility",
        "d": "Never buying any items"
    },
    {
        "question": "What does a good draft try to balance?",
        "a": "Only picking carry heroes",
        "b": "Picking 5 supports",
        "c": "Having a mix of roles, damage types, and strategies",
        "d": "Random hero selection"
    },
    {
        "question": "Why might you want a 'tanky' hero on your team?",
        "a": "To steal farm from carries",
        "b": "To run away from fights",
        "c": "To absorb damage and create space for your team",
        "d": "To make the game longer"
    },
    {
        "question": "What should you communicate to your team when you see an enemy?",
        "a": "Nothing, keep it secret",
        "b": "Complain about your items",
        "c": "Their location and what they're doing",
        "d": "Your favorite hero"
    },
    {
        "question": "How should you respond when a teammate pings for help?",
        "a": "Ignore them completely",
        "b": "Mock them in chat",
        "c": "Check if you can safely help or communicate if you can't",
        "d": "Immediately teleport into a 1v5 situation"
    },
    {
        "question": "What's a good way to communicate item timings?",
        "a": "Never mention your items",
        "b": "Spam the chat constantly",
        "c": "Let your team know when you have important items ready",
        "d": "Only after the game ends"
    },
    {
        "question": "Why is positive communication important?",
        "a": "It's not important at all",
        "b": "To make enemies angry",
        "c": "It helps team morale and coordination",
        "d": "To extend game time"
    },
    {
        "question": "What should you do after making a mistake?",
        "a": "Blame your teammates",
        "b": "Give up and stop trying",
        "c": "Learn from it and focus on playing better",
        "d": "Argue in chat for 10 minutes"
    },
    {
        "question": "How can you improve at Dota 2?",
        "a": "By only blaming teammates",
        "b": "By never watching replays",
        "c": "By reviewing your games and learning from mistakes",
        "d": "By playing only one game ever"
    },
    {
        "question": "What's a healthy mindset when losing?",
        "a": "Flame everyone on your team",
        "b": "Destroy your items",
        "c": "Stay focused and try to learn something from the match",
        "d": "Give up and go AFK"
    },
    {
        "question": "Why is taking breaks important for consistency?",
        "a": "Breaks make you worse at the game",
        "b": "You should never take breaks",
        "c": "Breaks help prevent burnout and maintain focus",
        "d": "Breaks are only for professional players"
    },
    {
        "question": "What does being 'tilted' mean?",
        "a": "Playing at your best",
        "b": "Being perfectly calm",
        "c": "Being frustrated or angry which affects your play negatively",
        "d": "Having the best items"
    },
    {
        "question": "When should you consider changing your playstyle in a game?",
        "a": "Never, always play the same way",
        "b": "Only in ranked matches",
        "c": "When your current strategy isn't working",
        "d": "Every 30 seconds"
    },
    {
        "question": "What does 'adapting' to the enemy team mean?",
        "a": "Copying their exact hero picks",
        "b": "Giving up when they're ahead",
        "c": "Adjusting your items and strategy based on what they're doing",
        "d": "Ignoring what the enemy builds"
    },
    {
        "question": "Why might you buy a Black King Bar (BKB)?",
        "a": "Because it looks cool",
        "b": "To move faster",
        "c": "To become immune to most magic spells",
        "d": "To increase your attack speed only"
    },
    {
        "question": "When should you buy detection items (Sentry Wards/Dust)?",
        "a": "Never buy them",
        "b": "Only at the end of the game",
        "c": "When the enemy has invisible heroes",
        "d": "Only if you're the carry"
    },
    {
        "question": "What can you learn from watching professional Dota 2?",
        "a": "Nothing, pros play a different game",
        "b": "Only entertainment value",
        "c": "New strategies, itemization, and positioning",
        "d": "How to flame teammates better"
    },
    {
        "question": "What is 'laning stage'?",
        "a": "The final 10 minutes of the game",
        "b": "When all heroes group as 5",
        "c": "The early game when heroes are primarily in lanes",
        "d": "When Roshan spawns"
    },
    {
        "question": "Why is last-hitting important?",
        "a": "It's not important at all",
        "b": "It makes creeps spawn faster",
        "c": "You only get gold for landing the killing blow on a creep",
        "d": "It increases your movement speed"
    },
    {
        "question": "What does 'denying' a creep do?",
        "a": "Gives you double gold",
        "b": "Kills your own hero",
        "c": "Prevents enemies from getting full experience and gold from that creep",
        "d": "Destroys enemy towers"
    },
    {
        "question": "When is it usually safe to farm aggressively?",
        "a": "When all enemies are missing",
        "b": "When your team is dead",
        "c": "When you have vision of enemy heroes on the other side of the map",
        "d": "Never farm aggressively"
    },
    {
        "question": "What should you prioritize in the early game as a support?",
        "a": "Stealing all last hits from your carry",
        "b": "Farming jungle non-stop",
        "c": "Harassing enemies and protecting your carry",
        "d": "Building only damage items"
    },
    {
        "question": "What does 'pulling' a creep wave mean?",
        "a": "Pushing the lane forward",
        "b": "Destroying your own creeps instantly",
        "c": "Drawing neutral creeps to fight your lane creeps",
        "d": "Pulling the enemy Ancient to your base"
    },
    {
        "question": "When should you use your Town Portal Scroll (TP)?",
        "a": "Never, it's a waste of gold",
        "b": "Only to go back to fountain",
        "c": "To escape danger, defend towers, or help teammates",
        "d": "Every time it's off cooldown"
    },
    {
        "question": "What does 'creep equilibrium' refer to?",
        "a": "All creeps having equal health",
        "b": "Having no creeps in lane",
        "c": "The position where creeps meet and fight in the lane",
        "d": "The number of neutral camps"
    },
    {
        "question": "Why is it good to keep creep equilibrium near your tower?",
        "a": "It's not good, push to enemy tower always",
        "b": "Creeps give more gold there",
        "c": "It's safer to farm and enemies are more vulnerable",
        "d": "It makes creeps spawn faster"
    },
    {
        "question": "What is 'stacking' a neutral camp?",
        "a": "Killing the camp multiple times",
        "b": "Blocking the camp with a ward",
        "c": "Pulling the camp away so multiple sets of neutrals spawn",
        "d": "Building items in your inventory"
    },
    {
        "question": "When should you consider buying a Smoke of Deceit?",
        "a": "When you want to farm jungle safely",
        "b": "Only in the late game",
        "c": "When you want to move as a team without being seen by wards",
        "d": "Never, it's useless"
    },
    {
        "question": "What does 'high ground advantage' mean?",
        "a": "Having taller heroes",
        "b": "Having more gold",
        "c": "Being on elevated terrain which gives miss chance to attackers below",
        "d": "Having the most kills"
    },
    {
        "question": "Why is Roshan important?",
        "a": "He gives cosmetic items",
        "b": "He's not important",
        "c": "Killing him gives your team gold, XP, and Aegis of the Immortal",
        "d": "He destroys enemy towers automatically"
    },
    {
        "question": "What does the Aegis of the Immortal do?",
        "a": "Gives permanent invisibility",
        "b": "Increases movement speed by 1000",
        "c": "Resurrects the holder once upon death",
        "d": "Destroys all enemy items"
    },
    {
        "question": "When is a good time to take Roshan?",
        "a": "At level 1 with one hero",
        "b": "When your entire team is dead",
        "c": "When you have a numbers advantage or have just won a teamfight",
        "d": "Never attempt Roshan"
    }

]

export default easyQuestions;