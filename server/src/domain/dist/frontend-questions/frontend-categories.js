"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FRONTEND_CATEGORIES = void 0;
/**
The six subcategories a player can draft a Frontend sitting from.
QUIZ-1091.

The bank used to carry free first tags such as CSS, JavaScript, Browser and
Performance across forty questions. Every question now carries exactly two
tags: one of these categories, which drives the topic picker, and one free
descriptive tag, which keeps the mastery map and the topic chips informative.

The lines are cut by the outcomes a frontend developer is answerable for:
whether every user can use the page, how fast it loads for real users, how
smoothly it runs once loaded, whether the script and its handling of the page
are correct, whether the layout holds across screens and browsers, and what
the framework and the build cost. Each one passes all three tests in
CONTEXT.md. None is named after one tool or library.

The L3 ledger (docs/research/practice/frontend.md) holds at least 16 keyable
claims on each line. Pass 3 probed the four lines that held no claims before the
lines were drawn, as converting-a-bank-to-categories asks when the claims sit in
fewer than half the candidate lines.

**HTML was rejected as a line.** It is a language, not a subject. Its
questions ask what semantic markup gives assistive technology, so they carry
Accessibility.

**Browser APIs was rejected.** It is named after a tool surface, and most of
its questions are specification behavior. Storage and service workers carry
JavaScript & the DOM.

**Web Components was rejected.** It is one technology. Its one question asks
how styles stay out of a component, so it carries CSS & Layout.

**Testing frontend code was rejected.** It fails ADR 0003: software_testing
owns test practice and flaky tests.

**Security was rejected.** It fails ADR 0003: security owns XSS and the npm
supply chain.

**Performance was split in two.** Load & Field Performance asks how fast a
page arrives for real users. Rendering & Runtime Performance asks what the page
costs the main thread after it arrives. The evidence and the fixes differ.
*/
exports.FRONTEND_CATEGORIES = [
    'Accessibility',
    'Load & Field Performance',
    'Rendering & Runtime Performance',
    'JavaScript & the DOM',
    'CSS & Layout',
    'Frameworks & Tooling',
];
