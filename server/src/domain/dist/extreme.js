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
    }
];
exports.default = extremeQuestions;
