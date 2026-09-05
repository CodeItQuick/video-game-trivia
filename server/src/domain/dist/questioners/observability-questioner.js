"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObservabilityQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const on_call_developer_js_1 = __importDefault(require("../observability_questions/on_call_developer.js"));
const service_owner_js_1 = __importDefault(require("../observability_questions/service_owner.js"));
const sre_js_1 = __importDefault(require("../observability_questions/sre.js"));
const principal_sre_js_1 = __importDefault(require("../observability_questions/principal_sre.js"));
class ObservabilityQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    constructor() {
        super(on_call_developer_js_1.default, service_owner_js_1.default, sre_js_1.default, principal_sre_js_1.default, {
            easy: 'The category is Observability (On-Call Developer)',
            medium: 'The category is Observability (Service Owner)',
            hard: 'The category is Observability (Site Reliability Engineer)',
            extreme: 'The category is Observability (Principal SRE)'
        });
    }
}
exports.ObservabilityQuestioner = ObservabilityQuestioner;
