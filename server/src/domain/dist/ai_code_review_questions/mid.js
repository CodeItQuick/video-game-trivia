"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewMidQuestions = [
    {
        setup: 'A generated function fails one test. You expect a single wrong token and a one-minute fix.',
        question: 'What does incorrect LLM code usually contain instead?',
        a: 'One-character typos',
        b: 'Missing imports',
        c: 'Multi-line errors',
        e: 'Wrong indentation',
        mmr: 200,
        tags: ['Generated Code Defects', 'Error Shape'],
        explanation: 'An analysis of incorrect code from six models found errors that are usually non-trivial, span several ' +
            'lines and sit in various locations with various root causes. Generated code also tends to be shorter yet more ' +
            'complex than a canonical solution. Budget for reading the whole function against the requirement, not for ' +
            'hunting one typo.'
    },
    {
        setup: 'A study compared over 500,000 human-written and LLM-written Python and Java samples by defect type.',
        question: 'Which issue was more typical of the LLM samples?',
        a: 'Deep nesting',
        b: 'Long methods',
        c: 'Unused constructs',
        e: 'Legacy workarounds',
        mmr: 200,
        tags: ['Generated Code Defects', 'Defect Profile'],
        explanation: 'LLM-written code from ChatGPT, DeepSeek-Coder and Qwen-Coder was simpler and more repetitive, and more ' +
            'prone to unused constructs and hardcoded debugging. Human code concentrated the structural complexity and ' +
            'maintainability issues of mature codebases. The two profiles differ in kind, so a review checklist written for ' +
            'human mistakes points at the wrong places.'
    },
    {
        setup: 'You ask an LLM whether a function meets its written requirement, and to explain and fix any problem.',
        question: 'What does requesting the explanation and fix do to accuracy?',
        a: 'Improves it',
        b: 'Leaves it unchanged',
        c: 'Worsens it',
        e: 'Makes it random',
        mmr: 200,
        tags: ['AI Reviewers', 'Requirement Checks'],
        explanation: 'LLMs asked whether code meets a natural-language requirement often misclassify correct code as ' +
            'non-compliant, and prompts that require an explanation and a proposed correction raised the misjudgment rate. ' +
            'More detailed instructions made the reviewer less reliable, not more. Check the proposed fix against tests ' +
            'before you treat the verdict as evidence.'
    },
    {
        setup: 'An open model generated C code for a set of tasks. It was then asked to find errors in that code.',
        question: 'How well did it detect its own errors?',
        a: 'Near flawlessly',
        b: 'Better than tests',
        c: 'Very poorly',
        e: 'Like a human',
        mmr: 200,
        tags: ['Verification & Tests', 'Self-Review'],
        explanation: 'The models performed very poorly at detecting either errors or safety issues in the code they had ' +
            'generated. They were much better at fixing the code once they were handed failing tests or analyzer reports. ' +
            'Asking the author to review its own work skips the step that makes repair work: an external signal that ' +
            'something is wrong.'
    },
    {
        setup: 'Your team posts an LLM review on every pull request before a human reviewer opens it.',
        question: 'How many more high-severity issues did humans then catch?',
        a: 'Two times more',
        b: 'Few more',
        c: 'No more',
        e: 'Half as many',
        mmr: 200,
        tags: ['AI Reviewers', 'Anchoring'],
        explanation: 'In a controlled experiment with 29 professional developers, reviewers who started from an automated ' +
            'review found more low-severity issues and no more high-severity ones than a fully manual review. They focused ' +
            'on the locations the LLM flagged, saved no time and were no more confident. The AI review shaped where people ' +
            'looked rather than adding what they missed.'
    },
    {
        setup: 'Two pull requests each carry a wrong suggested revision. One edits a simple getter, the other a dense concurrency routine.',
        question: 'Where are reviewers likelier to accept the wrong revision?',
        a: 'The getter',
        b: 'Equally likely',
        c: 'The concurrency routine',
        e: 'Neither one',
        mmr: 200,
        tags: ['Human Review', 'Complexity'],
        explanation: 'In an experiment with 385 participants, higher code complexity significantly increased over-compliance, ' +
            'meaning reviewers accepted incorrect suggested revisions more often. Outside software, a systematic review ' +
            'ties automation bias to how hard the output is to verify. The hardest code to check is where a ready-made ' +
            'suggestion is most likely to be waved through.'
    },
    {
        setup: 'Reviewers saw one suggested revision. Some were told a human wrote it, and others were told an AI did.',
        question: 'How did the AI label change acceptance?',
        a: 'Much lower',
        b: 'Much higher',
        c: 'Stayed the same',
        e: 'Lower when wrong',
        mmr: 200,
        tags: ['Human Review', 'Provenance'],
        explanation: 'With correctness held fixed, the provenance label had no statistically supported effect on whether ' +
            'reviewers accepted the revision, and it did not change the effect of complexity either. Knowing that code is ' +
            'AI-generated did not make reviewers stricter. A label on a pull request is information, not a review practice.'
    },
    {
        setup: 'A review tool attaches a plain-language explanation to every AI-generated assertion it proposes.',
        question: 'What did explanations do to judging accuracy?',
        a: 'Raised it greatly',
        b: 'Raised it slightly',
        c: 'Negligible benefit',
        e: 'Removed all errors',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Explanations'],
        explanation: 'Explanations gave no overall accuracy benefit, and low-quality explanations lowered accuracy while they ' +
            'raised confidence. In a separate study, fully explained AI code reviews earned the most trust without earning ' +
            'the most agreement. Reviews of automation bias reach the same place: an explanation can make an output feel ' +
            'checked without anyone checking it.'
    },
    {
        setup: 'A developer accepts an AI suggestion, then keeps editing the same code for half an hour.',
        question: 'What share of accepted suggestions did developers keep?',
        a: 'About 95 percent',
        b: 'About 75 percent',
        c: 'About 52 percent',
        e: 'About 10 percent',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Trust Revision'],
        explanation: 'Developers often reversed their trust decisions after accepting, keeping only 52 percent of the original ' +
            'suggestions. They judged trustworthiness mainly by how comprehensible the code was and whether it looked ' +
            'correct, and acceptance also varied with their expertise in the language and the file they were in. An ' +
            'accept click is a provisional decision, not a verdict.'
    },
    {
        setup: 'Developers on your team both over-trust and under-trust AI code. You can change one thing in the tooling.',
        question: 'Which change reduced both kinds of misplaced reliance?',
        a: 'Confidence scores',
        b: 'Longer explanations',
        c: 'Cheaper execution checks',
        e: 'Provenance labels',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Validation Cost'],
        explanation: 'Live programming, which shows runtime values continuously, lowered the cost of validating AI programs ' +
            'by running them and reduced both over- and under-reliance. A test-driven workflow that clarified intent made ' +
            'programmers significantly more likely to evaluate AI code correctly, with less cognitive load. Making ' +
            'execution cheap beat adding more words.'
    }
];
exports.default = aiCodeReviewMidQuestions;
