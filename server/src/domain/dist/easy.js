"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
    }
];
exports.default = easyQuestions;
