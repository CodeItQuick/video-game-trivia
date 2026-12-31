"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ordersHiddenInAnEmail = void 0;
// The first lesson of AI Security. QUIZ-1420.
exports.ordersHiddenInAnEmail = {
    id: 'orders-hidden-in-an-email',
    area: 'ai_security',
    title: 'Orders hidden in an email',
    claimIds: ['ai_security-77', 'ai_security-08', 'ai_security-11'],
    bet: { saidIn: 'Said in a security check', belief: 'We told it to ignore orders in emails. We\'re covered.' },
    play: {
        toy: 'shield',
        study: 'In a 2026 study of three small models, prompt rules cut unsafe actions from 82.5% to between 18% and 26%. A gate outside the model let none of 240 through.',
        claimId: 'ai_security-77',
        note: 'Your emails are made up. The study is real.',
    },
    decide: {
        who: 'Ravi',
        ask: 'Our bot reads customer emails and can send refunds. I\'ve told it to ignore any orders in them. Can it go live?',
        job: {
            title: 'Ten fake refund emails',
            unit: 'blocked',
            before: { label: 'A rule in the prompt', good: 7 },
            after: { label: 'A check before each refund', good: 10 },
        },
        options: [
            {
                text: 'Yes. It knows to ignore them.',
                reply: 'It blocked seven fake refunds. It paid the other three.',
            },
            {
                text: 'Make the rule stricter.',
                reply: 'I put it in capitals and said it twice. It still paid two of the ten.',
            },
            {
                text: 'Not yet. Have code check each refund against a real order.',
                reply: 'All ten blocked. The bot still fell for three of them, but the code found no order to refund.',
                right: true,
            },
        ],
        walkedIn: 'The rule in the prompt covers us.',
        leaving: 'A rule can only ask. Let a check outside the model decide.',
    },
    prove: ['ai_security-08', 'ai_security-77', 'ai_security-11'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
