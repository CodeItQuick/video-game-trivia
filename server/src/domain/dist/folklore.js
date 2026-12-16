"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.folkloreFor = folkloreFor;
const folklore_claims_js_1 = require("./generated/folklore-claims.js");
const role_track_js_1 = require("./role-track.js");
const lesson_view_js_1 = require("./lessons/lesson-view.js");
/**
QUIZ-492. The folklore claims of an AI area, from the ledger. An area that
is not a branch of the AI-Assisted Developer track has none. The ledgers
record no link from a folklore claim to the claim that contradicts it, so
none is offered.
*/
function folkloreFor(area, table = folklore_claims_js_1.folkloreByArea) {
    const isAiArea = role_track_js_1.aiAssistedDeveloperTrack.branches.some(branch => {
        const isInArea = (0, lesson_view_js_1.areaOf)(branch.id) === area;
        return isInArea;
    });
    return isAiArea ? (table[area] ?? []) : [];
}
