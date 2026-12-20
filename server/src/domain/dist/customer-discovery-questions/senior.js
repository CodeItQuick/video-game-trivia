"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Your team plans to draw models and diagrams with stakeholders during elicitation to improve the results.',
        question: 'What effect did aggregated studies find from these drawings?',
        a: 'Large gain',
        b: 'Moderate gain',
        c: 'Negligible effect',
        e: 'Large harm',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Representations'],
        explanation: 'A systematic review that aggregated elicitation experiments found no significant positive ' +
            'effect from intermediate representations, such as models or diagrams, used during elicitation. The ' +
            'drawing feels productive, but the studies did not show a gain.'
    },
    {
        setup: 'A new hire asks which single elicitation technique your team uses for every client.',
        question: 'What does the research recommend?',
        a: 'Interviews only',
        b: 'Workshops only',
        c: 'Mix by situation',
        e: 'Prototypes only',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'Reviews found that no single technique suits every situation. Effectiveness depends on the ' +
            'product, the stakeholders and the type of information. Practitioners use several techniques in one ' +
            'project.'
    },
    {
        setup: 'Your interview guide can use plain who, what and why questions, or procedural prompts that counter an analyst\'s cognitive limits.',
        question: 'Which produced more meaningful requirements in studies?',
        a: 'Plain questions',
        b: 'Equal results',
        c: 'Procedural prompts',
        e: 'Fewer questions',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Prompts'],
        explanation: 'Research on elicitation prompts found that procedural prompts, which work around the limits ' +
            'of human thinking, produce more meaningful requirements than simple interrogatory prompts such as who, ' +
            'what and why.'
    },
    {
        setup: 'You staff an elicitation project, and you can choose an analyst who knows the client\'s domain.',
        question: 'How large is the effect of that domain knowledge?',
        a: 'Very large',
        b: 'Clearly negative',
        c: 'Small but positive',
        e: 'Exactly zero',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Domain Knowledge'],
        explanation: 'Experiments found that analyst domain knowledge has a small but statistically significant ' +
            'positive effect on elicitation effectiveness. It is not the main factor: the interviewee had a larger ' +
            'influence.'
    },
    {
        setup: 'Two interviews used analysts with the same domain knowledge. One interview yielded far more requirements.',
        question: 'Which factor had the larger influence in experiments?',
        a: 'Analyst seniority',
        b: 'Meeting time',
        c: 'Interviewee',
        e: 'Interview length',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Analyst Knowledge'],
        explanation: 'An experiment found that the interviewee had a larger influence on elicitation effectiveness ' +
            'than the analyst\'s domain knowledge. General requirements training and interview experience also ' +
            'helped. Who you talk to matters more than what the analyst already knows.'
    },
    {
        setup: 'Your analyst knows the client\'s industry well and moves through the interview quickly.',
        question: 'What risk does that domain knowledge bring?',
        a: 'Zero risk',
        b: 'Slower rapport',
        c: 'Unchecked assumptions',
        e: 'Too many questions',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Domain Knowledge'],
        explanation: 'Studies found that domain knowledge works in both directions. It helps communication with ' +
            'the customer. It also leads the analyst to tacit assumptions, and to skip issues that seem obvious.'
    },
    {
        setup: 'You can choose the stakeholders to interview by role, knowledge and communication skill, or take whoever is free.',
        question: 'How much did that choice matter in one study?',
        a: 'Zero effect',
        b: 'Tiny effect',
        c: 'Significant effect',
        e: 'Harmful effect',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Selection'],
        explanation: 'A study found that a choice of stakeholders by role, knowledge and communication skill has a ' +
            'significant effect on the elicitation phase. The elicitation phase in turn has a significant effect on ' +
            'requirements quality.'
    },
    {
        setup: 'You have budget for one ethnographic study, where an analyst observes users at work for days.',
        question: 'Which project fits ethnography best?',
        a: 'Simple form tool',
        b: 'Familiar domain app',
        c: 'Collaborative critical system',
        e: 'Solo utility script',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'A study found ethnography most useful for collaborative systems, critical systems, ' +
            'cross-domain projects, high-budget projects, and projects where the analyst lacks domain expertise. A ' +
            'small, familiar, single-user tool is the weakest case for it.'
    },
    {
        setup: 'A manager says the cause is obvious, and that the team must start to build the fix today.',
        question: 'What does research link to this habit?',
        a: 'Faster success',
        b: 'Better framing',
        c: 'Poorer problem formulation',
        e: 'Zero effect',
        mmr: 300,
        tags: ['Problem Framing', 'Solution Jumping'],
        explanation: 'Studies of problem formulation found that solution jumping and dominance bias relate ' +
            'negatively to performance. Managers routinely overlook relevant causes when they formulate a problem. ' +
            'The belief that the cause is clear before any investigation is not supported.'
    },
    {
        setup: 'A large international survey asked practitioners what goes wrong in requirements engineering.',
        question: 'Which problems were common, with critical consequences?',
        a: 'Overly long specs',
        b: 'Too many testers',
        c: 'Incomplete requirements',
        e: 'Excess budget',
        mmr: 300,
        tags: ['Problem Framing', 'Project Risk'],
        explanation: 'A large international survey found incomplete requirements, communication flaws and moving ' +
            'targets among the common elicitation problems. Their consequences were critical, and project failure ' +
            'was among them.'
    },
    {
        setup: 'Research found no gain from models drawn during elicitation. A teammate concludes models are useless on the whole project.',
        question: 'Where does the no-gain finding stop applying?',
        a: 'User interviews',
        b: 'Workshops',
        c: 'Later analysis',
        e: 'Early elicitation',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Models in Elicitation'],
        explanation: 'The aggregated lab studies found no significant gain from models used during elicitation. They say nothing about models used later for analysis or validation. Field evidence either way is thin.'
    },
    {
        setup: 'After a client interview, your team wants to cut costs and skip the playback review of the recording.',
        question: 'What share of ambiguities did reviews find in studies?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'About two thirds',
        e: 'All of them',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'Reviewers of the interview recording found 68 percent of all ambiguities discovered, against 32 percent found during the interviews. These were lab studies with students and a role-played customer.'
    },
    {
        setup: 'A reviewer asks how your team chose the stakeholders for the discovery interviews.',
        question: 'What do practitioners mostly rely on to identify stakeholders?',
        a: 'Standards',
        b: 'Registers',
        c: 'Intuition',
        e: 'Lotteries',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Stakeholder Identification'],
        explanation: 'Reviews found no validated baseline method for stakeholder identification, and practitioners rely on intuition. Field evidence shows selection by contribution and advocacy, not by a method. The reviews describe the literature, not measured practice.'
    },
    {
        setup: 'A client executive says that the cause is clear before any investigation, and dismisses other views.',
        question: 'How does dominance bias relate to formulation performance?',
        a: 'Positively',
        b: 'Neutrally',
        c: 'Negatively',
        e: 'Randomly',
        mmr: 300,
        tags: ['Problem Framing', 'Dominance Bias'],
        explanation: 'Solution jumping and dominance bias related negatively to problem formulation performance. The data came from managers in the US, China and Finland, and the bias was self-reported.'
    },
    {
        setup: 'A client says that the stated intentions of its engineers are a safe forecast. The tool is really new.',
        question: 'How does product newness affect the intention gap?',
        a: 'Shrinks it',
        b: 'Freezes it',
        c: 'Widens it',
        e: 'Reverses it',
        mmr: 300,
        tags: ['Validating Demand', 'Stated Intentions'],
        explanation: 'Stated intentions only partly predict behavior, and the gap is larger for really new products. People cannot judge their own need for a thing they never used.'
    },
    {
        setup: 'In lab experiments comparing techniques, unstructured interviews finished fastest.',
        question: 'What did unstructured interviews give up for speed?',
        a: 'Quantity',
        b: 'Cost',
        c: 'Quality',
        e: 'Rapport',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Speed Trade-off'],
        explanation: 'In a family of experiments with 167 subjects, unstructured interviews were the fastest technique but gave the poorest quality. Paper prototyping elicited the most functional requirements. The subjects worked with a role-played end user.'
    },
    {
        setup: 'You already reviewed your interview for ambiguities. Now you ask a second reviewer to check it too.',
        question: 'What does the second reviewer mostly add?',
        a: 'Same findings',
        b: 'Faster review',
        c: 'Different findings',
        e: 'Fewer findings',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'The analyst and a second reviewer found different ambiguities in the same interview, with only 26 percent overlap. This was one exploratory study with a small number of student pairs.'
    },
    {
        setup: 'You choose workshop participants for role, domain knowledge and communication skill.',
        question: 'Through which phase does selection affect requirements quality?',
        a: 'Testing',
        b: 'Deployment',
        c: 'Elicitation',
        e: 'Maintenance',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Participant Selection'],
        explanation: 'A survey-based model found that stakeholder selection has a significant effect on the elicitation phase, and elicitation has a significant effect on requirements quality. One model supports this, and it was not tested on a customer site.'
    },
    {
        setup: 'Your pilot stalls. Interviews at 12 elicitation companies list incomplete requirements and communication flaws.',
        question: 'What evidence backed the reported failure consequences?',
        a: 'Measurements',
        b: 'Audits',
        c: 'Perceptions',
        e: 'Verdicts',
        mmr: 300,
        tags: ['Problem Framing', 'Evidence Base'],
        explanation: 'Incomplete requirements, communication flaws and moving targets are common problems with critical consequences. Those consequences, project failure included, are practitioner perceptions, not measured outcomes.'
    },
    {
        setup: 'A client asks whether hypothesis training only helps founders keep their ideas alive.',
        question: 'What else did trained founders do more often?',
        a: 'Pitch investors',
        b: 'Hire staff',
        c: 'End ideas',
        e: 'File patents',
        mmr: 300,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Randomized trials found that hypothesis training improved performance and also raised idea termination and pivots. The trials used early-stage startups in European programs.'
    },
    {
        setup: 'You script prompts for a junior analyst. One set asks plain questions, the other walks through procedures that counter memory limits.',
        question: 'Which prompt set produced more meaningful requirements?',
        a: 'Plain questions',
        b: 'Both sets equally',
        c: 'Procedural prompts',
        e: 'Open-ended prompts',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Analyst Prompts'],
        explanation: 'One study found that procedural prompts, which counter the cognitive limits of an analyst, produced more meaningful requirements than plain interrogatory prompts. The study does not show the effect for professionals on a real client site.'
    },
    {
        setup: 'Your analyst\'s site report lists only a few domain elements. You suspect she knows more than that.',
        question: 'How do you surface what she knows?',
        a: 'Trust the report',
        b: 'Request longer report',
        c: 'Ask her directly',
        e: 'Hire another analyst',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Analyst Knowledge'],
        explanation: 'Analysts recalled much more than they wrote down. Domain elements became substantially more visible when analysts were asked directly than when they wrote a report. The studies used mostly students in two problem domains.'
    },
    {
        setup: 'A client hopes user participation will raise both user satisfaction and team productivity.',
        question: 'Where is the benefit of participation stronger?',
        a: 'Productivity',
        b: 'Quality',
        c: 'Satisfaction',
        e: 'Speed',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Effect Size'],
        explanation: 'A meta-analysis found the benefit of participation minimal to moderate, and stronger on attitudes and satisfaction than on productivity. Real influence on decisions decides how large the gain is.'
    },
    {
        setup: 'A plant team uses 5 Whys on its defects. In 91 cases, the method rarely closed the loop.',
        question: 'What share of 5 Whys cases eliminated the root cause?',
        a: 'About 80 percent',
        b: 'About 60 percent',
        c: 'About 40 percent',
        e: 'About 10 percent',
        mmr: 300,
        tags: ['Problem Framing', '5 Whys'],
        explanation: 'Only 40 percent of 91 industrial 5 Whys cases eliminated the root cause. The study is descriptive and covers manufacturing defects, not software or knowledge work.'
    },
    {
        setup: 'Over five years, a study compared trained founders with an untrained control group on project endings.',
        question: 'What happened to the termination gap over time?',
        a: 'Widened',
        b: 'Stayed fixed',
        c: 'Closed',
        e: 'Reversed',
        mmr: 300,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Trained founders ended projects earlier because they judged value more accurately. Over five years the control group caught up on terminations, so the effect is about timing, not the final rate.'
    },
    {
        setup: 'Practitioner surveys show workshops are the most used technique. A client lead says that proves workshops work best.',
        question: 'What does usage frequency say about workshop effectiveness?',
        a: 'Strong evidence',
        b: 'Reverse proof',
        c: 'Nothing direct',
        e: 'Exact ranking',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Use vs Effect'],
        explanation: 'Surveys found group techniques used most, except in small projects. Frequency of use is not effectiveness. Interacting groups produce fewer ideas than the same people working alone.'
    },
    {
        setup: 'In a familiar domain, you choose between an analyst with interview experience and one with long professional experience.',
        question: 'Which experience helped elicitation in a familiar domain?',
        a: 'Professional experience',
        b: 'Both equally',
        c: 'Interview experience',
        e: 'Neither one',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Experience'],
        explanation: 'In a familiar domain, interview experience helped, while professional experience had a moderate negative effect. In an unfamiliar domain, no type of experience related to effectiveness. The studies were lab quasi-experiments with open interviews.'
    },
    {
        setup: 'The client\'s executives back your rollout in public and fund it in full.',
        question: 'Which outcome does executive support help, per meta-analyses?',
        a: 'Code quality',
        b: 'Vendor margins',
        c: 'Implementation success',
        e: 'Test coverage',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Executive Support'],
        explanation: 'Meta-analyses found that top management support has a significant, moderate positive effect on information system implementation success. Success means use, satisfaction and net benefits. The effect size depends on how success is measured.'
    },
    {
        setup: 'You choose who leads a design session, a design professor or a student. Both see one example.',
        question: 'Who fixated more on the provided example?',
        a: 'The student',
        b: 'The professor',
        c: 'Both equally',
        e: 'Neither one',
        mmr: 300,
        tags: ['Problem Framing', 'Design Fixation'],
        explanation: 'Faculty fixated on a provided example to about the same extent as novices. The study used lab idea-generation tasks with one example and US mechanical engineers.'
    },
    {
        setup: 'Your team gathers piles of pilot data but never states what it expects to find.',
        question: 'Which addition raised performance in a field experiment?',
        a: 'A dataset',
        b: 'A bigger sample',
        c: 'A theory',
        e: 'A faster sprint',
        mmr: 300,
        tags: ['Validating Demand', 'Theory and Evidence'],
        explanation: 'A field experiment found higher economic performance for a theory-and-evidence approach than for evidence alone. It is one experiment with startup founders, not engineers on a customer site.'
    },
    {
        setup: 'Your requirements document after interviews holds many items the customer never stated at the start.',
        question: 'What does that pattern show about requirements work?',
        a: 'Analyst error',
        b: 'Customer deception',
        c: 'Joint creation',
        e: 'Scope creep',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Co-Creation'],
        explanation: 'A study found that only 30 to 38 percent of requirements written after interviews traced fully to the initial ideas of the customer. Requirements are co-created rather than collected. The share depends on the analyst.'
    },
    {
        setup: 'You can train analysts in general requirements work, or spend the budget on something else.',
        question: 'Besides the interviewee, what else improved effectiveness?',
        a: 'Longer interviews',
        b: 'Larger teams',
        c: 'Requirements training',
        e: 'Written questionnaires',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Analyst Training'],
        explanation: 'The interviewee had a larger influence on elicitation effectiveness than the analyst\'s domain knowledge. General requirements training and interview experience also helped. The experiment used postgraduate students and open interviews.'
    },
    {
        setup: 'A service redesign needs a bold idea. You can ask ordinary users or users who know the technology.',
        question: 'Who tends to offer the more radical ideas?',
        a: 'Ordinary users',
        b: 'Neither group',
        c: 'Technical users',
        e: 'Newest users',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Idea Sources'],
        explanation: 'Studies found that users with more knowledge of the technology contribute more radical ideas, while ordinary users tend to give incremental ones. The finding covers ideation for technology-based services, not operational enterprise systems.'
    },
    {
        setup: 'You warn client designers about a flaw in an example, but they still copy it.',
        question: 'When did warnings reduce copying of the flaws?',
        a: 'Familiar features',
        b: 'Larger design teams',
        c: 'Unfamiliar features',
        e: 'Longer projects',
        mmr: 300,
        tags: ['Problem Framing', 'Example Copying'],
        explanation: 'Designers copied flawed features despite warnings. In one study, warnings did work for unfamiliar features, so familiarity decides. Building and testing a physical model also reduced copying.'
    },
    {
        setup: 'An I-Corps team writes hypotheses about its customers. Next it must narrow its idea.',
        question: 'Which lean step links hypotheses to idea convergence?',
        a: 'Advertising',
        b: 'Fundraising',
        c: 'Probing',
        e: 'Hiring',
        mmr: 300,
        tags: ['Validating Demand', 'Lean Startup'],
        explanation: 'Studies of I-Corps teams found that hypothesis formulation, probing and idea convergence link up as the lean model predicts. Business-educated members resisted the method.'
    },
    {
        setup: 'Your client builds a first-of-its-kind tool for nuclear fuel tracking, with no comparable products.',
        question: 'What can a product review add for this client?',
        a: 'Many new features',
        b: 'Usability ideas',
        c: 'Little or nothing',
        e: 'Clear user goals',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Product Review Limits'],
        explanation: 'Review of similar products added up to 42 percent new requirements after interviews in one study. It applies only where comparable products exist. With no comparable product, there is nothing to review.'
    },
    {
        setup: 'You open with "Most users accept a ten second wait, how about you?" before you ask for a target.',
        question: 'How can you reduce the bias this opening creates?',
        a: 'Repeat the number',
        b: 'Ask experts only',
        c: 'Use counter-anchors',
        e: 'Raise the number',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Anchoring'],
        explanation: 'A starting value that the analyst suggests biases the preferences a stakeholder states. Counter-anchors or no anchors reduce the bias. Topic knowledge reduces anchoring but does not remove it, so asking only experts does not solve it.'
    },
    {
        setup: 'Lead users meet a need early and build their own fixes. You can ask internal or external ones.',
        question: 'Whose ideas tend to score highest?',
        a: 'Internal lead users',
        b: 'Ordinary staff',
        c: 'External lead users',
        e: 'Ordinary users',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Lead Users'],
        explanation: 'A home appliance study found that ideas from employees who are lead users beat ideas from ordinary staff and ordinary users, but fell short of ideas from external lead users. It is one industry, and idea quality was the outcome.'
    },
    {
        setup: 'You plan to show examples before a client ideation session, and you want the most benefit.',
        question: 'Which example set gave the largest novelty benefit?',
        a: 'Many common',
        b: 'Many unusual',
        c: 'Few unusual',
        e: 'Few common',
        mmr: 300,
        tags: ['Problem Framing', 'Example Choice'],
        explanation: 'Across 43 studies, examples raised novelty but cut the number of idea categories. The benefit grew when fewer and less common examples were shown.'
    },
    {
        setup: 'One meta-analysis of stated payment found a median ratio of 1.35, with a strong right skew.',
        question: 'What does the skew mean for one study?',
        a: 'Always small',
        b: 'Always zero',
        c: 'Varies widely',
        e: 'Always triple',
        mmr: 300,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'Meta-analyses found estimates of hypothetical bias from about 21 percent to about three times. The median ratio was only 1.35 with a strong right skew, so the size varies widely by study.'
    },
    {
        setup: 'You weigh ethnography, long-term observation of work in place, for several client projects.',
        question: 'Which project gains most from ethnography?',
        a: 'Simple internal form',
        b: 'Familiar-domain tool',
        c: 'Safety-critical system',
        e: 'Quick cosmetic rewrite',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Ethnography Fit'],
        explanation: 'A literature review found ethnography most useful for collaborative, critical, cross-domain and high-budget projects, and where the analyst lacks domain expertise. This comes from reported factors, not measured outcomes.'
    },
    {
        setup: 'A colleague cites research that suggestive questions change what interviewees later report.',
        question: 'For which kind of report is this shown?',
        a: 'Stated preferences',
        b: 'Future plans',
        c: 'Recalled events',
        e: 'Price estimates',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Suggestive Questions'],
        explanation: 'Suggestive questions changed later reports, and adults accepted about half of such suggestions. The studies tested memory for witnessed events after a week or more. They did not test stated preferences.'
    },
    {
        setup: 'Nurses who see themselves as novices with the software had no say in its design.',
        question: 'How do self-described non-experts respond to the system?',
        a: 'Reject it',
        b: 'Delay it',
        c: 'Accept it',
        e: 'Rebuild it',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Expert Users'],
        explanation: 'Research found that users who see themselves as non-experts accept a system regardless of their influence on it. Users who see themselves as functional experts reject it without substantive influence. The studies are organizational systems from the 1990s.'
    },
    {
        setup: 'An engineer brainstorms alone, and nobody shows her any example at all.',
        question: 'What source of fixation remains without examples?',
        a: 'No source',
        b: 'Team pressure',
        c: 'Own concept',
        e: 'Tool defaults',
        mmr: 300,
        tags: ['Problem Framing', 'Self-Fixation'],
        explanation: 'Designers fixate on their own first concept, not only on examples from others. The evidence comes from beginning engineers in 30-minute individual sessions.'
    },
    {
        setup: 'A client sells high-end specialty lab gear. It plans to set prices from a stated-payment survey.',
        question: 'How far will the survey figures overshoot here?',
        a: 'Less than usual',
        b: 'Not at all',
        c: 'More than usual',
        e: 'Below real',
        mmr: 300,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'Hypothetical bias was larger for higher-valued products and specialty goods in a meta-analysis of 77 studies. The studies cover consumer goods, so a business buyer is outside the evidence.'
    },
    {
        setup: 'You can put twelve client staff in one workshop, or have them write ideas alone and pool them.',
        question: 'How does the group idea gap change with size?',
        a: 'Shrinks',
        b: 'Stays fixed',
        c: 'Grows',
        e: 'Reverses',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Group Size'],
        explanation: 'People who generate ideas alone and pool them outproduce the same number in an interacting group. The loss is larger in larger groups. No returned study measured this in a requirements workshop with a customer.'
    },
];
exports.default = seniorQuestions;
