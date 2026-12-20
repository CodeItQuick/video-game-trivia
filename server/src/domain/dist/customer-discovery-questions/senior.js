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
    {
        setup: 'Your client\'s operators took part in the incident, not just watched it. You plan a cognitive interview.',
        question: 'How does taking part change the method\'s gain?',
        a: 'Removes it',
        b: 'Reverses it',
        c: 'Makes it larger',
        e: 'Leaves it identical',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Cognitive Interview'],
        explanation: 'The cognitive interview elicited many more correct details than a standard interview, with a stable accuracy rate. The effect was larger when interviewees took part in the event. The evidence comes from lab studies.'
    },
    {
        setup: 'Clerks vote on the design options, and the team builds what they choose.',
        question: 'What does real influence like this improve?',
        a: 'Attitude alone',
        b: 'Neither one',
        c: 'Both together',
        e: 'Performance alone',
        mmr: 300,
        tags: ['Stakeholders & Users', 'User Influence'],
        explanation: 'A 19-month field experiment found that participation with real influence raised involvement, attitude and performance most. Voice without influence improved attitude only. The users were clerical staff on one accounting application.'
    },
    {
        setup: 'You plan to show a pilot team one prior solution before it starts its design.',
        question: 'What decides whether a prior example helps the team?',
        a: 'Example count',
        b: 'Team size',
        c: 'Example quality',
        e: 'Session length',
        mmr: 300,
        tags: ['Problem Framing', 'Prior Examples'],
        explanation: 'A poor example slowed convergence and lowered quality, and a good example raised quality. So the quality of the example decides the direction. The teams were student teams in a lab.'
    },
    {
        setup: 'A client runs a real-payment study where choices are binding. A teammate wants certainty adjustment there too.',
        question: 'What did certainty adjustment do in real-payment settings?',
        a: 'Removed bias',
        b: 'No change',
        c: 'Distorted demand',
        e: 'Cut costs',
        mmr: 300,
        tags: ['Validating Demand', 'Certainty Follow-up'],
        explanation: 'A certainty follow-up reduces bias in hypothetical questions. In an incentive-compatible real-payment setting, certainty adjustment distorted demand estimates, so the fix is for hypothetical questions only.'
    },
    {
        setup: 'Two client teams generated ideas, one as a group and one alone. You ask each to rate its output.',
        question: 'Which team will rate its own output higher?',
        a: 'Solo workers',
        b: 'Equal ratings',
        c: 'Group members',
        e: 'Manager only',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Self-Assessment'],
        explanation: 'Members of interacting groups rate their own idea output more favorably than solo workers, although they produced fewer ideas. Lab and corporate studies found this. Self-ratings do not measure output.'
    },
    {
        setup: 'A stakeholder adds a new detail in your second interview, nine days after the first one.',
        question: 'What do you do with that added detail?',
        a: 'Discard it',
        b: 'Challenge her',
        c: 'Record it',
        e: 'Restart interviews',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Repeat Interviews'],
        explanation: 'New details from a second interview were almost as accurate as details given twice. Discarding them throws away good information. The studies used adult mock witnesses interviewed twice within nine days.'
    },
    {
        setup: 'General business users want to design your report screens. So does an experienced middle manager.',
        question: 'Whose screen design input avoids harming the outcome?',
        a: 'The general users',
        b: 'The whole group',
        c: 'The manager',
        e: 'The vendor',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Participation Scope'],
        explanation: 'A cross-industry survey found that general business user participation in presentation requirements harms the project outcome, unless the user is an experienced middle manager. Participation in functional requirements helps. It is a single study.'
    },
    {
        setup: 'A client wants a frozen problem statement before any design work starts.',
        question: 'What do studies of expert designers show instead?',
        a: 'One fixed frame',
        b: 'Late framing only',
        c: 'Ongoing reframing',
        e: 'No framing',
        mmr: 300,
        tags: ['Problem Framing', 'Reframing'],
        explanation: 'Expert designers frame and reframe the problem throughout a project, so problem and solution develop together. The studies are qualitative and describe practice, not outcomes.'
    },
    {
        setup: 'Incentive-aligned conjoint gives respondents a chance at a real purchase. You can raise that payout chance.',
        question: 'What happens to the prediction gain as payout probability rises?',
        a: 'Shrinks',
        b: 'Vanishes',
        c: 'Grows',
        e: 'Reverses',
        mmr: 300,
        tags: ['Validating Demand', 'Incentive Alignment'],
        explanation: 'Incentive-aligned conjoint beat hypothetical conjoint by about 12 percent in hit rate. The gain was larger for durable goods and services, and when the payout probability rose.'
    },
    {
        setup: 'A randomized study found more sensitive disclosure in focus groups than interviews. You plan sessions on salary complaints.',
        question: 'How far does the disclosure finding transfer here?',
        a: 'Fully proven',
        b: 'Disproven',
        c: 'Untested',
        e: 'Reversed',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Disclosure Limits'],
        explanation: 'One randomized study of 350 men on health care topics found several kinds of sensitive disclosure more likely in focus groups. It was not repeated with business stakeholders or requirements topics.'
    },
    {
        setup: 'A consultant cites a finding that consistency between two accounts predicts little of their accuracy.',
        question: 'When does this consistency finding not clearly apply?',
        a: 'Adult witnesses',
        b: 'Honest witnesses',
        c: 'Deliberate lying',
        e: 'Filmed events',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Consistency'],
        explanation: 'Consistency explained at most about 10 percent of the variance in accuracy. The studies used adult mock witnesses with no reason to lie. Deliberate deception is a different case.'
    },
    {
        setup: 'A participative practice raised user satisfaction on a simple payroll system.',
        question: 'Will it raise satisfaction on a complex system?',
        a: 'Always',
        b: 'Never',
        c: 'Depends',
        e: 'Doubly',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Contingency'],
        explanation: 'Studies found that the benefit of participation depends on task and system complexity. Specific participative behaviors improved satisfaction only in some contexts. The evidence comes from projects of the 1980s and 1990s.'
    },
    {
        setup: 'You manage a five-month design team. Its problem framing has not changed since week one.',
        question: 'What did research associate stagnant framing with?',
        a: 'More creativity',
        b: 'Faster delivery',
        c: 'Less creativity',
        e: 'Lower cost',
        mmr: 300,
        tags: ['Problem Framing', 'Framing Change'],
        explanation: 'Teams whose framing stagnated produced less creative results than teams whose framing changed. The evidence is associational, from student teams and public competitions.'
    },
    {
        setup: 'For a price test with shoppers, you can make each choice binding or keep it hypothetical.',
        question: 'Which format better forecasts what grocery shoppers buy?',
        a: 'Hypothetical',
        b: 'Open-ended',
        c: 'Consequential',
        e: 'Unpriced',
        mmr: 300,
        tags: ['Validating Demand', 'Real Consequences'],
        explanation: 'Preference questions with real consequences predicted actual purchases better than hypothetical choice questions. The evidence covers grocery products and one consumer field experiment.'
    },
    {
        setup: 'You move client focus groups online. The idea count holds steady across the switch.',
        question: 'What do online focus groups often show less of?',
        a: 'Unique ideas',
        b: 'Participants',
        c: 'Interaction',
        e: 'Topics',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Online Groups'],
        explanation: 'Online focus groups produce about the same number of ideas as face-to-face groups. Half of the reviewed studies reported less interaction among participants online. Face-to-face groups also produced more words.'
    },
    {
        setup: 'Your most experienced interviewer says her trained note-taking captures everything that the client says.',
        question: 'What did studies of trained note-takers find?',
        a: 'Complete records',
        b: 'Minor gaps',
        c: 'Large omissions',
        e: 'Better than audio',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Interview Notes'],
        explanation: 'Notes taken during an interview, even by trained and experienced interviewers, omitted a large share of the details. This applies to forensic interviewers. Notes written up right after a qualitative research interview matched transcripts in one study.'
    },
    {
        setup: 'Users complain about the new triage screen. A teammate wants to talk them out of it, but you find a real flaw.',
        question: 'Which response fits what resistance research found?',
        a: 'Dissuade users',
        b: 'Mandate use',
        c: 'Fix the flaw',
        e: 'Wait it out',
        mmr: 300,
        tags: ['Stakeholders & Users', 'User Resistance'],
        explanation: 'Case studies found that user resistance often signals real problems with a system or its effects. Implementers who rectify the problems respond differently from those who dissuade. The cases describe implementation after the build.'
    },
    {
        setup: 'A board deck says that 70 percent of software projects fail, and cites the CHAOS reports.',
        question: 'What weakness did critics find in that CHAOS figure?',
        a: 'Too few years',
        b: 'Wrong currency',
        c: 'Biased sample',
        e: 'Small budgets',
        mmr: 300,
        tags: ['Problem Framing', 'Research Method'],
        explanation: 'Critics showed that the CHAOS sample was biased toward failed projects. Independent surveys from 1994 to 2007 found lower failure rates.'
    },
    {
        setup: 'A survey predicts that buyers will barely react to a price increase.',
        question: 'How will real buyers react, compared with the survey?',
        a: 'Less strongly',
        b: 'Identically',
        c: 'More strongly',
        e: 'Not at all',
        mmr: 300,
        tags: ['Validating Demand', 'Price Sensitivity'],
        explanation: 'Hypothetical price questions understate how sensitive buyers are to price. The evidence covers consumer products in online questionnaires and lab settings.'
    },
    {
        setup: 'A survey asked 33 Brazilian software practitioners about field techniques such as ethnography.',
        question: 'How familiar were those practitioners with ethnography?',
        a: 'Expert level',
        b: 'Daily users',
        c: 'Often unaware',
        e: 'Formally trained',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Ethnography Awareness'],
        explanation: 'The survey found that many software practitioners do not know ethnography. Field researchers rate observation as most effective but use interviews more often. Both surveys are self-report.'
    },
    {
        setup: 'Your analyst arrives sure that the client needs a new database, and starts the interview.',
        question: 'Which questions will she likely ask more of?',
        a: 'Open questions',
        b: 'Follow-up questions',
        c: 'Leading questions',
        e: 'Clarifying questions',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Interviewer Bias'],
        explanation: 'An interviewer with an assumption before the interview asked more non-recommended questions, such as leading ones, and was less likely to reach a correct conclusion. The evidence comes from forensic and mock suspect interviews.'
    },
    {
        setup: 'A dispute over data ownership on your project later turns into a dispute between people.',
        question: 'How do conflicts in system projects behave over time?',
        a: 'Stay fixed',
        b: 'Resolve themselves',
        c: 'Shift type',
        e: 'Always escalate',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Stakeholder Conflict'],
        explanation: 'A synthesis of 11 conflict cases found conflicts pervasive in information system projects, and many shifted from one type to another over time. Requirement conflicts also came from social causes and undefined scope. The samples are small.'
    },
    {
        setup: 'You review fault data from two large, complex systems before a client pilot.',
        question: 'Where did requirement faults rank among fault types?',
        a: 'Rarest type',
        b: 'Middle rank',
        c: 'Top three',
        e: 'Unmeasured',
        mmr: 300,
        tags: ['Problem Framing', 'Fault Types'],
        explanation: 'In two large systems, requirement faults were among the three most common fault types, with coding faults and data problems. It is one study of two systems, not a general census.'
    },
    {
        setup: 'You price a new concept with open payment questions. Most respondents have little category knowledge.',
        question: 'Which respondents handled open payment questions well?',
        a: 'Novices',
        b: 'Casual buyers',
        c: 'Category experts',
        e: 'Price-sensitive buyers',
        mmr: 300,
        tags: ['Validating Demand', 'Question Format'],
        explanation: 'Closed questions estimated real willingness to pay for a new innovation more accurately than open questions. Open questions worked for customers with very high category knowledge.'
    },
    {
        setup: 'Your client proposes JAD, a joint user and developer workshop, for a large multi-team program.',
        question: 'Where did field studies find JAD worked best?',
        a: 'Large programs',
        b: 'Legacy migrations',
        c: 'Small projects',
        e: 'Regulated programs',
        mmr: 300,
        tags: ['Elicitation Techniques', 'JAD Fit'],
        explanation: 'Field studies found modest gains from JAD, and it worked best on small, focused projects. Designers rated it better than users did. The studies date from the 1990s.'
    },
    {
        setup: 'Your client funds a two-day course on interviewing. Expert feedback is not included.',
        question: 'Which skill do short interview courses improve most?',
        a: 'Question selection',
        b: 'Rapport building',
        c: 'Basic skills',
        e: 'Report writing',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Training'],
        explanation: 'Repeated practice with expert feedback raised open question use in real interviews. Short courses improved basic skills more than question selection and rapport. The evidence comes from police and child protection interviewers.'
    },
    {
        setup: 'After a reorganization, your stakeholders face a change in business goals or in their personal goals.',
        question: 'Which change shifts their requirement priorities more?',
        a: 'Business goals',
        b: 'Vendor goals',
        c: 'Personal goals',
        e: 'Equal effect',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Goal Alignment'],
        explanation: 'A study found that a change in personal goals shifted stakeholder priorities more than a change in business goals. Stakeholders still agreed with business-aligned requirements that missed their personal goals. The study measured stated priorities.'
    },
    {
        setup: 'A client wants a proven goal modeling method. You review 246 top-cited goal-oriented requirements papers.',
        question: 'What did most goal-oriented requirements papers contribute?',
        a: 'Controlled experiments',
        b: 'Field trials',
        c: 'New methods',
        e: 'Replications',
        mmr: 300,
        tags: ['Problem Framing', 'Goal Modeling'],
        explanation: 'Most goal-oriented requirements research proposes new methods, and controlled experiments that evaluate them are rare. The count covers top-cited papers up to 2015.'
    },
    {
        setup: 'A client asks users whether they would adopt your new product. It has no purchase history yet.',
        question: 'What past behavior can you ask about instead?',
        a: 'Product purchases',
        b: 'Brand loyalty',
        c: 'Problem workarounds',
        e: 'Future wishes',
        mmr: 300,
        tags: ['Validating Demand', 'Past Behavior'],
        explanation: 'Past behavior predicts future behavior beyond intention, but a new product has no past purchases. The evidence supports asking about past behavior on the problem, not about the product.'
    },
    {
        setup: 'Case studies show prototypes surfaced unknown requirements. A director wants prototypes to replace all interviews.',
        question: 'What field evidence pits prototypes against interviews?',
        a: 'Controlled trials',
        b: 'Meta-analyses',
        c: 'Absent comparisons',
        e: 'Field surveys',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Prototype Evidence'],
        explanation: 'Industrial case studies found that early prototypes surfaced requirements nobody knew to ask about. No controlled field comparison against interviews was returned. The evidence supports prototypes as an addition, not as a proven replacement.'
    },
    {
        setup: 'Your analysts\' interview skills faded after their training. You plan booster sessions to keep them up.',
        question: 'What is known about the ideal booster schedule?',
        a: 'Monthly',
        b: 'Weekly',
        c: 'Unknown',
        e: 'Yearly',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Skill Decay'],
        explanation: 'Interview skills declined without refresher training, and booster sessions kept them up. The evidence comes from police interviewers over six months. The ideal booster schedule is not known.'
    },
    {
        setup: 'Your change log holds changes from customer needs, developer learning and the client\'s organizational vision.',
        question: 'Which source of requirement change costs the most?',
        a: 'Developer learning',
        b: 'Formatting fixes',
        c: 'Organizational vision',
        e: 'Tool updates',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Requirements Change'],
        explanation: 'Industrial case studies found that changes from organizational and vision sources cost the most. Change comes mostly from customer needs, developer understanding and organization policy. Empirical data on causes of change is scarce.'
    },
    {
        setup: 'Your client asks whether i* or KAOS, two goal modeling languages, produces better models.',
        question: 'Which goal modeling language won in the experiments?',
        a: 'i*',
        b: 'KAOS',
        c: 'Context-dependent',
        e: 'Newest',
        mmr: 300,
        tags: ['Problem Framing', 'Goal Modeling'],
        explanation: 'Neither language produced better models in general. Model quality depended on the language characteristics and the context. The experiments used students and came from one research group.'
    },
    {
        setup: 'In a pilot review, you ask staff face to face about routine facts such as shift times.',
        question: 'How much does interview mode bias these routine answers?',
        a: 'Heavily',
        b: 'Moderately',
        c: 'Negligibly',
        e: 'Inversely',
        mmr: 300,
        tags: ['Validating Demand', 'Interview Mode'],
        explanation: 'Respondents give more socially desirable answers to an interviewer on sensitive and evaluative topics. Non-sensitive measures showed no mode effect.'
    },
    {
        setup: 'Your team picks open interviews for every client, including data-heavy migrations.',
        question: 'How is the open interview selected relative to need?',
        a: 'Underused',
        b: 'Appropriately',
        c: 'Overused',
        e: 'Rarely',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Open Interviews'],
        explanation: 'Expert interviews and a survey of 328 specialists found that analysts choose techniques by habit, and open interviews are selected more often than the situation calls for. The studies do not measure the cost of that choice.'
    },
    {
        setup: 'You can train one interviewer in open questions. One candidate is a veteran and one is a newcomer.',
        question: 'Who gained least from open-question training in studies?',
        a: 'The newcomer',
        b: 'Both equally',
        c: 'The veteran',
        e: 'Neither one',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Experience'],
        explanation: 'Experienced interviewers gained the least from training in open questions, and job experience did not predict interview quality. The evidence comes from police officers, social workers and child protection workers.'
    },
    {
        setup: 'A client asks which factors appear consistently across over 140 studies of system success.',
        question: 'Which relationship did that review keep finding?',
        a: 'Vendor-client contract',
        b: 'Developer-tester rapport',
        c: 'User-developer relationship',
        e: 'Executive-board alignment',
        mmr: 300,
        tags: ['Stakeholders & Users', 'User Relationship'],
        explanation: 'An integration of over 140 information system studies found a good relationship between users and developers among the factors that consistently influence success. It is a review, not a meta-analysis with effect sizes.'
    },
    {
        setup: 'Before a workshop on a real client problem, you consider time for the team to construct the problem.',
        question: 'What did problem construction instructions improve?',
        a: 'Efficiency',
        b: 'Consensus',
        c: 'Creativity',
        e: 'Attendance',
        mmr: 300,
        tags: ['Problem Framing', 'Problem Construction'],
        explanation: 'Instructions or training to construct the problem first made individual and team solutions more creative. The studies used undergraduates in the lab, mostly from one group.'
    },
    {
        setup: 'You survey a client\'s customers. You can interview them at the client\'s office or at their homes.',
        question: 'Where will reported experiences sound more favorable?',
        a: 'At home',
        b: 'Neither place',
        c: 'Client office',
        e: 'By mail',
        mmr: 300,
        tags: ['Validating Demand', 'Interview Site'],
        explanation: 'People interviewed at the provider\'s own site reported more favorable experiences than people interviewed elsewhere. The study covered 2,807 family planning interviews in Pakistan, and some measures reversed in outreach camps.'
    },
    {
        setup: 'You run interviews and a competitor app review for a client. You expect the two to overlap.',
        question: 'What does product review mostly add over interviews?',
        a: 'Goals',
        b: 'Budgets',
        c: 'Solutions',
        e: 'Constraints',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Kinds of Requirement'],
        explanation: 'Interviews mostly give goals, the why. Review of similar products mostly gives solutions and usability ideas, the how. It needs comparable products, and the studies used student analysts.'
    },
    {
        setup: 'You plan to replace expert review of interviews with peer review to save money.',
        question: 'What will peer reviewers identify less often?',
        a: 'Interview start times',
        b: 'Transcript spelling errors',
        c: 'Strengths and faults',
        e: 'Recording file sizes',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Peer Review'],
        explanation: 'Trained peers rated an interview as closer to best practice than experts did, and they identified fewer of its strengths and faults. The evidence comes from recently trained police officers who reviewed one transcript.'
    },
    {
        setup: 'Your pilot is a complex project. The client wants more users in every design session.',
        question: 'What does more participation tend to bring here?',
        a: 'Less scope change',
        b: 'Faster schedule',
        c: 'More scope change',
        e: 'Fixed scope',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Scope Change'],
        explanation: 'A study of 117 complex projects at one manufacturing firm found that more user participation went with more scope change, and scope change hurt the planned schedule. Both sources report the same data set.'
    },
    {
        setup: 'You give novice designers a structured prompt for writing a problem statement.',
        question: 'What did the structured problem prompt raise?',
        a: 'Length',
        b: 'Speed',
        c: 'Quality',
        e: 'Jargon',
        mmr: 300,
        tags: ['Problem Framing', 'Problem Statements'],
        explanation: 'Novice problem statements often omit the primary stakeholder or their obstacles. A structured prompt raised the quality of the statements. The participants were students and online participants.'
    },
    {
        setup: 'A founder skips early customer involvement so that the product launches fast.',
        question: 'What does the founder give up for speed?',
        a: 'Lower costs',
        b: 'Launch speed',
        c: 'Customer fit',
        e: 'Team morale',
        mmr: 300,
        tags: ['Validating Demand', 'Early Involvement'],
        explanation: 'Early customer involvement helps founders build offerings that customers will pay for, but it delays launch. Skipping it trades that fit for speed. The panel covered US nascent entrepreneurs.'
    },
    {
        setup: 'A client lead becomes defensive. A colleague suggests that you challenge each of her claims.',
        question: 'Which listening style helps her state views clearly?',
        a: 'Challenging each claim',
        b: 'Silent note taking',
        c: 'Attentive and non-judgmental',
        e: 'Frequent topic changes',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Listening'],
        explanation: 'An attentive, non-judgmental listener reduced the speaker\'s social anxiety and helped the speaker state views more clearly. The evidence comes from lab conversations about attitudes and personal topics, not elicitation interviews.'
    },
    {
        setup: 'Your hospital system has many stakeholder groups, but you interview only the doctors.',
        question: 'When do the nurses\' requirements tend to arrive?',
        a: 'Beforehand',
        b: 'Early',
        c: 'Late',
        e: 'On time',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Missing Stakeholders'],
        explanation: 'Modeling papers and reviews link missing stakeholders to missing requirements and to late requirements from critical stakeholders, which raise costs. The evidence fits organizational systems with many stakeholder groups.'
    },
    {
        setup: 'You give a software design team the client wishes framed as requirements, not as ideas.',
        question: 'How did requirement framing change the designs?',
        a: 'More original',
        b: 'No change',
        c: 'More practical',
        e: 'Less practical',
        mmr: 300,
        tags: ['Problem Framing', 'Requirement Framing'],
        explanation: 'Participants who received desiderata framed as requirements produced less original but more practical designs. The evidence is three small randomized experiments from one group.'
    },
    {
        setup: 'Customer ideation helped new product performance across firms. You serve a business customer from a small firm.',
        question: 'How large is the ideation benefit in this setting?',
        a: 'Smaller',
        b: 'Absent',
        c: 'Larger',
        e: 'Negative',
        mmr: 300,
        tags: ['Validating Demand', 'Customer Participation'],
        explanation: 'Customer participation in ideation and launch improved new product financial performance. The benefit was larger for business customers and small firms.'
    },
    {
        setup: 'A teammate claims that studies of user involvement never report any harm.',
        question: 'What share of 87 involvement studies found harm?',
        a: 'Zero percent',
        b: 'About 60 percent',
        c: 'About 14 percent',
        e: 'About 40 percent',
        mmr: 300,
        tags: ['Stakeholders & Users', 'User Involvement'],
        explanation: 'Of 87 studies, 12 found a negative effect, 52 a positive one and 23 were uncertain. Involvement helps in most studies but not all. The effect depends on task and system complexity.'
    },
    {
        setup: 'Surveys of in-house projects in the US and Australia asked what predicted success.',
        question: 'Which predictor ranked strongest in those in-house surveys?',
        a: 'Bigger budgets',
        b: 'Senior managers',
        c: 'Good requirements',
        e: 'Modern toolchains',
        mmr: 300,
        tags: ['Problem Framing', 'Project Success'],
        explanation: 'Good requirements that are managed well were the strongest predictor of project success. The data is self-reported by practitioners.'
    },
    {
        setup: 'After negative pilot feedback, a founder must change the value proposition.',
        question: 'Which factor helped founders make that change?',
        a: 'Bigger budget',
        b: 'Less data',
        c: 'Mentor support',
        e: 'Solo work',
        mmr: 300,
        tags: ['Validating Demand', 'Value Proposition'],
        explanation: 'Entrepreneurs resisted changing their value proposition more than other parts of the business model. Experience, mentoring and team size helped them change it.'
    },
    {
        setup: 'Your service firm co-designs every feature with one large customer.',
        question: 'What does very heavy customer involvement tend to create?',
        a: 'Vendor lock-in',
        b: 'Scope freeze',
        c: 'Customer dependence',
        e: 'Legal liability',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Customer Dependence'],
        explanation: 'A study of 339 service firms found that customer involvement and innovation performance were not linearly related, because heavy involvement creates dependence on the customer. The outcome was innovation performance.'
    },
    {
        setup: 'A startup posts its first sales and manager jobs early, to grow fast.',
        question: 'What did early scaling add to successful exits?',
        a: 'Large gain',
        b: 'Small gain',
        c: 'Zero gain',
        e: 'Doubled exits',
        mmr: 300,
        tags: ['Validating Demand', 'Premature Scaling'],
        explanation: 'Startups that scaled early were more likely to fail, with no offsetting gain in successful exits. The study measured scaling through job postings, not validated demand.'
    },
    {
        setup: 'A client\'s buying group includes a finance lead, an executive and a technical expert.',
        question: 'Which power base gave buying group members most influence?',
        a: 'Reward power',
        b: 'Formal authority',
        c: 'Expert power',
        e: 'Coercive power',
        mmr: 300,
        tags: ['Validating Demand', 'Buyer Influence'],
        explanation: 'A field study of 251 purchase decisions found expert power the strongest source of a member\'s influence. The effect of each power base varied with group size and time pressure.'
    },
];
exports.default = seniorQuestions;
