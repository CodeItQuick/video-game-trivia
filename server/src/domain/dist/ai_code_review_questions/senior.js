"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewSeniorQuestions = [
    {
        setup: 'A study ran static analysis before and after 302,600 AI-authored commits, then tracked each introduced issue.',
        question: 'What share survived to the latest revision?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 23 percent',
        e: 'About 70 percent',
        mmr: 300,
        tags: ['Generated Code Defects', 'Issue Survival'],
        explanation: 'More than 15 percent of commits from every assistant studied introduced at least one issue, mostly code ' +
            'smells, and 22.7 percent of the introduced issues survived to the latest version of the repository. These ' +
            'are analyzer findings rather than confirmed failures, but they passed whatever review the projects ran. What ' +
            'review misses accumulates.'
    },
    {
        setup: 'Agent pull requests in a large dataset often duplicate code the repository already provides.',
        question: 'How did reviewer sentiment toward them compare with human ones?',
        a: 'More hostile',
        b: 'More skeptical',
        c: 'More positive',
        e: 'More confused',
        mmr: 300,
        tags: ['Human Review', 'Reviewer Sentiment'],
        explanation: 'Agents disregarded code reuse and produced more redundancy than human developers, yet reviewers ' +
            'expressed more neutral or positive emotion toward the AI contributions. The authors read this as the surface ' +
            'plausibility of AI code masking redundancy. A tidy-looking diff draws less scrutiny than its content earns.'
    },
    {
        setup: 'Self-repair on GPT-4 programs stalls after one round. You can change who writes the feedback.',
        question: 'Which feedback source unlocked the largest gains?',
        a: 'Same model',
        b: 'Smaller model',
        c: 'Expert human',
        e: 'Random sampling',
        mmr: 300,
        tags: ['Verification & Tests', 'Feedback Quality'],
        explanation: 'Self-repair was bottlenecked by the feedback stage: feedback from expert human programmers on GPT-4 ' +
            'programs, and from GPT-4 on GPT-3.5 programs, unlocked gains that a model\'s own feedback did not. Tests that ' +
            'a model writes for itself also bias its repairs. The quality of the critique limits the repair, so the ' +
            'reviewer cannot be the author.'
    },
    {
        setup: 'An agent feeds execution errors back into the model for up to five repair rounds.',
        question: 'Which error type is hardest to repair this way?',
        a: 'Syntax errors',
        b: 'Name errors',
        c: 'Assertion failures',
        e: 'Import errors',
        mmr: 300,
        tags: ['Verification & Tests', 'Repair Limits'],
        explanation: 'Across seven 2025 models, iterative self-repair raised pass rates, but assertion errors, which are ' +
            'logic mistakes, were repaired only about 45 percent of the time. Syntax and name errors were repaired at much ' +
            'higher rates. The loop fixes what the interpreter can name, and leaves the wrong-answer bugs for the human ' +
            'reviewer.'
    },
    {
        setup: 'Your AI review bot posts long, multi-paragraph comments, and developers ignore most of them.',
        question: 'Which comment feature best predicts a developer acting?',
        a: 'Severity label',
        b: 'Longer rationale',
        c: 'Inline code suggestion',
        e: 'Emoji reaction',
        mmr: 300,
        tags: ['AI Reviewers', 'Comment Form'],
        explanation: 'Across 54,791 comments from five agents, an inline code suggestion was the strongest predictor of ' +
            'resolution, and lengthy, complex comments were less likely to be acted on. A study of 16 review actions found ' +
            'the same: concise comments with code snippets, triggered manually, led to changes. Tool design decides ' +
            'whether a review comment does anything.'
    },
    {
        setup: 'An industrial team added an LLM reviewer to 1,568 pull requests and tracked closure time.',
        question: 'What happened to average closure time?',
        a: 'Fell sharply',
        b: 'Stayed flat',
        c: 'Rose noticeably',
        e: 'Fell slightly',
        mmr: 300,
        tags: ['AI Reviewers', 'Review Time'],
        explanation: 'Developers resolved 73.8 percent of the automated comments, and most reported a minor quality ' +
            'improvement, yet average closure time rose from 5 hours 52 minutes to 8 hours 20 minutes, with trends that ' +
            'varied by project. Faulty reviews, unnecessary corrections and irrelevant comments all cost time. Whether an ' +
            'AI reviewer saves time is contested across settings, and here it did not.'
    },
    {
        setup: 'Across 300 projects, pull requests got code suggestions from human reviewers and from AI review agents.',
        question: 'How did adoption of AI suggestions compare with human ones?',
        a: 'Much higher',
        b: 'Equal rate',
        c: 'Significantly lower',
        e: 'Slightly higher',
        mmr: 300,
        tags: ['AI Reviewers', 'Suggestion Adoption'],
        explanation: 'AI agent suggestions were adopted at a significantly lower rate, and over half of the unadopted ones ' +
            'were incorrect or were addressed by a different fix. When they were adopted, they added significantly more ' +
            'complexity and code size than human suggestions. Incorrect suggestions are also the leading reason that agent ' +
            'comments stay unresolved.'
    },
    {
        setup: 'A team plans to drop human review wherever an AI reviewer already comments on every change.',
        question: 'Which feedback did humans supply that AI agents did not?',
        a: 'Style fixes',
        b: 'Typo catches',
        c: 'Knowledge transfer',
        e: 'Formatting rules',
        mmr: 300,
        tags: ['Human Review', 'Human Contribution'],
        explanation: 'Human reviewers gave feedback that agents did not, on understanding, testing and knowledge transfer, ' +
            'and they exchanged 11.8 percent more rounds when the code was AI-generated. Reviews of agent pull requests ' +
            'still spend much of their attention on documentation, refactoring and style. Dropping the human removes the ' +
            'part of review that agents do not replace.'
    },
    {
        setup: 'Some agent pull requests got reviews only from review agents, and others only from humans.',
        question: 'How did the agent-only merge rate compare?',
        a: 'Slightly higher',
        b: 'Equal rate',
        c: 'Much lower',
        e: 'Slightly lower',
        mmr: 300,
        tags: ['AI Reviewers', 'Agent-Only Review'],
        explanation: 'Pull requests with agent-only review merged at 45.2 percent, against 68.37 percent with human-only ' +
            'review, and were abandoned more often. Twelve of 13 review agents had an average signal ratio, the share of ' +
            'comments that mattered, below 60 percent. Selection into agent-only review is not random, but the industry ' +
            'claim that agents can run review without people is not what the data shows.'
    },
    {
        setup: 'A mining study counts reviews on AI-generated pull requests to estimate how much humans oversee agents.',
        question: 'What do most AI-generated pull requests actually receive?',
        a: 'Two human reviews',
        b: 'One human review',
        c: 'No human review',
        e: 'Three human reviews',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Oversight'],
        explanation: 'Most AI-generated pull requests receive no review at all, and the reviews they do get are dominated by ' +
            'AI agents, with human involvement often reduced to steering the agent. One analysis found 75.8 percent of ' +
            'agent pull requests with no recorded human review. Review counts in mining studies are a poor proxy for human ' +
            'oversight.'
    }
];
exports.default = aiCodeReviewSeniorQuestions;
