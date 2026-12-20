"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'A teammate says an open, unplanned chat is the best way to learn what a customer needs.',
        question: 'Which technique did reviews of elicitation studies rank higher?',
        a: 'Card sorting',
        b: 'Free conversation',
        c: 'Structured interviews',
        e: 'Thinking aloud',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Interviews'],
        explanation: 'Systematic reviews of elicitation experiments found interviews among the most effective ' +
            'techniques, and structured interviews did best. Card sorting, ranking and thinking aloud tended to do ' +
            'worse than interviews. Most of these studies used students and a role-played customer.'
    },
    {
        setup: 'You plan to ask each user what they want, and write their answers down as the requirements.',
        question: 'What common problem does this plan miss?',
        a: 'Too many requirements',
        b: 'Deliberate lies',
        c: 'Unspoken needs',
        e: 'Interview fatigue',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Interviews'],
        explanation: 'In one interview study, 42 percent of practitioners named stakeholders who cannot put their ' +
            'needs into words as a challenge. It is among the elicitation issues that practitioners discuss most. ' +
            'Asking alone does not bring out what people do without thinking about it.'
    },
    {
        setup: 'Ten prospective users tell you that they would definitely use the new tool every week.',
        question: 'How well do statements like this predict behavior?',
        a: 'Perfectly well',
        b: 'Not at all',
        c: 'Only partly',
        e: 'Very closely',
        mmr: 100,
        tags: ['Validating Demand', 'Stated Intentions'],
        explanation: 'Three meta-analyses agree that stated intentions only partly predict behavior. A ' +
            'medium-to-large change in intention produces only a small-to-medium change in what people do. These ' +
            'studies cover the general population, not software buyers in particular.'
    },
    {
        setup: 'The manager who commissioned the system offers to speak for the warehouse staff who will use it.',
        question: 'What does research show about stand-ins like this?',
        a: 'Accurate picture',
        b: 'Identical results',
        c: 'Misjudged needs',
        e: 'Better than users',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Proxies'],
        explanation: 'Studies found that business representatives and developers who stand in for end users ' +
            'misjudge what end users need. When end users take part early, the software fits their daily routine ' +
            'better. The person who pays for a system is often not the person who uses it.'
    },
    {
        setup: 'Users describe their process in a meeting. You could also watch them do the work at their desks.',
        question: 'What does watching the work in place usually reveal?',
        a: 'Identical process',
        b: 'Faster workers',
        c: 'Different practice',
        e: 'Fewer users',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Tacit Knowledge'],
        explanation: 'Observation studies found that work in place often differs from how people describe it. ' +
            'What analysts saw changed designs that interviews and meetings had already produced. People leave out ' +
            'steps that they no longer notice.'
    },
    {
        setup: 'You are new to customer interviews. A colleague says that you will improve just by running more of them.',
        question: 'Where do novice interviewers make the most mistakes?',
        a: 'Note taking',
        b: 'Time keeping',
        c: 'Question wording',
        e: 'Room setup',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interviews'],
        explanation: 'Studies of student analysts found the most mistakes in how they worded questions, which ' +
            'questions they left out, and the order of the interview. They did not improve over three interviews ' +
            'without targeted feedback. Practice alone did not fix the mistakes.'
    },
    {
        setup: 'After a customer interview, you can listen to the recording again, or trust what you noticed live.',
        question: 'Where were most ambiguities found in one study?',
        a: 'Live interview',
        b: 'Later testing',
        c: 'Playback review',
        e: 'Customer email',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'In a study of elicitation interviews, reviewers of the recordings found 68 percent of all ' +
            'ambiguities discovered. Only 32 percent came up during the interviews. Listening again catches what ' +
            'the interviewer missed in the moment.'
    },
    {
        setup: 'After a site visit, an analyst writes a short report of what they learned about the domain.',
        question: 'Compared with direct questions, how much does the report show?',
        a: 'Same amount',
        b: 'Slightly more',
        c: 'Much less',
        e: 'Much more',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'A study found that analysts recall much more than they write down. Domain elements became ' +
            'much more visible when researchers asked the analysts directly than when the analysts wrote a report. ' +
            'Ask the analyst, not only the document.'
    },
    {
        setup: 'A teammate says the stakeholders are obvious: the direct users and the development team.',
        question: 'What happens when a project misses a stakeholder?',
        a: 'Nothing measurable',
        b: 'Faster delivery',
        c: 'Missing requirements',
        e: 'Lower costs',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Identification'],
        explanation: 'Studies link missing stakeholders to missing requirements, to late requirements from ' +
            'critical stakeholders, and to rising project costs. Research also reports the belief that direct users ' +
            'and the development team are the only stakeholders. That belief is how people get missed.'
    },
    {
        setup: 'Your team asks "why" five times about a customer complaint, and stops at the fifth answer.',
        question: 'How reliably does this remove the real root cause?',
        a: 'Almost always',
        b: 'About 90 percent',
        c: 'Under half',
        e: 'Almost never',
        mmr: 100,
        tags: ['Problem Framing', '5 Whys'],
        explanation: 'In 91 industrial cases of 5 Whys, 22 percent failed to identify a root cause, 48 percent ' +
            'lacked a proper cause-and-effect chain, and only 40 percent removed the root cause. The cases were ' +
            'manufacturing defects. The method is popular, but not because evidence shows that it works.'
    },
    {
        setup: 'You have one week on a client site to learn what a new scheduling tool must do.',
        question: 'Which technique should lead your elicitation week?',
        a: 'Card sorting sessions',
        b: 'Ranking exercises',
        c: 'Structured interviews',
        e: 'Thinking-aloud sessions',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Interview Format'],
        explanation: 'Reviews of elicitation experiments found interviews among the most effective techniques, and structured interviews did best. Card sorting, ranking and thinking aloud tended to elicit less. Most of these experiments used students in a lab.'
    },
    {
        setup: 'In lab studies, people who watched a filmed event answered either open questions or misleading questions.',
        question: 'How did open questions change the accuracy of reports?',
        a: 'Lowered it',
        b: 'Left it unchanged',
        c: 'Raised it',
        e: 'Halved it',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Open questions raised both the amount and the accuracy of what people reported, while misleading questions lowered the accuracy. These were lab studies of mock eyewitnesses. Stakeholders who describe their own work were not tested.'
    },
    {
        setup: 'Your client plans a product with no equivalent yet. A teammate says asking typical users for features is enough.',
        question: 'How well can typical users state these needs?',
        a: 'Precisely',
        b: 'Expertly',
        c: 'Poorly',
        e: 'Perfectly',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Unstated Needs'],
        explanation: 'Practitioners often report that stakeholders cannot put their own needs into words. The problem is strongest for novel products and tacit work, where typical users lack the experience to state what they will need. Asking alone does not close this gap.'
    },
    {
        setup: 'A teammate says that asking why five times always finds the root cause. You check a study of 91 cases.',
        question: 'How often did 5 Whys find no root cause?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 22 percent',
        e: 'About 70 percent',
        mmr: 100,
        tags: ['Problem Framing', '5 Whys'],
        explanation: 'In 91 industrial 5 Whys cases, 22 percent failed to identify a root cause, and only 40 percent eliminated it. The cases were manufacturing defects, so the study does not cover software or problem framing with a customer.'
    },
    {
        setup: 'A client\'s operations lead says her team will surely adopt the new dashboard, because they told her so.',
        question: 'How far do stated intentions predict actual use?',
        a: 'Fully',
        b: 'Never',
        c: 'Partly',
        e: 'Inversely',
        mmr: 100,
        tags: ['Validating Demand', 'Stated Intentions'],
        explanation: 'Meta-analyses found that stated intentions only partly predict behavior. A medium-to-large change in intention gives a small-to-medium change in behavior. The studies cover consumers and health, not enterprise buyers.'
    },
    {
        setup: 'You start work for a new client. A teammate says the technique that worked on the last client will work here too.',
        question: 'How should you pick techniques for this client?',
        a: 'Repeat last technique',
        b: 'Script everything',
        c: 'Match the situation',
        e: 'Survey everyone',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'Reviews and practitioner surveys found that no single technique suits every situation. The best choice depends on the product, the stakeholders and the type of information, and practitioners mix several techniques. This rests on expert judgment, not on a controlled comparison.'
    },
    {
        setup: 'Your interview question mentions a delay that the user never described. A week later, the user recalls that delay.',
        question: 'How often do adults accept suggested details like this?',
        a: 'Almost never',
        b: 'Nearly always',
        c: 'About half',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Suggestive Questions'],
        explanation: 'A question that suggests a detail can change what a person later reports, and adults accepted about half of such suggestions. The studies tested memory for witnessed events after a delay of a week or more, not stated preferences.'
    },
    {
        setup: 'A business analyst offers to answer every question on behalf of the call center staff who will use the system.',
        question: 'How well do proxies like this judge user needs?',
        a: 'Well',
        b: 'Brilliantly',
        c: 'Poorly',
        e: 'Equally',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Proxies'],
        explanation: 'Studies found that business representatives and developers who stand in for end users misjudge what end users need. End users who take part early improve the fit of the software to their routine. The gap is largest where the buyer is not the user.'
    },
    {
        setup: 'In a client workshop, the lead proposes a fix in the first five minutes, before anyone lists causes.',
        question: 'What does research link solution jumping to?',
        a: 'Better formulation',
        b: 'Clearer goals',
        c: 'Worse formulation',
        e: 'Vaguer goals',
        mmr: 100,
        tags: ['Problem Framing', 'Solution Jumping'],
        explanation: 'Survey studies of managers found that solution jumping relates negatively to problem formulation performance. The problems were early innovation and strategy problems, and the bias was self-reported.'
    },
    {
        setup: 'A pilot team writes each belief about the customer as a hypothesis, then tests it before it builds anything.',
        question: 'What did trials of hypothesis training find for performance?',
        a: 'Lower',
        b: 'Unchanged',
        c: 'Higher',
        e: 'Unmeasured',
        mmr: 100,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Randomized trials with 116 and 759 startups found that founders trained to state and test hypotheses performed better. The firms tested their own ideas in European training programs, not a solution for one paying client.'
    },
    {
        setup: 'You ask practitioners at a large client which elicitation techniques they use most.',
        question: 'Which kind of technique tops most practitioner lists?',
        a: 'Questionnaires',
        b: 'Ethnography',
        c: 'Workshops',
        e: 'Protocols',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Common Practice'],
        explanation: 'Interview surveys in Sweden and Pakistan found meetings and workshops the most used techniques, except in small projects. One smaller survey found interviews and prototyping used most instead. Use is not the same as effectiveness.'
    },
    {
        setup: 'A cognitive interview asks a witness to recreate the context and report every detail, even small ones.',
        question: 'Compared with a standard interview, what does it yield?',
        a: 'Fewer details',
        b: 'The same details',
        c: 'More details',
        e: 'Vaguer details',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Cognitive Interview'],
        explanation: 'The cognitive interview drew out many more correct details than a standard interview. Errors rose only a little, so the accuracy rate stayed about the same. The evidence comes from lab studies of witnesses to staged or filmed events.'
    },
    {
        setup: 'A teammate says involving users in a system project rarely makes any difference to the result.',
        question: 'What did most studies of user involvement find?',
        a: 'Neutral effect',
        b: 'Negative effect',
        c: 'Positive effect',
        e: 'Unmeasurable effect',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Involvement'],
        explanation: 'Across 87 studies, 52 found that user involvement contributed positively to system success, 12 found a negative effect and 23 were uncertain. Most studies cover organizational information systems, and the effect depends on task and system complexity.'
    },
    {
        setup: 'Your client asks what goes wrong most often when teams elicit requirements.',
        question: 'Which elicitation problem did practitioners report as common?',
        a: 'Many users',
        b: 'Excess paperwork',
        c: 'Moving targets',
        e: 'Long meetings',
        mmr: 100,
        tags: ['Problem Framing', 'Project Risk'],
        explanation: 'Practitioners report incomplete requirements, communication flaws and moving targets as common elicitation problems. The reports come from surveys and interviews, so the consequences are perceived, not measured.'
    },
    {
        setup: 'A client survey says that buyers would pay 50 dollars for your add-on.',
        question: 'How does stated payment usually compare with real payment?',
        a: 'Lower',
        b: 'Equal',
        c: 'Higher',
        e: 'Unrelated',
        mmr: 100,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'Meta-analyses found that hypothetical willingness to pay is higher than real willingness to pay on average. The studies cover consumer, environmental and health goods, not business buyers.'
    },
    {
        setup: 'A client lead says interviews are enough and that watching users at work wastes time.',
        question: 'What does watching the work in place often reveal?',
        a: 'Identical practice',
        b: 'Fewer needs',
        c: 'Different practice',
        e: 'Faster work',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Observation'],
        explanation: 'Experience reports found that work in place often differs from how people describe it. What analysts observed changed designs that interviews and meetings had produced. Observation costs time and helps most where developers and users are far apart.'
    },
    {
        setup: 'In a second interview, a stakeholder adds details she left out before. A teammate says those new details are probably wrong.',
        question: 'How accurate were new details in repeat-interview studies?',
        a: 'Half as accurate',
        b: 'Barely accurate',
        c: 'Almost as accurate',
        e: 'Twice as accurate',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Repeat Interviews'],
        explanation: 'A second interview recovered new details that the first one missed. Those new details were almost as accurate as the details given twice. The studies used adult mock witnesses interviewed twice within nine days, not requirements interviews.'
    },
    {
        setup: 'Your pilot has no executive sponsor. A teammate says leadership backing does not matter for a system rollout.',
        question: 'How does executive backing affect implementation success?',
        a: 'Slight harm',
        b: 'Moderate harm',
        c: 'Moderate help',
        e: 'Guaranteed success',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Executive Support'],
        explanation: 'Meta-analyses found that top management support has a significant, moderate positive effect on the success of information system implementations. Success here means use, satisfaction and net benefits. The size of the effect changes with how success is measured.'
    },
    {
        setup: 'Your senior architect says that experts never copy a sample design. A lab study gave faculty and students one example.',
        question: 'How did faculty fixation compare with novice fixation?',
        a: 'Far lower',
        b: 'Slightly lower',
        c: 'About equal',
        e: 'Far higher',
        mmr: 100,
        tags: ['Problem Framing', 'Design Fixation'],
        explanation: 'Engineering design faculty fixated on a provided example about as much as novice designers did. The study used US mechanical engineering faculty and students on lab tasks, not software engineers.'
    },
    {
        setup: 'After each price question in your survey, you ask respondents how sure they are about their answer.',
        question: 'What does the certainty follow-up do to hypothetical bias?',
        a: 'Raises it',
        b: 'No effect',
        c: 'Reduces it',
        e: 'Doubles it',
        mmr: 100,
        tags: ['Validating Demand', 'Certainty Follow-up'],
        explanation: 'Studies found that a follow-up question about certainty reduces hypothetical bias in stated willingness to pay. The fix is for hypothetical questions only. In real-payment settings it distorted demand estimates.'
    },
    {
        setup: 'You have budget for ten user conversations about a billing tool. You can run them one to one or in groups.',
        question: 'Which format gives more distinct ideas per person?',
        a: 'Focus groups',
        b: 'Panel debates',
        c: 'Individual interviews',
        e: 'Town halls',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Interviews vs Groups'],
        explanation: 'Per person, individual interviews produced more distinct ideas than focus groups, with more depth and detail. The evidence comes from health and market research, not from requirements work. One group session and one interview produced similar counts.'
    },
    {
        setup: 'You plan to skip the recording and rely on the notes that you take during the interview.',
        question: 'What do live interview notes tend to miss?',
        a: 'Nothing much',
        b: 'Only opinions',
        c: 'Many details',
        e: 'Only names',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interview Notes'],
        explanation: 'Notes taken during an interview, even by trained and experienced interviewers, left out a large share of the details. They also seldom recorded the questions asked. This evidence comes from forensic interviewers.'
    },
    {
        setup: 'Clerks on the client site refuse to use the new scheduling screen. A teammate says people resist change by nature.',
        question: 'What is your best first move with this resistance?',
        a: 'Mandate usage',
        b: 'Ignore it',
        c: 'Investigate complaints',
        e: 'Escalate upward',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Resistance'],
        explanation: 'Case studies found that user resistance is often functional. It signals real problems with the system or its effects. Implementers who fix those problems respond differently from those who try to talk users out of it. The evidence covers implementation after the build.'
    },
    {
        setup: 'You show a client team a sample dashboard and warn them that its layout has a flaw.',
        question: 'What do designers do with flaws after a warning?',
        a: 'Avoid them',
        b: 'Report them',
        c: 'Copy them',
        e: 'Fix them',
        mmr: 100,
        tags: ['Problem Framing', 'Example Copying'],
        explanation: 'Designers copy the flawed features of an example into their own designs even after a warning. The studies used engineering students, and warnings did work for unfamiliar features in one study.'
    },
    {
        setup: 'You want to know whether a warehouse team will use a new scanning app.',
        question: 'Which question best predicts their future scanning behavior?',
        a: 'Ideal features',
        b: 'Price tolerance',
        c: 'Past behavior',
        e: 'Brand loyalty',
        mmr: 100,
        tags: ['Validating Demand', 'Past Behavior'],
        explanation: 'Research found that how often a person did something in the past predicts future behavior beyond a stated intention. For a new product, ask about past behavior on the problem, not about the product.'
    },
    {
        setup: 'A client manager says ten people brainstorming together will produce more ideas than ten people working alone.',
        question: 'Which way do ten people yield the most ideas?',
        a: 'One big group',
        b: 'Three small groups',
        c: 'Everyone alone',
        e: 'Pairs together',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Solo vs Group'],
        explanation: 'People who generate ideas alone and then pool them produce more ideas, and often better ones, than the same number in an interacting group. The loss grows with group size. This is lab research, mostly with students.'
    },
    {
        setup: 'Untrained police interviewers were recorded, and each of their questions was coded as open or closed.',
        question: 'What share of the police questions were open?',
        a: 'About half',
        b: 'Most of them',
        c: 'Under a fifth',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Without training, interviewers asked few open questions. In one police sample, only 6 to 18 percent of questions were open. Police and child protection interviewers were measured, not software analysts.'
    },
    {
        setup: 'A client says its departments all share the goals of the new system, so conflict will not come up.',
        question: 'How common are conflicts in system projects?',
        a: 'Rare',
        b: 'Occasional',
        c: 'Pervasive',
        e: 'Unusual',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Stakeholder Conflict'],
        explanation: 'A synthesis of published cases and a practitioner interview study found conflicts pervasive in information system projects. Requirement conflicts come from social causes as well as technical ones. The samples are small.'
    },
    {
        setup: 'Before a design workshop, you hand the client team several example screens.',
        question: 'What happened to the variety of ideas with examples?',
        a: 'Rose',
        b: 'Unchanged',
        c: 'Fell',
        e: 'Vanished',
        mmr: 100,
        tags: ['Problem Framing', 'Examples'],
        explanation: 'Across 43 design studies, examples led designers to produce fewer categories of ideas. The ideas that they did produce were more novel. Most participants were students.'
    },
    {
        setup: 'You ask users face to face whether they like the prototype. A web survey asks the same question.',
        question: 'Where will users give more flattering prototype answers?',
        a: 'Web survey',
        b: 'Both equally',
        c: 'In person',
        e: 'Paper survey',
        mmr: 100,
        tags: ['Validating Demand', 'Interview Mode'],
        explanation: 'Respondents give more socially desirable answers to an interviewer than in a self-administered or web survey. The effect is for sensitive and evaluative topics. No study of product concept interviews returned.'
    },
    {
        setup: 'Your workshop of eight produced fewer ideas than the same eight people would produce alone.',
        question: 'What explains most of that workshop idea loss?',
        a: 'Free riding',
        b: 'Fear of judgment',
        c: 'Turn taking',
        e: 'Low expertise',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Group Idea Loss'],
        explanation: 'Lab experiments found that most of the loss comes from production blocking: members can speak only one at a time. Free riding and fear of judgment explained less of the loss. These are social psychology experiments, not requirements workshops.'
    },
    {
        setup: 'Your firm wants analysts to ask more open questions. One option is repeated practice with expert feedback.',
        question: 'What did such training do to open question use?',
        a: 'Reduced it',
        b: 'Stopped it',
        c: 'Raised it',
        e: 'Froze it',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Training'],
        explanation: 'Interview training with repeated practice and expert feedback raised the use of open questions, and the gain carried over to real interviews. The evidence comes from police and child protection interviewers.'
    },
    {
        setup: 'Requirements on your pilot change every week. A teammate says the changes cost nothing because the team is agile.',
        question: 'What do volatile requirements do to schedule and cost?',
        a: 'Reduce overruns',
        b: 'No effect',
        c: 'Increase overruns',
        e: 'Halve costs',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Requirements Volatility'],
        explanation: 'Survey data on software projects found that requirements volatility significantly increases schedule and cost overruns. Frequent communication between users and developers went with more stable requirements. The data show correlation, not cause.'
    },
    {
        setup: 'You brainstorm alone for thirty minutes, and you sketch one concept early.',
        question: 'What can beginners fixate on besides given examples?',
        a: 'Client budget',
        b: 'Team rules',
        c: 'Own concept',
        e: 'Tool limits',
        mmr: 100,
        tags: ['Problem Framing', 'Design Fixation'],
        explanation: 'Beginning engineers fixated on their own first concept, not only on examples from someone else. The evidence comes from individual 30-minute brainstorming sessions.'
    },
    {
        setup: 'A founder says that involving customers early has no downside, so every team must do it.',
        question: 'What did early customer involvement cost founders?',
        a: 'Lost revenue',
        b: 'Nothing',
        c: 'Delayed launch',
        e: 'Smaller market',
        mmr: 100,
        tags: ['Validating Demand', 'Early Involvement'],
        explanation: 'A panel study of US founders found that early customer involvement helps build offerings that customers pay for. It also delays launch. The study did not cover enterprise buyers.'
    },
    {
        setup: 'After a group brainstorm, the client team says it was their most productive session ever.',
        question: 'How do groups rate their own idea output?',
        a: 'About right',
        b: 'Too low',
        c: 'Too high',
        e: 'At random',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Self-Assessment'],
        explanation: 'Members of interacting groups rate their idea output more favorably than people who worked alone, although they produced fewer ideas. Lab and corporate studies found this. A good feeling after a session is not evidence of more ideas.'
    },
    {
        setup: 'Your analysts finished interview training six months ago and have had no refresher since then.',
        question: 'What happens to their interview skills without boosters?',
        a: 'They improve',
        b: 'They hold steady',
        c: 'They decline',
        e: 'They double',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Skill Decay'],
        explanation: 'Interview skills declined without refresher training, and booster sessions kept them up. The evidence comes from police interviewers over six months. The ideal booster schedule is not known.'
    },
    {
        setup: 'You reach the client\'s users only through formal tickets. A teammate says rapport with users is a soft extra.',
        question: 'How does rapport with users relate to system success?',
        a: 'Irrelevant',
        b: 'Harmful',
        c: 'Influential',
        e: 'Accidental',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Relationship'],
        explanation: 'An integration of over 140 information system studies found a good relationship between users and developers among the factors that consistently influence system success. It is a review, so it gives no effect size.'
    },
    {
        setup: 'You can open a workshop with a common example or with an unusual one.',
        question: 'Which example type causes more design fixation?',
        a: 'Unusual ones',
        b: 'Both equally',
        c: 'Common ones',
        e: 'Abstract ones',
        mmr: 100,
        tags: ['Problem Framing', 'Example Choice'],
        explanation: 'Idea-generation experiments found that common examples cause more fixation than unusual ones. The number of examples shown did not have the same effect. The participants were students.'
    },
    {
        setup: 'Your client wants its customers to join the ideation stage of a new product.',
        question: 'How did ideation-stage participation affect financial performance?',
        a: 'Hurt it',
        b: 'No effect',
        c: 'Improved it',
        e: 'Halved it',
        mmr: 100,
        tags: ['Validating Demand', 'Customer Participation'],
        explanation: 'Across firms, customer participation in the ideation and launch stages improved new product financial performance. Participation during development slowed time to market.'
    },
    {
        setup: 'You plan a requirements workshop with the client team and want the most ideas from it.',
        question: 'How should you open the idea session?',
        a: 'Open discussion',
        b: 'Manager speaks first',
        c: 'Silent solo writing',
        e: 'Vote on topics',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Workshop Design'],
        explanation: 'A hybrid process, where people first generate ideas alone and then work as a group, produced more ideas and better best ideas than a group that worked together from the start. These were lab experiments with students.'
    },
    {
        setup: 'A stakeholder seems tense when she explains her team\'s problems. You listen closely and do not judge what she says.',
        question: 'What effect does that listening style tend to have?',
        a: 'More anxiety',
        b: 'Shorter answers',
        c: 'Clearer views',
        e: 'More hostility',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Listening'],
        explanation: 'An attentive, non-judgmental listener reduced the speaker\'s social anxiety and led the speaker to explore and state views more clearly. These were lab conversations about attitudes and personal topics, not elicitation interviews.'
    },
    {
        setup: 'Your team believes users find the new form easy to use. Nobody has asked the users yet.',
        question: 'How do developers usually judge user satisfaction?',
        a: 'Accurately',
        b: 'Too low',
        c: 'Too high',
        e: 'At random',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Perception Gap'],
        explanation: 'Studies found that developers and users judge the same system differently. Developers tend to overestimate user satisfaction with qualities such as ease of use. The sources are organizational studies, one case and a preprint survey.'
    },
    {
        setup: 'Before a design team starts, a manager shows them a poor example solution.',
        question: 'What did a poor example do to design quality?',
        a: 'Raised it',
        b: 'No change',
        c: 'Lowered it',
        e: 'Doubled it',
        mmr: 100,
        tags: ['Problem Framing', 'Prior Examples'],
        explanation: 'A poor example shown before a team started slowed its convergence and lowered its design quality. A good example raised quality, so the quality of the example decides the direction. The teams were student teams in a lab.'
    },
    {
        setup: 'One user already built a workaround for a need that most of the market has not met yet.',
        question: 'How attractive are ideas from users like this one?',
        a: 'Less attractive',
        b: 'Equally attractive',
        c: 'More attractive',
        e: 'Not attractive',
        mmr: 100,
        tags: ['Validating Demand', 'Lead Users'],
        explanation: 'Ideas from lead users, who face a need ahead of the market, were more commercially attractive than ideas from typical customers. The studies come from fast-changing fields such as CAD and sports equipment.'
    },
    {
        setup: 'On a health insurer project, a teammate says members will share sensitive details only one to one.',
        question: 'What did a randomized study of the formats find?',
        a: 'Interviews won',
        b: 'No difference',
        c: 'Groups won',
        e: 'Nobody disclosed',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Sensitive Topics'],
        explanation: 'In a randomized comparison, several kinds of sensitive personal disclosure were more likely in focus groups than in individual interviews. It was one study of 350 men on health care topics. Nobody repeated it with business stakeholders.'
    },
    {
        setup: 'Novice analysts each ran three practice interviews with a role-played customer. Nobody gave them any feedback.',
        question: 'How did their mistakes change across the three interviews?',
        a: 'Fell sharply',
        b: 'Rose sharply',
        c: 'Held steady',
        e: 'Halved quickly',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Novice Mistakes'],
        explanation: 'Without targeted feedback, novice interviewers did not improve over three interviews. Their mistakes were mostly in question wording, omitted questions and interview order. The study used students and a fictional customer.'
    },
    {
        setup: 'Staff must give up a tool they spent years learning, and move to your new system.',
        question: 'What raises their resistance before go-live?',
        a: 'Perceived value',
        b: 'Change support',
        c: 'Transition costs',
        e: 'Vendor size',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Resistance'],
        explanation: 'Studies of enterprise systems found that user resistance before go-live rises with the switching costs that users perceive. Perceived value and organizational support for change reduce it. The studies cover mandatory use in single organizations.'
    },
    {
        setup: 'A client says that the problem is fixed at kickoff, and the build follows. You watch expert designers instead.',
        question: 'When do expert designers reframe the problem?',
        a: 'Never',
        b: 'Initially',
        c: 'Throughout',
        e: 'Finally',
        mmr: 100,
        tags: ['Problem Framing', 'Reframing'],
        explanation: 'Expert designers frame and reframe the problem through the whole project, so problem and solution develop together. The studies are qualitative and describe practice, not outcomes.'
    },
    {
        setup: 'A client asks whether a tech venture\'s sales in its first years matter in the long run.',
        question: 'How strongly do early sales predict long-term survival?',
        a: 'Weakly',
        b: 'Barely',
        c: 'Strongly',
        e: 'Negatively',
        mmr: 100,
        tags: ['Validating Demand', 'Early Traction'],
        explanation: 'A study of 142 incubator ventures found that early sales traction strongly predicted survival one and two decades later. The ventures came from one Israeli program in the 1990s.'
    },
    {
        setup: 'A focus group of six store managers agreed loudly that they want a new dashboard.',
        question: 'What might that focus group consensus hide?',
        a: 'Budget limits',
        b: 'Technical debt',
        c: 'Private views',
        e: 'Vendor bias',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Group Consensus'],
        explanation: 'Group processes shape the consensus a focus group expresses, so it may not match what each member thinks. A market research study with follow-up interviews found this. Check a group agreement with members one at a time.'
    },
    {
        setup: 'A client uses the word "report" for two different things in one interview. A teammate calls it a waste of time.',
        question: 'What can an ambiguous word like this reveal?',
        a: 'Nothing useful',
        b: 'Client dishonesty',
        c: 'Hidden knowledge',
        e: 'Bad recording',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Tacit Knowledge'],
        explanation: 'An ambiguity in an elicitation interview is often a resource that discloses tacit knowledge, not only an obstacle. The studies were qualitative and exploratory. They show how ambiguity can help, not how often.'
    },
    {
        setup: 'Your workshop list leaves out the billing team. A teammate says you can add them later.',
        question: 'What does a missing stakeholder group usually cause?',
        a: 'Faster delivery',
        b: 'Lower costs',
        c: 'Requirement gaps',
        e: 'Better focus',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Missing Stakeholders'],
        explanation: 'Modeling papers and reviews link missing stakeholders to missing requirements, late requirements from critical stakeholders, and rising project costs. The evidence fits organizational systems with many stakeholder groups, not measured projects.'
    },
    {
        setup: 'A slide says that about 70 percent of software projects fail, and cites the CHAOS reports.',
        question: 'How did independent surveys compare with CHAOS failure rates?',
        a: 'Higher',
        b: 'Same',
        c: 'Lower',
        e: 'Near zero',
        mmr: 100,
        tags: ['Problem Framing', 'Failure Rates'],
        explanation: 'Independent surveys found lower cancellation and overrun rates than the CHAOS reports. Critics showed that the CHAOS sample leaned toward failed projects. The surveys cover IT projects from 1994 to 2007.'
    },
    {
        setup: 'Your startup client wants to hire managers and salespeople before demand is proven.',
        question: 'What did early scaling do to the failure risk?',
        a: 'Lower risk',
        b: 'Same risk',
        c: 'Higher risk',
        e: 'No data',
        mmr: 100,
        tags: ['Validating Demand', 'Premature Scaling'],
        explanation: 'Startups that scaled early, measured by their first manager and sales job postings, were more likely to fail. They got no offsetting gain in successful exits. Hiring is a proxy, not a direct measure of demand.'
    },
    {
        setup: 'Your client stakeholders work in four cities. A teammate says focus groups only work face to face.',
        question: 'How do online focus groups compare on idea count?',
        a: 'Far fewer',
        b: 'Half as many',
        c: 'About equal',
        e: 'None useful',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Online Groups'],
        explanation: 'Online focus groups produced about the same number of ideas as face-to-face groups, although face-to-face groups produced more words. The studies came from social science, health and hospitality. Half of them reported less interaction online.'
    },
    {
        setup: 'Your analyst worked in logistics for ten years. Now she interviews a logistics client about its warehouse system.',
        question: 'Which issues is the expert analyst likely to skip?',
        a: 'Costly ones',
        b: 'Unfamiliar ones',
        c: 'Obvious ones',
        e: 'Legal ones',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Domain Knowledge'],
        explanation: 'Domain knowledge helps communication with the customer, but it also leads the analyst to tacit assumptions and to skip issues that seem obvious. Small exploratory studies show both directions, not their size.'
    },
    {
        setup: 'You pick workshop participants by who is free on Tuesday afternoon.',
        question: 'What does the choice of participants affect?',
        a: 'Nothing measurable',
        b: 'Only morale',
        c: 'Requirements quality',
        e: 'Only schedule',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Participant Selection'],
        explanation: 'One survey-based model found that choosing stakeholders by role, knowledge and communication skill has a significant effect on elicitation. Elicitation in turn affects requirements quality. No study tested these criteria on a customer site with an outside vendor.'
    },
    {
        setup: 'On an automotive project at Bosch, the team logged 588 requirements defects over five years.',
        question: 'Which defect source made up most of the 588?',
        a: 'Formatting slips',
        b: 'Tool configuration',
        c: 'Faulty requirements',
        e: 'Hardware changes',
        mmr: 100,
        tags: ['Problem Framing', 'Defect Sources'],
        explanation: 'In that project, 61 percent of the requirements defects came from incorrect or incomplete requirements. It was one embedded automotive project at one company, so the share can differ elsewhere.'
    },
    {
        setup: 'A client\'s IT manager says yes to your pilot. The purchase is large and new to the firm.',
        question: 'How much does this one buyer\'s yes count?',
        a: 'Decisive',
        b: 'Unchanged',
        c: 'Smaller',
        e: 'Larger',
        mmr: 100,
        tags: ['Validating Demand', 'Buying Center'],
        explanation: 'As a business purchase becomes more complex, novel or important, more people join the decision and the influence of any one buyer falls. Most of these studies come from the 1980s and 1990s.'
    },
    {
        setup: 'At a consulting firm, you can interview staff, run focus groups, or send an online survey.',
        question: 'Which gives the most distinct needs per person-hour?',
        a: 'Focus groups',
        b: 'Online survey',
        c: 'Individual interviews',
        e: 'Document review',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Field Efficiency'],
        explanation: 'A field comparison at an IT consulting company found that interviews gave the most distinct needs per participant per hour. The survey gave the most needs in total, with the most repeats. It was one case study on one system.'
    },
    {
        setup: 'A user tells a story twice, with a few details changed. A teammate says that her account is unreliable.',
        question: 'How much does consistency predict accuracy?',
        a: 'Almost fully',
        b: 'About half',
        c: 'Very little',
        e: 'Perfectly',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Consistency'],
        explanation: 'Consistency between two accounts of the same event explained little of their accuracy, at most about 10 percent of the variance. The studies used adult mock witnesses with no reason to lie. Deliberate deception is a different case.'
    },
    {
        setup: 'The client offers two of its nurses to share design responsibility with your team.',
        question: 'What does shared design responsibility do to outcomes?',
        a: 'Worse outcomes',
        b: 'No change',
        c: 'Better outcomes',
        e: 'Cancelled projects',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Coproduction'],
        explanation: 'A survey of 128 users in development teams found that coproduction, where users share responsibility with developers, improves project outcomes. Part of the gain comes from easier access to the user expertise the project needs. The outcome was perceived success.'
    },
    {
        setup: 'You watch an expert and a novice on the same design task.',
        question: 'Who spends more time defining the problem first?',
        a: 'The novice',
        b: 'Both equally',
        c: 'The expert',
        e: 'The fastest',
        mmr: 100,
        tags: ['Problem Framing', 'Expertise'],
        explanation: 'Expert practitioners spend more time scoping and defining a problem than novices before they move to a solution. Time on the problem marks expertise, but it does not prove that more time alone causes better results.'
    },
    {
        setup: 'A founder says that once you talk to customers, a business plan is wasted effort.',
        question: 'Which practices did a survey link to venture performance?',
        a: 'Plans alone',
        b: 'Neither practice',
        c: 'Both practices',
        e: 'Talks alone',
        mmr: 100,
        tags: ['Validating Demand', 'Planning and Talking'],
        explanation: 'A survey of 120 US entrepreneurs found that talking to customers, preorders and pivots on feedback correlate with performance. Writing a business plan correlated too. It is one cross-sectional survey.'
    },
    {
        setup: 'You survey field researchers about which technique they rate as most effective.',
        question: 'Which technique do field researchers rate most effective?',
        a: 'Surveys',
        b: 'Interviews',
        c: 'Observation',
        e: 'Card sorting',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Field Techniques'],
        explanation: 'An international survey found that field researchers rate observation as the most effective technique, but they use interviews more often. Many software practitioners do not know ethnography. Both surveys are self-report.'
    },
    {
        setup: 'Before the workshop, you already believe that the client wants a mobile app.',
        question: 'How does that prior belief affect your questioning?',
        a: 'Better questions',
        b: 'No change',
        c: 'Worse questions',
        e: 'Fewer questions',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interviewer Bias'],
        explanation: 'An interviewer who holds an assumption before the interview asked more non-recommended questions and was less likely to reach a correct conclusion. The evidence comes from child forensic and mock suspect interviews.'
    },
    {
        setup: 'Halfway through the pilot, the client\'s requirements start to shift.',
        question: 'Where does requirements change mostly come from?',
        a: 'Developer mistakes',
        b: 'Random noise',
        c: 'Customer needs',
        e: 'Tool upgrades',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Requirements Change'],
        explanation: 'Industrial case studies found that requirements change comes mostly from changing customer needs, the developers\' growing understanding of the product and changes in organization policy. Few papers hold empirical data on the causes of change.'
    },
    {
        setup: 'A new engineer writes a problem statement for a client billing issue.',
        question: 'What do novice problem statements often omit?',
        a: 'The budget',
        b: 'The deadline',
        c: 'The stakeholder',
        e: 'The tech stack',
        mmr: 100,
        tags: ['Problem Framing', 'Problem Statements'],
        explanation: 'Novice designers often leave out the primary stakeholder, or the obstacles that the stakeholder faces. A structured prompt raised the quality of their statements. The participants were students.'
    },
    {
        setup: 'A founder says that the more pivots a startup makes, the better its odds.',
        question: 'What shape links pivot count to startup revenue?',
        a: 'Steady rise',
        b: 'Flat line',
        c: 'Inverted U',
        e: 'Steady fall',
        mmr: 100,
        tags: ['Validating Demand', 'Pivots'],
        explanation: 'Studies of Kauffman survey ventures found an inverted-U relationship between the number of pivots and revenue. Some pivots helped, and many pivots did not. A change of industry code stood in for a pivot.'
    },
    {
        setup: 'Early in a pilot, you show users a rough prototype of the order screen.',
        question: 'What does a rough early prototype often surface?',
        a: 'Final costs',
        b: 'Fewer needs',
        c: 'Unasked needs',
        e: 'Exact schedule',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Prototyping'],
        explanation: 'Industrial case studies found that early prototypes shown to users surfaced requirements that nobody knew to ask about. A mix of prototype kinds improved the process. No controlled field comparison against interviews exists in the returned studies.'
    },
    {
        setup: 'You run a course for junior analysts. They role-play interviews, review peers, and rate themselves.',
        question: 'What did this training mix do to interview mistakes?',
        a: 'Raised them',
        b: 'Left them unchanged',
        c: 'Reduced them',
        e: 'Hid them',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Training'],
        explanation: 'Training that combined role-play, peer review and self-assessment significantly reduced the mistakes that student analysts made in elicitation interviews. Peer review alone misses faults, because peers rate interviews higher than experts do.'
    },
    {
        setup: 'The client\'s project manager fills your user panel with three keen fans of the system.',
        question: 'What kind of sample do keen fans give?',
        a: 'Representative sample',
        b: 'Oversized sample',
        c: 'Skewed sample',
        e: 'Hostile sample',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Participant Selection'],
        explanation: 'Field studies found that project managers tend to pick users who can advocate and champion the system, not a representative cross-section. Personal traits explained up to 31 percent of the variation in how users experienced usability, so champions do not speak for everyone.'
    },
    {
        setup: 'A teammate says that the last failed project had one main cause, poor requirements.',
        question: 'How many causes did failed projects usually have?',
        a: 'One',
        b: 'Exactly two',
        c: 'Many',
        e: 'None',
        mmr: 100,
        tags: ['Problem Framing', 'Failure Causes'],
        explanation: 'A failed software project usually has many interacting causes, from 5 to 47 per project in one study. The causes were reported by practitioners, so they are perceived causes.'
    },
    {
        setup: 'A crowdfunding campaign for a client\'s new gadget reached its funding goal.',
        question: 'What does crowdfunding success predict for the product?',
        a: 'Lower quality',
        b: 'Nothing',
        c: 'Market entry',
        e: 'Mass adoption',
        mmr: 100,
        tags: ['Validating Demand', 'Crowdfunding'],
        explanation: 'Successful crowdfunding predicted that a product reached market, in studies of Kickstarter games and gadgets. Backers and mainstream buyers are distinct markets, so success does not promise wide adoption.'
    },
    {
        setup: 'Your lead always opens a project with open interviews, because that is what the team knows.',
        question: 'What often drives an analyst to pick a technique?',
        a: 'Outcomes',
        b: 'Costs',
        c: 'Familiarity',
        e: 'Criteria',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'Interviews with expert analysts and a survey of 328 specialists found that analysts often choose a technique by habit or familiarity. Open interviews get picked more often than the situation calls for. The studies describe choice, not its cost.'
    },
    {
        setup: 'A manager says years on the job make an interviewer ask better, more open questions.',
        question: 'What does job experience predict about interview quality?',
        a: 'Strong gains',
        b: 'Modest gains',
        c: 'No relation',
        e: 'Large losses',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Experience'],
        explanation: 'Job experience did not predict interview quality, and experienced interviewers gained the least from training in open questions. The evidence comes from police officers, social workers and child protection workers.'
    },
    {
        setup: 'A client expects user participation to double the productivity of the team.',
        question: 'How large is the typical benefit of participation?',
        a: 'Doubled output',
        b: 'Huge gains',
        c: 'Modest gains',
        e: 'Clear losses',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Effect Size'],
        explanation: 'A meta-analysis of 82 studies found the benefit of user participation minimal to moderate. It was stronger on attitudes and satisfaction than on productivity. The size of the gain depends on how much real influence users have.'
    },
    {
        setup: 'Your client asks which factor best predicts project success in practitioner surveys.',
        question: 'Which factor predicted project success most strongly in surveys?',
        a: 'Bigger teams',
        b: 'Newer tools',
        c: 'Good requirements',
        e: 'Longer schedules',
        mmr: 100,
        tags: ['Problem Framing', 'Project Success'],
        explanation: 'In practitioner surveys, good requirements that are managed well were the strongest predictor of project success. The data is self-reported, from in-house projects in the US, Australia and Turkey.'
    },
    {
        setup: 'You test stated prices for a basic tool and for a premium specialty tool.',
        question: 'For which tool is stated price bias larger?',
        a: 'Basic tool',
        b: 'Neither',
        c: 'Specialty tool',
        e: 'Both equally',
        mmr: 100,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'One meta-analysis of 77 studies found that hypothetical bias in willingness to pay is larger for higher-valued products and specialty goods. The studies cover consumer goods in marketing research.'
    },
    {
        setup: 'You interviewed users, then reviewed three competitor apps for the same task.',
        question: 'What kind of requirement do interviews mostly give?',
        a: 'Solutions',
        b: 'Usability',
        c: 'Goals',
        e: 'Layouts',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Kinds of Requirement'],
        explanation: 'Interviews mostly gave goals, the why, while review of similar products mostly gave solutions and usability ideas, the how. The studies used student analysts and a fictional customer. Product review needs comparable products to exist.'
    },
    {
        setup: 'Your survey for client staff offers five fixed answers to the question about their biggest pain point.',
        question: 'How do fixed options shape the answers people give?',
        a: 'Wider answers',
        b: 'Longer answers',
        c: 'Narrower answers',
        e: 'Truer answers',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Closed questions led respondents to restrict themselves to the offered answers. Open questions gave a more diverse set of answers, but more missing and inadequate ones. The evidence comes from web surveys and firm management surveys.'
    },
    {
        setup: 'You ask ordinary users with no technical knowledge to suggest ideas for a new service.',
        question: 'What kind of ideas do ordinary users tend to give?',
        a: 'Radical ideas',
        b: 'No ideas',
        c: 'Incremental ideas',
        e: 'Technical ideas',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Idea Sources'],
        explanation: 'Studies of ideation for technology-based services found that ordinary users tend to contribute incremental ideas. Users with more knowledge of the technology contribute more radical ideas. The finding is not tested for operational enterprise systems.'
    },
    {
        setup: 'Before a team solves a client problem, you train them to construct the problem first.',
        question: 'What did problem construction training do to creativity?',
        a: 'Lowered it',
        b: 'No change',
        c: 'Raised it',
        e: 'Ended it',
        mmr: 100,
        tags: ['Problem Framing', 'Problem Construction'],
        explanation: 'Instructions or training to construct the problem before solving it made the solutions of individuals and teams more creative. The studies used undergraduate students in the lab, mostly from one research group.'
    },
    {
        setup: 'You can ask shoppers hypothetical choices, or choices that lead to a real purchase.',
        question: 'Which kind of shopper choice predicts purchases better?',
        a: 'Hypothetical ones',
        b: 'Neither',
        c: 'Real ones',
        e: 'Both equally',
        mmr: 100,
        tags: ['Validating Demand', 'Real Consequences'],
        explanation: 'Preference questions with real consequences predicted actual purchases better than hypothetical choice questions. The evidence covers grocery products and a consumer field experiment, not business purchases.'
    },
    {
        setup: 'Interviews with the client are done. A teammate wants to review similar apps in the store too.',
        question: 'What does a review of similar apps tend to add?',
        a: 'Nothing new',
        b: 'Duplicate needs',
        c: 'New features',
        e: 'Legal risk',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Product Review'],
        explanation: 'In one study, up to 42 percent of the requirements that app store review inspired were new compared with the interview results. The customer was fictional and the domain was consumer apps. It works only where comparable products exist.'
    },
    {
        setup: 'Two client teams work for five months. One team keeps shifting its problem framing, and the other keeps it fixed.',
        question: 'Which team produced more creative results?',
        a: 'Fixed team',
        b: 'Neither team',
        c: 'Shifting team',
        e: 'Both equally',
        mmr: 100,
        tags: ['Problem Framing', 'Framing Change'],
        explanation: 'Design teams whose problem framing changed during a project produced more creative results than teams whose framing stagnated. The evidence is associational, from student teams and competition entries.'
    },
    {
        setup: 'After harsh pilot feedback, a founder changes pricing and channels but not the core offer.',
        question: 'Which business model part do founders resist changing most?',
        a: 'Revenue model',
        b: 'Sales channels',
        c: 'Value proposition',
        e: 'Cost structure',
        mmr: 100,
        tags: ['Validating Demand', 'Value Proposition'],
        explanation: 'After negative feedback, entrepreneurs resisted changes to their value proposition more than changes to other parts of the business model. Experience, mentoring and team size helped them change it.'
    },
    {
        setup: 'A Six Sigma lead asks how long to spend on problem definition. A study tracked 1,558 projects.',
        question: 'Which definition time gave the shortest projects?',
        a: 'Minimal',
        b: 'Maximal',
        c: 'Moderate',
        e: 'Irrelevant',
        mmr: 100,
        tags: ['Problem Framing', 'Definition Time'],
        explanation: 'Definition time had a U-shaped relation with project duration, so both too little and too much made projects longer. The projects were Six Sigma improvement projects in one company.'
    },
    {
        setup: 'Founders trained to test hypotheses ended more of their projects early.',
        question: 'What drove these earlier project endings?',
        a: 'Low morale',
        b: 'Cash shortage',
        c: 'Accurate valuation',
        e: 'Team conflict',
        mmr: 100,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Scientifically trained founders ended projects because they recognized project value more accurately. Over five years the control group caught up, so the effect is about timing. It is one study of Italian startups.'
    },
];
exports.default = juniorQuestions;
