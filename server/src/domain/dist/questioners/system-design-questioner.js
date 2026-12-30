"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemDesignQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const architect_js_1 = __importDefault(require("../system-design-questions/architect.js"));
const principal_js_1 = __importDefault(require("../system-design-questions/principal.js"));
const staff_js_1 = __importDefault(require("../system-design-questions/staff.js"));
const distinguished_js_1 = __importDefault(require("../system-design-questions/distinguished.js"));
const system_design_categories_js_1 = require("../system-design-questions/system-design-categories.js");
class SystemDesignQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    /**
    QUIZ-178. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between five things rather than six accidents.
    */
    categories = system_design_categories_js_1.SYSTEM_DESIGN_CATEGORIES;
    constructor() {
        super(architect_js_1.default, principal_js_1.default, staff_js_1.default, distinguished_js_1.default, {
            easy: 'The category is System Design (Architect)',
            medium: 'The category is System Design (Principal)',
            hard: 'The category is System Design (Staff)',
            extreme: 'The category is System Design (Distinguished)'
        }, 'system_design');
    }
}
exports.SystemDesignQuestioner = SystemDesignQuestioner;
