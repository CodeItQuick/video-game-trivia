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
    {
        setup: 'Your pilot keeps slipping because the client changes its priorities every sprint.',
        question: 'How did practitioners rate the consequences of moving targets?',
        a: 'Trivial',
        b: 'Cosmetic',
        c: 'Critical',
        e: 'Beneficial',
        mmr: 200,
        tags: ['Problem Framing', 'Moving Targets'],
        explanation: 'Practitioners reported moving targets, incomplete requirements and communication flaws as common, with critical consequences, project failure included. These consequences are perceived, not measured.'
    },
    {
        setup: 'An I-Corps science team states hypotheses, probes customers, then narrows its idea.',
        question: 'How do these lean steps relate in studies?',
        a: 'Conflict',
        b: 'Unrelated',
        c: 'Linked',
        e: 'Random',
        mmr: 200,
        tags: ['Validating Demand', 'Lean Startup'],
        explanation: 'Studies of NSF I-Corps teams found that hypothesis formulation, probing and idea convergence link up as the lean model predicts. Lean capability also related to performance in surveyed startups.'
    },
    {
        setup: 'You must gather usability requirements for a graphical interface from client users.',
        question: 'Which interview style elicited usability needs better?',
        a: 'Free conversation',
        b: 'Email exchange',
        c: 'Guided method',
        e: 'Phone chat',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Usability Requirements'],
        explanation: 'An experiment found that a structured, guided interview method elicited usability requirements better than unstructured interviews. It cost no efficiency and did not change user satisfaction. It was not tested on other requirement types.'
    },
    {
        setup: 'Several analysts run the same script with client staff. Some questions ask facts and some ask attitudes.',
        question: 'Which questions vary most with who asks them?',
        a: 'Factual questions',
        b: 'Opening questions',
        c: 'Attitude questions',
        e: 'Short questions',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interviewer Effects'],
        explanation: 'Attitude questions and other non-factual questions were more prone to interviewer effects than factual ones, and so were questions asked later. The evidence comes from scripted face-to-face surveys in 28 European countries.'
    },
    {
        setup: 'A client doubts that user involvement helps, and cites one project where it hurt.',
        question: 'Of 87 involvement studies, how many found positive effects?',
        a: 'Almost none',
        b: 'All of them',
        c: 'Over half',
        e: 'About a tenth',
        mmr: 200,
        tags: ['Stakeholders & Users', 'User Involvement'],
        explanation: 'Of 87 studies, 52 were positive, 12 negative and 23 uncertain. Involvement helps in most studies but not in all. The base is mostly organizational systems from 1980 to 2012.'
    },
    {
        setup: 'Your team runs 5 Whys on a recurring outage. In a 91-case study, many analyses broke down.',
        question: 'What share lacked a proper cause-and-effect chain?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 48 percent',
        e: 'About 95 percent',
        mmr: 200,
        tags: ['Problem Framing', '5 Whys'],
        explanation: 'In 91 industrial 5 Whys cases, 48 percent lacked a proper cause-and-effect chain. Only 40 percent eliminated the root cause. The cases were manufacturing defects in a lean six sigma setting.'
    },
    {
        setup: 'Your client prices a service from a hypothetical payment survey.',
        question: 'How consistent is the stated payment gap across meta-analyses?',
        a: 'Always zero',
        b: 'Always triple',
        c: 'Widely varied',
        e: 'Always tiny',
        mmr: 200,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'Meta-analyses put hypothetical willingness to pay above real willingness to pay, with estimates from about 21 percent to about three times. The size varies widely by study.'
    },
    {
        setup: 'After interviews, you trace each written requirement back to the first ideas of the customer.',
        question: 'What share traces fully to the customer ideas?',
        a: 'Nearly all',
        b: 'About 70 percent',
        c: 'About a third',
        e: 'Under 5 percent',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Co-Creation'],
        explanation: 'In one study, only 30 to 38 percent of the requirements written after interviews traced fully to the initial ideas of the customer. Requirements are co-created, not collected. The study used 30 subjects and a fictional customer.'
    },
    {
        setup: 'A client wants details of a site incident. You switch from a standard interview to a cognitive interview.',
        question: 'What happens to the accuracy rate of the account?',
        a: 'Drops sharply',
        b: 'Rises sharply',
        c: 'Stays similar',
        e: 'Becomes perfect',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Cognitive Interview'],
        explanation: 'The cognitive interview drew out many more correct details with only a small rise in errors. The accuracy rate therefore stayed about the same. These were lab studies of witnesses to staged or filmed events.'
    },
    {
        setup: 'Users attend every workshop you run, but none of them sees the system as their own.',
        question: 'What predicts system success better than attendance?',
        a: 'Meeting count',
        b: 'Job title',
        c: 'Psychological involvement',
        e: 'Formal sign-off',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Engagement'],
        explanation: 'Research found that psychological involvement, where users see the system as important and personally relevant, correlates with success more strongly than formal participation. Involvement also mediates the link from participation to use. The finding fits organizational systems.'
    },
    {
        setup: 'Your principal engineer insists that her seniority protects her from copying a sample design.',
        question: 'How well did faculty perceive their own fixation?',
        a: 'Fully',
        b: 'Not at all',
        c: 'Only partly',
        e: 'Better than students',
        mmr: 200,
        tags: ['Problem Framing', 'Fixation Awareness'],
        explanation: 'Engineering design faculty fixated as much as novices and only partly perceived that they were fixated. The study used one provided example in lab tasks with US mechanical engineers.'
    },
    {
        setup: 'A survey asks stated prices for an expensive specialty instrument and for a cheap staple.',
        question: 'How does product value affect hypothetical bias?',
        a: 'Shrinks it',
        b: 'No effect',
        c: 'Grows it',
        e: 'Reverses it',
        mmr: 200,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'A meta-analysis of 77 marketing studies found larger hypothetical bias for higher-valued products and specialty goods. The evidence covers consumer goods.'
    },
    {
        setup: 'You need detailed accounts of how client dispatchers handle a failed delivery.',
        question: 'Which format gives more depth per dispatcher?',
        a: 'Focus groups',
        b: 'Online polls',
        c: 'Individual interviews',
        e: 'Group demos',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Interview Depth'],
        explanation: 'Individual interviews produce more distinct ideas per person than focus groups, and they give more depth and detail. The sources are health and market research. At the session level, one group and one interview gave similar counts.'
    },
    {
        setup: 'Your manager says one interview per stakeholder is enough, because a second one only repeats the first.',
        question: 'What does a second interview usually add?',
        a: 'Only repeats',
        b: 'Mostly errors',
        c: 'New details',
        e: 'Less detail',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Repeat Interviews'],
        explanation: 'A second interview recovered new details that the first missed, and they were almost as accurate as details given twice. The studies used adult mock witnesses interviewed twice within nine days, not requirements interviews.'
    },
    {
        setup: 'Your pilot sponsor asks how much executive support matters, according to the meta-analyses.',
        question: 'How large is the executive support effect?',
        a: 'Zero',
        b: 'Negative',
        c: 'Moderate',
        e: 'Total',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Executive Support'],
        explanation: 'Meta-analyses found a significant, moderate positive effect of top management support on implementation success. The measures are use, satisfaction and net benefits. Common method variance and the success measure change the size.'
    },
    {
        setup: 'Your student design team copies a flawed feature from an example, even after your warning.',
        question: 'What reduced copying of the example\'s flaws?',
        a: 'Repeating warnings',
        b: 'Extending deadlines',
        c: 'Building models',
        e: 'Enlarging teams',
        mmr: 200,
        tags: ['Problem Framing', 'Example Copying'],
        explanation: 'Designers copied flawed example features even when warned. Building and testing a physical model reduced the copying. Warnings worked only for unfamiliar features in one study.'
    },
    {
        setup: 'A teammate wants to drop the question about how certain respondents feel from your price survey.',
        question: 'What does the certainty question do for stated payment?',
        a: 'Adds bias',
        b: 'Nothing',
        c: 'Cuts bias',
        e: 'Hides bias',
        mmr: 200,
        tags: ['Validating Demand', 'Certainty Follow-up'],
        explanation: 'A follow-up question about certainty reduces hypothetical bias in stated willingness to pay. The evidence covers consumer and public goods, and the fix applies to hypothetical questions only.'
    },
    {
        setup: 'A retail client wants its trained staff to brainstorm service ideas in groups instead of alone.',
        question: 'What did a corporate study find for group output?',
        a: 'Twice the ideas',
        b: 'As many ideas',
        c: 'Half the ideas',
        e: 'Triple the ideas',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Corporate Brainstorms'],
        explanation: 'Trained employees who brainstormed a job issue in groups produced about half as many ideas as the same number working alone. A marketing study of service ideas agreed. Neither study was a software requirements workshop.'
    },
    {
        setup: 'A user gives two accounts of the same outage, and they agree almost perfectly.',
        question: 'How much does that agreement tell you about accuracy?',
        a: 'Almost everything',
        b: 'About half',
        c: 'Very little',
        e: 'About three quarters',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Consistency'],
        explanation: 'Consistency between two accounts explained at most about 10 percent of the variance in their accuracy. Agreement is weak evidence either way. The studies used adult mock witnesses with no reason to lie.'
    },
    {
        setup: 'A client engineer meets needs early and builds their own fixes for the tool at home.',
        question: 'How do their ideas compare with ordinary staff ideas?',
        a: 'Worse',
        b: 'Identical',
        c: 'Better',
        e: 'Unusable',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Lead Users'],
        explanation: 'A study in home appliances found that ideas from employees who are lead users beat ideas from ordinary employees and ordinary users. They still fell short of ideas from external lead users. The outcome was idea quality, not requirements.'
    },
    {
        setup: 'Across 43 design studies, researchers compared groups with examples and groups without them.',
        question: 'How did examples change the novelty of ideas?',
        a: 'Lowered it',
        b: 'No change',
        c: 'Raised it',
        e: 'Erased it',
        mmr: 200,
        tags: ['Problem Framing', 'Examples'],
        explanation: 'Groups given examples produced fewer categories of ideas, but the ideas were more novel. The benefit grew when fewer and less common examples were shown.'
    },
    {
        setup: 'In incentive-aligned conjoint, a trade-off survey, a choice can lead to a real purchase.',
        question: 'How does it predict choices against hypothetical conjoint?',
        a: 'Worse',
        b: 'Same',
        c: 'Better',
        e: 'Randomly',
        mmr: 200,
        tags: ['Validating Demand', 'Incentive Alignment'],
        explanation: 'Incentive-aligned conjoint predicted actual choices better than hypothetical conjoint, by about 12 percent in hit rate. The studies cover consumer goods and services.'
    },
    {
        setup: 'Your workshop plan has the group discuss first, then members write ideas alone.',
        question: 'Which order of solo and group work wins?',
        a: 'Group first',
        b: 'Group only',
        c: 'Solo first',
        e: 'Order irrelevant',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Hybrid Process'],
        explanation: 'Lab experiments found that solo idea generation followed by group work produced more ideas and better best ideas than group work from the start. The subjects were students. One study found the group phase raised originality only.'
    },
    {
        setup: 'An experienced colleague takes notes during interviews and never records them.',
        question: 'What do in-interview notes seldom record?',
        a: 'The location',
        b: 'The date',
        c: 'The questions',
        e: 'The attendees',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interview Notes'],
        explanation: 'Notes taken during an interview, even by trained and experienced interviewers, omitted a large share of the details and seldom recorded the questions that were asked. The evidence comes from forensic interviewers.'
    },
    {
        setup: 'Senior pharmacists see themselves as experts in their work. Your team designed the system without them.',
        question: 'How are these pharmacists likely to respond?',
        a: 'Accept it',
        b: 'Champion it',
        c: 'Reject it',
        e: 'Redesign it',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Expert Users'],
        explanation: 'Research found that users who see themselves as functional experts reject a system unless they had substantive influence on its design. Users who see themselves as non-experts accept it either way. Acceptance was the outcome measured.'
    },
    {
        setup: 'Beginning engineers brainstormed alone, then used a design ideation tool in a second session.',
        question: 'What did the ideation tool reduce in session two?',
        a: 'Output',
        b: 'Duration',
        c: 'Fixation',
        e: 'Conflict',
        mmr: 200,
        tags: ['Problem Framing', 'Ideation Tools'],
        explanation: 'Beginning engineers fixated on their own first concept. A design ideation tool reduced that fixation in a second session. The sessions were individual and lasted 30 minutes.'
    },
    {
        setup: 'A survey asks buyers how they would react to a 20 percent price rise.',
        question: 'How do hypothetical questions gauge price sensitivity?',
        a: 'Overstate it',
        b: 'Match it',
        c: 'Understate it',
        e: 'Ignore it',
        mmr: 200,
        tags: ['Validating Demand', 'Price Sensitivity'],
        explanation: 'Studies found that hypothetical price questions understate how sensitive buyers are to price. The evidence comes from consumer products, online questionnaires and lab settings.'
    },
    {
        setup: 'After a focus group agreed on a priority, you interview each member alone.',
        question: 'What did follow-up interviews after focus groups show?',
        a: 'Same views',
        b: 'Stronger agreement',
        c: 'Different views',
        e: 'No views',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Group Consensus'],
        explanation: 'A parallel market research study with follow-up interviews found that a focus group consensus may not match the individual views of its members. Group processes shape what the group says. A review of group methods agreed.'
    },
    {
        setup: 'A teammate enters the interview sure that the client\'s real problem is staffing.',
        question: 'How likely is she to reach a correct conclusion?',
        a: 'More likely',
        b: 'Equally likely',
        c: 'Less likely',
        e: 'Guaranteed',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interviewer Bias'],
        explanation: 'An interviewer who held an assumption before the interview asked more non-recommended questions and was less likely to reach a correct conclusion. The evidence comes from child forensic and mock suspect interviews.'
    },
    {
        setup: 'Clerks give feedback in surveys, but nobody acts on their views.',
        question: 'What does voice without influence improve?',
        a: 'Performance only',
        b: 'Both outcomes',
        c: 'Attitude only',
        e: 'Neither outcome',
        mmr: 200,
        tags: ['Stakeholders & Users', 'User Influence'],
        explanation: 'A 19-month field experiment found that voice without influence improved attitude but not performance. Participation with real influence raised involvement, attitude and performance most. The users were clerical staff on one accounting application.'
    },
    {
        setup: 'You prepare a workshop deck. One version shows five common examples, and the other shows two unusual ones.',
        question: 'Which deck likely causes more design fixation?',
        a: 'Two unusual',
        b: 'Equal fixation',
        c: 'Five common',
        e: 'No fixation',
        mmr: 200,
        tags: ['Problem Framing', 'Example Choice'],
        explanation: 'Common examples cause more fixation than unusual ones. The number of examples did not have the same effect, so commonness drives the result. The experiments used students.'
    },
    {
        setup: 'You price a product that does not exist yet. You can ask open or closed payment questions.',
        question: 'Which format estimated real payment for innovations more accurately?',
        a: 'Open questions',
        b: 'Both equal',
        c: 'Closed questions',
        e: 'Neither works',
        mmr: 200,
        tags: ['Validating Demand', 'Question Format'],
        explanation: 'For an innovation that does not exist yet, closed willingness-to-pay questions estimated real willingness to pay more accurately than open questions. Open questions worked for customers with very high category knowledge.'
    },
    {
        setup: 'In one field study, 188 staff answered an online survey and 18 gave interviews.',
        question: 'What did the large survey yield against interviews?',
        a: 'Fewest needs',
        b: 'Deepest needs',
        c: 'Most needs',
        e: 'Same needs',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Survey Yield'],
        explanation: 'The online survey gave the most needs in total, with the most redundancy. Interviews gave the most distinct needs per participant per hour, and focus groups were least efficient. It was one case study on one system.'
    },
    {
        setup: 'Your interview coach watches recordings of your practice interviews and gives you expert feedback each time.',
        question: 'Where does the gain in open questions show up?',
        a: 'Only in practice',
        b: 'Nowhere at all',
        c: 'In real interviews',
        e: 'Only on tests',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Training'],
        explanation: 'Training with repeated practice and expert feedback raised the use of open questions, and the gain carried over to real interviews. The evidence comes from police and child protection interviewers.'
    },
    {
        setup: 'You ask the client\'s project manager to choose users for a usability panel.',
        question: 'Whom do project managers tend to choose?',
        a: 'Fair cross-section',
        b: 'Newest users',
        c: 'System champions',
        e: 'Harshest critics',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Participant Selection'],
        explanation: 'Field studies found that project managers tend to select users who can advocate and champion the system, not a representative cross-section. The studies cover organizational systems with large user groups.'
    },
    {
        setup: 'A pilot team saw a weak example solution before it started its design.',
        question: 'How did the weak example affect team convergence?',
        a: 'Sped it up',
        b: 'No effect',
        c: 'Slowed it',
        e: 'Stopped it',
        mmr: 200,
        tags: ['Problem Framing', 'Prior Examples'],
        explanation: 'A poor example shown before the start slowed the team convergence and lowered design quality. A good example raised quality. The teams were student engineering teams in a lab.'
    },
    {
        setup: 'A client asks users whether they plan to log incidents daily. Logging is a routine habit for them.',
        question: 'What predicts a stable habit better than intention?',
        a: 'Stated plans',
        b: 'Job title',
        c: 'Past frequency',
        e: 'Satisfaction score',
        mmr: 200,
        tags: ['Validating Demand', 'Past Behavior'],
        explanation: 'For habits in stable settings, how often a person did something in the past predicts future behavior better than the intention. For new behavior in unstable settings, intentions guide behavior.'
    },
    {
        setup: 'Your client team meets face to face weekly. You consider adding an asynchronous online discussion between meetings.',
        question: 'What did combined groups produce in requirements experiments?',
        a: 'Weaker output',
        b: 'Same output',
        c: 'Better output',
        e: 'Slower output',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Mixed Media'],
        explanation: 'Requirements groups that combined face-to-face meetings with asynchronous computer discussion produced more creative and higher quality requirements than face-to-face groups alone. The teams were graduate students over two weeks.'
    },
    {
        setup: 'Your recently trained analysts review each other\'s interview transcripts instead of an expert.',
        question: 'How do peer ratings compare with expert ratings?',
        a: 'Much harsher',
        b: 'Identical scores',
        c: 'More lenient',
        e: 'Totally random',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Peer Review'],
        explanation: 'Trained peers rated an interview as closer to best practice than experts did, and they identified fewer of its strengths and faults. The evidence comes from recently trained police officers who reviewed one transcript.'
    },
    {
        setup: 'General business users want to define the business rules and also the layout of the report screens.',
        question: 'Where does their participation help the outcome?',
        a: 'Screen layout',
        b: 'Both areas',
        c: 'Functional requirements',
        e: 'Neither area',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Participation Scope'],
        explanation: 'A cross-industry survey found that business user participation in functional requirements benefits the outcome. Participation by general business users in presentation requirements harms it, unless the user is an experienced middle manager. It is one study.'
    },
    {
        setup: 'Protocol studies recorded architects and product designers as they worked on real briefs.',
        question: 'How did problem and solution develop in those studies?',
        a: 'Problem',
        b: 'Solution',
        c: 'Together',
        e: 'Separately',
        mmr: 200,
        tags: ['Problem Framing', 'Co-evolution'],
        explanation: 'Expert designers framed and reframed the problem throughout, so problem and solution developed together. The studies are qualitative descriptions of practice, not outcome measures.'
    },
    {
        setup: 'You run a sensitive satisfaction survey of client staff. You can interview them or use a web form.',
        question: 'Which mode reduces socially desirable staff answers?',
        a: 'Phone interview',
        b: 'Group interview',
        c: 'Web form',
        e: 'Face to face',
        mmr: 200,
        tags: ['Validating Demand', 'Interview Mode'],
        explanation: 'Respondents give more socially desirable answers to an interviewer than in a self-administered or web survey. The effect holds for sensitive and evaluative topics.'
    },
    {
        setup: 'You plan JAD, a joint user and developer workshop. A colleague suggests silent solo idea writing first.',
        question: 'What did adding solo writing to JAD improve?',
        a: 'Session length',
        b: 'Attendance',
        c: 'Output quality',
        e: 'Meeting cost',
        mmr: 200,
        tags: ['Elicitation Techniques', 'JAD Enhancement'],
        explanation: 'A lab experiment found that adding the nominal group technique, silent solo idea writing and pooling, to a JAD session improved requirement quality. It also reduced the need for an expert facilitator. The problem was simulated.'
    },
    {
        setup: 'In a workshop, you push back on a stakeholder\'s view but listen as closely as before.',
        question: 'How will she likely rate your listening now?',
        a: 'Better',
        b: 'Unchanged',
        c: 'Worse',
        e: 'Perfect',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Listening'],
        explanation: 'Speakers judged a listener who disagreed with them as a worse listener, even when the listening behavior was the same. The evidence comes from adults in lab and online conversations.'
    },
    {
        setup: 'A teammate says the same participation steps work on every project.',
        question: 'What does the benefit of participation depend on?',
        a: 'Team size',
        b: 'Nothing',
        c: 'Task complexity',
        e: 'Office location',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Contingency'],
        explanation: 'Studies found that the benefit of user participation depends on task complexity and system complexity. Specific participative behaviors improved satisfaction only in some of those contexts. The projects date from the 1980s and 1990s.'
    },
    {
        setup: 'You compare public design competition entries whose framing changed with entries whose framing stagnated.',
        question: 'Which competition entries were judged more creative?',
        a: 'Stagnant framing',
        b: 'No difference',
        c: 'Changing framing',
        e: 'Shortest entries',
        mmr: 200,
        tags: ['Problem Framing', 'Framing Change'],
        explanation: 'Entries and teams whose problem framing changed produced more creative results than those whose framing stagnated. The evidence is associational, not experimental.'
    },
    {
        setup: 'You interview a client\'s customers inside the client\'s own offices.',
        question: 'How do answers given on site compare with elsewhere?',
        a: 'Less favorable',
        b: 'Equally favorable',
        c: 'More favorable',
        e: 'Wildly mixed',
        mmr: 200,
        tags: ['Validating Demand', 'Interview Site'],
        explanation: 'People interviewed at the provider\'s own site reported more favorable experiences than similar people interviewed elsewhere. The study covered family planning clients in Pakistan.'
    },
    {
        setup: 'A client cannot say what its new inspection app needs. You can show a rough prototype early.',
        question: 'Why show a prototype before the specification?',
        a: 'Fix the costs',
        b: 'Freeze the scope',
        c: 'Find surprises',
        e: 'Skip interviews',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Early Prototypes'],
        explanation: 'Industrial case studies found that early prototypes surfaced requirements that nobody had known to ask about. A mix of prototype kinds improved development. The evidence is case studies, not a controlled field comparison.'
    },
    {
        setup: 'Your interview guide asks "What would you do if the system failed?" and "What did you do last time?"',
        question: 'How closely do answers to these two correlate?',
        a: 'About 0.95',
        b: 'About 0.05',
        c: 'About 0.40',
        e: 'Exactly 1.0',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Hypothetical questions and past-behavior questions written for the same attribute correlated only about 0.40, so they are not interchangeable. The evidence comes from structured employment interviews.'
    },
    {
        setup: 'Your HR system replaces a tool that staff spent years mastering. Use of the new system is mandatory.',
        question: 'What lowers staff resistance before go-live?',
        a: 'Higher switching costs',
        b: 'Stricter mandates',
        c: 'Organizational support',
        e: 'Hidden changes',
        mmr: 200,
        tags: ['Stakeholders & Users', 'User Resistance'],
        explanation: 'Studies of enterprise and HR systems found that perceived value and organizational support for change reduce user resistance before go-live. Perceived switching costs raise it. The systems were mandatory to use.'
    },
    {
        setup: 'A vendor quotes the CHAOS reports to say that most projects fail. Critics examined how CHAOS picked projects.',
        question: 'What bias did critics find in the CHAOS sample?',
        a: 'Toward successes',
        b: 'Toward small projects',
        c: 'Toward failures',
        e: 'No bias',
        mmr: 200,
        tags: ['Problem Framing', 'Failure Rates'],
        explanation: 'Critics showed that the CHAOS sample was biased toward failed projects. Independent surveys found lower cancellation and overrun rates. The surveys cover 1994 to 2007.'
    },
    {
        setup: 'A startup involves customers from day one for a very innovative product.',
        question: 'How does innovativeness change both early involvement effects?',
        a: 'Shrinks both',
        b: 'No change',
        c: 'Grows both',
        e: 'Reverses both',
        mmr: 200,
        tags: ['Validating Demand', 'Early Involvement'],
        explanation: 'Early customer involvement helped founders build offerings that customers pay for, but it delayed launch. Both effects grew with innovativeness. The panel covered US nascent entrepreneurs.'
    },
    {
        setup: 'You ask the requirements team of a client whether they build formal goal models.',
        question: 'How do most practitioners handle stakeholder goals?',
        a: 'Formal models',
        b: 'Ignore them',
        c: 'Informal use',
        e: 'Contract clauses',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Goal Practice'],
        explanation: 'Surveys found that practitioners use goals informally and rarely build formal goal models, although research on goal models is large. Both surveys are self-report from experienced practitioners.'
    },
    {
        setup: 'A teammate says an expert stakeholder will not be swayed by a number you suggest first.',
        question: 'How does her expertise change the anchoring effect?',
        a: 'Removes it',
        b: 'Doubles it',
        c: 'Reduces it',
        e: 'Reverses it',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Anchoring'],
        explanation: 'Respondents with more knowledge of the topic were less affected by a suggested number, but experts still showed a significant anchoring effect. The evidence comes from numeric judgments by students and finance professionals.'
    },
    {
        setup: 'Police officers rate requirements that fit the goals of the force but not their personal goals.',
        question: 'How do the officers tend to rate these requirements?',
        a: 'Strongly reject',
        b: 'Refuse to rate',
        c: 'Broadly agree',
        e: 'Demand changes',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Goal Alignment'],
        explanation: 'A study with police officers, students and financial consultants found that stakeholders tend to agree with requirements from a business viewpoint even when the requirements miss their personal goals. The study measured stated priorities, not behavior after delivery.'
    },
    {
        setup: 'In the Bosch automotive defect study, some requirement defects cost more to fix than others.',
        question: 'Which defect types were most costly to fix?',
        a: 'Spelling, formatting',
        b: 'Naming, numbering',
        c: 'Incomplete, inconsistent',
        e: 'Duplicated, redundant',
        mmr: 200,
        tags: ['Problem Framing', 'Defect Cost'],
        explanation: 'In the five-year Bosch project, incompleteness and inconsistency were the most costly requirement defects to fix. It was one embedded automotive project, so business software can differ.'
    },
    {
        setup: 'A client asks whether customers belong in product ideation, or only at the launch.',
        question: 'Which stages showed financial gains from customer participation?',
        a: 'Neither stage',
        b: 'Launch only',
        c: 'Both stages',
        e: 'Ideation only',
        mmr: 200,
        tags: ['Validating Demand', 'Customer Participation'],
        explanation: 'Customer participation in both the ideation and launch stages improved new product financial performance. The benefit was larger for business customers and small firms.'
    },
    {
        setup: 'A novice analyst\'s interview skips a key topic and then jumps between subjects at random.',
        question: 'Which mistake areas, common for novices, does this show?',
        a: 'Rapport and tone',
        b: 'Speed and length',
        c: 'Omission and order',
        e: 'Notes and recording',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Novice Mistakes'],
        explanation: 'Novice interviewers made the most mistakes in question wording, question omission and interview order. Without targeted feedback, they did not improve over three interviews. The study used students and a role-played customer.'
    },
    {
        setup: 'Users and developers on your pilot talk only at monthly reviews.',
        question: 'What does frequent user-developer communication go with?',
        a: 'Higher volatility',
        b: 'Longer schedules',
        c: 'Stable requirements',
        e: 'More defects',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Requirements Volatility'],
        explanation: 'Survey data found that frequent communication between users and developers goes with more stable requirements, and that volatility increases overruns. The data come from before 2010 and show correlation, not cause.'
    },
    {
        setup: 'You test client analysts on an ill-defined problem, and you measure their problem construction ability.',
        question: 'What did higher construction ability predict?',
        a: 'Slower answers',
        b: 'Fewer ideas',
        c: 'Better solutions',
        e: 'Lower originality',
        mmr: 200,
        tags: ['Problem Framing', 'Problem Construction'],
        explanation: 'People with higher problem construction ability produced higher quality and more original solutions to ill-defined problems. The participants were university students, and the link varied by problem.'
    },
    {
        setup: 'In fast-changing fields, you can source ideas from typical customers or from lead users, who need things first.',
        question: 'Whose ideas proved more commercially attractive in studies?',
        a: 'Typical customers',
        b: 'Internal staff',
        c: 'Lead users',
        e: 'Random users',
        mmr: 200,
        tags: ['Validating Demand', 'Lead Users'],
        explanation: 'Ideas from lead users were more commercially attractive than ideas from typical customers. The evidence comes from fields with rapid change, such as PC-CAD and 3M divisions.'
    },
    {
        setup: 'A client wants to co-design every feature of its new service with your firm.',
        question: 'How does involvement relate to innovation performance?',
        a: 'Linear',
        b: 'Unrelated',
        c: 'Nonlinear',
        e: 'Inverse',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Customer Dependence'],
        explanation: 'A study of 339 knowledge-intensive service firms found that customer involvement and innovation performance were not linearly related. Heavy involvement creates dependence on the customer. The outcome was innovation performance, not system success.'
    },
    {
        setup: 'A workshop can run a problem finding task or a divergent thinking task, such as listing uses for a brick.',
        question: 'Which task produced more original responses?',
        a: 'Divergent thinking',
        b: 'Both equally',
        c: 'Problem finding',
        e: 'Neither task',
        mmr: 200,
        tags: ['Problem Framing', 'Problem Finding'],
        explanation: 'Problem finding tasks produced more original responses than divergent thinking tasks, with a large effect across 10 studies. The tasks were psychometric creativity tasks, not engineering work.'
    },
    {
        setup: 'One startup pivots once, early. Another pivots late, after years of sales.',
        question: 'Which pivot timing related to better survival?',
        a: 'Late pivots',
        b: 'No pivots',
        c: 'Early pivots',
        e: 'Timing irrelevant',
        mmr: 200,
        tags: ['Validating Demand', 'Pivots'],
        explanation: 'Studies of Kauffman survey ventures found that earlier pivots relate to better survival than later pivots. Both papers come from the same authors and data.'
    },
    {
        setup: 'Two client accountants join your sprint team and share delivery responsibility with your developers.',
        question: 'Why does this coproduction improve outcomes?',
        a: 'Cheaper labor',
        b: 'Fewer meetings',
        c: 'Reachable expertise',
        e: 'Looser scope',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Coproduction'],
        explanation: 'A survey of 128 users in development teams found that coproduction improves project outcomes. Part of the reason is that it makes the needed user expertise easier to find and apply. The outcome was perceived success.'
    },
    {
        setup: 'Your client\'s Six Sigma team skipped most problem definition to start fast.',
        question: 'What happens to duration with minimal definition time?',
        a: 'Shortest',
        b: 'Unchanged',
        c: 'Longer',
        e: 'Halved',
        mmr: 200,
        tags: ['Problem Framing', 'Definition Time'],
        explanation: 'In 1,558 Six Sigma projects, too little definition time made projects longer, and so did too much. The relation was U-shaped. The projects came from one company.'
    },
    {
        setup: 'An incubator program tracked 142 high-technology ventures founded in the 1990s.',
        question: 'What early signal strongly predicted survival decades later?',
        a: 'Patent count',
        b: 'Team size',
        c: 'Sales traction',
        e: 'Office location',
        mmr: 200,
        tags: ['Validating Demand', 'Early Traction'],
        explanation: 'Early sales traction in the first years strongly predicted survival one and two decades later. The ventures came from one Israeli government incubator program.'
    },
    {
        setup: 'Your developers rate the ease of use of the new app. The users rate it too.',
        question: 'How do the two ease-of-use ratings usually compare?',
        a: 'Exactly equal',
        b: 'Users higher',
        c: 'Developers higher',
        e: 'Fully unrelated',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Perception Gap'],
        explanation: 'Studies found that developers tend to overestimate user satisfaction with qualities such as ease of use. Developers and users judge the same system differently. One of the sources is a preprint.'
    },
    {
        setup: 'In a business simulation, experts and novices got the same unclear problem.',
        question: 'Where did experts spend more time than novices?',
        a: 'Building solutions',
        b: 'Writing reports',
        c: 'Scoping problems',
        e: 'Testing tools',
        mmr: 200,
        tags: ['Problem Framing', 'Expertise'],
        explanation: 'Experts spent more time scoping and defining the problem than novices before they moved to a solution. The tasks were lab tasks, and time is a marker of expertise, not a proven cause.'
    },
    {
        setup: 'Your pilot is a novel and important purchase for the client firm.',
        question: 'What happens to the size of the buying group?',
        a: 'Shrinks',
        b: 'Unchanged',
        c: 'Grows',
        e: 'Disappears',
        mmr: 200,
        tags: ['Validating Demand', 'Buying Center'],
        explanation: 'As a business purchase becomes more complex, novel or important, more people join the buying decision. The evidence comes mostly from industrial purchasing studies of the 1980s and 1990s.'
    },
    {
        setup: 'One study counted the causes behind each of 70 failed software projects.',
        question: 'What range of causes per failed project did it find?',
        a: 'Exactly one',
        b: 'One to two',
        c: '5 to 47',
        e: 'Around 100',
        mmr: 200,
        tags: ['Problem Framing', 'Failure Causes'],
        explanation: 'Each failed project had from 5 to 47 interacting causes. The causes were reported by practitioners, so they are perceived causes, not measured ones.'
    },
    {
        setup: 'A founder wants to collect preorders from pilot customers before building.',
        question: 'How did preorders relate to venture performance?',
        a: 'Inversely',
        b: 'Neutrally',
        c: 'Positively',
        e: 'Erratically',
        mmr: 200,
        tags: ['Validating Demand', 'Preorders'],
        explanation: 'A survey of 120 US entrepreneurs found that collecting preorders correlated with new venture performance. Talking to customers and writing a business plan correlated too. It shows a correlation, not a cause.'
    },
];
exports.default = midQuestions;
