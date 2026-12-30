"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObservabilityQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const on_call_developer_js_1 = __importDefault(require("../observability-questions/on-call-developer.js"));
const service_owner_js_1 = __importDefault(require("../observability-questions/service-owner.js"));
const sre_js_1 = __importDefault(require("../observability-questions/sre.js"));
const principal_sre_js_1 = __importDefault(require("../observability-questions/principal-sre.js"));
const observability_categories_js_1 = require("../observability-questions/observability-categories.js");
class ObservabilityQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    /**
    QUIZ-192. The subcategories a sitting can be drafted from. A bank that
    declares them offers these and not its descriptive tags, which is what
    makes the picker a choice between six things rather than fifteen
    accidents.
    */
    categories = observability_categories_js_1.OBSERVABILITY_CATEGORIES;
    constructor() {
        super(on_call_developer_js_1.default, service_owner_js_1.default, sre_js_1.default, principal_sre_js_1.default, {
            easy: 'The category is Observability (On-Call Developer)',
            medium: 'The category is Observability (Service Owner)',
            hard: 'The category is Observability (Site Reliability Engineer)',
            extreme: 'The category is Observability (Principal SRE)'
        }, 'observability');
    }
}
exports.ObservabilityQuestioner = ObservabilityQuestioner;
