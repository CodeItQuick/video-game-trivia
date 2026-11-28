import { WorkStyleRawQuestion } from './work-style-question.js';
import patienceQuestions from './patience.js';
import communicationQuestions from './communication.js';
import cooperationQuestions from './cooperation.js';
import doItNowQuestions from './do-it-now.js';
import ownershipQuestions from './ownership.js';
import perseveranceQuestions from './perseverance.js';
import attentionToDetailQuestions from './attention-to-detail.js';
import opennessToChangeQuestions from './openness-to-change.js';
import locusOfControlQuestions from './locus-of-control.js';

export const workStyleBank: WorkStyleRawQuestion[] = [
    ...patienceQuestions,
    ...communicationQuestions,
    ...cooperationQuestions,
    ...doItNowQuestions,
    ...ownershipQuestions,
    ...perseveranceQuestions,
    ...attentionToDetailQuestions,
    ...opennessToChangeQuestions,
    ...locusOfControlQuestions,
];

export * from './work-style-question.js';