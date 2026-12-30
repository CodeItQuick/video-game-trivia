"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemsIntegrationQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../systems-integration-questions/junior.js"));
const mid_js_1 = __importDefault(require("../systems-integration-questions/mid.js"));
const senior_js_1 = __importDefault(require("../systems-integration-questions/senior.js"));
const staff_js_1 = __importDefault(require("../systems-integration-questions/staff.js"));
const systems_integration_categories_js_1 = require("../systems-integration-questions/systems-integration-categories.js");
class SystemsIntegrationQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = systems_integration_categories_js_1.SYSTEMS_INTEGRATION_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Systems Integration (Junior Integration Engineer)',
            medium: 'The category is Systems Integration (Mid-level Integration Engineer)',
            hard: 'The category is Systems Integration (Senior Integration Engineer)',
            extreme: 'The category is Systems Integration (Staff Integration Engineer)'
        }, 'systems_integration');
    }
}
exports.SystemsIntegrationQuestioner = SystemsIntegrationQuestioner;
