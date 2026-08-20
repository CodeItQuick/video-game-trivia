"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QUESTIONS_PER_FACTOR = exports.WORK_STYLE_FACTOR_LABELS = exports.WORK_STYLE_FACTORS = void 0;
exports.WORK_STYLE_FACTORS = [
    'patience',
    'communication',
    'cooperation',
    'do-it-now',
    'ownership',
    'perseverance',
    'attention-to-detail',
    'openness-to-change',
    'locus-of-control',
];
exports.WORK_STYLE_FACTOR_LABELS = {
    'patience': 'Patience',
    'communication': 'Good Communication Skills',
    'cooperation': 'Cooperation with Peers',
    'do-it-now': 'Do It Now Approach',
    'ownership': 'Responsibility and Ownership',
    'perseverance': 'Commitment and Perseverance',
    'attention-to-detail': 'Attention to Detail',
    'openness-to-change': 'Openness to Change',
    'locus-of-control': 'Locus of Control',
};
// Every factor bank holds exactly this many questions, and a sitting asks all
// of them — there is no draw, so every candidate answers the same instrument.
exports.QUESTIONS_PER_FACTOR = 11;
