"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const security_analyst_js_1 = __importDefault(require("../security-questions/security-analyst.js"));
const penetration_tester_js_1 = __importDefault(require("../security-questions/penetration-tester.js"));
const security_engineer_js_1 = __importDefault(require("../security-questions/security-engineer.js"));
const ciso_js_1 = __importDefault(require("../security-questions/ciso.js"));
const security_categories_js_1 = require("../security-questions/security-categories.js");
class SecurityQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = security_categories_js_1.SECURITY_CATEGORIES;
    constructor() {
        super(security_analyst_js_1.default, penetration_tester_js_1.default, security_engineer_js_1.default, ciso_js_1.default, {
            easy: 'The category is Security Awareness (Security Analyst)',
            medium: 'The category is Security Awareness (Penetration Tester)',
            hard: 'The category is Security Awareness (Security Engineer)',
            extreme: 'The category is Security Awareness (CISO)'
        }, 'security');
    }
}
exports.SecurityQuestioner = SecurityQuestioner;
