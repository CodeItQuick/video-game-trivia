"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentSpecsQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../agent_specs_questions/junior.js"));
const mid_js_1 = __importDefault(require("../agent_specs_questions/mid.js"));
const senior_js_1 = __importDefault(require("../agent_specs_questions/senior.js"));
const staff_js_1 = __importDefault(require("../agent_specs_questions/staff.js"));
class AgentSpecsQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Agent Specs & Planning (Junior Agent Planner)',
            medium: 'The category is Agent Specs & Planning (Mid-level Agent Planner)',
            hard: 'The category is Agent Specs & Planning (Senior Agent Planner)',
            extreme: 'The category is Agent Specs & Planning (Staff Agent Planner)'
        });
    }
}
exports.AgentSpecsQuestioner = AgentSpecsQuestioner;
