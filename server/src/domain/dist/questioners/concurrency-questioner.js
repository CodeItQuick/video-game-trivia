"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConcurrencyQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const concurrent_novice_js_1 = __importDefault(require("../concurrency-questions/concurrent-novice.js"));
const concurrent_developer_js_1 = __importDefault(require("../concurrency-questions/concurrent-developer.js"));
const systems_engineer_js_1 = __importDefault(require("../concurrency-questions/systems-engineer.js"));
const principal_systems_engineer_js_1 = __importDefault(require("../concurrency-questions/principal-systems-engineer.js"));
const concurrency_categories_js_1 = require("../concurrency-questions/concurrency-categories.js");
class ConcurrencyQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = concurrency_categories_js_1.CONCURRENCY_CATEGORIES;
    constructor() {
        super(concurrent_novice_js_1.default, concurrent_developer_js_1.default, systems_engineer_js_1.default, principal_systems_engineer_js_1.default, {
            easy: 'The category is Concurrency (Application Developer)',
            medium: 'The category is Concurrency (Concurrent Developer)',
            hard: 'The category is Concurrency (Systems Engineer)',
            extreme: 'The category is Concurrency (Principal Systems Engineer)'
        }, 'concurrency');
    }
}
exports.ConcurrencyQuestioner = ConcurrencyQuestioner;
