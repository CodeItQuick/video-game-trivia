"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
    }
];
exports.default = hardQuestions;
