"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ASSESSMENT_TYPES = void 0;
/**
The six assessment types of a question. QUIZ-1235 teaches them. Add a seventh
here, in `assessment-types.md` of the authoring skill and in its examples:
`validate-question-skills.mjs` compares the three.
*/
exports.ASSESSMENT_TYPES = [
    'practical-application',
    'diagnosis',
    'conceptual-understanding',
    'prediction',
    'evidence-interpretation',
    'research-calibration',
];
