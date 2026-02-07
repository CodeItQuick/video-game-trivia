"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const judgingPerceivingQuestions = [
    {
        question: 'I prefer to plan my development tasks in detail before starting to code.',
        tags: ['judging', 'planning', 'structure']
    },
    {
        question: 'I prefer to start coding and figure out the details as I go.',
        tags: ['perceiving', 'spontaneous', 'flexible']
    },
    {
        question: 'I feel satisfied when I complete tasks ahead of schedule and check them off my list.',
        tags: ['judging', 'completion', 'satisfaction']
    },
    {
        question: 'I enjoy keeping multiple tasks open so I can switch based on my interest.',
        tags: ['perceiving', 'flexibility', 'multitasking']
    },
    {
        question: 'I maintain a structured daily schedule and stick to it.',
        tags: ['judging', 'schedule', 'discipline']
    },
    {
        question: 'I prefer keeping my schedule flexible to adapt to interesting opportunities.',
        tags: ['perceiving', 'adaptability', 'openness']
    },
    {
        question: 'I make decisions quickly to maintain project momentum.',
        tags: ['judging', 'decisive', 'momentum']
    },
    {
        question: 'I prefer to keep options open and delay decisions until necessary.',
        tags: ['perceiving', 'options', 'deliberation']
    },
    {
        question: 'I feel stressed when projects lack clear deadlines and milestones.',
        tags: ['judging', 'structure', 'deadlines']
    },
    {
        question: 'I feel energized by projects with open-ended timelines and evolving requirements.',
        tags: ['perceiving', 'flexibility', 'evolution']
    },
    {
        question: 'I organize my codebase, files, and documentation systematically.',
        tags: ['judging', 'organization', 'systematic']
    },
    {
        question: 'I have a more organic approach to organizing code and documentation.',
        tags: ['perceiving', 'organic', 'informal']
    },
    {
        question: 'I prefer following established workflows and processes consistently.',
        tags: ['judging', 'process', 'consistency']
    },
    {
        question: 'I prefer adapting my workflow based on the specific situation.',
        tags: ['perceiving', 'adaptability', 'situational']
    },
    {
        question: 'I feel uncomfortable with ambiguous requirements and push for clarity early.',
        tags: ['judging', 'clarity', 'definition']
    },
    {
        question: 'I\'m comfortable starting with ambiguous requirements and refining as I learn.',
        tags: ['perceiving', 'ambiguity', 'iterative']
    },
    {
        question: 'I create detailed sprint plans with specific task breakdowns.',
        tags: ['judging', 'planning', 'detail']
    },
    {
        question: 'I prefer high-level sprint goals with flexibility in execution.',
        tags: ['perceiving', 'flexibility', 'high-level']
    },
    {
        question: 'I prioritize finishing current work before starting new tasks.',
        tags: ['judging', 'completion', 'focus']
    },
    {
        question: 'I enjoy exploring new ideas even when current work isn\'t finished.',
        tags: ['perceiving', 'exploration', 'curiosity']
    },
    {
        question: 'I set personal deadlines even when none are externally imposed.',
        tags: ['judging', 'self-discipline', 'deadlines']
    },
    {
        question: 'I work best under the pressure of approaching deadlines.',
        tags: ['perceiving', 'pressure', 'last-minute']
    },
    {
        question: 'I maintain a prioritized backlog and work through it systematically.',
        tags: ['judging', 'prioritization', 'systematic']
    },
    {
        question: 'I pick tasks based on what feels most interesting or urgent in the moment.',
        tags: ['perceiving', 'spontaneous', 'interest-driven']
    },
    {
        question: 'I prefer to resolve architectural debates quickly and move forward.',
        tags: ['judging', 'decisive', 'resolution']
    },
    {
        question: 'I prefer to continue exploring architectural options even after initial consensus.',
        tags: ['perceiving', 'exploration', 'open-ended']
    },
    {
        question: 'I create and maintain comprehensive TODO lists and task trackers.',
        tags: ['judging', 'tracking', 'lists']
    },
    {
        question: 'I keep mental notes and prefer minimal formal task tracking.',
        tags: ['perceiving', 'informal', 'minimal-process']
    },
    {
        question: 'I feel satisfied when I can close a sprint with all planned work completed.',
        tags: ['judging', 'completion', 'planning']
    },
    {
        question: 'I feel satisfied when I\'ve explored interesting problems, regardless of completion.',
        tags: ['perceiving', 'exploration', 'process-oriented']
    },
    {
        question: 'I prefer making firm commitments about deliverables and timelines.',
        tags: ['judging', 'commitment', 'firm']
    },
    {
        question: 'I prefer keeping commitments flexible until more information emerges.',
        tags: ['perceiving', 'flexibility', 'adaptive']
    },
    {
        question: 'I establish coding standards and expect consistent adherence.',
        tags: ['judging', 'standards', 'consistency']
    },
    {
        question: 'I view coding standards as guidelines that can flex based on context.',
        tags: ['perceiving', 'flexibility', 'context-dependent']
    },
    {
        question: 'I prefer waterfall or structured agile approaches with clear phases.',
        tags: ['judging', 'structure', 'phases']
    },
    {
        question: 'I prefer continuous discovery and delivery without rigid phases.',
        tags: ['perceiving', 'continuous', 'fluid']
    },
    {
        question: 'I feel most productive when I\'ve planned my entire week in advance.',
        tags: ['judging', 'planning', 'productivity']
    },
    {
        question: 'I feel most productive when I can respond to what seems most important each day.',
        tags: ['perceiving', 'responsive', 'dynamic']
    },
    {
        question: 'I prefer to settle on a technical approach and execute it thoroughly.',
        tags: ['judging', 'commitment', 'execution']
    },
    {
        question: 'I prefer to experiment with multiple technical approaches in parallel.',
        tags: ['perceiving', 'experimentation', 'parallel']
    },
    {
        question: 'I like wrapping up work completely before the end of the day.',
        tags: ['judging', 'closure', 'completion']
    },
    {
        question: 'I\'m comfortable leaving work in progress and picking it up later.',
        tags: ['perceiving', 'work-in-progress', 'comfort']
    }
];
exports.default = judgingPerceivingQuestions;
