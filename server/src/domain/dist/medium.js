"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
    }
];
exports.default = mediumQuestions;
