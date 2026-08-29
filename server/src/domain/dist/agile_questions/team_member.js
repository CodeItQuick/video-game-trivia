"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const teamMemberQuestions = [
    {
        question: 'What is a Sprint in Scrum?',
        a: 'A release cycle running three to six months from planning to delivery',
        b: 'A meeting held once a project ends to review how it went',
        c: 'A fixed-length iteration, one to four weeks, ending in a usable increment',
        d: 'A time-box in which the team completes an agreed set of work',
        e: 'A planning session where the team estimates all the remaining work',
        f: 'A continuous flow of work with no fixed deadlines or iterations',
        mmr: 250,
        tags: ['Scrum', 'Fundamentals']
    },
    {
        question: 'Your daily standup has become each person reporting status to the lead. What has been lost?',
        a: 'Nothing — reporting upward is what the event exists to achieve',
        b: 'The chance for the lead to hand out that day\'s tasks efficiently',
        c: 'It is the developers\' event, for replanning their own route to the goal',
        d: 'The team stopped coordinating with each other and started reporting',
        e: 'The opportunity to pull additional backlog items into the current sprint',
        f: 'The chance to demonstrate yesterday\'s finished work to stakeholders',
        mmr: 250,
        tags: ['Scrum', 'Facilitation']
    },
    {
        question: 'What is a Product Backlog?',
        a: 'A fixed list of requirements agreed and signed off at project start',
        b: 'A log of the bugs and defects that testing has found so far',
        c: 'An ordered, continuously refined list of everything the product might need',
        d: 'A living, prioritised list of the whole scope of work',
        e: 'The sprint task board that developers use to track their daily work',
        f: 'A record of every completed feature, kept for audit purposes',
        mmr: 250,
        tags: ['Scrum', 'Fundamentals']
    },
    {
        question: 'A new Scrum Master starts assigning tasks and chasing individuals for updates. What is wrong?',
        a: 'Nothing — allocating work and tracking it is the core of the role',
        b: 'They should be writing the stories and ordering the backlog instead',
        c: 'The role serves the team\'s ability to organise itself, not directs it',
        d: 'A Scrum Master clears obstacles rather than handing out the work',
        e: 'They should be estimating and committing to the sprint for the team',
        f: 'They ought to be deploying the increment at the end of each sprint',
        mmr: 250,
        tags: ['Scrum', 'Facilitation']
    },
    {
        question: 'Stakeholders only see your work at release, months after the sprint that built it. What is missing?',
        a: 'A closed session for the team to critique one another\'s code quality',
        b: 'A planning meeting that uses the latest velocity figures',
        c: 'A sprint review, where feedback on the increment reshapes the backlog',
        d: 'A regular point where stakeholders see working software and respond',
        e: 'A management review of whether the team met the commitment it made',
        f: 'A formality closing the sprint and signing off the completed items',
        mmr: 250,
        tags: ['Scrum', 'Agile Principles']
    },
    {
        question: 'Two developers disagree about whether a story is finished. What should settle it?',
        a: 'A checklist stating the conditions under which a sprint may begin',
        b: 'Whichever of the two has more experience on this part of the codebase',
        c: 'The Definition of Done — the shared standard every increment must meet',
        d: 'The team\'s agreed quality bar, which applies to all work alike',
        e: 'The acceptance criteria written individually for this particular story',
        f: 'The Product Owner, who signs off each feature as it is delivered',
        mmr: 250,
        tags: ['Scrum', 'Fundamentals']
    },
    {
        question: 'A manager asks why the team estimates in points rather than hours. What do you say?',
        a: 'Points convert to hours at a fixed rate, so they carry the same information',
        b: 'Points let the team record the volume of code written each sprint',
        c: 'Points size work relatively, forecasting capacity without implying hour precision',
        d: 'They capture size and uncertainty without pretending to be exact',
        e: 'Points make it easier to compare output between one team and another',
        f: 'Points allow the exact cost of each feature to be calculated',
        mmr: 250,
        tags: ['Estimation', 'Measurement']
    },
    {
        question: 'What is the goal of a Sprint Retrospective?',
        a: 'To review the increment with customers and collect their feedback',
        b: 'To plan the next sprint and choose items from the product backlog',
        c: 'To inspect how the team worked and pick improvements to act on',
        d: 'A reflection on the way of working, not on the product',
        e: 'To establish who was responsible for any missed sprint goals',
        f: 'To update stakeholders on the team\'s productivity and velocity trend',
        mmr: 250,
        tags: ['Retrospectives', 'Fundamentals']
    },
    {
        question: 'One person is doing both Product Owner and Scrum Master on your team. Where is the tension?',
        a: 'There is none, since the two roles cover much the same ground',
        b: 'They will lack the technical depth that the Scrum Master role demands',
        c: 'One role pushes for more value delivered, the other protects how the team works',
        d: 'The person deciding what to build is also refereeing the process',
        e: 'Budget authority and schedule authority should never sit together',
        f: 'A business role and a technical lead role need different reporting lines',
        mmr: 250,
        tags: ['Scrum', 'Facilitation']
    },
    {
        question: 'Management wants to set each team a velocity target and track it monthly. Your concern?',
        a: 'None, provided the target is calculated from lines of code produced',
        b: 'Only that velocity is hard to compare fairly between organisations',
        c: 'Velocity is a forecasting aid; as a target it simply inflates estimates',
        d: 'Teams will hit the number by sizing the same work larger',
        e: 'Targets should be set per quarter rather than reviewed every month',
        f: 'Deployment count would be the more appropriate figure to track',
        mmr: 250,
        tags: ['Scrum', 'Measurement']
    }
];
exports.default = teamMemberQuestions;
