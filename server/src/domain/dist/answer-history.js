"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.itemIdOf = exports.timeOf = void 0;
const timeOf = (event) => Date.parse(event.answeredAt);
exports.timeOf = timeOf;
/**
What a review is about: the claim, or the question itself when it cites none.
*/
const itemIdOf = (event) => event.claimId ?? event.questionKey;
exports.itemIdOf = itemIdOf;
