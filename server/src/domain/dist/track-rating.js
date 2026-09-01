"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackRating = trackRating;
const branch_rating_js_1 = require("./branch-rating.js");
/** A role with nothing to rate is not started, rather than finished by default. */
const NOTHING_RATEABLE = {
    level: 0,
    label: branch_rating_js_1.UNPLAYED.label,
    atStaff: 0,
    started: 0,
    rateable: 0,
};
/**
 * The roll-up over one track's branch ratings. A null rating is a branch with
 * no bank and is left out entirely; a branch nobody has started holds the role
 * at level 0, which is what stops the label running ahead of the work.
 */
function trackRating(ratings) {
    const rateable = ratings.filter((rating) => rating !== null);
    if (rateable.length === 0)
        return NOTHING_RATEABLE;
    const floor = rateable.reduce((lowest, rating) => (rating.level < lowest.level ? rating : lowest), rateable[0]);
    return {
        level: floor.level,
        label: floor.label,
        atStaff: rateable.filter(rating => rating.level === branch_rating_js_1.TOP_LEVEL).length,
        started: rateable.filter(rating => rating.correct > 0).length,
        rateable: rateable.length,
    };
}
