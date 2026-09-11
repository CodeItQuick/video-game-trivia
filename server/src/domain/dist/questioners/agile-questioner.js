"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgileQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const team_member_js_1 = __importDefault(require("../agile_questions/team_member.js"));
const scrum_master_js_1 = __importDefault(require("../agile_questions/scrum_master.js"));
const agile_coach_js_1 = __importDefault(require("../agile_questions/agile_coach.js"));
const enterprise_coach_js_1 = __importDefault(require("../agile_questions/enterprise_coach.js"));
const agile_categories_js_1 = require("../agile_questions/agile-categories.js");
class AgileQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = agile_categories_js_1.AGILE_CATEGORIES;
    constructor() {
        super(team_member_js_1.default, scrum_master_js_1.default, agile_coach_js_1.default, enterprise_coach_js_1.default, {
            easy: 'The category is Agile & Team Practices (Team Member)',
            medium: 'The category is Agile & Team Practices (Scrum Master)',
            hard: 'The category is Agile & Team Practices (Agile Coach)',
            extreme: 'The category is Agile & Team Practices (Enterprise Coach)'
        });
    }
}
exports.AgileQuestioner = AgileQuestioner;
