"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerDiscoveryQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../customer-discovery-questions/junior.js"));
const mid_js_1 = __importDefault(require("../customer-discovery-questions/mid.js"));
const senior_js_1 = __importDefault(require("../customer-discovery-questions/senior.js"));
const staff_js_1 = __importDefault(require("../customer-discovery-questions/staff.js"));
const customer_discovery_categories_js_1 = require("../customer-discovery-questions/customer-discovery-categories.js");
class CustomerDiscoveryQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = customer_discovery_categories_js_1.CUSTOMER_DISCOVERY_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Customer Discovery (Junior Discovery Engineer)',
            medium: 'The category is Customer Discovery (Mid-level Discovery Engineer)',
            hard: 'The category is Customer Discovery (Senior Discovery Engineer)',
            extreme: 'The category is Customer Discovery (Staff Discovery Engineer)'
        }, 'customer_discovery');
    }
}
exports.CustomerDiscoveryQuestioner = CustomerDiscoveryQuestioner;
