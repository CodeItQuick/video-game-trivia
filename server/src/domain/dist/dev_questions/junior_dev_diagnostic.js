"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDevDiagnosticQuestions = [
    {
        question: "You're assigned a new ticket: 'Add a discount code field to checkout.' Which of these best describes how your first hour on it goes?",
        options: [
            { text: 'You start coding the field based on the ticket title, without reading the rest of the description.', trait: 'Skims the ticket', category: 'failure' },
            { text: 'You read the ticket fully, then build the whole change yourself end-to-end without needing anyone\'s input.', trait: 'Implements scoped tasks unsupervised', category: 'strength' },
            { text: 'You re-read the ticket several times but don\'t start, because the exact validation rules aren\'t spelled out.', trait: 'Freezes on ambiguity', category: 'failure' },
            { text: 'You start coding, hit an error almost immediately, and message a teammate before trying anything yourself.', trait: 'Can\'t self-debug', category: 'failure' },
            { text: 'You start coding, hit an error, spend a few minutes trying to solve it, then ask a teammate once you\'re genuinely stuck.', trait: 'Asks for help when truly stuck', category: 'strength' },
            { text: 'You start immediately, but it takes most of the hour just to find where checkout fields are defined.', trait: 'Painfully slow output', category: 'failure' }
        ]
    },
    {
        question: "You're implementing the discount code field and the checkout page starts throwing an error you don't recognize. What actually happens next?",
        options: [
            { text: 'You immediately post the error in a team channel and wait for someone else to explain it.', trait: 'Can\'t self-debug', category: 'failure' },
            { text: 'You spend a solid stretch trying to isolate the error yourself, then ask a specific, well-formed question once you\'re stuck.', trait: 'Asks for help when truly stuck', category: 'strength' },
            { text: 'You trace the error back through the existing checkout code to see how similar fields handle validation.', trait: 'Reads and navigates existing code', category: 'strength' },
            { text: 'You recognize the error as a common language or framework issue you already know how to fix.', trait: 'Knows core language/tooling basics', category: 'strength' },
            { text: 'You eventually fix it, but it takes hours longer than it would take a more experienced teammate.', trait: 'Painfully slow output', category: 'failure' },
            { text: 'You resolve it on your own and finish the rest of the change without further help.', trait: 'Implements scoped tasks unsupervised', category: 'strength' }
        ]
    },
    {
        question: 'The discount field works and the ticket looks done. What happens as you wrap up?',
        options: [
            { text: 'You mark it done without rereading the ticket to check you covered everything it asked for.', trait: 'Skims the ticket', category: 'failure' },
            { text: 'You\'re not sure if an edge case in the ticket is fully handled, and you sit on the uncertainty instead of raising it.', trait: 'Freezes on ambiguity', category: 'failure' },
            { text: 'You compare your change against how similar fields are implemented elsewhere, to make sure it\'s consistent.', trait: 'Reads and navigates existing code', category: 'strength' },
            { text: 'You clean up the code using the language conventions you already know well.', trait: 'Knows core language/tooling basics', category: 'strength' },
            { text: 'A late edge-case bug shows up in review, and you need a teammate to help you understand why it\'s happening.', trait: 'Can\'t self-debug', category: 'failure' },
            { text: 'You flag the one part of the ticket you\'re unsure about to the requester before calling it done.', trait: 'Asks for help when truly stuck', category: 'strength' }
        ]
    }
];
exports.default = juniorDevDiagnosticQuestions;
