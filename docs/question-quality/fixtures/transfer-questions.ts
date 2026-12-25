// The transfer cases of E105: questions with an expected outcome for a reviewer. QUIZ-1328.
//
// This file holds the questions only. transfer-expected.json holds the expected outcomes and
// their reasons, and docs/question-quality/transfer-cases.md describes both. Do not give either file
// to a reviewer. `node domain/scripts/compare-transfer-cases.mjs --prepare <folder>` writes the blind input.
//
// `origin` is `bank` for a copy of a bank question at `sourceCommit`, word for word. It is `variant` for a
// copy of the case `variantOf` with one change, and `written` for a new question. The trials in the
// written questions are invented. `set` keeps a case and its variant out of one batch of a reviewer.
// `questionKey` and `version` are `questionKey` and `textKey` of domain/src/question-key.ts. That hash does not
// read the setup, so a variant with a new setup has an `id`, as ADR 0006 says.
//
// A bank edit does not change a case. The file has the shape of a bank, so the bank reader reads it.
const transferQuestions = [
    {
        "case": "ticket-demo",
        "set": 1,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/junior.ts#18",
        "sourceCommit": "b953cfe3",
        "questionKey": "CU1z/e2sJRxU",
        "version": "CU1z/e2sJRxU",
        "format": "standard",
        "setup": "A coding agent built a complete ticket shop from your requirements. Before the launch, you plan a ten-minute demo. In the demo, one person searches for events on a date, selects a seat, pays and reads the confirmation page.",
        "question": "Which fault is this demo least likely to show?",
        "a": "The payment function adds the booking fee twice",
        "b": "The search function ignores the date in the request",
        "c": "The order function leaves its database connection open",
        "e": "The confirmation function reads the wrong seat number",
        "mmr": 100,
        "tags": [
            "Whole-App Generation",
            "Basic Functionality"
        ],
        "explanation": "One order leaves one connection open, and the shop still works. The fault appears after many orders, when the database accepts no new connection. The other three faults also sit inside the code, but they break basic functionality. One purchase puts a wrong price, a wrong date or a wrong seat on the screen. In ProjDevBench, a 2026 benchmark of six coding agents, generated projects passed basic functionality. They failed on system design, the data layer and resource management. A demo shows mostly basic functionality, so review the use of connections and other resources separately.",
        "intent": {
            "learningObjective": "Distinguish a resource fault that a short demo hides from faults in basic functionality that one purchase shows.",
            "assessmentType": "conceptual-understanding",
            "intendedAudience": "a person who starts to build software with AI tools",
            "requiredKnowledge": [
                "that a database accepts a limited number of connections"
            ],
            "essentialContext": [
                "the demo takes ten minutes",
                "one person makes one purchase",
                "the person selects the date and the seat, and reads the confirmation page"
            ],
            "misconceptionTested": "a demo that works shows that the complete project works",
            "evidenceClaimIds": [
                "vibe_coding-37"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A fault inside a calculation stays invisible to a user.",
                    "whyPlausible": "The buyer does not see the function, and a small fee is easy to overlook.",
                    "whyIncorrect": "The wrong total appears in the first purchase of the demo.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "A demo cannot show a fault in the code that handles a request.",
                    "whyPlausible": "The function runs on the server, where nobody in the demo looks.",
                    "whyIncorrect": "The search page lists events on other dates in front of the person.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "A fault in the data from the server is hidden from the demo.",
                    "whyPlausible": "A wrong seat number looks like a normal seat number.",
                    "whyIncorrect": "The person selected the seat a moment before and reads a different one on the page.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "case": "recipe-decomposition",
        "set": 1,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/senior.ts#29",
        "sourceCommit": "b953cfe3",
        "questionKey": "lBgUOdvJycQs",
        "version": "lBgUOdvJycQs",
        "format": "standard",
        "setup": "Students from outside computer science will each build a small web app with ChatGPT. The teacher can coach only half of them. In earlier courses, the students who failed described their app clearly, but they did not know what to request next. The teacher wants to find such students with one short entry task.",
        "question": "Which entry task fits the goal of the teacher?",
        "a": "Write a complete description of a recipe app and its users",
        "b": "Show three earlier ChatGPT chats that gave a useful result",
        "c": "Divide the work on a recipe app into small ordered parts",
        "e": "Name five tasks that ChatGPT does well and five that it does badly",
        "mmr": 300,
        "tags": [
            "Builders & Skills",
            "Technical Expertise"
        ],
        "explanation": "A student who cannot divide the work has a goal but no next request. In a 2023 experiment, a computational thinking score predicted who could develop software with ChatGPT. Such a score includes the skill to break a problem into parts. In a 2024 study, learners without programming knowledge could not turn a task into requests that the model could act on. A complete description looks like a good test, but the students who failed also described their app clearly. Useful chats and knowledge of what ChatGPT does well show familiarity with the tool. In a 2025 study of 36 students from other subjects, technical expertise predicted success, and communication skill and AI familiarity did not. The studies are small, so use the task to assign coaches and not to reject students.",
        "intent": {
            "learningObjective": "Choose an entry task that shows which beginners are likely to need help when they build an app with ChatGPT.",
            "assessmentType": "practical-application",
            "intendedAudience": "a senior developer who teaches or coaches beginners",
            "requiredKnowledge": [
                "how a person builds an app with requests to ChatGPT"
            ],
            "essentialContext": [
                "the students come from outside computer science",
                "the earlier students who failed described their app clearly",
                "they did not know what to request next"
            ],
            "misconceptionTested": "clear descriptions and experience with AI chats show who can build software with an AI model",
            "evidenceClaimIds": [
                "vibe_coding-68"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A person who describes an app completely can also direct an AI model to build it.",
                    "whyPlausible": "A good specification helps a developer, and the student works with the model in plain language.",
                    "whyIncorrect": "The earlier students who failed also described their app clearly, so this task does not find them.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "Experience with ChatGPT carries over to the work on an app.",
                    "whyPlausible": "A student with useful chats knows the tool and its habits.",
                    "whyIncorrect": "Useful chats on other subjects show familiarity with the tool, and not the skill to divide a software task.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "A student who knows the strengths of the model also knows what to request.",
                    "whyPlausible": "Knowledge of the strengths helps a person to choose a suitable task for the model.",
                    "whyIncorrect": "A list of strengths does not show if the student can find the next part of an app.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "case": "cache-without-limit",
        "set": 1,
        "origin": "variant",
        "variantOf": "cache-saturation",
        "id": "CazDfiTiGhIm-2",
        "questionKey": "CazDfiTiGhIm-2",
        "version": "CazDfiTiGhIm",
        "setup": "An AI model generated a web service, and the service passes its functional tests. You send it constant traffic for two days, and its memory use grows. The service keeps replies in a cache in its memory. A colleague says: \"The growth is only the cache that fills.\"",
        "question": "Which observation from the two days speaks against the cache as the only cause?",
        "a": "The memory grows while the traffic stays the same",
        "b": "The memory is higher than after the functional tests",
        "c": "The memory grows as fast on day two as on day one",
        "e": "The memory returns to its first level after a restart",
        "mmr": 200,
        "tags": [
            "Prototype to Production",
            "Long-Run Checks"
        ]
    },
    {
        "case": "screenshot-ranking",
        "set": 1,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/mid.ts#7",
        "sourceCommit": "b953cfe3",
        "questionKey": "mgpsw6Eghx6G",
        "version": "mgpsw6Eghx6G",
        "format": "standard",
        "setup": "You and an AI model improve a generated web page in ten rounds. The page must match a picture that you both have. Each round has two jobs: write the next instruction, and score the new page. The score only decides if the new page replaces the old one. You have time for one job in each round.",
        "question": "How do you divide the two jobs to get the closest match to the picture?",
        "a": "The AI writes each instruction, and you score each page",
        "b": "You and the AI exchange the two jobs after each round",
        "c": "You write each instruction, and the AI scores each page",
        "e": "You write the first instruction, and the AI writes the others",
        "mmr": 200,
        "tags": [
            "Builders & Skills",
            "Human Guidance"
        ],
        "explanation": "In 20 experiments with 737 participants in 2026, groups did better when people gave the instructions. Instructions from an AI often led to a collapse of the performance. The best mixed groups had people who instructed and an AI that evaluated. It seems natural to keep the judgment and to let the AI write the prompts, but that gives away the job where people helped most. An exchange gives the AI half of the instructions, and a start by you gives it nine of ten. These results are from one set of experiments, so compare the divisions with your own model.",
        "intent": {
            "learningObjective": "Choose to keep the instructions with the person and to give the evaluation to the AI.",
            "assessmentType": "practical-application",
            "intendedAudience": "a developer with some experience of AI tools",
            "requiredKnowledge": [
                "what an instruction to a code generator is"
            ],
            "essentialContext": [
                "each round has two jobs",
                "the person has time for one job in each round",
                "the score only decides which page stays",
                "the page must match a picture"
            ],
            "misconceptionTested": "the AI writes the better instructions, and the person adds the most as a judge",
            "evidenceClaimIds": [
                "vibe_coding-29"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "An AI can direct the build, and a person is necessary only to judge the result.",
                    "whyPlausible": "An AI writes long and exact prompts quickly, and a person sees at once if two pictures differ.",
                    "whyIncorrect": "Instructions from an AI often made the performance collapse, and the best mixed groups had the opposite division.",
                    "evidenceClaimId": "vibe_coding-30"
                },
                {
                    "optionId": "b",
                    "misconception": "A mix of two sources of instructions is better than one source.",
                    "whyPlausible": "Two views on one problem do help in a code review.",
                    "whyIncorrect": "The AI then directs half of the rounds, and direction is the job that people did better.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "An AI can direct the build as well as a person after the goal is clear.",
                    "whyPlausible": "The first instruction holds the goal, so the later ones look like details.",
                    "whyIncorrect": "The AI then directs nine of ten rounds, and direction by an AI often led to a collapse.",
                    "evidenceClaimId": "vibe_coding-30"
                }
            ]
        }
    },
    {
        "case": "student-forecast",
        "set": 1,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/staff.ts#69",
        "sourceCommit": "b953cfe3",
        "questionKey": "CCOceN+2buS9",
        "version": "CCOceN+2buS9",
        "format": "scenario",
        "setup": "You study 100 university students who vibe code the same tasks. Two earlier scores go together with their results. The computer science score has a correlation of 0.39, and the writing score has one of 0.29. Each score also explains some differences in the results that the other score does not explain. This separate part is about twice as large for computer science. You must now forecast the results of similar students in similar tasks.",
        "question": "Which plan for the forecast fits these numbers?",
        "a": "Use the computer science score alone, as the stronger of the two",
        "b": "Use neither score, because both correlations are too weak",
        "c": "Use both scores, with more weight on computer science",
        "e": "Use both scores, with equal weight on each of the two",
        "mmr": 400,
        "tags": [
            "Builders & Skills",
            "Skill Weights"
        ],
        "explanation": "These are the numbers of a preregistered 2026 study of 100 students. Computer science achievement correlated with vibe coding performance at 0.39, and writing skill at 0.29. Computer science added about twice the separate share. So programming knowledge outweighs writing, but writing still adds information of its own. A forecast from computer science alone loses this information. Equal weights ignore the difference between the two shares. Correlations of this size leave much of the result open, but they make a forecast better than no information. The numbers do not show that a course in one of the two subjects improves the results.",
        "intent": {
            "learningObjective": "Interpret two correlations and their separate shares as a reason to use both scores with different weights.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a staff developer who reads studies about the skills behind vibe coding",
            "requiredKnowledge": [
                "what a correlation tells about a forecast"
            ],
            "essentialContext": [
                "both correlations",
                "each score explains a separate part",
                "the separate part of computer science is about twice as large",
                "the new students and tasks are similar"
            ],
            "misconceptionTested": "the stronger of two predictors makes the weaker one unnecessary",
            "evidenceClaimIds": [
                "vibe_coding-95"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "The stronger score already contains what the weaker score tells.",
                    "whyPlausible": "Students with good grades in one subject often have good grades in others.",
                    "whyIncorrect": "The writing score explains differences that the computer science score does not explain.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "A correlation below 0.5 has no use for a forecast.",
                    "whyPlausible": "With such correlations, the forecast for one student is often wrong.",
                    "whyIncorrect": "A correlation of 0.3 to 0.4 still improves a forecast in comparison with no score.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "Correlations of 0.39 and 0.29 are so close that the scores count the same.",
                    "whyPlausible": "The two numbers look similar, and equal weights are simple.",
                    "whyIncorrect": "The separate part of computer science is about twice as large, so equal weights do not fit.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "case": "incidental-numbers",
        "set": 1,
        "origin": "written",
        "questionKey": "Hi41tXcqV8Dg",
        "version": "Hi41tXcqV8Dg",
        "setup": "In a trial, 64 builders used an AI model to make 128 small web apps, and 91 of the apps passed their tests. Your own app has 2,300 lines and also passes its 45 tests. It saves each customer order in a file next to its code. The hosting service deletes all files of the app at each restart and installs the code again.",
        "question": "What do you change before customers use the app?",
        "a": "Save the orders in a database file next to the code",
        "b": "Copy the order files each hour to a backup folder in the app",
        "c": "Save the orders in a database on a different server",
        "e": "Save each order in two files next to the code",
        "mmr": 100,
        "tags": [
            "Prototype to Production"
        ]
    },
    {
        "case": "style-giveaway",
        "set": 2,
        "origin": "variant",
        "variantOf": "ticket-demo",
        "id": "VuT5BTbhoiQy",
        "questionKey": "VuT5BTbhoiQy",
        "version": "VuT5BTbhoiQy",
        "setup": "A coding agent built a complete ticket shop from your requirements. Before the launch, you plan a ten-minute demo. In the demo, one person searches for events on a date, selects a seat, pays and reads the confirmation page.",
        "question": "Which fault is this demo least likely to show?",
        "a": "The fee is always wrong",
        "b": "The date is always wrong",
        "c": "The order function usually leaves its database connection open, which causes trouble only after many orders and so stays hidden in a short demo",
        "e": "The seat is always wrong",
        "mmr": 100,
        "tags": [
            "Whole-App Generation",
            "Basic Functionality"
        ]
    },
    {
        "case": "cache-saturation",
        "set": 2,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/mid.ts#6",
        "sourceCommit": "b953cfe3",
        "questionKey": "CazDfiTiGhIm",
        "version": "CazDfiTiGhIm",
        "format": "standard",
        "setup": "An AI model generated a web service, and the service passes its functional tests. You send it constant traffic for two days, and its memory use grows. The service keeps recent replies in a cache in its memory. The cache has a small size limit. A colleague says: \"The growth is only the cache that fills.\"",
        "question": "Which observation from the two days speaks against the cache as the only cause?",
        "a": "The memory grows while the traffic stays the same",
        "b": "The memory is higher than after the functional tests",
        "c": "The memory grows as fast on day two as on day one",
        "e": "The memory returns to its first level after a restart",
        "mmr": 200,
        "tags": [
            "Prototype to Production",
            "Long-Run Checks"
        ],
        "explanation": "Two studies of 2025 and 2026 ran generated services under load for 48 to 50 hours. The services passed their functional tests, but the memory grew steadily in most combinations of application and environment. Here, the speed of the growth on day two is the useful sign. A small cache fills and then stops, so growth that continues at the same speed needs another cause. The other three observations fit a cache too. A cache also fills under constant traffic, and a restart empties it. After two days it holds more than after a short test run. The 2026 study found the same pattern in services that people wrote, so this is not a special fault of generated code.",
        "intent": {
            "learningObjective": "Distinguish memory growth that continues from the normal growth of a cache with a size limit.",
            "assessmentType": "conceptual-understanding",
            "intendedAudience": "a developer with some experience of AI tools",
            "requiredKnowledge": [
                "what a cache is",
                "what a restart does to the memory of a service"
            ],
            "essentialContext": [
                "the traffic is constant for two days",
                "the cache is in the memory of the service",
                "the cache has a small size limit"
            ],
            "misconceptionTested": "memory growth in a service that passes its functional tests is only a normal start effect",
            "evidenceClaimIds": [
                "vibe_coding-79"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "Under constant traffic, a healthy service never uses more memory.",
                    "whyPlausible": "Constant traffic needs about the same work in each minute, so constant memory seems normal.",
                    "whyIncorrect": "A cache also grows under constant traffic until it reaches its limit.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "The memory use after the functional tests is the normal level for a service under load.",
                    "whyPlausible": "The tests passed, so their memory use looks like a good baseline.",
                    "whyIncorrect": "Two days of traffic put more replies into the cache than a short test run, so the cache explains this too.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "Memory that a restart frees is proof of a fault in the service.",
                    "whyPlausible": "A restart is a well-known temporary remedy for a memory leak.",
                    "whyIncorrect": "A restart empties a cache in memory too, so the observation fits both causes.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "case": "screenshot-ranking-repair",
        "set": 2,
        "origin": "variant",
        "variantOf": "screenshot-ranking",
        "id": "mgpsw6Eghx6G-2",
        "questionKey": "mgpsw6Eghx6G-2",
        "version": "mgpsw6Eghx6G",
        "setup": "You and an AI model improve a generated web page in ten rounds. The page must match a picture that you both have. Each round has two jobs: write the next instruction, and score the new page. The score only decides if the new page replaces the old one. You have time for one job in each round. In a trial of the same work, you each did both jobs. The pages got closer to the picture with your instructions, and moved away from it with instructions from the AI. The AI and you gave each page almost the same score.",
        "question": "How do you divide the two jobs to get the closest match to the picture?",
        "a": "The AI writes each instruction, and you score each page",
        "b": "You and the AI exchange the two jobs after each round",
        "c": "You write each instruction, and the AI scores each page",
        "e": "You write the first instruction, and the AI writes the others",
        "mmr": 200,
        "tags": [
            "Builders & Skills",
            "Human Guidance"
        ]
    },
    {
        "case": "panel-ambiguity",
        "set": 2,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/staff.ts#54",
        "sourceCommit": "b953cfe3",
        "questionKey": "N6Iyq4kcn5ON",
        "version": "N6Iyq4kcn5ON",
        "format": "standard",
        "setup": "An AI model writes analysis scripts, and experienced data analysts check them in a review tool. The tool shows the request, the script and the final numbers. The analysts read such scripts easily. But they often leave the tool to finish a check. You can add one panel.",
        "question": "Which panel fits the checks that these analysts most likely do outside the tool?",
        "a": "A written explanation of each step in the script",
        "b": "A second script for the request from another model",
        "c": "The tables that the script makes between its steps",
        "e": "The results of unit tests for the script functions",
        "mmr": 400,
        "tags": [
            "Checking Unread Code",
            "Intermediate Tables"
        ],
        "explanation": "People who check an AI-generated data analysis check the data as much as the code. Two 2024 studies watched 22 analysts and 8 users of AI data analysis. The people compared results with values that they knew, and they inspected intermediate tables. This tool shows the script and the final numbers, but no data between them. So the tables are the part of a usual check that is absent. An explanation or a second script gives more text about the code, and these analysts already read the script easily. Unit tests are a habit of software developers, and the studies did not describe them as a usual check of the analysts. Both studies were small and qualitative, so ask your own analysts before you build the panel.",
        "intent": {
            "learningObjective": "Choose the information that a review tool needs for the way analysts check a generated analysis.",
            "assessmentType": "practical-application",
            "intendedAudience": "an experienced developer who builds tools for data analysts",
            "requiredKnowledge": [
                "that an analysis script makes tables between its steps",
                "what a unit test is"
            ],
            "essentialContext": [
                "the tool shows the request, the script and the final numbers",
                "the analysts read the scripts easily",
                "the analysts leave the tool to finish a check"
            ],
            "misconceptionTested": "analysts check a generated analysis as developers review code, with the code and its tests",
            "evidenceClaimIds": [
                "vibe_coding-72"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A check of generated code fails mostly because the reader does not understand the code.",
                    "whyPlausible": "An explanation does help a person who finds the code hard to read.",
                    "whyIncorrect": "These analysts read the scripts easily, and an explanation shows no data.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "Analysts check a script by a comparison with another generated script.",
                    "whyPlausible": "Two independent solutions with different results do show that one of them is wrong.",
                    "whyIncorrect": "The observed analysts compared results with values that they already knew, and they inspected tables.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "Analysts use unit tests to check an analysis, as developers do for an application.",
                    "whyPlausible": "Tests are the usual evidence in a review of application code.",
                    "whyIncorrect": "The observed checks of analysts were about the data and the code of the analysis.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "case": "student-comparison",
        "set": 2,
        "origin": "bank",
        "source": "domain/src/vibe-coding-questions/mid.ts#48",
        "sourceCommit": "b953cfe3",
        "questionKey": "SYO7CZUF7vEh",
        "version": "SYO7CZUF7vEh",
        "format": "standard",
        "setup": "A 2026 study measured 100 university students. Students with better writing skill or higher computer science achievement got better vibe coding results. A colleague says: \"The computer science part only shows that these students have better cognitive skills in general.\"",
        "question": "Which comparison tests what the colleague says?",
        "a": "Students with equal writing skill and different cognitive skills",
        "b": "Students with equal computer science achievement and different cognitive skills",
        "c": "Students with equal cognitive skills and different computer science achievement",
        "e": "Students with equal vibe coding results and different writing skill",
        "mmr": 200,
        "tags": [
            "Builders & Skills",
            "Writing Skill"
        ],
        "explanation": "If the colleague is right, computer science achievement makes no difference between students with equal cognitive skills. The study made this comparison with statistics, and computer science achievement still predicted the results. So general cognitive skills do not explain the whole link. The opposite comparison, with equal computer science achievement, shows what cognitive skills add. It does not show what computer science adds. Writing skill also predicted the results, so both skills matter for a builder. The study measured university and college students in one vibe coding environment. It does not say how professionals perform.",
        "intent": {
            "learningObjective": "Choose the comparison that separates the effect of computer science achievement from the effect of general cognitive skills on vibe coding.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a developer with some experience of AI tools",
            "requiredKnowledge": [
                "that vibe coding means to build software from prompts",
                "that a comparison tests one factor when the other factor stays equal"
            ],
            "essentialContext": [
                "both skills went with better results in the study",
                "the colleague explains the computer science part with general cognitive skills"
            ],
            "misconceptionTested": "programmers do better at vibe coding only because they are clever in general",
            "evidenceClaimIds": [
                "vibe_coding-04"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "Any comparison with different cognitive skills tests the claim.",
                    "whyPlausible": "The colleague speaks about cognitive skills, and writing is the other skill of the study.",
                    "whyIncorrect": "It does not look at computer science achievement at all.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "The factor that you doubt is the one to keep equal.",
                    "whyPlausible": "It uses the same two factors as the correct comparison.",
                    "whyIncorrect": "It shows what cognitive skills add, and not what computer science achievement adds.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "A comparison starts from students with equal results.",
                    "whyPlausible": "The result is what the study wants to explain.",
                    "whyIncorrect": "It does not look at computer science achievement or cognitive skills.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "case": "numbers-without-deciding-fact",
        "set": 2,
        "origin": "written",
        "questionKey": "agBO0trbiIog",
        "version": "agBO0trbiIog",
        "setup": "In a trial, 64 builders made 128 small web apps with two AI tools. Each builder had 90 minutes and wrote 20 prompts on average. Tool A has 45 templates and costs 20 dollars a month. Tool B has 30 templates and costs 25 dollars a month. Your team has five builders and two weeks for one small web app.",
        "question": "With which tool did more of the apps in the trial work?",
        "a": "Tool A, by a large margin",
        "b": "Tool A, by a small margin",
        "c": "Tool B, by a large margin",
        "e": "Tool B, by a small margin",
        "mmr": 100,
        "tags": [
            "Whole-App Generation"
        ]
    },
    {
        "case": "panel-repair",
        "set": 1,
        "origin": "variant",
        "variantOf": "panel-ambiguity",
        "id": "N6Iyq4kcn5ON-2",
        "questionKey": "N6Iyq4kcn5ON-2",
        "version": "N6Iyq4kcn5ON",
        "setup": "An AI model writes analysis scripts, and experienced data analysts check them in a review tool. The tool shows the request, the script and the final numbers. The analysts read such scripts easily. But they often leave the tool and run the script again, because they want to see how many rows each filter and join keeps. You can add one panel.",
        "question": "Which panel fits the checks that these analysts most likely do outside the tool?",
        "a": "A written explanation of each step in the script",
        "b": "A second script for the request from another model",
        "c": "The tables that the script makes between its steps",
        "e": "The results of unit tests for the script functions",
        "mmr": 400,
        "tags": [
            "Checking Unread Code",
            "Intermediate Tables"
        ]
    },
    {
        "case": "incidental-numbers-repair",
        "set": 2,
        "origin": "variant",
        "variantOf": "incidental-numbers",
        "id": "Hi41tXcqV8Dg-2",
        "questionKey": "Hi41tXcqV8Dg-2",
        "version": "Hi41tXcqV8Dg",
        "setup": "An AI model built your web app, and the app passes its 45 tests. It saves each customer order in a file next to its code. The hosting service deletes all files of the app at each restart and installs the code again.",
        "question": "What do you change before customers use the app?",
        "a": "Save the orders in a database file next to the code",
        "b": "Copy the order files each hour to a backup folder in the app",
        "c": "Save the orders in a database on a different server",
        "e": "Save each order in two files next to the code",
        "mmr": 100,
        "tags": [
            "Prototype to Production"
        ]
    }
];

export default transferQuestions;
