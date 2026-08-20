import { WorkStyleRawQuestion } from './work-style-question.js';
import patienceQuestions from './patience.js';
import communicationQuestions from './communication.js';
import cooperationQuestions from './cooperation.js';
import doItNowQuestions from './do_it_now.js';
import ownershipQuestions from './ownership.js';
import perseveranceQuestions from './perseverance.js';
import attentionToDetailQuestions from './attention_to_detail.js';
import opennessToChangeQuestions from './openness_to_change.js';
import locusOfControlQuestions from './locus_of_control.js';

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