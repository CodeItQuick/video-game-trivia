"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PilotDeliveryQuestioner = void 0;
const tiered_questioner_js_1 = require("./tiered-questioner.js");
const junior_js_1 = __importDefault(require("../pilot-delivery-questions/junior.js"));
const mid_js_1 = __importDefault(require("../pilot-delivery-questions/mid.js"));
const senior_js_1 = __importDefault(require("../pilot-delivery-questions/senior.js"));
const staff_js_1 = __importDefault(require("../pilot-delivery-questions/staff.js"));
const pilot_delivery_categories_js_1 = require("../pilot-delivery-questions/pilot-delivery-categories.js");
class PilotDeliveryQuestioner extends tiered_questioner_js_1.TieredQuestioner {
    categories = pilot_delivery_categories_js_1.PILOT_DELIVERY_CATEGORIES;
    constructor() {
        super(junior_js_1.default, mid_js_1.default, senior_js_1.default, staff_js_1.default, {
            easy: 'The category is Pilots & Handover (Junior Delivery Engineer)',
            medium: 'The category is Pilots & Handover (Mid-level Delivery Engineer)',
            hard: 'The category is Pilots & Handover (Senior Delivery Engineer)',
            extreme: 'The category is Pilots & Handover (Staff Delivery Engineer)'
        }, 'pilot_delivery');
    }
}
exports.PilotDeliveryQuestioner = PilotDeliveryQuestioner;
