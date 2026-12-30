"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabasesQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const application_developer_js_1 = __importDefault(require("../databases-questions/application-developer.js"));
const backend_engineer_js_1 = __importDefault(require("../databases-questions/backend-engineer.js"));
const database_engineer_js_1 = __importDefault(require("../databases-questions/database-engineer.js"));
const principal_data_engineer_js_1 = __importDefault(require("../databases-questions/principal-data-engineer.js"));
const databases_categories_js_1 = require("../databases-questions/databases-categories.js");
class DatabasesQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = databases_categories_js_1.DATABASES_CATEGORIES;
    constructor() {
        super(application_developer_js_1.default, backend_engineer_js_1.default, database_engineer_js_1.default, principal_data_engineer_js_1.default, {
            easy: 'The category is Databases & SQL (Application Developer)',
            medium: 'The category is Databases & SQL (Backend Engineer)',
            hard: 'The category is Databases & SQL (Database Engineer)',
            extreme: 'The category is Databases & SQL (Principal Data Engineer)'
        }, 'databases');
    }
}
exports.DatabasesQuestioner = DatabasesQuestioner;
