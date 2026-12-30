"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevOpsQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const rookie_js_1 = __importDefault(require("../devops-questions/rookie.js"));
const sre_js_1 = __importDefault(require("../devops-questions/sre.js"));
const platform_js_1 = __importDefault(require("../devops-questions/platform.js"));
const staff_js_1 = __importDefault(require("../devops-questions/staff.js"));
const devops_categories_js_1 = require("../devops-questions/devops-categories.js");
class DevOpsQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = devops_categories_js_1.DEVOPS_CATEGORIES;
    constructor() {
        super(rookie_js_1.default, sre_js_1.default, platform_js_1.default, staff_js_1.default, {
            easy: 'The category is DevOps (Rookie)',
            medium: 'The category is DevOps (SRE)',
            hard: 'The category is DevOps (Platform Engineer)',
            extreme: 'The category is DevOps (Staff Platform Engineer)'
        }, 'devops');
    }
}
exports.DevOpsQuestioner = DevOpsQuestioner;
