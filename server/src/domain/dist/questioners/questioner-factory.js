"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionerFactory = exports.REGISTERED_QUESTIONER_TYPES = void 0;
const questioner_js_1 = require("./questioner.js");
const mbti_questioner_js_1 = require("./mbti-questioner.js");
const system_design_questioner_js_1 = require("./system-design-questioner.js");
const devops_questioner_js_1 = require("./devops-questioner.js");
const agile_questioner_js_1 = require("./agile-questioner.js");
const security_questioner_js_1 = require("./security-questioner.js");
const dsa_questioner_js_1 = require("./dsa-questioner.js");
const frontend_questioner_js_1 = require("./frontend-questioner.js");
const code_quality_questioner_js_1 = require("./code-quality-questioner.js");
const clean_code_book_questioner_js_1 = require("./clean-code-book-questioner.js");
const software_testing_questioner_js_1 = require("./software-testing-questioner.js");
const work_style_questioner_js_1 = require("./work-style-questioner.js");
const leadership_questioner_js_1 = require("./leadership-questioner.js");
const folklore_questioner_js_1 = require("./folklore-questioner.js");
const grade_the_claim_questioner_js_1 = require("./grade-the-claim-questioner.js");
const databases_questioner_js_1 = require("./databases-questioner.js");
const api_design_questioner_js_1 = require("./api-design-questioner.js");
const concurrency_questioner_js_1 = require("./concurrency-questioner.js");
const observability_questioner_js_1 = require("./observability-questioner.js");
// QUIZ-132. This and `role-track.js` import each other: the track names the
// types the factory dispatches, and the factory builds a sitting out of the
// track's branches. Both uses sit inside function bodies, so neither runs while
// the modules are still loading.
const role_track_questioner_js_1 = require("./role-track-questioner.js");
const role_track_js_1 = require("../role-track.js");
// Constructors rather than instances, so a bank is only loaded when a sitting
// asks for it. An unlisted type still falls through to the developer bank, and
// QUIZ-118 needs the list itself to catch a role branch that names a type
// nothing here dispatches.
const QUESTIONERS = {
    'developer': () => new questioner_js_1.Questioner(),
    'mbti': () => new mbti_questioner_js_1.MBTIQuestioner(),
    'system-design': () => new system_design_questioner_js_1.SystemDesignQuestioner(),
    'devops': () => new devops_questioner_js_1.DevOpsQuestioner(),
    'agile': () => new agile_questioner_js_1.AgileQuestioner(),
    'security': () => new security_questioner_js_1.SecurityQuestioner(),
    'dsa': () => new dsa_questioner_js_1.DSAQuestioner(),
    'frontend': () => new frontend_questioner_js_1.FrontendQuestioner(),
    'code-quality': () => new code_quality_questioner_js_1.CodeQualityQuestioner(),
    'clean-code-book': () => new clean_code_book_questioner_js_1.CleanCodeBookQuestioner(),
    'software-testing': () => new software_testing_questioner_js_1.SoftwareTestingQuestioner(),
    'work-style': () => new work_style_questioner_js_1.WorkStyleQuestioner(),
    'leadership': () => new leadership_questioner_js_1.LeadershipQuestioner(),
    'folklore': () => new folklore_questioner_js_1.FolkloreQuestioner(),
    'grade-the-claim': () => new grade_the_claim_questioner_js_1.GradeTheClaimQuestioner(),
    'databases': () => new databases_questioner_js_1.DatabasesQuestioner(),
    'api-design': () => new api_design_questioner_js_1.ApiDesignQuestioner(),
    'concurrency': () => new concurrency_questioner_js_1.ConcurrencyQuestioner(),
    'observability': () => new observability_questioner_js_1.ObservabilityQuestioner(),
    // QUIZ-132. Ten questions across the whole role, built from the branches
    // that have a bank. A branch added without one is skipped rather than
    // dispatched to the developer fallback.
    'backend-developer': () => new role_track_questioner_js_1.RoleTrackQuestioner(role_track_js_1.backendDeveloperTrack.branches
        .filter(role_track_js_1.isBuilt)
        .map(branch => ({
        questionerType: branch.questionerType,
        questioner: QuestionerFactory.create(branch.questionerType),
    }))),
};
/**
 * Every type the factory answers with something other than the fallback.
 *
 * `create` cannot report a miss, because the fallback is a real quiz: a typo
 * plays developer questions and looks like it worked. Anything that needs to
 * know whether a type exists asks this instead.
 */
exports.REGISTERED_QUESTIONER_TYPES = Object.keys(QUESTIONERS);
class QuestionerFactory {
    static create(questionerType) {
        const make = QUESTIONERS[questionerType];
        if (make)
            return make();
        return new questioner_js_1.Questioner();
    }
}
exports.QuestionerFactory = QuestionerFactory;
