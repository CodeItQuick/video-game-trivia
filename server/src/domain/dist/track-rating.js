"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackRating = trackRating;
const branch_rating_js_1 = require("./branch-rating.js");
/**
 * The roll-up over one track's branch ratings. A null rating is a branch with
 * no bank and is left out entirely; an unplayed branch counts as a zero, so the
 * score falls when the role grows a branch nobody has sat.
 */
function trackRating(ratings) {
    const rateable = ratings.filter((rating) => rating !== null);
    if (rateable.length === 0)
        return { score: 0, attempted: 0, rateable: 0 };
    const total = rateable.reduce((sum, rating) => sum + rating.level, 0);
    return {
        score: Math.round((total / (rateable.length * branch_rating_js_1.TOP_LEVEL)) * 100),
        attempted: rateable.filter(rating => rating.level > 0).length,
        rateable: rateable.length,
    };
}
