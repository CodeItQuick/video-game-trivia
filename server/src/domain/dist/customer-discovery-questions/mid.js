"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'You must elicit the functional requirements for a new booking screen, and you can pick one technique.',
        question: 'Which technique elicited the most functional requirements in experiments?',
        a: 'Unstructured interviews',
        b: 'JAD workshops',
        c: 'Paper prototyping',
        e: 'Email surveys',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Prototyping'],
        explanation: 'In a family of experiments with 167 subjects, paper prototyping elicited the most functional ' +
            'requirements. JAD, a structured group workshop, suited non-functional requirements best. Unstructured ' +
            'interviews were fastest, but gave the poorest quality.'
    },
    {
        setup: 'You need usability requirements from users. A colleague prefers an open chat with no plan.',
        question: 'Which interview style did better in a controlled study?',
        a: 'Open chat',
        b: 'Email survey',
        c: 'Guided structure',
        e: 'Team vote',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Interviews'],
        explanation: 'A structured, guided interview method elicited usability requirements more effectively than ' +
            'unstructured interviews. It cost no extra time and did not change user satisfaction. An open chat feels ' +
            'natural, but it was not the better method.'
    },
    {
        setup: 'Researchers interviewed practitioners about the elicitation techniques that they use most.',
        question: 'Which kind came out on top, outside small projects?',
        a: 'Online surveys',
        b: 'Card sorting',
        c: 'Team workshops',
        e: 'Ethnography',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Practice'],
        explanation: 'An interview study found that group techniques, such as meetings and workshops, are the ' +
            'techniques that practitioners use most. Small projects were the exception. Use is not the same as ' +
            'effectiveness: other studies rank structured interviews among the most effective.'
    },
    {
        setup: 'After the customer interviews, your team writes the requirements document.',
        question: 'How many requirements trace fully to the customer\'s initial ideas?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About a third',
        e: 'None at all',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Requirements'],
        explanation: 'In one study, only 30 to 38 percent of the requirements written after interviews traced ' +
            'fully to the customer\'s initial ideas. The rest took shape in the conversation. Requirements are ' +
            'co-created, not collected.'
    },
    {
        setup: 'Your interviews are done. A colleague suggests a review of similar apps in the app store.',
        question: 'What did this kind of review add in one study?',
        a: 'Nothing new',
        b: 'Only bugs',
        c: 'Many new features',
        e: 'Fewer requirements',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Product Review'],
        explanation: 'In one study, up to 42 percent of the requirements that app-store analysis inspired were new ' +
            'compared with the interview results. Similar products show options that customers did not think to ' +
            'mention.'
    },
    {
        setup: 'Your junior analysts keep making the same mistakes in customer interviews.',
        question: 'Which approach reduced such mistakes in studies?',
        a: 'More interviews alone',
        b: 'Longer interviews',
        c: 'Role-play with feedback',
        e: 'Reading a textbook',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Training'],
        explanation: 'Training that combined role-play, peer review and self-assessment significantly reduced the ' +
            'mistakes that student analysts made in elicitation interviews. Without targeted feedback, students did ' +
            'not improve over three interviews. Practice alone was not enough.'
    },
    {
        setup: 'You and a colleague each review the same interview recording for ambiguities.',
        question: 'How much will your two lists overlap?',
        a: 'Almost entirely',
        b: 'About 90 percent',
        c: 'About a quarter',
        e: 'No overlap',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'In an exploratory study, the analyst and a second reviewer found different ambiguities in ' +
            'the same interview, with only 26 percent overlap. A second reviewer adds new findings rather than ' +
            'repeating yours.'
    },
    {
        setup: 'During an interview, the customer uses a term that means two different things to two people.',
        question: 'How does research suggest you treat this ambiguity?',
        a: 'Let it pass',
        b: 'Pick one meaning',
        c: 'Explore it further',
        e: 'End the interview',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Tacit Knowledge'],
        explanation: 'Studies of elicitation interviews found that an ambiguity is often a resource, not only an ' +
            'obstacle. A follow-up can disclose tacit knowledge, the things a person knows but does not think to ' +
            'say. If you pick one meaning, you hide what the ambiguity could reveal.'
    },
    {
        setup: 'Your project lead asks how the team will decide who the stakeholders are.',
        question: 'How do most practitioners identify stakeholders?',
        a: 'Validated checklist',
        b: 'Industry standard',
        c: 'Intuition',
        e: 'Automated tools',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Identification'],
        explanation: 'Research reports that stakeholder identification gets little attention in practice. No ' +
            'validated baseline method exists, and practitioners rely on intuition. Many treat it as a self-evident ' +
            'task, and that is how stakeholders get missed.'
    },
    {
        setup: 'You ask a stakeholder, "Would a response time of five seconds be acceptable?"',
        question: 'What does the number that you suggest do?',
        a: 'Nothing measurable',
        b: 'Speeds agreement',
        c: 'Biases the answer',
        e: 'Improves accuracy',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interviews'],
        explanation: 'Studies found that a starting value the analyst suggests during elicitation biases the ' +
            'preferences that a stakeholder states. This is anchoring. A question with no number, or a ' +
            'counter-anchor, reduced the bias.'
    },
    {
        setup: 'Lab experiments counted the items each technique elicited from a role-played customer.',
        question: 'Which interview form elicited the most in those counts?',
        a: 'Unstructured',
        b: 'Telephone',
        c: 'Structured',
        e: 'Written',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Interview Format'],
        explanation: 'Aggregated lab experiments found interviews among the most effective techniques, and structured interviews did best. The counts come mostly from students and few results were replicated. A field study also found interviews the most efficient per hour.'
    },
    {
        setup: 'During a pilot review, you could ask "What happened when the export failed?" or "The export was slow, right?"',
        question: 'What did lab studies find misleading questions do?',
        a: 'Raised accuracy',
        b: 'Changed nothing',
        c: 'Lowered accuracy',
        e: 'Raised detail',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Misleading Questions'],
        explanation: 'Misleading questions lowered the accuracy of what people reported, while open questions raised both amount and accuracy. These lab studies used mock eyewitnesses who reported on a video event, not stakeholders who describe their own work.'
    },
    {
        setup: 'An interview study at 12 companies asked practitioners about their elicitation challenges.',
        question: 'What share named stakeholders who cannot state needs?',
        a: 'About 5 percent',
        b: 'About 90 percent',
        c: 'About 40 percent',
        e: 'About 70 percent',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Unstated Needs'],
        explanation: 'In that study, 42 percent of practitioners named stakeholders who cannot articulate their needs as a challenge. The issue is also among those practitioners discuss most online. It is strongest for novel products and tacit work.'
    },
    {
        setup: 'A client lead says that a late fix costs 100 times more. You review data from 171 Team Software Process projects.',
        question: 'What did 171 TSP projects show about late-fix effort?',
        a: 'A 100-fold rise',
        b: 'A tenfold rise',
        c: 'A flat trend',
        e: 'A 1000-fold rise',
        mmr: 200,
        tags: ['Problem Framing', 'Fix Cost'],
        explanation: 'Across 171 projects, the effort to resolve an issue later was not consistently or substantially greater than soon after it appeared. The projects were mostly small and medium, so very large or safety-critical systems are outside the finding.'
    },
    {
        setup: 'A client\'s champion says her firm will buy as soon as the pilot ends.',
        question: 'What follows a big change in stated intention?',
        a: 'Larger change',
        b: 'Equal change',
        c: 'Smaller change',
        e: 'Opposite change',
        mmr: 200,
        tags: ['Validating Demand', 'Stated Intentions'],
        explanation: 'Meta-analyses found that a medium-to-large change in intention produces only a small-to-medium change in behavior. In a business purchase, one contact\'s intention does not stand for the organization.'
    },
    {
        setup: 'A teammate wants to draw goal diagrams with users during interviews, to elicit more requirements.',
        question: 'What effect did diagrams during elicitation show?',
        a: 'A large gain',
        b: 'A modest gain',
        c: 'A null effect',
        e: 'A clear harm',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Models in Elicitation'],
        explanation: 'Aggregated lab studies found no significant positive effect from models or diagrams used during elicitation. The finding says nothing about models used later for analysis or validation. Field evidence is thin because few practitioners build formal models.'
    },
    {
        setup: 'In a follow-up interview, you say "So the approval step took days?" The user never mentioned days.',
        question: 'What can a suggestive question like this do later?',
        a: 'Nothing lasting',
        b: 'Sharpen memory',
        c: 'Change recall',
        e: 'Erase memory',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Suggestive Questions'],
        explanation: 'A question that suggests a detail can change what the person later reports, and adults accepted about half of such suggestions. The studies tested recall of witnessed events after a week or more.'
    },
    {
        setup: 'Your lead picks interview participants on gut feeling. A teammate asks for the standard method instead.',
        question: 'What standard method for finding stakeholders exists?',
        a: 'An ISO checklist',
        b: 'A legal mandate',
        c: 'No validated method',
        e: 'A national register',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Stakeholder Identification'],
        explanation: 'Two reviews of published methods found that stakeholder identification gets little attention and has no validated baseline method. Practitioners rely on intuition. The reviews describe the literature, and the claim is untested on a forward deployment.'
    },
    {
        setup: 'Managers in the US, China and Finland reported how they formulated early innovation problems.',
        question: 'What did managers routinely do with relevant causes?',
        a: 'Over-research them',
        b: 'Prioritize them',
        c: 'Overlook them',
        e: 'Outsource them',
        mmr: 200,
        tags: ['Problem Framing', 'Overlooked Causes'],
        explanation: 'Managers routinely overlooked relevant causes when they formulated a problem. Solution jumping and dominance bias related negatively to performance. The data is exploratory and self-reported.'
    },
    {
        setup: 'In a randomized trial, founders learned to state hypotheses and test them rigorously.',
        question: 'How often did trained founders drop or pivot ideas?',
        a: 'Less often',
        b: 'Equally often',
        c: 'More often',
        e: 'Never',
        mmr: 200,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Two randomized trials found that trained founders terminated and pivoted ideas more often, and performed better. The firms were early-stage startups in European programs, not engineers on a customer site.'
    },
    {
        setup: 'A new client asks which single elicitation technique your firm uses on every project.',
        question: 'What do expert analysts do across a project?',
        a: 'Interview only',
        b: 'Surveys alone',
        c: 'Combine several',
        e: 'Prototypes only',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Technique Mix'],
        explanation: 'Literature reviews, practitioner surveys and expert interviews found that no technique suits every situation, and practitioners use several in one project. This describes practice and expert judgment. No study compared matched and unmatched choices.'
    },
    {
        setup: 'You draft an intake form for client staff. You debate open text boxes against fixed answer lists.',
        question: 'What do open boxes cost you, compared with lists?',
        a: 'Narrow answers',
        b: 'Biased answers',
        c: 'Skipped answers',
        e: 'Dishonest answers',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Open questions gave a more diverse set of answers, but more missing and inadequate ones. Closed questions led respondents to stick to the offered answers. The evidence comes from self-administered web surveys and management surveys.'
    },
    {
        setup: 'Late in a pilot, the compliance officer appears with requirements nobody heard before.',
        question: 'What tends to happen to project cost then?',
        a: 'Falls',
        b: 'Holds',
        c: 'Rises',
        e: 'Halves',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Missing Stakeholders'],
        explanation: 'Modeling papers and reviews link missing stakeholders to late requirements from critical stakeholders and to rising project costs. The evidence fits organizational systems with many stakeholder groups. It does not come from measured projects.'
    },
    {
        setup: 'You pick a teammate to frame a client strategy problem. One is curious, and the other thinks abstractly.',
        question: 'Which pairing made strategic framing more comprehensive?',
        a: 'Curiosity alone',
        b: 'Abstraction alone',
        c: 'Both together',
        e: 'Neither trait',
        mmr: 200,
        tags: ['Problem Framing', 'Analyst Traits'],
        explanation: 'Epistemic motivation, the drive to understand deeply, together with an abstract thinking style made problem formulation more comprehensive. Neither trait alone carried the effect. The study was management research, not software work.'
    },
    {
        setup: 'A colleague plans to collect pilot data first and form no theory until the data speaks.',
        question: 'Which approach raised economic performance in a field experiment?',
        a: 'Evidence only',
        b: 'Gut feel',
        c: 'Theory first',
        e: 'Pure intuition',
        mmr: 200,
        tags: ['Validating Demand', 'Theory and Evidence'],
        explanation: 'A field experiment found higher economic performance for a theory-and-evidence approach than for evidence alone. It compared those two approaches only, with startup founders.'
    },
    {
        setup: 'Lab experiments compared paper prototyping, open interviews, questionnaires and JAD, a joint user and developer workshop.',
        question: 'Which technique elicited the most functional requirements?',
        a: 'JAD sessions',
        b: 'Open interviews',
        c: 'Paper prototyping',
        e: 'Online questionnaires',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Functional Requirements'],
        explanation: 'In a family of experiments with 167 subjects, paper prototyping elicited the most functional requirements. JAD suited non-functional requirements best, and unstructured interviews were fastest but poorest. The ranking is by count and time, not project outcome.'
    },
    {
        setup: 'You plan the order of a one-hour client interview. Your open question about daily work could go early or late.',
        question: 'Where did open questions get the richest answers?',
        a: 'Early on',
        b: 'Before introductions',
        c: 'Later on',
        e: 'After it ends',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Question Order'],
        explanation: 'In qualitative interviews, open questions asked later in the interview and framed in the present or past tense predicted the richest answers. The data came from ten health studies, not software elicitation.'
    },
    {
        setup: 'In a lean inception workshop, your developers stand in for the end users who could not attend.',
        question: 'How well do developer stand-ins judge end-user needs?',
        a: 'Accurately',
        b: 'Superbly',
        c: 'Poorly',
        e: 'Perfectly',
        mmr: 200,
        tags: ['Stakeholders & Users', 'User Proxies'],
        explanation: 'Studies of agile lean inception projects found that business representatives and developers who stand in for end users misjudge end-user needs. End users present early improve the fit of the software. The gap shrinks when the buyer is also the daily user.'
    },
];
exports.default = midQuestions;
