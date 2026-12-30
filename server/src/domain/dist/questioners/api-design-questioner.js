"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiDesignQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const api_consumer_js_1 = __importDefault(require("../api-design-questions/api-consumer.js"));
const api_developer_js_1 = __importDefault(require("../api-design-questions/api-developer.js"));
const api_designer_js_1 = __importDefault(require("../api-design-questions/api-designer.js"));
const principal_api_architect_js_1 = __importDefault(require("../api-design-questions/principal-api-architect.js"));
const api_design_categories_js_1 = require("../api-design-questions/api-design-categories.js");
class ApiDesignQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = api_design_categories_js_1.API_DESIGN_CATEGORIES;
    constructor() {
        super(api_consumer_js_1.default, api_developer_js_1.default, api_designer_js_1.default, principal_api_architect_js_1.default, {
            easy: 'The category is APIs & HTTP (API Consumer)',
            medium: 'The category is APIs & HTTP (API Developer)',
            hard: 'The category is APIs & HTTP (API Designer)',
            extreme: 'The category is APIs & HTTP (Principal API Architect)'
        }, 'api_design');
    }
}
exports.ApiDesignQuestioner = ApiDesignQuestioner;
