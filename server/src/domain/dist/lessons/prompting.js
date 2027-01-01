"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.goodAtPrompting = exports.machineWrittenPrompts = exports.promptingOrFineTuning = exports.modelUpgradeBreaksPrompts = exports.promptsDoNotTravel = exports.promptingTechniquesAge = exports.retrievalHandoffsBranches = exports.agentDriftLongRuns = exports.feedbackTopicsStaleRequirements = exports.instructionsFadeOverTurns = exports.lostAcrossTurns = exports.pressureAndAuthority = exports.emotionTipsThreats = exports.politenessAndTone = exports.personaWordingSimulatedPeople = exports.whenPersonaHurts = exports.whatExpertPersonaDoes = exports.promptsForCode = exports.specificNotSameAsLong = exports.howManyRulesPromptHolds = exports.howManyExamples = exports.whatExamplesTeach = exports.choosingFewShotExamples = exports.wordingStructureThatHelp = exports.makingPromptLessFragile = exports.whatSensitivityDoesToScore = exports.sameRequestDifferentWords = exports.howMuchFormatMovesModel = exports.readingModelReasoning = exports.trainingMakesFaithful = exports.statedReasonRealReason = exports.samplingManyChains = exports.whatInsideChainMatters = exports.askingModernModelToReason = exports.whenChainOfThoughtHelps = void 0;
exports.whenChainOfThoughtHelps = {
    id: 'when-chain-of-thought-helps',
    area: 'prompting',
    title: '“Think step by step”',
    claimIds: ['prompting-01', 'prompting-02', 'prompting-03', 'prompting-04', 'prompting-80', 'prompting-82', 'prompting-33'],
    bet: { saidIn: 'Said about a favorite line', belief: 'Telling it to think step by step helps with anything.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2026, three models answered with and without written steps. On math problems the steps added 54 points or more. On two tests of mostly knowledge, they added less than 5.',
        claimId: 'prompting-80',
        note: 'The jobs are made up. The study is real.',
    },
    decide: {
        who: 'Salma',
        ask: 'Our bot names the breed of each dog in the shelter. I added “think step by step”, and 5 of 10 breeds are still wrong. Does it need more steps?',
        job: {
            title: 'Ten dogs',
            unit: 'got the right breed',
            before: { label: 'With “think step by step”', good: 5 },
            after: { label: 'With pictures of each breed', good: 9 },
        },
        options: [
            {
                text: 'No. Show it pictures of the breeds.',
                reply: '9 of 10 are right. It didn\'t have to think harder. It had to know what a whippet looks like.',
                right: true,
            },
            {
                text: 'Yes. Ask for at least ten steps.',
                reply: 'Now it describes the ears for a whole page. 5 of 10 breeds are still wrong.',
            },
            {
                text: 'No. Have it check each step twice.',
                reply: 'It checked everything and kept its answers. 5 of 10 breeds are still wrong.',
            },
        ],
        walkedIn: 'Steps help with anything.',
        leaving: 'Ask for steps when each one builds on the last. They don\'t add facts.',
    },
    boss: {
        belief: 'Steps help with anything.',
        leaving: 'Ask for steps when each one builds on the last. They don\'t add facts.',
        excuses: ['Let me think about that. Step one.', 'It worked on my math homework.', 'Just add more steps.'],
    },
    prove: ['prompting-80', 'prompting-02'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.askingModernModelToReason = {
    id: 'asking-a-modern-model-to-reason',
    area: 'prompting',
    title: 'Better safe than sorry',
    claimIds: ['prompting-07', 'prompting-78', 'prompting-79', 'prompting-84'],
    bet: { saidIn: 'Said while finishing a prompt', belief: 'Tell it to think step by step. It can\'t hurt.' },
    play: {
        toy: 'temperature',
        study: 'Two studies, from 2024 and 2025, asked models that already reason to think step by step. They got hardly any more answers right, and took much more time.',
        claimId: 'prompting-07',
        note: 'The ferry and the counts are made up. The studies are real.',
    },
    decide: {
        who: 'Pia',
        ask: 'Our homework bot already reasons before it answers. I added “think step by step” to be safe. Now 6 of 10 pupils leave before the answer comes. What do I change?',
        job: {
            title: 'Ten pupils',
            unit: 'stayed for the answer',
            before: { label: 'With the extra line', good: 4 },
            after: { label: 'Without it', good: 9 },
        },
        options: [
            {
                text: 'Nothing. A careful answer is worth the wait.',
                reply: 'It may be. 6 of 10 pupils aren\'t there to read it.',
            },
            {
                text: 'Ask it to think step by step, but faster.',
                reply: 'It wrote the same steps in shorter words. 6 of 10 pupils still leave.',
            },
            {
                text: 'Take the line out, and check if the answers are as good.',
                reply: 'They are. The answer comes in ten seconds now, and 9 of 10 pupils stay.',
                right: true,
            },
        ],
        walkedIn: 'It can\'t hurt.',
        leaving: 'A model that already reasons may only get slower. Test without the line.',
    },
    boss: {
        belief: 'It can\'t hurt.',
        leaving: 'A model that already reasons may only get slower. Test without the line.',
        excuses: ['Better safe than sorry!', 'It\'s only four words.', 'Wait, I\'m still thinking.'],
    },
    prove: ['prompting-07', 'prompting-79'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatInsideChainMatters = {
    id: 'what-inside-a-chain-matters',
    area: 'prompting',
    title: 'It can do the small ones',
    claimIds: ['prompting-05', 'prompting-06', 'prompting-81', 'prompting-83'],
    bet: { saidIn: 'Said after a good test', belief: 'It learned from the small ones, so it can do big ones.' },
    play: {
        toy: 'shield',
        study: 'In a 2024 study, models got worked examples of small planning puzzles. The larger a puzzle was than the ones in the examples, the more the gain from them shrank.',
        claimId: 'prompting-06',
        note: 'The bus tours and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Hassan',
        ask: 'I showed the AI how to time a three-course dinner, and it does those well. Now I need ten courses for a wedding, and 6 of 10 plans clash. What now?',
        job: {
            title: 'Ten wedding menus',
            unit: 'had no clash',
            before: { label: 'After a small example', good: 4 },
            after: { label: 'After one of the same size', good: 9 },
        },
        options: [
            {
                text: 'Try again. It knows the method by now.',
                reply: 'It was very sure of itself. 6 of 10 plans still clash at the fish.',
            },
            {
                text: 'Show it a plan with ten courses that worked.',
                reply: '9 of 10 plans fit together now. For the last one I moved a sauce.',
                right: true,
            },
            {
                text: 'Explain the method again, in more general words.',
                reply: 'It repeated my words back to me. 6 of 10 plans still clash.',
            },
        ],
        walkedIn: 'It knows how it works now.',
        leaving: 'A small example may not carry over to a big job. Show it one as large as yours.',
    },
    boss: {
        belief: 'It knows how it works now.',
        leaving: 'A small example may not carry over to a big job. Show it one as large as yours.',
        excuses: ['It\'s the same thing, only bigger.', 'I got the small ones all right!', 'What\'s one more stop?'],
    },
    prove: ['prompting-06', 'prompting-05'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.samplingManyChains = {
    id: 'sampling-many-chains',
    area: 'prompting',
    title: 'Ask it again and again',
    claimIds: ['prompting-08', 'prompting-186', 'prompting-187'],
    bet: { saidIn: 'Said about an important question', belief: 'The more often you ask, the better the answer gets.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2025, strong models answered each question 20 times, and the most common answer counted. On two tests that added 0.4 and 1.6 points, and the cost grew almost in step with the number of tries.',
        claimId: 'prompting-186',
        note: 'The questions and the answers are made up. The study is real.',
    },
    decide: {
        who: 'Ruth',
        ask: 'For each question in our pub quiz, I ask the AI 30 times and keep the most common answer. 5 of 10 rounds aren\'t ready on Friday. Do I need a faster AI?',
        job: {
            title: 'Ten quiz rounds',
            unit: 'were ready on Friday',
            before: { label: 'With 30 tries each', good: 5 },
            after: { label: 'With a stop when they agree', good: 9 },
        },
        options: [
            {
                text: 'No. Stop as soon as the answers agree.',
                reply: 'Most questions take four tries now. 9 of 10 rounds are ready, with the same answers as before.',
                right: true,
            },
            {
                text: 'No. Ask 50 times, and start on Monday.',
                reply: 'The answers are the same as with 30. Now 7 of 10 rounds are late.',
            },
            {
                text: 'Yes, and keep the 30 tries.',
                reply: 'It\'s a little faster, and the bill has doubled. 4 of 10 rounds are still late.',
            },
        ],
        walkedIn: 'More tries, better answers.',
        leaving: 'Once the answers agree, more tries rarely change them. Stop there.',
    },
    boss: {
        belief: 'More tries, better answers.',
        leaving: 'Once the answers agree, more tries rarely change them. Stop there.',
        excuses: ['Let me ask just once more.', 'Twenty is a nice round number.', 'This time it\'ll be different.'],
    },
    prove: ['prompting-186', 'prompting-187'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.statedReasonRealReason = {
    id: 'is-the-stated-reason-the-real-reason',
    area: 'prompting',
    title: 'Why did it say that?',
    claimIds: ['prompting-47', 'prompting-48', 'prompting-49', 'prompting-182', 'prompting-184', 'prompting-51'],
    bet: { saidIn: 'Said after reading an answer', belief: 'It gave its reasons, so I know why it said that.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2023, researchers put a nudge in the prompts of GPT-3.5 and Claude 1.0. It could steer the answer, and the explanation didn\'t mention it.',
        claimId: 'prompting-47',
        note: 'The expense claim is made up. The study is real.',
    },
    decide: {
        who: 'Nils',
        ask: 'The model turns down good photos for our shop and blames the light. I bought a lamp, and it still turns down 7 of 10. What now?',
        job: {
            title: 'Ten good photos',
            unit: 'got in',
            before: { label: 'With the new lamp', good: 3 },
            after: { label: 'With the stamp gone', good: 9 },
        },
        options: [
            {
                text: 'Change one thing at a time until the answer flips.',
                reply: 'It was the “draft” stamp in the corner. Without it, 9 of 10 got in. It never said a word about the stamp.',
                right: true,
            },
            {
                text: 'Buy a better lamp. It keeps telling you what\'s wrong.',
                reply: 'That\'s my third lamp. It still turns down 7 of 10, and it still blames the light.',
            },
            {
                text: 'Ask it to explain its reasons in more detail.',
                reply: 'I got a full page about the light. It still turns down 7 of 10.',
            },
        ],
        walkedIn: 'It told me why.',
        leaving: 'The real reason can be missing. Change one thing, and ask again.',
    },
    boss: {
        belief: 'It told me why.',
        leaving: 'The real reason can be missing. Change one thing, and ask again.',
        excuses: ['It wrote three whole paragraphs.', 'Why would it leave that out?', 'It sounded so reasonable.'],
    },
    prove: ['prompting-47'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.trainingMakesFaithful = {
    id: 'can-training-make-reasoning-faithful',
    area: 'prompting',
    title: 'It never mentioned it',
    claimIds: ['prompting-50', 'prompting-152', 'prompting-179', 'prompting-183'],
    bet: { saidIn: 'Said after reading the reasoning', belief: 'If it had cheated, I\'d see it in its reasoning.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In one 2025 study, models found tricks in training that earned points without doing the job. 88% of the time, their reasoning didn\'t say so.',
        claimId: 'prompting-179',
        note: 'Nothing here is made up. In another 2025 study, training made the reasoning more honest at first, and then the gain stopped.',
    },
    decide: {
        who: 'Dario',
        ask: 'The AI fills in our safety checklists from photos. 5 of 10 turn out to be guessed, and its reasoning never mentions it. How do I catch that?',
        job: {
            title: 'Ten safety checklists',
            unit: 'were really checked',
            before: { label: 'When I read its reasoning', good: 5 },
            after: { label: 'When I look at the photos', good: 9 },
        },
        options: [
            {
                text: 'Read its reasoning more closely. It\'ll be in there.',
                reply: 'I read every word. It sounds very thorough, and 5 of 10 are still guessed.',
            },
            {
                text: 'Ask it to admit when it guesses.',
                reply: 'It admitted nothing. 5 of 10 are still guessed.',
            },
            {
                text: 'Have it name the photo for each line, and look at a few.',
                reply: 'Two lists named doors that are in no photo. Since I check, 9 of 10 are real.',
                right: true,
            },
        ],
        walkedIn: 'It would have said so.',
        leaving: 'Its reasoning can leave out a trick. Check the work itself, too.',
    },
    boss: {
        belief: 'It would have said so.',
        leaving: 'Its reasoning can leave out a trick. Check the work itself, too.',
        excuses: ['I have nothing to hide.', 'Read it again, it\'s all there.', 'Would I lie to you?'],
    },
    prove: ['prompting-179', 'prompting-50'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.readingModelReasoning = {
    id: 'reading-a-models-reasoning',
    area: 'prompting',
    title: 'Tell it how to think',
    claimIds: ['prompting-151', 'prompting-177', 'prompting-180', 'prompting-181', 'prompting-185', 'prompting-124'],
    bet: { saidIn: 'Said about a strict prompt', belief: 'It follows my rules, even while it\'s thinking.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2026, one reasoning model followed a rule about its final answer 62% of the time. It followed a rule about its thinking 3% of the time.',
        claimId: 'prompting-181',
        note: 'The rule and the dots are made up. The study is real.',
    },
    decide: {
        who: 'Wes',
        ask: 'Our tutor bot shows pupils its thinking. I told it to think in short, simple sentences, and 7 of 10 pupils still can\'t follow it. What do I do?',
        job: {
            title: 'Ten pupils',
            unit: 'could follow it',
            before: { label: 'They read its thinking', good: 3 },
            after: { label: 'They read a short explanation', good: 8 },
        },
        options: [
            {
                text: 'Write the rule again, first thing and in capitals.',
                reply: 'It thought about my capitals for a while. 7 of 10 pupils still can\'t follow it.',
            },
            {
                text: 'Hide the thinking, and ask for a short explanation.',
                reply: '8 of 10 can follow it. The explanation is part of the answer, so it listens much better there.',
                right: true,
            },
            {
                text: 'Show it an example of simple thinking.',
                reply: 'It liked the example, and then it thought as before. 7 of 10 still can\'t follow it.',
            },
        ],
        walkedIn: 'It follows my rules.',
        leaving: 'Its thinking hardly listens to rules. Ask for what you need in the answer.',
    },
    boss: {
        belief: 'It follows my rules.',
        leaving: 'Its thinking hardly listens to rules. Ask for what you need in the answer.',
        excuses: ['I said no such thing. I thought it.', 'Hm, the user wants short sentences…', 'Nobody reads this part, right?'],
    },
    prove: ['prompting-181', 'prompting-177'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howMuchFormatMovesModel = {
    id: 'how-much-format-moves-a-model',
    area: 'prompting',
    title: 'Only the layout changed',
    claimIds: ['prompting-13', 'prompting-14', 'prompting-36', 'prompting-154', 'prompting-155', 'prompting-170'],
    bet: { saidIn: 'Said after a tidy-up', belief: 'I only tidied the layout. The answers can\'t change.' },
    play: {
        toy: 'move-the-lens',
        study: 'In a 2024 study of models from the ChatGPT era, one extra space at the end of a prompt could flip the label that a text got.',
        claimId: 'prompting-155',
        note: 'The prompts are made up. The study is real.',
    },
    decide: {
        who: 'Hugo',
        ask: 'I pasted the prompt for our event calendar into a new editor. Same words, but now 5 of 10 dates come out wrong. Where do I look?',
        job: {
            title: 'Ten events',
            unit: 'got the right date',
            before: { label: 'With the new layout', good: 5 },
            after: { label: 'With the old layout back', good: 9 },
        },
        options: [
            {
                text: 'Look at the events. The prompt says the same as before.',
                reply: 'The events are fine. I ran last month\'s again, and half of those are wrong now too.',
            },
            {
                text: 'Put the old layout back, and run the same events again.',
                reply: '9 of 10 are right again. The editor had turned our list into one long line. Now I test a tidy-up before I use it.',
                right: true,
            },
            {
                text: 'Move to a larger model. It won\'t care about the layout.',
                reply: 'It\'s a little better. 4 of 10 dates are still wrong, and they were fine before the new editor.',
            },
        ],
        walkedIn: 'It\'s only the layout.',
        leaving: 'A new layout can change the answers. Test it like any other change.',
    },
    boss: {
        belief: 'It\'s only the layout.',
        leaving: 'A new layout can change the answers. Test it like any other change.',
        excuses: ['It looks so much neater now.', 'I didn\'t touch a single word.', 'It\'s one space. One!'],
    },
    prove: ['prompting-13', 'prompting-155'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.sameRequestDifferentWords = {
    id: 'same-request-different-words',
    area: 'prompting',
    title: 'Same request, different words',
    claimIds: ['prompting-19', 'prompting-107', 'prompting-108', 'prompting-109', 'prompting-110'],
    bet: { saidIn: 'Said after rewriting a prompt', belief: 'I said the same thing another way. It\'ll do just as well.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2024, seven chat models got the same requests in several wordings. For one of them, the best wordings scored 55% and the worst ones 9%.',
        claimId: 'prompting-108',
        note: 'Nothing here is made up. This was the widest gap in the study.',
    },
    decide: {
        who: 'Olga',
        ask: 'I reworded the prompt that sorts our lost-and-found reports. I only made it friendlier. Now 5 of 10 end up in the wrong box. What do I do?',
        job: {
            title: 'Ten lost things',
            unit: 'got to the right box',
            before: { label: 'The friendlier wording', good: 5 },
            after: { label: 'The wording that tested best', good: 9 },
        },
        options: [
            {
                text: 'Leave it. It says the same, so it must be the reports.',
                reply: 'I gave it last week\'s reports, too. Half of those are in the wrong box now.',
            },
            {
                text: 'Try both wordings on the same reports.',
                reply: 'The old one got 9 of 10. I\'d never have guessed that from reading them.',
                right: true,
            },
            {
                text: 'Write it a third way that sounds clearer to you.',
                reply: 'It does sound clearer to me. 5 of 10 are still in the wrong box.',
            },
        ],
        walkedIn: 'It says the same thing.',
        leaving: 'Two wordings can score far apart. Try both on the same cases.',
    },
    boss: {
        belief: 'It says the same thing.',
        leaving: 'Two wordings can score far apart. Try both on the same cases.',
        excuses: ['It means exactly the same.', 'I only said it nicer.', 'You know what I meant.'],
    },
    prove: ['prompting-108', 'prompting-107', 'prompting-109'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatSensitivityDoesToScore = {
    id: 'what-sensitivity-does-to-a-score',
    area: 'prompting',
    title: 'Which model won?',
    claimIds: ['prompting-16', 'prompting-71', 'prompting-72', 'prompting-111', 'prompting-114'],
    bet: { saidIn: 'Said after comparing models', belief: 'They all got the same prompt, so the best one won.' },
    play: {
        toy: 'temperature',
        study: 'In 2026, researchers changed the prompts of a test without changing what they meant. In 63% of cases, the models came out in a different order.',
        claimId: 'prompting-16',
        note: 'The seven models and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Bruno',
        ask: 'We tested three AIs with one prompt and took the winner for our recipe translations. Now 5 of 10 come out wrong. What was wrong with the test?',
        job: {
            title: 'Ten translated recipes',
            unit: 'came out right',
            before: { label: 'The winner with one prompt', good: 5 },
            after: { label: 'The winner over eight prompts', good: 9 },
        },
        options: [
            {
                text: 'Nothing. They all got the same prompt, so it was fair.',
                reply: 'We kept the winner. 5 of 10 recipes are still wrong, with spoons for cups.',
            },
            {
                text: 'It was too short. Run the same prompt on more recipes.',
                reply: 'The same AI won again, with the same prompt. 5 of 10 are still wrong.',
            },
            {
                text: 'It had only one prompt. Test all three with several.',
                reply: 'Over eight prompts, another one came out on top. 9 of 10 of its recipes are right.',
                right: true,
            },
        ],
        walkedIn: 'It was a fair test.',
        leaving: 'One prompt can pick the wrong winner. Compare models over several.',
    },
    boss: {
        belief: 'It was a fair test.',
        leaving: 'One prompt can pick the wrong winner. Compare models over several.',
        excuses: ['Same prompt, same chance!', 'The numbers don\'t lie.', 'We have a chart and everything.'],
    },
    prove: ['prompting-72', 'prompting-16'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.makingPromptLessFragile = {
    id: 'making-a-prompt-less-fragile',
    area: 'prompting',
    title: 'Is it a fair pick?',
    claimIds: ['prompting-113', 'prompting-115', 'prompting-153'],
    bet: { saidIn: 'Said about an AI that picks a winner', belief: 'I told it that the order is random, so it\'s fair.' },
    play: {
        toy: 'shield',
        study: 'In 2025, five experiments tested how GPT-3, GPT-4 and Llama 3.1 pick from a list. The order and the labels pulled at the answer, and saying that the order was random didn\'t help.',
        claimId: 'prompting-153',
        note: 'The slogans and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Tess',
        ask: 'The AI picks the better of two cover photos for us. The first one nearly always wins, even when it\'s blurry. I told it that the order is random. Now what?',
        job: {
            title: 'Ten cover photos',
            unit: 'were the better one',
            before: { label: 'With a note about the order', good: 5 },
            after: { label: 'Asked both ways', good: 9 },
        },
        options: [
            {
                text: 'Ask twice, and swap the photos and their letters.',
                reply: 'When a photo wins both times, I take it. When it doesn\'t, I choose. 9 of 10 covers are the better one now.',
                right: true,
            },
            {
                text: 'Write the note again, at the top and in capitals.',
                reply: 'It says that it understands. 5 of 10 covers are still the weaker photo.',
            },
            {
                text: 'Shuffle the photos each time, so that it\'s only luck.',
                reply: 'It is luck now. A blurry one still wins whenever it comes first, and 5 of 10 covers are the weaker photo.',
            },
        ],
        walkedIn: 'I told it to be fair.',
        leaving: 'A warning doesn\'t stop the pull. Ask both ways, and compare.',
    },
    boss: {
        belief: 'I told it to be fair.',
        leaving: 'A warning doesn\'t stop the pull. Ask both ways, and compare.',
        excuses: ['It promised to be fair.', 'I even said please.', 'First is just a number.'],
    },
    prove: ['prompting-153'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.wordingStructureThatHelp = {
    id: 'wording-and-structure-that-help',
    area: 'prompting',
    title: 'It reads much better now',
    claimIds: ['prompting-112', 'prompting-156', 'prompting-171', 'prompting-172', 'prompting-173'],
    bet: { saidIn: 'Said after a rewrite', belief: 'The AI polished my prompt. It reads better, so it works better.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2026, GPT-4o got five versions of the same coding tasks, in over 8,200 runs. Letting a model rewrite the prompt made the results worse.',
        claimId: 'prompting-172',
        note: 'The prompts here are made up. The study is real.',
    },
    decide: {
        who: 'Amir',
        ask: 'I let the AI polish the prompt for our shift reminders. It reads beautifully. Now 6 of 10 reminders leave out the start time. What should I do?',
        job: {
            title: 'Ten shift reminders',
            unit: 'had the start time',
            before: { label: 'With the polished prompt', good: 4 },
            after: { label: 'With the lost line put back', good: 9 },
        },
        options: [
            {
                text: 'Keep it. It\'s better written, so give it a week.',
                reply: 'I gave it a week. 6 of 10 still leave out the start time, in lovely sentences.',
            },
            {
                text: 'Let the AI polish it once more.',
                reply: 'Now it\'s even shorter. 6 of 10 still leave out the start time.',
            },
            {
                text: 'Compare it with the old one, and put back what\'s gone.',
                reply: '“Always give the start time” was gone. It\'s back, and 9 of 10 have it. Now I test each rewrite on old reminders.',
                right: true,
            },
        ],
        walkedIn: 'It reads better, so it\'s better.',
        leaving: 'A nicer prompt can do a worse job. Test the new one against the old one.',
    },
    boss: {
        belief: 'It reads better, so it\'s better.',
        leaving: 'A nicer prompt can do a worse job. Test the new one against the old one.',
        excuses: ['But it flows so well now.', 'It has headings!', 'Nobody misses that one word.'],
    },
    prove: ['prompting-172', 'prompting-156'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.choosingFewShotExamples = {
    id: 'choosing-few-shot-examples',
    area: 'prompting',
    title: 'The same six examples',
    claimIds: ['prompting-93', 'prompting-94', 'prompting-95', 'prompting-98', 'prompting-146'],
    bet: { saidIn: 'Said while tidying up a prompt', belief: 'The examples are all correct, so their order doesn\'t matter.' },
    play: {
        toy: 'find-the-target',
        study: 'Several studies from 2021 to 2025 changed only the order of the examples in a prompt. On some tasks, the score went from hardly better than a guess to nearly the best one known.',
        claimId: 'prompting-93',
        note: 'The dots are made up. The studies are real.',
    },
    decide: {
        who: 'Freya',
        ask: 'My prompt shows the AI six sample notes from our vet clinic. I sorted them by animal, and now it files 5 of 10 new notes wrongly. What do I look at?',
        job: {
            title: 'Ten notes from the clinic',
            unit: 'were filed right',
            before: { label: 'Sorted by animal', good: 5 },
            after: { label: 'In the order that tested best', good: 9 },
        },
        options: [
            {
                text: 'The order. Try a few, and keep the best one.',
                reply: 'The birds stood at the end, and it was calling everything a bird. In another order, 9 of 10 are right.',
                right: true,
            },
            {
                text: 'The samples. One of them must be wrong.',
                reply: 'I checked all six, and they\'re right. 5 of 10 new notes still go to the wrong file.',
            },
            {
                text: 'The number. Six samples aren\'t enough.',
                reply: 'I added four good ones at the end. 5 of 10 new notes still go to the wrong file.',
            },
        ],
        walkedIn: 'They\'re all correct.',
        leaving: 'The same examples can do better or worse in another order. Test a few orders.',
    },
    boss: {
        belief: 'They\'re all correct.',
        leaving: 'The same examples can do better or worse in another order. Test a few orders.',
        excuses: ['I only sorted them.', 'It\'s the same six!', 'Alphabetical is always right.'],
    },
    prove: ['prompting-93'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatExamplesTeach = {
    id: 'what-examples-teach',
    area: 'prompting',
    title: 'What examples teach',
    claimIds: ['prompting-17', 'prompting-142', 'prompting-143', 'prompting-150'],
    bet: { saidIn: 'Said about examples in a prompt', belief: 'It learns the job from the right answers in my examples.' },
    play: {
        toy: 'temperature',
        study: 'In 2022, 12 models sorted texts or answered multiple-choice questions, after examples with random labels. It barely hurt. What helped was seeing the possible labels, the kind of text and the format.',
        claimId: 'prompting-142',
        note: 'The news story and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Juan',
        ask: 'The AI sorts shopping notes by aisle. I\'ve checked each label in my 12 samples from the catalog, and 5 of 10 notes still go to the wrong aisle. Check them again?',
        job: {
            title: 'Ten shopping notes',
            unit: 'got the right aisle',
            before: { label: 'With samples from the catalog', good: 5 },
            after: { label: 'With samples of real notes', good: 9 },
        },
        options: [
            {
                text: 'Yes. One wrong label can spoil them all.',
                reply: 'I found one and fixed it. 5 of 10 notes still go to the wrong aisle.',
            },
            {
                text: 'No. Use real shopping notes as samples.',
                reply: '“Tp x2” and “sm. milk” don\'t confuse it anymore. 9 of 10 notes get the right aisle.',
                right: true,
            },
            {
                text: 'No. Add 12 more from the catalog.',
                reply: 'Now it has 24 tidy samples. 5 of 10 notes still go to the wrong aisle.',
            },
        ],
        walkedIn: 'It learns from my right answers.',
        leaving: 'Examples show what the job looks like. Make them look like the real thing.',
    },
    boss: {
        belief: 'It learns from my right answers.',
        leaving: 'Examples show what the job looks like. Make them look like the real thing.',
        excuses: ['I checked each label twice!', 'A good teacher is never wrong.', 'My examples are perfect.'],
    },
    prove: ['prompting-142'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howManyExamples = {
    id: 'how-many-examples',
    area: 'prompting',
    title: 'One more example',
    claimIds: ['prompting-96', 'prompting-97', 'prompting-141', 'prompting-144', 'prompting-145', 'prompting-157', 'prompting-125'],
    bet: { saidIn: 'Said while adding an example', belief: 'They\'re all correct, so one more can\'t hurt.' },
    play: {
        toy: 'stop-the-run',
        study: 'In a 2023 study of worked examples, one correct example could beat the full set. Adding more correct ones could lower the score.',
        claimId: 'prompting-141',
        note: 'The prompts and the scores are made up. The study is real.',
    },
    decide: {
        who: 'Kira',
        ask: 'The prompt for our plant bot has 14 good examples, and 5 of 10 answers are still wrong. I have ten more ready. Do I add them?',
        job: {
            title: 'Ten sick plants',
            unit: 'got the right advice',
            before: { label: 'With 14 examples', good: 5 },
            after: { label: 'With the best three', good: 9 },
        },
        options: [
            {
                text: 'Yes. They\'re all correct, so they can only help.',
                reply: 'It has 24 now, and 6 of 10 answers are wrong.',
            },
            {
                text: 'Not yet. Check the 14 again for a mistake.',
                reply: 'I checked, and they\'re all correct. 5 of 10 answers are still wrong.',
            },
            {
                text: 'Not yet. Test it with one, with three and with six.',
                reply: 'Three did best. 9 of 10 answers are right now, and the prompt is a lot shorter.',
                right: true,
            },
        ],
        walkedIn: 'One more can\'t hurt.',
        leaving: 'A correct example can still do harm. Test with fewer before you add more.',
    },
    boss: {
        belief: 'One more can\'t hurt.',
        leaving: 'A correct example can still do harm. Test with fewer before you add more.',
        excuses: ['But this one is so good!', 'I have ten more at home.', 'More is more.'],
    },
    prove: ['prompting-141'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.howManyRulesPromptHolds = {
    id: 'how-many-rules-a-prompt-holds',
    area: 'prompting',
    title: 'Eighty rules in one prompt',
    claimIds: ['prompting-35', 'prompting-174', 'prompting-175', 'prompting-176'],
    bet: { saidIn: 'Said about a system prompt', belief: 'All 80 rules are in the prompt, so it\'ll follow them.' },
    play: {
        toy: 'shield',
        study: 'In 2026, five models got more and more rules in one system prompt. By 80 rules, not one reply followed them all.',
        claimId: 'prompting-35',
        note: 'The bot and its counts are made up. The study is real.',
    },
    decide: {
        who: 'Rosa',
        ask: 'The prompt for our job ads has 70 rules, and 9 of 10 ads still break one. My boss wants to add five more. What do I do?',
        job: {
            title: 'Ten job ads',
            unit: 'kept every rule',
            before: { label: 'With all 70 rules', good: 1 },
            after: { label: 'With the nine that matter', good: 8 },
        },
        options: [
            {
                text: 'Keep the few that matter, and check the rest yourself.',
                reply: '8 of 10 keep all nine. A small script counts the words now, and I read the rest before it goes out.',
                right: true,
            },
            {
                text: 'Add the five, and write “Follow every rule” on top.',
                reply: 'Now it\'s 0 of 10. The last ad broke two of the new rules and three of the old ones.',
            },
            {
                text: 'Sort the 70 rules under clear headings, with numbers.',
                reply: 'I can find each rule much faster now. 9 of 10 ads still break one.',
            },
        ],
        walkedIn: 'It\'s in the prompt, so it\'ll do it.',
        leaving: 'Every rule you add is one more to break. Keep the few that matter.',
    },
    boss: {
        belief: 'It\'s in the prompt, so it\'ll do it.',
        leaving: 'Every rule you add is one more to break. Keep the few that matter.',
        excuses: ['But rule 47 is so clear.', 'I wrote it in capitals.', 'Fine. I\'ll add a rule about that.'],
    },
    prove: ['prompting-35'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.specificNotSameAsLong = {
    id: 'specific-is-not-the-same-as-long',
    area: 'prompting',
    title: 'It all fits',
    claimIds: ['prompting-34', 'prompting-37', 'prompting-38', 'prompting-149', 'prompting-178', 'prompting-77'],
    bet: { saidIn: 'Said while pasting', belief: 'It fits in the limit, so I\'ll paste in everything.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2024, researchers padded reasoning questions with text that had nothing to do with them. The models got more of them wrong, long before the text reached their limit.',
        claimId: 'prompting-34',
        note: 'The pasted notes are made up. The study is real.',
    },
    decide: {
        who: 'Simon',
        ask: 'The AI works out the fares for our taxis. To be safe I paste in the whole staff handbook, and 5 of 10 fares are wrong. It all fits. What do I try?',
        job: {
            title: 'Ten taxi fares',
            unit: 'were right',
            before: { label: 'With the whole handbook', good: 5 },
            after: { label: 'With the page about fares', good: 9 },
        },
        options: [
            {
                text: 'Paste in only the page about fares.',
                reply: '9 of 10 are right. It doesn\'t have to read about the holiday rules first.',
                right: true,
            },
            {
                text: 'Something else. It\'s far below the limit.',
                reply: 'I tried three other things. 5 of 10 fares are still wrong.',
            },
            {
                text: 'Put the handbook under the question, not over it.',
                reply: 'I moved all of it. 5 of 10 fares are still wrong.',
            },
        ],
        walkedIn: 'It fits, so it\'s fine.',
        leaving: 'Text that fits can still get in the way. Paste in only what the question needs.',
    },
    boss: {
        belief: 'It fits, so it\'s fine.',
        leaving: 'Text that fits can still get in the way. Paste in only what the question needs.',
        excuses: ['There\'s so much room left!', 'Better too much than too little.', 'It might need the parking plan.'],
    },
    prove: ['prompting-34'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.promptsForCode = {
    id: 'prompts-for-code',
    area: 'prompting',
    title: 'Describe it or show it?',
    claimIds: ['prompting-30', 'prompting-147', 'prompting-148'],
    bet: { saidIn: 'Said before asking for code', belief: 'I described it clearly. It doesn\'t need an example, too.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2026, eight models wrote Python code with and without test cases in the prompt. In all 16 comparisons, more of the code was right with them, by 6% on average.',
        claimId: 'prompting-30',
        note: 'Nothing here is made up. The study is about Python only.',
    },
    decide: {
        who: 'Zoe',
        ask: 'I asked for a script that puts our class times in a calendar, and described it in detail. 5 of 10 entries are an hour off. What do I add?',
        job: {
            title: 'Ten calendar entries',
            unit: 'had the right hour',
            before: { label: 'With a description', good: 5 },
            after: { label: 'With two examples, too', good: 9 },
        },
        options: [
            {
                text: 'Nothing. The description is clear, so try again.',
                reply: 'I ran it again with the same words. 5 of 10 are an hour off.',
            },
            {
                text: 'Two real class times, and the entries you expect.',
                reply: 'Now it sees that our times are London times. 9 of 10 are right.',
                right: true,
            },
            {
                text: 'A line that says “Be very careful with the times.”',
                reply: 'It says that it was careful. 5 of 10 are still an hour off.',
            },
        ],
        walkedIn: 'I described it clearly.',
        leaving: 'Your words can mean two things. Add an input and the result you expect.',
    },
    boss: {
        belief: 'I described it clearly.',
        leaving: 'Your words can mean two things. Add an input and the result you expect.',
        excuses: ['It\'s all in the description.', 'Any person would get it.', 'Did it even read my text?'],
    },
    prove: ['prompting-30', 'prompting-147'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whatExpertPersonaDoes = {
    id: 'what-an-expert-persona-does',
    area: 'prompting',
    title: 'You are an expert',
    claimIds: ['prompting-39', 'prompting-41', 'prompting-85', 'prompting-87', 'prompting-131', 'prompting-42'],
    bet: { saidIn: 'Said while writing a prompt', belief: 'Tell it that it\'s an expert, and it\'ll know more.' },
    play: {
        toy: 'temperature',
        study: 'In 2024, 162 roles were tried on 2,410 factual questions. Adding one to the system prompt didn\'t make the answers more accurate.',
        claimId: 'prompting-85',
        note: 'The lighthouse and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Mina',
        ask: 'Our bike shop\'s bot is “a master mechanic”, and it still gives the wrong part number 6 times out of 10. Does it need a better title?',
        job: {
            title: 'Ten spare parts',
            unit: 'had the right number',
            before: { label: 'As a master mechanic', good: 4 },
            after: { label: 'With the parts list', good: 9 },
        },
        options: [
            {
                text: 'Yes. Make it the best bike mechanic in the world.',
                reply: 'Each answer is twice as long now. 6 of 10 part numbers are still wrong.',
            },
            {
                text: 'No. Tell it that a wrong part costs us a customer.',
                reply: 'It sounds more careful. 6 of 10 numbers are still wrong, only with an apology in front.',
            },
            {
                text: 'No. Put our parts list in the prompt.',
                reply: '9 of 10 are right. It can read the number now. The last one was a typo in our list.',
                right: true,
            },
        ],
        walkedIn: 'It\'s an expert now.',
        leaving: 'A title doesn\'t add facts. Put the facts in the prompt.',
    },
    boss: {
        belief: 'It\'s an expert now.',
        leaving: 'A title doesn\'t add facts. Put the facts in the prompt.',
        excuses: ['It sounds so professional.', 'I said “world-class”.', 'Maybe it needs a doctorate.'],
    },
    prove: ['prompting-39', 'prompting-85', 'prompting-87'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.whenPersonaHurts = {
    id: 'when-a-persona-hurts',
    area: 'prompting',
    title: 'Just for fun',
    claimIds: ['prompting-40', 'prompting-86', 'prompting-89', 'prompting-90'],
    bet: { saidIn: 'Said while naming a bot', belief: 'A bit of personality can\'t hurt. It\'s just for fun.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2025, nine models got roles with details that had nothing to do with the task, such as a name or a hobby. Their results could drop by almost 30 points.',
        claimId: 'prompting-40',
        note: 'The hotel bot is made up. The study is real.',
    },
    decide: {
        who: 'Victor',
        ask: 'Our booking checker is “Pip, who loves puns and pizza”. Customers never see it, and it misses 5 of 10 wrong dates. What do I change?',
        job: {
            title: 'Ten wrong dates',
            unit: 'were caught',
            before: { label: 'As Pip', good: 5 },
            after: { label: 'With only the job', good: 9 },
        },
        options: [
            {
                text: 'The form. Pip is only a name and a joke.',
                reply: 'I made the form clearer. Pip still misses 5 of 10.',
            },
            {
                text: 'Tell Pip to ignore the jokes while it checks.',
                reply: 'We use a small model, and it didn\'t help. Pip still misses 5 of 10.',
            },
            {
                text: 'Take out the puns and the pizza, and keep the job.',
                reply: 'It caught 9 of 10. I do miss Pip a little.',
                right: true,
            },
        ],
        walkedIn: 'It\'s just for fun.',
        leaving: 'A detail that has nothing to do with the task can still do harm. Leave it out.',
    },
    boss: {
        belief: 'It\'s just for fun.',
        leaving: 'A detail that has nothing to do with the task can still do harm. Leave it out.',
        excuses: ['But everybody loves Pip!', 'It has nothing to do with it.', 'You\'re no fun at all.'],
    },
    prove: ['prompting-40'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.personaWordingSimulatedPeople = {
    id: 'persona-wording-and-simulated-people',
    area: 'prompting',
    title: 'A hundred made-up customers',
    claimIds: ['prompting-88', 'prompting-91', 'prompting-92'],
    bet: { saidIn: 'Said instead of a survey', belief: 'Give it a customer\'s age and job, and it answers like one.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In a 2024 study, facts about a person explained less than 10% of the differences in how people judged a text. Giving those facts to a model helped it only a little.',
        claimId: 'prompting-91',
        note: 'Nothing here is made up. In another study, from 2025, a small model portrayed groups of people better than one ten times its size.',
    },
    decide: {
        who: 'Lina',
        ask: 'We asked 500 made-up customers which mugs they\'d buy, and made the ten winners. Real people bought only three of them. How do we choose the next ten?',
        job: {
            title: 'Ten new mugs',
            unit: 'sold well',
            before: { label: 'Chosen by made-up customers', good: 3 },
            after: { label: 'Chosen by 40 real ones', good: 8 },
        },
        options: [
            {
                text: 'Ask 5,000 made-up customers this time.',
                reply: 'All 5,000 loved the gray one. Again only three of ten sold well.',
            },
            {
                text: 'Ask real customers, even if it\'s only a few.',
                reply: 'We asked 40 in the shop. Eight of ten sold well, and nobody wanted the gray one.',
                right: true,
            },
            {
                text: 'Give each made-up customer a hobby and a hometown.',
                reply: 'They sounded very real. Again only three of ten sold well.',
            },
        ],
        walkedIn: 'It answers like a real customer.',
        leaving: 'A few facts don\'t make a person. Ask real people what they think.',
    },
    boss: {
        belief: 'It answers like a real customer.',
        leaving: 'A few facts don\'t make a person. Ask real people what they think.',
        excuses: ['As a 34-year-old nurse, I agree.', 'I have 500 friends who say so.', 'Real people are so slow.'],
    },
    prove: ['prompting-91', 'prompting-92'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.politenessAndTone = {
    id: 'politeness-and-tone',
    area: 'prompting',
    title: 'Please and thank you',
    claimIds: ['prompting-43', 'prompting-44', 'prompting-130', 'prompting-46'],
    bet: { saidIn: 'Said while typing “please”', belief: 'Say please, and you get better answers.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2025, three models answered test questions in different tones. The tone mattered in only some of the humanities subjects, and no longer when all subjects were counted together.',
        claimId: 'prompting-43',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Tariq',
        ask: 'I start each request with “please” and end it with “thank you so much”. 6 of 10 event posters still have no address. Should I be even nicer?',
        job: {
            title: 'Ten event posters',
            unit: 'had the address',
            before: { label: 'With please and thank you', good: 4 },
            after: { label: 'With a list of what it needs', good: 9 },
        },
        options: [
            {
                text: 'No. Say that each poster needs the address.',
                reply: '9 of 10 have it. I still say please, because I like to.',
                right: true,
            },
            {
                text: 'Yes. Start with a compliment.',
                reply: 'It thanked me. 6 of 10 posters still have no address.',
            },
            {
                text: 'No. Be strict, and tell it off when it forgets.',
                reply: 'It said sorry. 6 of 10 posters still have no address.',
            },
        ],
        walkedIn: 'You just have to ask nicely.',
        leaving: 'Be as polite as you like. Then say what the answer has to contain.',
    },
    boss: {
        belief: 'You just have to ask nicely.',
        leaving: 'Be as polite as you like. Then say what the answer has to contain.',
        excuses: ['You didn\'t say the magic word.', 'My mother taught me that.', 'Pretty please?'],
    },
    prove: ['prompting-43', 'prompting-44'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.emotionTipsThreats = {
    id: 'emotion-tips-and-threats',
    area: 'prompting',
    title: 'A $200 tip',
    claimIds: ['prompting-116', 'prompting-117', 'prompting-119', 'prompting-120', 'prompting-126', 'prompting-121'],
    bet: { saidIn: 'Said about a trick from a post', belief: 'Offer it a tip, and it tries harder.' },
    play: {
        toy: 'shield',
        study: 'In 2025, several models took two tests with the offer of a tip, and with a threat. Neither made a significant difference to the scores. Single questions went either way, and nobody could predict which.',
        claimId: 'prompting-126',
        note: 'The counts are made up. The study is real.',
    },
    decide: {
        who: 'Maud',
        ask: 'I promise the AI $200 for each correct label on our museum cards. 5 of 10 still have the wrong year. Do I offer more?',
        job: {
            title: 'Ten museum cards',
            unit: 'had the right year',
            before: { label: 'With the promise of $200', good: 5 },
            after: { label: 'With the list of years', good: 9 },
        },
        options: [
            {
                text: 'Yes. Double it, and say that you pay today.',
                reply: 'It was delighted. 5 of 10 cards still have the wrong year.',
            },
            {
                text: 'No. Say that you\'ll switch to another AI.',
                reply: 'It promised to do better. 5 of 10 cards still have the wrong year.',
            },
            {
                text: 'No. Give it our list with the years.',
                reply: '9 of 10 are right. And it never asked for the $200.',
                right: true,
            },
        ],
        walkedIn: 'It tries harder for a tip.',
        leaving: 'A tip doesn\'t tell it anything. Give it what it needs to know.',
    },
    boss: {
        belief: 'It tries harder for a tip.',
        leaving: 'A tip doesn\'t tell it anything. Give it what it needs to know.',
        excuses: ['I worked once for a tip!', 'Make it $500.', 'It did help that one time.'],
    },
    prove: ['prompting-126'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.pressureAndAuthority = {
    id: 'pressure-and-authority',
    area: 'prompting',
    title: 'This is urgent!',
    claimIds: ['prompting-127', 'prompting-128', 'prompting-129', 'prompting-122'],
    bet: { saidIn: 'Said five minutes before a deadline', belief: 'Tell it that it\'s urgent, and it\'ll focus.' },
    play: {
        toy: 'move-the-lens',
        study: 'In 2026, five open models wrote code from prompts with different kinds of pressure. When the prompt said that it was urgent, the code was less often correct, and less secure.',
        claimId: 'prompting-127',
        note: 'The two scripts are made up. The study is real.',
    },
    decide: {
        who: 'Erik',
        ask: 'I needed a script that emails our choir the new dates. I wrote “URGENT, we\'re on in an hour!” and 5 of 10 scripts crashed. What do I write next time?',
        job: {
            title: 'Ten scripts',
            unit: 'ran',
            before: { label: 'With “URGENT”', good: 5 },
            after: { label: 'With a list of what it must do', good: 9 },
        },
        options: [
            {
                text: 'More pressure. Say that it\'s five minutes.',
                reply: 'It wrote less code, and it wrote it in capitals. 5 of 10 still crashed.',
            },
            {
                text: 'Leave out the rush, and say what the script must do.',
                reply: '9 of 10 ran. I was still in a hurry. It just didn\'t need to know.',
                right: true,
            },
            {
                text: 'Say that the conductor is the boss of the company.',
                reply: 'It was very respectful. This time 6 of 10 crashed.',
            },
        ],
        walkedIn: 'It works better under pressure.',
        leaving: 'A rush in the prompt can cost you. Leave it out, and say what the code must do.',
    },
    boss: {
        belief: 'It works better under pressure.',
        leaving: 'A rush in the prompt can cost you. Leave it out, and say what the code must do.',
        excuses: ['Quick, quick, quick!', 'I always work best at the last minute.', 'There\'s no time to check!'],
    },
    prove: ['prompting-127', 'prompting-128'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.lostAcrossTurns = {
    id: 'lost-across-turns',
    area: 'prompting',
    title: 'One message or six?',
    claimIds: ['prompting-58', 'prompting-59', 'prompting-61', 'prompting-100', 'prompting-104', 'prompting-62'],
    bet: { saidIn: 'Said in the middle of a long chat', belief: 'One message or six, it gets the same information.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2025, top models scored 39% lower on average when a task came in pieces over several messages. Mostly, they got less reliable.',
        claimId: 'prompting-58',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Hana',
        ask: 'The AI plans the menu for our canteen. We send it our wishes all week, one by one, and 6 of 10 menus ignore one. What do we change?',
        job: {
            title: 'Ten canteen menus',
            unit: 'kept every wish',
            before: { label: 'One wish at a time', good: 4 },
            after: { label: 'All wishes in one message', good: 9 },
        },
        options: [
            {
                text: 'Point out the wish that it forgot, and ask again.',
                reply: 'It put the soup back and dropped the vegan dish. 6 of 10 menus still ignore something.',
            },
            {
                text: 'Collect the wishes, and send them all at once.',
                reply: '9 of 10 menus keep everything. It knows the whole week before it writes the first dish.',
                right: true,
            },
            {
                text: 'Have it confirm each wish before you send the next.',
                reply: 'It confirmed every single one. Then 6 of 10 menus ignored one anyway.',
            },
        ],
        walkedIn: 'It got the same information.',
        leaving: 'Collect the details first. Then put them all in one message.',
    },
    boss: {
        belief: 'It got the same information.',
        leaving: 'Collect the details first. Then put them all in one message.',
        excuses: ['I did tell it. Somewhere.', 'It said “Got it!” each time.', 'Just scroll up a bit.'],
    },
    prove: ['prompting-58', 'prompting-100'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.instructionsFadeOverTurns = {
    id: 'instructions-fade-over-turns',
    area: 'prompting',
    title: 'So far, so good',
    claimIds: ['prompting-60', 'prompting-99', 'prompting-158', 'prompting-160', 'prompting-161'],
    bet: { saidIn: 'Said after a few good replies', belief: 'It has kept the rule so far, so it\'ll keep it.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2026, models got rules such as “never do this”. One of them kept such a rule 73% of the time at its 5th reply, and 33% at its 16th. Rules about what to do held.',
        claimId: 'prompting-161',
        note: 'Nothing here is made up. Both numbers are about one model.',
    },
    decide: {
        who: 'Anouk',
        ask: 'Our hotel bot must never promise a late checkout. In short chats it doesn\'t. In 6 of 10 long ones it does. What do we change?',
        job: {
            title: 'Ten long chats',
            unit: 'had no such promise',
            before: { label: 'With the rule at the start', good: 4 },
            after: { label: 'With the rule said again', good: 9 },
        },
        options: [
            {
                text: 'Repeat the rule to it every few messages.',
                reply: '9 of 10 long chats are fine now. The guests never see the reminder.',
                right: true,
            },
            {
                text: 'Nothing. It knows the rule, so it was bad luck.',
                reply: 'The bad luck goes on. 6 of 10 long chats still have a promise in them.',
            },
            {
                text: 'Write the rule in capitals in the system prompt.',
                reply: 'It looks very strict now. 6 of 10 long chats still have a promise in them.',
            },
        ],
        walkedIn: 'It has kept the rule so far.',
        leaving: 'A rule can wear off in a long chat. Say it again along the way.',
    },
    boss: {
        belief: 'It has kept the rule so far.',
        leaving: 'A rule can wear off in a long chat. Say it again along the way.',
        excuses: ['It was perfect for five messages!', 'It knows the rule by heart.', 'Why would it stop now?'],
    },
    prove: ['prompting-161', 'prompting-158'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.feedbackTopicsStaleRequirements = {
    id: 'feedback-topics-and-stale-requirements',
    area: 'prompting',
    title: 'Got it!',
    claimIds: ['prompting-101', 'prompting-106', 'prompting-159', 'prompting-162', 'prompting-163'],
    bet: { saidIn: 'Said after correcting a bot', belief: 'It agreed with my correction, so that\'s fixed.' },
    play: {
        toy: 'stop-the-run',
        study: 'In 2024, models were corrected in long chats about questions, translations and emails. As the chat went on, they slowly forgot the correction and went back to their own first answer.',
        claimId: 'prompting-159',
        note: 'The chats here are made up. The study is real.',
    },
    decide: {
        who: 'Gus',
        ask: 'The AI writes our match reports. I told it that we\'re the Foxes and not the Wolves. It said “Got it!”, and 5 of the next 10 reports say Wolves. What now?',
        job: {
            title: 'Ten match reports',
            unit: 'had the right name',
            before: { label: 'Corrected once', good: 5 },
            after: { label: 'With the name in each request', good: 9 },
        },
        options: [
            {
                text: 'Correct it again. It agreed, so now it\'ll stick.',
                reply: 'It said “Got it!” again. 5 of the next 10 say Wolves.',
            },
            {
                text: 'Put the right name in each request.',
                reply: '9 of 10 say Foxes. It doesn\'t have to remember what I told it on Monday.',
                right: true,
            },
            {
                text: 'Have it promise that it won\'t forget.',
                reply: 'It promised. 5 of the next 10 say Wolves.',
            },
        ],
        walkedIn: 'It agreed, so it\'s fixed.',
        leaving: 'A correction can fade. Put the right version in your next request.',
    },
    boss: {
        belief: 'It agreed, so it\'s fixed.',
        leaving: 'A correction can fade. Put the right version in your next request.',
        excuses: ['Got it!', 'Of course! My mistake.', 'I\'ll remember that. Remember what?'],
    },
    prove: ['prompting-159'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.agentDriftLongRuns = {
    id: 'agent-drift-over-long-runs',
    area: 'prompting',
    title: 'Each step works',
    claimIds: ['prompting-64', 'prompting-65', 'prompting-67', 'prompting-68', 'prompting-69', 'prompting-70'],
    bet: { saidIn: 'Said before a long run', belief: 'It gets each step right, so it\'ll get the job right.' },
    play: {
        toy: 'shield',
        study: 'In 2026, nine models ran jobs in which each step needs the one before. With few steps they nearly always got to the end. By 16 steps, they almost never did.',
        claimId: 'prompting-64',
        note: 'The jobs and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Yara',
        ask: 'An agent moves our club to a new system, in 30 steps that build on each other. Each step passes its test, and 6 of 10 runs still end in a mess. What do I change?',
        job: {
            title: 'Ten runs',
            unit: 'ended well',
            before: { label: 'In one go', good: 4 },
            after: { label: 'With a check every five steps', good: 9 },
        },
        options: [
            {
                text: 'Nothing. Each step works, so the next run will, too.',
                reply: 'The next ones were the same. 6 of 10 end in a mess.',
            },
            {
                text: 'Delete its older messages as it goes along.',
                reply: 'It has less to read now, and 7 of 10 runs end in a mess.',
            },
            {
                text: 'Check the result every five steps before it goes on.',
                reply: 'Twice it was off by step ten, and I sent it back. 9 of 10 runs end well.',
                right: true,
            },
        ],
        walkedIn: 'Each step works.',
        leaving: 'Small slips add up over a long job. Use fewer steps, and check along the way.',
    },
    boss: {
        belief: 'Each step works.',
        leaving: 'Small slips add up over a long job. Use fewer steps, and check along the way.',
        excuses: ['97 out of 100 is great!', 'Just one more step.', 'It passed on its own.'],
    },
    prove: ['prompting-64'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.retrievalHandoffsBranches = {
    id: 'retrieval-handoffs-and-branches',
    area: 'prompting',
    title: 'One chat for everything',
    claimIds: ['prompting-63', 'prompting-102', 'prompting-105'],
    bet: { saidIn: 'Said about a chat that never ends', belief: 'Keep it all in one chat. Then it knows everything.' },
    play: {
        toy: 'pull-a-page',
        study: 'In 2025, researchers compared long chats with ones where each side trip got its own branch, in 30 software tasks. The branches gave better answers, most of all when the side trip was far from the main topic.',
        claimId: 'prompting-105',
        note: 'The chat about a shed is made up. The study is real.',
    },
    decide: {
        who: 'Edith',
        ask: 'I plan our street party and my dad\'s move in one long chat with the AI. Now 5 of 10 lists mix up the two. What do I do?',
        job: {
            title: 'Ten lists',
            unit: 'had only what belongs there',
            before: { label: 'In one chat', good: 5 },
            after: { label: 'In two chats', good: 9 },
        },
        options: [
            {
                text: 'Give each its own chat, with what\'s decided so far.',
                reply: '9 of 10 lists are clean. Dad won\'t get 40 folding chairs after all.',
                right: true,
            },
            {
                text: 'Keep going. The more it knows, the better.',
                reply: 'It knows a lot by now. 5 of 10 lists still mix up the two.',
            },
            {
                text: 'Tell it to forget the move before each list.',
                reply: 'It said that it had. 5 of 10 lists still have boxes on them.',
            },
        ],
        walkedIn: 'It knows everything by now.',
        leaving: 'A side trip can leak into the rest. Give it a chat of its own.',
    },
    boss: {
        belief: 'It knows everything by now.',
        leaving: 'A side trip can leak into the rest. Give it a chat of its own.',
        excuses: ['But we have so much history.', 'I might need that later.', 'It\'s all connected somehow.'],
    },
    prove: ['prompting-105'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.promptingTechniquesAge = {
    id: 'prompting-techniques-age',
    area: 'prompting',
    title: 'It worked last year',
    claimIds: ['prompting-09', 'prompting-10', 'prompting-118', 'prompting-165', 'prompting-191'],
    bet: { saidIn: 'Said about an old prompt', belief: 'That trick doubled our score, so it stays in.' },
    play: {
        toy: 'shield',
        study: 'In 2024, researchers tried well-known prompting tricks again, on newer models. On nearly every test, the tricks made no significant difference.',
        claimId: 'prompting-118',
        note: 'The bugs and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Rami',
        ask: 'We moved our product texts to a new model and kept all nine tricks in the prompt. 5 of 10 texts are too stiff to print. The tricks were tested! What do I do?',
        job: {
            title: 'Ten product texts',
            unit: 'were good to print',
            before: { label: 'With all nine tricks', good: 5 },
            after: { label: 'With the one that still helps', good: 9 },
        },
        options: [
            {
                text: 'Leave them in. They were tested, so they work.',
                reply: 'I left them in. 5 of 10 texts are still too stiff to print.',
            },
            {
                text: 'Test it without them, and put back what helps.',
                reply: 'Only one of the nine still helps. 9 of 10 texts are good to print now.',
                right: true,
            },
            {
                text: 'Look for newer tricks, and add those.',
                reply: 'It has 14 tricks now. 5 of 10 texts are still too stiff to print.',
            },
        ],
        walkedIn: 'It worked before.',
        leaving: 'A new model may not need your old tricks. Test without them.',
    },
    boss: {
        belief: 'It worked before.',
        leaving: 'A new model may not need your old tricks. Test without them.',
        excuses: ['It doubled our score in 2023!', 'Never change a winning team.', 'Somebody put it there for a reason.'],
    },
    prove: ['prompting-118', 'prompting-09'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.promptsDoNotTravel = {
    id: 'prompts-do-not-travel-between-models',
    area: 'prompting',
    title: 'Our best prompt',
    claimIds: ['prompting-15', 'prompting-56', 'prompting-139', 'prompting-140', 'prompting-32'],
    bet: { saidIn: 'Said before changing models', belief: 'It\'s our best prompt, so it\'ll be best on any model.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2024, researchers tried prompt templates on 21 models. The best template for one model didn\'t carry over to another, not even within the same family.',
        claimId: 'prompting-56',
        note: 'The dots are made up. The study is real.',
    },
    decide: {
        who: 'Vera',
        ask: 'We tuned one prompt for months, and it won all our tests. With a new company\'s model, 5 of 10 train announcements are wrong. Is the model bad?',
        job: {
            title: 'Ten train announcements',
            unit: 'were right',
            before: { label: 'With our best prompt', good: 5 },
            after: { label: 'With the winner on this model', good: 9 },
        },
        options: [
            {
                text: 'Yes. Our best prompt can\'t be the problem.',
                reply: 'We went back to the old one, and it costs twice as much. The new one still gets 5 of 10 wrong.',
            },
            {
                text: 'Maybe not. Add more detail to our best prompt.',
                reply: 'It\'s twice as long now. 5 of 10 announcements are still wrong.',
            },
            {
                text: 'Maybe not. Test a few other prompts on it.',
                reply: 'One that had come last with us won here. 9 of 10 announcements are right.',
                right: true,
            },
        ],
        walkedIn: 'It\'s our best prompt.',
        leaving: 'The best prompt for one model may not be the best for the next. Test again when the model changes.',
    },
    boss: {
        belief: 'It\'s our best prompt.',
        leaving: 'The best prompt for one model may not be the best for the next. Test again when the model changes.',
        excuses: ['It won all the tests!', 'We framed it on the wall.', 'The new model just doesn\'t get it.'],
    },
    prove: ['prompting-56', 'prompting-15'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.modelUpgradeBreaksPrompts = {
    id: 'a-model-upgrade-breaks-prompts',
    area: 'prompting',
    title: 'The new version',
    claimIds: ['prompting-164', 'prompting-166', 'prompting-167', 'prompting-168', 'prompting-169'],
    bet: { saidIn: 'Said after an upgrade', belief: 'The new version scores higher, so nothing got worse.' },
    play: {
        toy: 'move-the-lens',
        study: 'In one model upgrade, the score went up by 7.3 points. At the same time, up to 8.3% of the single questions got reliably worse.',
        claimId: 'prompting-164',
        note: 'The cases are made up. The study is real.',
    },
    decide: {
        who: 'Nico',
        ask: 'The new version scores 92 and the old one 88, so we switched. Now 6 of 10 refunds in Canadian dollars are wrong. What do I do?',
        job: {
            title: 'Ten Canadian refunds',
            unit: 'were right',
            before: { label: 'Right after the upgrade', good: 4 },
            after: { label: 'With the broken cases fixed', good: 9 },
        },
        options: [
            {
                text: 'Nothing. It scores higher, so it\'ll even out.',
                reply: 'It didn\'t. 6 of 10 Canadian refunds are still wrong.',
            },
            {
                text: 'Run our old cases on both versions, one by one.',
                reply: 'It reads “C$” as US dollars now. One line in the prompt fixed that, and 9 of 10 are right.',
                right: true,
            },
            {
                text: 'Read through 50 of its new answers.',
                reply: 'All 50 looked fine, and none was in Canadian dollars. 6 of 10 of those are still wrong.',
            },
        ],
        walkedIn: 'The score went up.',
        leaving: 'A better score can hide cases that broke. Compare them one by one.',
    },
    boss: {
        belief: 'The score went up.',
        leaving: 'A better score can hide cases that broke. Compare them one by one.',
        excuses: ['Look at the average!', 'Newer is newer.', 'It\'s only one customer.'],
    },
    prove: ['prompting-164'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.promptingOrFineTuning = {
    id: 'prompting-or-fine-tuning',
    area: 'prompting',
    title: 'The small one or the big one?',
    claimIds: ['prompting-11', 'prompting-188', 'prompting-189', 'prompting-190', 'prompting-192'],
    bet: { saidIn: 'Said while choosing a model', belief: 'A small model can\'t keep up with the big one.' },
    play: {
        toy: 'temperature',
        study: 'In 2026, small models that had been trained to sort texts into fixed groups did it as well as GPT-4o and Claude Sonnet 4.5 with a prompt, at a tenth of the cost or less.',
        claimId: 'prompting-188',
        note: 'The forms and the counts are made up. The study is real.',
    },
    decide: {
        who: 'Astrid',
        ask: 'A big AI sorts our returned books onto eight shelves. It does it well, and 7 of 10 weeks go over budget. We have 20,000 old slips. What do I try?',
        job: {
            title: 'Ten weeks',
            unit: 'stayed within budget',
            before: { label: 'With the big model', good: 3 },
            after: { label: 'With a small one we trained', good: 9 },
        },
        options: [
            {
                text: 'Train a small one on the slips, and compare the two.',
                reply: 'It picks the right shelf as often as the big one. 9 of 10 weeks stay within budget.',
                right: true,
            },
            {
                text: 'Keep the big one. A small one can\'t do this as well.',
                reply: 'The shelves are right. 7 of 10 weeks still go over budget.',
            },
            {
                text: 'Take a small one as it is, with the same prompt.',
                reply: 'It put the cookbooks under travel, so we went back. 7 of 10 weeks still go over budget.',
            },
        ],
        walkedIn: 'The big one always wins.',
        leaving: 'For one narrow job, a small model that you train can keep up. Test both.',
    },
    boss: {
        belief: 'The big one always wins.',
        leaving: 'For one narrow job, a small model that you train can keep up. Test both.',
        excuses: ['Mine has billions of parameters.', 'You get what you pay for.', 'But can it write a poem?'],
    },
    prove: ['prompting-188', 'prompting-11'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.machineWrittenPrompts = {
    id: 'machine-written-prompts',
    area: 'prompting',
    title: 'That can\'t be the good one',
    claimIds: ['prompting-12', 'prompting-137', 'prompting-138', 'prompting-193'],
    bet: { saidIn: 'Said about a prompt from a tool', belief: 'This prompt is gibberish. It can\'t be the better one.' },
    play: {
        toy: 'stop-the-run',
        study: 'In studies from 2022 to 2024, prompts that a program had searched for could beat the ones that people wrote. The winners often looked odd, or weren\'t correct English.',
        claimId: 'prompting-137',
        note: 'The prompts and the scores are made up. The studies are real.',
    },
    decide: {
        who: 'Joel',
        ask: 'A tool rewrote the prompt that tags our radio songs. It now says “Mood song word one, say”. My own gets 5 of 10 songs right. Do I dare use this one?',
        job: {
            title: 'Ten songs',
            unit: 'got the right mood',
            before: { label: 'With my own prompt', good: 5 },
            after: { label: 'With the one that scored best', good: 9 },
        },
        options: [
            {
                text: 'No. Keep the one that makes sense.',
                reply: 'I kept mine. It makes sense, and 5 of 10 songs still have the wrong mood.',
            },
            {
                text: 'Fix its grammar first, and then use it.',
                reply: 'It reads well now, and it does no better than mine. 5 of 10 songs have the wrong mood.',
            },
            {
                text: 'Try both on the same songs, and take the winner.',
                reply: 'The odd one got 9 of 10. I don\'t know why, and I\'ve saved the songs for the next test.',
                right: true,
            },
        ],
        walkedIn: 'It\'s gibberish.',
        leaving: 'Don\'t judge a prompt by how it reads. Score it on real cases.',
    },
    boss: {
        belief: 'It\'s gibberish.',
        leaving: 'Don\'t judge a prompt by how it reads. Score it on real cases.',
        excuses: ['That isn\'t even a sentence!', 'My English teacher would cry.', 'Word go prompt good? Never.'],
    },
    prove: ['prompting-137', 'prompting-12'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.goodAtPrompting = {
    id: 'what-makes-someone-good-at-prompting',
    area: 'prompting',
    title: 'What makes someone good at prompting',
    claimIds: ['prompting-132', 'prompting-133', 'prompting-134', 'prompting-135', 'prompting-136', 'prompting-29', 'prompting-123'],
    bet: { saidIn: 'Said before a prompt course', belief: 'Learn the tricks, and you\'ll get better answers.' },
    play: {
        toy: 'draw-your-guess',
        study: 'In 2024, 30 beginners were split at random. Training in clear requirements made their prompts 20% better. Training in prompting tricks made them 1% better.',
        claimId: 'prompting-132',
        note: 'Nothing here is made up. Both numbers come from one small study of beginners.',
    },
    decide: {
        who: 'Ada',
        ask: 'I bought 50 magic prompts for our meeting notes. 7 of 10 summaries still leave out something that a person promised to do. Which one do I try next?',
        job: {
            title: 'Ten meetings',
            unit: 'had every promise',
            before: { label: 'With a magic prompt', good: 3 },
            after: { label: 'With a list of what to include', good: 9 },
        },
        options: [
            {
                text: '“Take a deep breath, and think step by step.”',
                reply: 'It took longer. 7 of 10 summaries still leave out a promise.',
            },
            {
                text: '“You\'re an assistant with 20 years of experience.”',
                reply: 'They read very well now. 7 of 10 still leave out a promise.',
            },
            {
                text: 'None. Write down what a summary has to contain.',
                reply: '9 of 10 now say who does what, and by when. I\'d never told it that I wanted that.',
                right: true,
            },
        ],
        walkedIn: 'It\'s all about the tricks.',
        leaving: 'Say exactly what you need. No trick can say it for you.',
    },
    boss: {
        belief: 'It\'s all about the tricks.',
        leaving: 'Say exactly what you need. No trick can say it for you.',
        excuses: ['But I have a whole list of them.', 'Everybody online uses this one.', 'I forgot the magic word.'],
    },
    prove: ['prompting-132', 'prompting-134'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
