import type { RawQuestion } from '../questioners/tiered-questioner.js';

const seniorQuestions: RawQuestion[] = [
    {
        setup: 'A model has a training cutoff of March 2025. A payments library renamed its charge call in July 2025. In November 2025, the model writes the old call name for your team.',
        question: 'What is the most likely cause?',
        a: 'Prompt wording',
        b: 'Random sampling',
        c: 'Training cutoff',
        e: 'Context overflow',
        mmr: 750,
        tags: ['Model Knowledge', 'Diagnosis'],
        explanation: 'The library changed after the model was trained, so the model knows only the old name. A new ' +
            'prompt wording or a new sample cannot give the model a name that it never saw.'
    },
    {
        setup: 'An alert fired 12 times last month. The on-call log holds each alert that fired. It holds no record of an outage that fired no alert. A manager says the alert catches every outage.',
        question: 'What does the log support?',
        a: 'Full coverage',
        b: 'Zero coverage',
        c: 'Nothing on misses',
        e: 'Too many alerts',
        mmr: 750,
        tags: ['Alerting', 'Evidence'],
        explanation: 'The log records only the alerts that fired. An outage that fired no alert is not in it, so the ' +
            'log cannot show how many outages the alert missed.'
    },
];

export default seniorQuestions;
