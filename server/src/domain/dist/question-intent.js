"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ASSESSMENT_TYPES = void 0;
/**
The six assessment types of a question. QUIZ-1235 teaches them. Add a seventh
here, and nowhere else: `check-questions.ts` reads this list.
*/
exports.ASSESSMENT_TYPES = [
    'practical-application',
    'diagnosis',
    'conceptual-understanding',
    'prediction',
    'evidence-interpretation',
    'research-calibration',
];
