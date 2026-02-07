"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const introExtraversionQuestions = [
    {
        question: 'I prefer pair programming sessions over working alone on complex problems.',
        tags: ['extraversion', 'collaboration', 'work-style']
    },
    {
        question: 'After a long day of coding, I feel energized by attending team social events.',
        tags: ['extraversion', 'energy', 'social']
    },
    {
        question: 'I actively seek out networking opportunities at tech conferences and meetups.',
        tags: ['extraversion', 'networking', 'professional-development']
    },
    {
        question: 'I think out loud when debugging or solving architectural problems.',
        tags: ['extraversion', 'problem-solving', 'communication']
    },
    {
        question: 'I prefer brainstorming in large group meetings rather than async documentation.',
        tags: ['extraversion', 'collaboration', 'meetings']
    },
    {
        question: 'I need quiet, uninterrupted time to be at my most productive.',
        tags: ['introversion', 'focus', 'work-style']
    },
    {
        question: 'I prefer written communication (Slack, email) over spontaneous video calls.',
        tags: ['introversion', 'communication', 'preference']
    },
    {
        question: 'I find back-to-back meetings draining and need recovery time afterward.',
        tags: ['introversion', 'energy', 'meetings']
    },
    {
        question: 'I prefer deep, one-on-one technical discussions over large team discussions.',
        tags: ['introversion', 'communication', 'collaboration']
    },
    {
        question: 'I work best when I can research and think through solutions independently first.',
        tags: ['introversion', 'problem-solving', 'independence']
    },
    {
        question: 'I volunteer to lead standup meetings or present demos to stakeholders.',
        tags: ['extraversion', 'leadership', 'public-speaking']
    },
    {
        question: 'I recharge by spending time alone reading documentation or learning new tech.',
        tags: ['introversion', 'energy', 'learning']
    },
    {
        question: 'I enjoy being the go-to person that teammates frequently approach for help.',
        tags: ['extraversion', 'social', 'mentorship']
    },
    {
        question: 'I prefer asynchronous code reviews over real-time pair review sessions.',
        tags: ['introversion', 'code-review', 'work-style']
    },
    {
        question: 'Open office environments help me stay energized and collaborative throughout the day.',
        tags: ['extraversion', 'environment', 'energy']
    },
    {
        question: 'I prefer working from a quiet home office rather than a busy coworking space.',
        tags: ['introversion', 'environment', 'preference']
    },
    {
        question: 'I actively participate in team-wide Slack channels and discussions.',
        tags: ['extraversion', 'communication', 'social']
    },
    {
        question: 'I need time to process feedback privately before discussing it with others.',
        tags: ['introversion', 'feedback', 'processing']
    },
    {
        question: 'I enjoy hosting or organizing team building activities and social events.',
        tags: ['extraversion', 'social', 'leadership']
    },
    {
        question: 'I prefer to observe and listen in meetings before sharing my thoughts.',
        tags: ['introversion', 'communication', 'meetings']
    },
    {
        question: 'I get excited about opportunities to mentor multiple junior developers simultaneously.',
        tags: ['extraversion', 'mentorship', 'social']
    },
    {
        question: 'I prefer one-on-one mentoring sessions over group training workshops.',
        tags: ['introversion', 'mentorship', 'preference']
    },
    {
        question: 'I find whiteboarding sessions with the team energizing and productive.',
        tags: ['extraversion', 'collaboration', 'problem-solving']
    },
    {
        question: 'I prefer to write comprehensive design docs before discussing solutions with the team.',
        tags: ['introversion', 'documentation', 'work-style']
    },
    {
        question: 'I thrive in fast-paced, interrupt-driven work environments.',
        tags: ['extraversion', 'environment', 'adaptability']
    },
    {
        question: 'I need dedicated focus time blocked on my calendar to do my best work.',
        tags: ['introversion', 'focus', 'productivity']
    },
    {
        question: 'I enjoy impromptu hallway conversations about technical problems.',
        tags: ['extraversion', 'communication', 'spontaneity']
    },
    {
        question: 'I prefer scheduled meetings with agendas over spontaneous discussions.',
        tags: ['introversion', 'planning', 'meetings']
    },
    {
        question: 'I actively seek out cross-functional collaboration opportunities.',
        tags: ['extraversion', 'collaboration', 'initiative']
    },
    {
        question: 'I prefer working on solo projects with minimal external dependencies.',
        tags: ['introversion', 'independence', 'work-style']
    },
    {
        question: 'I enjoy speaking at tech meetups or internal lunch-and-learns.',
        tags: ['extraversion', 'public-speaking', 'knowledge-sharing']
    },
    {
        question: 'I prefer contributing to open source projects asynchronously rather than joining community calls.',
        tags: ['introversion', 'communication', 'open-source']
    },
    {
        question: 'I find energy in rapid-fire brainstorming sessions with diverse perspectives.',
        tags: ['extraversion', 'collaboration', 'energy']
    },
    {
        question: 'I need solitude to formulate my architectural recommendations.',
        tags: ['introversion', 'architecture', 'thinking']
    },
    {
        question: 'I prefer mob programming sessions where everyone codes together.',
        tags: ['extraversion', 'collaboration', 'work-style']
    },
    {
        question: 'I work best with headphones on in a distraction-free environment.',
        tags: ['introversion', 'focus', 'environment']
    },
    {
        question: 'I enjoy being part of multiple cross-team initiatives simultaneously.',
        tags: ['extraversion', 'collaboration', 'multitasking']
    },
    {
        question: 'I prefer to limit my meetings to focus deeply on fewer, more complex problems.',
        tags: ['introversion', 'focus', 'depth']
    },
    {
        question: 'I get energized by explaining technical concepts to non-technical stakeholders.',
        tags: ['extraversion', 'communication', 'stakeholder-management']
    },
    {
        question: 'I prefer to share my ideas through well-written proposals rather than presentations.',
        tags: ['introversion', 'communication', 'documentation']
    }
];
exports.default = introExtraversionQuestions;
