// One question with three explanations: one good, two bad. QUIZ-1327.
//
// No bank holds this question. It shows what the explanation review of `explanation-brief-2` accepts.
// `explanation-pair-reviews.json` holds the expected review of each explanation, in the same order.
// An author wrote those reviews by hand. They are not the output of an agent.
//
// The file has the shape of a bank, so `npm run explanation-input` and `npm run blind-questions` read it.
const question = {
    format: 'standard',
    setup: 'You give an AI tool a screenshot of a booking form and ask for a working web page. You put the result beside the screenshot, and the two look the same. Nobody has clicked anything yet.',
    question: 'What do you do before you give the page to customers?',
    a: 'Compare the two pictures again at a larger zoom, to catch small differences in the layout',
    b: 'Ask the tool to list the parts that it built, and compare the list with the screenshot',
    c: 'Make a booking from start to end, and look for it in the list of bookings',
    e: 'Give the same screenshot to a second tool, and compare the two pages',
    mmr: 100,
    tags: ['Verification'],
    intent: {
        learningObjective: 'Choose a check that runs the behavior that matters.',
        assessmentType: 'practical-application',
        intendedAudience: 'a junior developer',
        requiredKnowledge: ['what a web form does'],
        essentialContext: ['the page looks the same as the screenshot', 'nobody clicked anything'],
        evidenceClaimIds: ['vibe_coding-96'],
    },
};

const explanationPair = [
    {
        ...question,
        explanation: 'You compared only how the page looks, and nobody clicked anything. A check proves only the behavior that it runs. A larger zoom can find a wrong margin, but it cannot find a booking that is never saved. On your next project, name the behavior that must work, and run it before you accept the result. In a 2025 test of 127 pages, AI models made the interactive parts worse than the static page. That test does not say how often your tool fails.',
    },
    {
        ...question,
        explanation: 'Interaction2Code tested AI models on 127 pages and 374 interactions in 2025. The models made the static page better than the interactive parts. So the layout ranks first, and the interactive parts rank last.',
    },
    {
        ...question,
        explanation: 'Nobody clicked anything, and a check proves only the behavior that it runs. A larger zoom cannot find a booking that is never saved. The tool also told you that it left the Save button without code, so the booking fails. In a 2025 test of 127 pages, AI models made the interactive parts worse than the static page, because their training rewards pixels and not clicks. On your next project, run the behavior that must work before you accept the result.',
    },
];

export default explanationPair;
