// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: security

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "Did the warning describe that vulnerability?": [
        {
            "area": "security",
            "claimId": "security-38",
            "claim": "Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains",
            "grade": "moderate",
            "boundary": "76 percent irrelevance measured in C and C++ vulnerability-contributing commits, and 22 percent of those commits carry no warning at all",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study of Static Analysis Tools for Secure Code Review",
                    "url": "https://consensus.app/papers/details/3d2ace70aa3d507eb2c93d78e4904842/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does the method matter for that goal?": [
        {
            "area": "security",
            "claimId": "security-24",
            "claim": "Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes",
            "grade": "moderate",
            "boundary": "One study with three delivery methods, measured at knowledge, attitude and behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Assessment of the Impact of Information Security Awareness Training Methods on Knowledge, Attitude, and Behavior",
                    "url": "https://consensus.app/papers/details/a4a9d32a8f545c3d86d51a989067b914/?utm_source=claude_desktop",
                    "authors": "Bader Alkhazi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How common is a suppression that matches nothing?": [
        {
            "area": "security",
            "claimId": "security-104",
            "claim": "Suppressions of static analysis warnings grow continuously over a project's life, about half of them affect no warning at all, and some unintentionally hide future warnings",
            "grade": "moderate",
            "boundary": "46 Python projects plus projects in two other languages, four analysers",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "An Empirical Study of Suppressed Static Analysis Warnings",
                    "url": "https://consensus.app/papers/details/1a279072835c5ce585e9e54e0e266d2f/?utm_source=claude_desktop",
                    "authors": "Huimin Hu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How common is that pattern?": [
        {
            "area": "security",
            "claimId": "security-82",
            "claim": "Security practitioners report that remediation, not discovery, is where organisations struggle, and that discovery is hindered by trust, communication, funding and staffing",
            "grade": "moderate",
            "boundary": "53 interviews with practitioners in discovery or management roles",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "\"You've Got Your Nice List of Bugs, Now What?\" Vulnerability Discovery and Management Processes in the Wild",
                    "url": "https://consensus.app/papers/details/4411a60b9f7a579ea87c151428dfb951/?utm_source=claude_desktop",
                    "authors": "Noura Alomar et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-81",
            "claim": "A bug bounty programme can replace an internal security team",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How common was that reply?": [
        {
            "area": "security",
            "claimId": "security-126",
            "claim": "About 85 percent of cryptographic API uses in open-source Java projects were misuses, not every misuse is severe, documentation rarely carries security caveats, and misuses often originate in third-party code",
            "grade": "moderate",
            "boundary": "Hundreds of Java projects with maintainer feedback",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Java Cryptography Uses in the Wild",
                    "url": "https://consensus.app/papers/details/3b638727c4ad5034a967b2aeb845f032/?utm_source=claude_desktop",
                    "authors": "Mohammadreza Hazhirpasand et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How common was that stance?": [
        {
            "area": "security",
            "claimId": "security-71",
            "claim": "Developers who copied insecure forum snippets mostly admit they lack the knowledge to validate them, some trust their own skills to do so, and some hold that security is not their responsibility",
            "grade": "moderate",
            "boundary": "133 surveyed and 15 interviewed repository authors of cloned Stack Overflow snippets",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "A Qualitative Investigation of Insecure Code Propagation from Online Forums",
                    "url": "https://consensus.app/papers/details/f04dfad18f0a5a909d9dfab3b989a2aa/?utm_source=claude_desktop",
                    "authors": "Wei Bai et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-72",
            "claim": "A developer who pastes code from a forum checks it for security before committing it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How commonly is that supported?": [
        {
            "area": "security",
            "claimId": "security-108",
            "claim": "More than half of 46 static analysis tools give poor warning messages and about three quarters offer hardly any fix support",
            "grade": "moderate",
            "boundary": "Mainly non-proprietary tools scored on 36 usability criteria",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How did behaviour change compare?": [
        {
            "area": "security",
            "claimId": "security-19",
            "claim": "Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis",
            "grade": "strong",
            "boundary": "Same meta-analysis; behaviour measured mostly by phishing-click proxies, so the null is about that measure",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did clicks move with lure difficulty?": [
        {
            "area": "security",
            "claimId": "security-95",
            "claim": "Lure difficulty on the NIST Phish Scale predicts click rates, from about 7 percent for easy lures to 15 percent for hard ones",
            "grade": "moderate",
            "boundary": "12,511 employees at one firm",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did compromise risk change with MFA?": [
        {
            "area": "security",
            "claimId": "security-109",
            "claim": "Accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, MFA cut the risk of compromise by about 99 percent even where credentials had leaked, and an authenticator app outperformed SMS codes while both far outperformed no second factor",
            "grade": "moderate",
            "boundary": "A commercial identity provider's own population of accounts showing suspicious activity, reported by its staff in a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "How effective is multifactor authentication at deterring cyberattacks?",
                    "url": "https://consensus.app/papers/details/e3ba97203a0c5807bb9a8c860429edf0/?utm_source=claude_desktop",
                    "authors": "Lucas Augusto Meyer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did delayed training compare?": [
        {
            "area": "security",
            "claimId": "security-87",
            "claim": "What effect embedded phishing training has comes from the periodic reminder of the threat and not from its content, which employees rarely consume, and rewards do not improve secure behaviour",
            "grade": "moderate",
            "boundary": "One partner company, mixed methods; delaying the training was as effective as immediate delivery",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Content, Nudges and Incentives: A Study on the Effectiveness and Perception of Embedded Phishing Training",
                    "url": "https://consensus.app/papers/details/602a82ebb81e5d7294a5020cbd10d8ad/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did maintainers mostly respond?": [
        {
            "area": "security",
            "claimId": "security-134",
            "claim": "No cryptographic-misuse detector was universally better than the others on three benchmarks, and developers rejected 30 of the 39 vulnerability reports they answered over doubts about tool capability, fix correctness and exploitability",
            "grade": "moderate",
            "boundary": "Six tools, three benchmarks and 200 Apache projects",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Automatic Detection of Java Cryptographic API Misuses: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/9ac5eaa0e66158488f83e5978502121e/?utm_source=claude_desktop",
                    "authors": "Y. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did mass attackers actually behave?": [
        {
            "area": "security",
            "claimId": "security-136",
            "claim": "Mass attackers exploit about one vulnerability per software version, prefer vulnerabilities of low attack complexity and are slow to weaponise new ones, because exploit development has large fixed costs",
            "grade": "moderate",
            "boundary": "Two million attack signatures; mass attacks, not targeted ones",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "The Work‐Averse Cyberattacker Model: Theory and Evidence from Two Million Attack Signatures",
                    "url": "https://consensus.app/papers/details/27f012c01a5b554ab5f478639367c232/?utm_source=claude_desktop",
                    "authors": "Luca Allodi et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-137",
            "claim": "An attacker will eventually exploit every vulnerability present in a system",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did measured reuse respond?": [
        {
            "area": "security",
            "claimId": "security-31",
            "claim": "Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength",
            "grade": "moderate",
            "boundary": "A 154-participant in-situ study; password manager users were few, so the null on manager use is weak",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Let's Go in for a Closer Look: Observing Passwords in Their Natural Habitat",
                    "url": "https://consensus.app/papers/details/a70f8c73c2c851529472c75950d8d7f8/?utm_source=claude_desktop",
                    "authors": "Sarah Pearman et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did MFA change compromise among leaked accounts?": [
        {
            "area": "security",
            "claimId": "security-109",
            "claim": "Accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, MFA cut the risk of compromise by about 99 percent even where credentials had leaked, and an authenticator app outperformed SMS codes while both far outperformed no second factor",
            "grade": "moderate",
            "boundary": "A commercial identity provider's own population of accounts showing suspicious activity, reported by its staff in a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "How effective is multifactor authentication at deterring cyberattacks?",
                    "url": "https://consensus.app/papers/details/e3ba97203a0c5807bb9a8c860429edf0/?utm_source=claude_desktop",
                    "authors": "Lucas Augusto Meyer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did most participants behave across emails?": [
        {
            "area": "security",
            "claimId": "security-89",
            "claim": "Many employees click every simulated phishing link or none regardless of training, message framing had no effect on later clicks, and the training material went unread",
            "grade": "moderate",
            "boundary": "Three trials in one organisation in 2013",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Going Spear Phishing: Exploring Embedded Training and Awareness",
                    "url": "https://consensus.app/papers/details/489899bdb2e659f28a0af02f97f0690f/?utm_source=claude_desktop",
                    "authors": "Deanna D. Caputo et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How did observed reuse compare?": [
        {
            "area": "security",
            "claimId": "security-31",
            "claim": "Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength",
            "grade": "moderate",
            "boundary": "A 154-participant in-situ study; password manager users were few, so the null on manager use is weak",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Let's Go in for a Closer Look: Observing Passwords in Their Natural Habitat",
                    "url": "https://consensus.app/papers/details/a70f8c73c2c851529472c75950d8d7f8/?utm_source=claude_desktop",
                    "authors": "Sarah Pearman et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did payouts relate to valid reports?": [
        {
            "area": "security",
            "claimId": "security-79",
            "claim": "Researchers' supply of bounty reports is nearly inelastic to reward size, a company's revenue and brand do not significantly change its count of valid reports, and programmes receive fewer valid reports as they age",
            "grade": "moderate",
            "boundary": "Proprietary HackerOne data with instrumental variables",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Hacking for good: Leveraging HackerOne data to develop an economic model of Bug Bounties",
                    "url": "https://consensus.app/papers/details/6d7282bb1d3b5c5b86d7004a7451a73e/?utm_source=claude_desktop",
                    "authors": "K. Sridhar et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-80",
            "claim": "Raising the bounty is what brings in more valid vulnerability reports",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did per-category recall look?": [
        {
            "area": "security",
            "claimId": "security-35",
            "claim": "Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50%",
            "grade": "moderate",
            "boundary": "Tools compared on one benchmark; commercial and open tools of the mid-2010s and 2020s, not one vendor",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How did perceived impact compare with use?": [
        {
            "area": "security",
            "claimId": "security-02",
            "claim": "The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about",
            "grade": "moderate",
            "boundary": "Same survey; a gap between use and perceived impact, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did Python projects compare?": [
        {
            "area": "security",
            "claimId": "security-125",
            "claim": "About 52 percent of 895 popular Python projects misuse a cryptographic API, well below the rates measured in Java and C, and the design of the Python libraries is credited for the difference",
            "grade": "moderate",
            "boundary": "Static analysis of GitHub projects in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Python Crypto Misuses in the Wild",
                    "url": "https://consensus.app/papers/details/99e244615b8b5125bd81f786a615eb73/?utm_source=claude_desktop",
                    "authors": "A. Wickert et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did real-code detection compare?": [
        {
            "area": "security",
            "claimId": "security-34",
            "claim": "Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code",
            "grade": "strong",
            "boundary": "C and Java benchmarks against real CVE-bearing code; the miss rate depends on the vulnerability class",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did such projects see formal methods?": [
        {
            "area": "security",
            "claimId": "security-127",
            "claim": "Almost all open-source developers model threats ad hoc, and structured threat modelling methods are seen as costly with limited benefit for volunteer, decentralised projects",
            "grade": "moderate",
            "boundary": "25 interviews with open-source developers",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "\"Threat modeling is very formal, it's very technical, and also very hard to do correctly\": Investigating Threat Modeling Practices in Open-Source Software Projects",
                    "url": "https://consensus.app/papers/details/d4ee1c1a5866506282b0e4b540a58ecf/?utm_source=claude_desktop",
                    "authors": "Harjot Kaur et al.",
                    "year": null
                }
            ]
        }
    ],
    "How did that label change acceptance?": [
        {
            "area": "security",
            "claimId": "security-131",
            "claim": "Reviewers reject wrong candidate security patches more easily than they recognise correct ones, and adopt a patch more often when told it came from a security-specialised tool, whether or not it is correct",
            "grade": "moderate",
            "boundary": "72 master's students and a limited set of repair tools",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "On the acceptance by code reviewers of candidate security patches suggested by Automated Program Repair tools",
                    "url": "https://consensus.app/papers/details/dcb7d628a4fb5b84899de318de4fecf4/?utm_source=claude_desktop",
                    "authors": "Aurora Papotti et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-132",
            "claim": "A security patch proposed by a security-specialised tool deserves more trust than one from a generic tool",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did the clickers differ?": [
        {
            "area": "security",
            "claimId": "security-98",
            "claim": "Employees who clicked a simulated phish reported higher stress and lower phishing self-efficacy than those who reported it, while both groups rated the campaign positive and effective",
            "grade": "moderate",
            "boundary": "408 employees and 21 interviews at one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Simulated Stress: A Case Study of the Effects of a Simulated Phishing Campaign on Employees' Perception, Stress and Self-Efficacy",
                    "url": "https://consensus.app/papers/details/c23aebe266ff53809221cdc25d8274e1/?utm_source=claude_desktop",
                    "authors": "Markus Schöps et al.",
                    "year": null
                }
            ]
        }
    ],
    "How did the two answers compare?": [
        {
            "area": "security",
            "claimId": "security-02",
            "claim": "The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about",
            "grade": "moderate",
            "boundary": "Same survey; a gap between use and perceived impact, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did the two interventions compare?": [
        {
            "area": "security",
            "claimId": "security-93",
            "claim": "Informing employees and giving them simulated phishing experience each substantially cut the share who gave away a password, and combining the two added nothing",
            "grade": "moderate",
            "boundary": "Over 10,000 employees of one Dutch ministry",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Informing, simulating experience, or both: A field experiment on phishing risks",
                    "url": "https://consensus.app/papers/details/f4f8a1b2e61159f18cdae4b4de1240dc/?utm_source=claude_desktop",
                    "authors": "A. Baillon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How did the two ratings relate?": [
        {
            "area": "security",
            "claimId": "security-15",
            "claim": "Developers' perceived frequency of a vulnerability class is not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes",
            "grade": "moderate",
            "boundary": "Same study; perceived frequency and perceived impact are both developer ratings",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their accuracy compare with novices?": [
        {
            "area": "security",
            "claimId": "security-129",
            "claim": "Average developers do not correctly identify a static analysis security warning, only developers with specific experience beat chance, and tool experience doubled correct answers while security plus tool experience nearly tripled them",
            "grade": "moderate",
            "boundary": "One industry experiment in 2009 with real vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Static Code Analysis to Detect Software Security Vulnerabilities - Does Experience Matter?",
                    "url": "https://consensus.app/papers/details/d2016f9cefe2558193de3688f240f9bf/?utm_source=claude_desktop",
                    "authors": "D. Baca et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-130",
            "claim": "An experienced developer can tell a real security warning from a false one",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did their users' security compare?": [
        {
            "area": "security",
            "claimId": "security-116",
            "claim": "Many users of two major consumer account providers would lose access to their account on losing a single authentication device, and account security differs significantly between the two providers",
            "grade": "moderate",
            "boundary": "A study of real users' MFA and recovery settings on Google and Apple accounts",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Evaluating the Influence of Multi-Factor Authentication and Recovery Settings on the Security and Accessibility of User Accounts",
                    "url": "https://consensus.app/papers/details/f7320263cac45761ad718dff8d2d5d81/?utm_source=claude_desktop",
                    "authors": "Andre Büttner et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-117",
            "claim": "Once multi-factor authentication is switched on, account recovery needs no further care",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did they compare with everyone else?": [
        {
            "area": "security",
            "claimId": "security-91",
            "claim": "A mandatory training programme for employees who had clicked at least five simulations did not meaningfully reduce their click rates, which stayed above the rest of the workforce",
            "grade": "moderate",
            "boundary": "One US healthcare system over 20 campaigns",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Evaluation of a mandatory phishing training program for high-risk employees at a US healthcare system",
                    "url": "https://consensus.app/papers/details/9265d7f410215e739ced71eef5140f32/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-92",
            "claim": "Mandatory retraining brings repeat clickers down to the rest of the workforce",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did they describe their choice?": [
        {
            "area": "security",
            "claimId": "security-68",
            "claim": "Developers show high trust in AI-generated code, and 32 percent of those warned that an AI suggestion was insecure still accepted a weak password-hashing implementation and called it secure",
            "grade": "moderate",
            "boundary": "76 freelance developers, one password-storage task, a 2025 assistant",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Exploring the Impact of Intervention Methods on Developers’ Security Behavior in a Manipulated ChatGPT Study",
                    "url": "https://consensus.app/papers/details/01bc7fafc52453bf8192683e9b777021/?utm_source=claude_desktop",
                    "authors": "Raphael Serafini et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-69",
            "claim": "A developer who is told that an AI suggestion is insecure rejects it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did users rate the methods?": [
        {
            "area": "security",
            "claimId": "security-113",
            "claim": "Users rated five common two-factor methods highly usable over two weeks of daily logins and found setup mostly easy, with a hardware token and a one-time-password app the exceptions",
            "grade": "moderate",
            "boundary": "72 participants on a simulated banking site plus a 30-participant setup study",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "A Usability Study of Five Two-Factor Authentication Methods",
                    "url": "https://consensus.app/papers/details/cc03fdb7926c53a982709dfc742e636d/?utm_source=claude_desktop",
                    "authors": "Ken Reese et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-114",
            "claim": "People who try two-factor authentication find it too cumbersome for daily use",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How do almost all of them do it?": [
        {
            "area": "security",
            "claimId": "security-127",
            "claim": "Almost all open-source developers model threats ad hoc, and structured threat modelling methods are seen as costly with limited benefit for volunteer, decentralised projects",
            "grade": "moderate",
            "boundary": "25 interviews with open-source developers",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "\"Threat modeling is very formal, it's very technical, and also very hard to do correctly\": Investigating Threat Modeling Practices in Open-Source Software Projects",
                    "url": "https://consensus.app/papers/details/d4ee1c1a5866506282b0e4b540a58ecf/?utm_source=claude_desktop",
                    "authors": "Harjot Kaur et al.",
                    "year": null
                }
            ]
        }
    ],
    "How do developers actually prioritise warnings?": [
        {
            "area": "security",
            "claimId": "security-100",
            "claim": "Most developers attend to different warning categories depending on the development context, and while two thirds of open-source projects document how to use a static analyser only about a third enforce it for new contributions",
            "grade": "moderate",
            "boundary": "176 projects and 56 developers",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do external and internal findings compare?": [
        {
            "area": "security",
            "claimId": "security-77",
            "claim": "Vulnerabilities found by external bug hunters differ significantly from those found by internal teams and from those exploited by attackers, so a bounty complements internal effort rather than replacing it",
            "grade": "moderate",
            "boundary": "Chromium and Firefox reward programmes",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "The Benefits of Vulnerability Discovery and Bug Bounty Programs: Case Studies of Chromium and Firefox",
                    "url": "https://consensus.app/papers/details/8d385b0776e95f51bbe93b52b93561f0/?utm_source=claude_desktop",
                    "authors": "Soodeh Atefi et al.",
                    "year": 2023
                },
                {
                    "n": 73,
                    "title": "On the Benefits of Bug Bounty Programs: A Study of Chromium Vulnerabilities",
                    "url": "https://consensus.app/papers/details/33ef3868136a5e5090e4ceb610cd2045/?utm_source=claude_desktop",
                    "authors": "Amutheezan Sivagnanam et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-81",
            "claim": "A bug bounty programme can replace an internal security team",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How do SMS codes compare with an app?": [
        {
            "area": "security",
            "claimId": "security-109",
            "claim": "Accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, MFA cut the risk of compromise by about 99 percent even where credentials had leaked, and an authenticator app outperformed SMS codes while both far outperformed no second factor",
            "grade": "moderate",
            "boundary": "A commercial identity provider's own population of accounts showing suspicious activity, reported by its staff in a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "How effective is multifactor authentication at deterring cyberattacks?",
                    "url": "https://consensus.app/papers/details/e3ba97203a0c5807bb9a8c860429edf0/?utm_source=claude_desktop",
                    "authors": "Lucas Augusto Meyer et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-110",
            "claim": "SMS one-time codes protect an account about as well as an authenticator app does",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How does that compare with observed practice?": [
        {
            "area": "security",
            "claimId": "security-102",
            "claim": "Between 27 and 50 percent of alerts from a commercial analyser were actionable across five long-running projects, the fixes were two to seven lines, and developers still took a median of 96 days to fix them",
            "grade": "moderate",
            "boundary": "Linux, Firefox, Samba, Kodi and Ovirt-engine after five or more years of Coverity use",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Do Developers Act on Static Analysis Alerts? An Empirical Study of Coverity Usage",
                    "url": "https://consensus.app/papers/details/618f61c98d3756238f33bcee5c19a486/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-103",
            "claim": "An actionable static analysis alert gets fixed promptly once it is raised",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How does threat modelling adoption compare?": [
        {
            "area": "security",
            "claimId": "security-13",
            "claim": "Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review",
            "grade": "moderate",
            "boundary": "Survey and multivocal review; adoption is self-reported and informal threat modelling would not count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How efficiently was the next password derived?": [
        {
            "area": "security",
            "claimId": "security-25",
            "claim": "Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement",
            "grade": "strong",
            "boundary": "Measured on real expired-password histories at one university and confirmed analytically; assumes the attacker holds the old password",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The security of modern password expiration: an algorithmic framework and empirical analysis",
                    "url": "https://consensus.app/papers/details/922c2bacd15c50a4a2e3036476afaf32/?utm_source=claude_desktop",
                    "authors": "Yinqian Zhang et al.",
                    "year": 2010
                },
                {
                    "n": 42,
                    "title": "Quantifying the security advantage of password expiration policies",
                    "url": "https://consensus.app/papers/details/e7c7af3f68d959d1a083a9d5783fd695/?utm_source=claude_desktop",
                    "authors": "Sonia Chiasson et al.",
                    "year": 2015
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How large was that core?": [
        {
            "area": "security",
            "claimId": "security-97",
            "claim": "About two thirds of users never fall for a credential phish across twelve weeks of simulations, so training aimed at individuals outperforms training aimed at groups",
            "grade": "moderate",
            "boundary": "31,000 participants and 144 simulated attacks",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Avoiding the Hook: Influential Factors of Phishing Awareness Training on Click-Rates and a Data-Driven Approach to Predict Email Difficulty Perception",
                    "url": "https://consensus.app/papers/details/56c2992696f4503c9b8b3385e8ca3726/?utm_source=claude_desktop",
                    "authors": "Thomas Sutter et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How large was the failure-rate gap?": [
        {
            "area": "security",
            "claimId": "security-84",
            "claim": "Recently completing annual cybersecurity awareness training has no significant relationship with failing a phishing simulation, and embedded phishing training changes failure rates by a negligible absolute amount",
            "grade": "strong",
            "boundary": "An 8-month randomised experiment over 19,500 healthcare employees, reproduced at a 12,511-employee financial firm and consistent with a 15-month study of 14,000; all measure simulated phishing, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Understanding the Efficacy of Phishing Training in Practice",
                    "url": "https://consensus.app/papers/details/d5c189f5c7c6587292aa5d336e8f5574/?utm_source=claude_desktop",
                    "authors": "Grant Ho et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-85",
            "claim": "Employees who completed this year's awareness training click fewer phishing emails",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How large were such fixes typically?": [
        {
            "area": "security",
            "claimId": "security-102",
            "claim": "Between 27 and 50 percent of alerts from a commercial analyser were actionable across five long-running projects, the fixes were two to seven lines, and developers still took a median of 96 days to fix them",
            "grade": "moderate",
            "boundary": "Linux, Firefox, Samba, Kodi and Ovirt-engine after five or more years of Coverity use",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Do Developers Act on Static Analysis Alerts? An Empirical Study of Coverity Usage",
                    "url": "https://consensus.app/papers/details/618f61c98d3756238f33bcee5c19a486/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-103",
            "claim": "An actionable static analysis alert gets fixed promptly once it is raised",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How long did resolved cases take?": [
        {
            "area": "security",
            "claimId": "security-60",
            "claim": "Most dependency vulnerabilities persist for a whole year of observation, the resolved ones take three to five months, and project activity, popularity and developer experience do not predict better handling",
            "grade": "moderate",
            "boundary": "450 Java, Python and Ruby projects over 2017 to 2018",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Out of sight, out of mind? How vulnerable dependencies affect open-source projects",
                    "url": "https://consensus.app/papers/details/3dfda4a83ba65a2b92301127a454f9c0/?utm_source=claude_desktop",
                    "authors": "Gede Artha Azriadi Prana et al.",
                    "year": 2021
                },
                {
                    "n": 62,
                    "title": "Insights into Vulnerability Trends in Maven Artifacts: Recurrence, Popularity, and User Behavior",
                    "url": "https://consensus.app/papers/details/87409c529c2b540282c32cd870f18c42/?utm_source=claude_desktop",
                    "authors": "Courtney Bodily et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How long do such fixes typically take?": [
        {
            "area": "security",
            "claimId": "security-102",
            "claim": "Between 27 and 50 percent of alerts from a commercial analyser were actionable across five long-running projects, the fixes were two to seven lines, and developers still took a median of 96 days to fix them",
            "grade": "moderate",
            "boundary": "Linux, Firefox, Samba, Kodi and Ovirt-engine after five or more years of Coverity use",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Do Developers Act on Static Analysis Alerts? An Empirical Study of Coverity Usage",
                    "url": "https://consensus.app/papers/details/618f61c98d3756238f33bcee5c19a486/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-103",
            "claim": "An actionable static analysis alert gets fixed promptly once it is raised",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How long does one alarm take?": [
        {
            "area": "security",
            "claimId": "security-37",
            "claim": "False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost",
            "grade": "moderate",
            "boundary": "Industrial settings, mostly C and Java; per-alarm cost measured as inspection time",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xueying Du et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "Mitigating False Positive Static Analysis Warnings: Progress, Challenges, and Opportunities",
                    "url": "https://consensus.app/papers/details/1255de1af4575f33a42c1789e476740a/?utm_source=claude_desktop",
                    "authors": "Zhaoqiang Guo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many accepted it anyway?": [
        {
            "area": "security",
            "claimId": "security-68",
            "claim": "Developers show high trust in AI-generated code, and 32 percent of those warned that an AI suggestion was insecure still accepted a weak password-hashing implementation and called it secure",
            "grade": "moderate",
            "boundary": "76 freelance developers, one password-storage task, a 2025 assistant",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Exploring the Impact of Intervention Methods on Developers’ Security Behavior in a Manipulated ChatGPT Study",
                    "url": "https://consensus.app/papers/details/01bc7fafc52453bf8192683e9b777021/?utm_source=claude_desktop",
                    "authors": "Raphael Serafini et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-69",
            "claim": "A developer who is told that an AI suggestion is insecure rejects it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many apps misuse cryptographic APIs?": [
        {
            "area": "security",
            "claimId": "security-119",
            "claim": "The large majority of applications that use a cryptographic API misuse it at least once: 88 percent of 11,748 Android apps in 2013, 95 percent of 10,000 apps and 63 percent of 204,788 Maven artefacts in 2018, and 88 percent of 936 Java applications in 2022",
            "grade": "strong",
            "boundary": "Java and Android; about one misuse in four of the most-flagged hashing class is a non-security context, and about half of misuses are high severity",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "An empirical study of cryptographic misuse in android applications",
                    "url": "https://consensus.app/papers/details/99c3caf389c459e7aa2aceabccbfa042/?utm_source=claude_desktop",
                    "authors": "Manuel Egele et al.",
                    "year": 2013
                },
                {
                    "n": 107,
                    "title": "CrySL: An Extensible Approach to Validating the Correct Usage of Cryptographic APIs",
                    "url": "https://consensus.app/papers/details/cfcd7eaa730456c48c883e5e86ce7539/?utm_source=claude_desktop",
                    "authors": "Stefan Krüger et al.",
                    "year": 2018
                },
                {
                    "n": 108,
                    "title": "To Fix or Not to Fix: A Critical Study of Crypto-misuses in the Wild",
                    "url": "https://consensus.app/papers/details/bf796243c02655a6acde6232b2d020e8/?utm_source=claude_desktop",
                    "authors": "A. Wickert et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many clicked at least twice?": [
        {
            "area": "security",
            "claimId": "security-91",
            "claim": "A mandatory training programme for employees who had clicked at least five simulations did not meaningfully reduce their click rates, which stayed above the rest of the workforce",
            "grade": "moderate",
            "boundary": "One US healthcare system over 20 campaigns",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Evaluation of a mandatory phishing training program for high-risk employees at a US healthcare system",
                    "url": "https://consensus.app/papers/details/9265d7f410215e739ced71eef5140f32/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-92",
            "claim": "Mandatory retraining brings repeat clickers down to the rest of the workforce",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many companies still required it?": [
        {
            "area": "security",
            "claimId": "security-33",
            "claim": "Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn",
            "grade": "moderate",
            "boundary": "German companies surveyed in 2023 against national guidance withdrawn in 2020; other countries unmeasured",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Evolution of Password Expiry in Companies: Measuring the Adoption of Recommendations by the German Federal Office for Information Security",
                    "url": "https://consensus.app/papers/details/dd45e9034fd752ed92a3e2dd9e392a34/?utm_source=claude_desktop",
                    "authors": "Eva Gerlitz et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many developers then fixed insecure code?": [
        {
            "area": "security",
            "claimId": "security-124",
            "claim": "Security advice integrated into the API or the IDE, with fix suggestions, significantly improved code security: 73 percent of participants who saw it fixed their insecure code, and an IDE plugin both raised security and sped up cryptographic tasks",
            "grade": "moderate",
            "boundary": "Controlled experiments with 53 and 24 developers",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Developers Deserve Security Warnings, Too: On the Effect of Integrated Security Advice on Cryptographic API Misuse",
                    "url": "https://consensus.app/papers/details/e2cd777307d35f39bbe95ebd3e8cf902/?utm_source=claude_desktop",
                    "authors": "P. Gorski et al.",
                    "year": null
                },
                {
                    "n": 112,
                    "title": "Securing Your Crypto-API Usage Through Tool Support - A Usability Study",
                    "url": "https://consensus.app/papers/details/d435fb4cfba3505fa858567e60e835b7/?utm_source=claude_desktop",
                    "authors": "Stefan Krüger et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many enforce the analyser on contributions?": [
        {
            "area": "security",
            "claimId": "security-100",
            "claim": "Most developers attend to different warning categories depending on the development context, and while two thirds of open-source projects document how to use a static analyser only about a third enforce it for new contributions",
            "grade": "moderate",
            "boundary": "176 projects and 56 developers",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many evaluated real users?": [
        {
            "area": "security",
            "claimId": "security-111",
            "claim": "Of 623 papers on multi-factor authentication only about 9 percent evaluated users, and the user studies found low adoption unavoidable and avoidance pervasive where use was mandatory",
            "grade": "moderate",
            "boundary": "A systematic review to 2019 with 57 user-focused studies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Evaluating User Perception of Multi-Factor Authentication: A Systematic Review",
                    "url": "https://consensus.app/papers/details/f96bf83165e7575daacdcad0008183f1/?utm_source=claude_desktop",
                    "authors": "Sanchari Das et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many found all seven?": [
        {
            "area": "security",
            "claimId": "security-44",
            "claim": "No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review",
            "grade": "moderate",
            "boundary": "Controlled experiment with 30 developers on one web application; accuracy measured against seeded vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "An Empirical Study on the Effectiveness of Security Code Review",
                    "url": "https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop",
                    "authors": "A. Edmundson et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How many gave poor warning messages?": [
        {
            "area": "security",
            "claimId": "security-99",
            "claim": "Developers agree that static analysis is beneficial and still underuse it, and the barriers they name are false positives and the way warnings are presented",
            "grade": "strong",
            "boundary": "20 interviews, then 56 surveys with 11 expert interviews, and a usability audit of 46 tools converge; mostly quality-oriented analysers",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Why don't software developers use static analysis tools to find bugs?",
                    "url": "https://consensus.app/papers/details/95a4b21acfc9566cb6f78bb24f9c6b62/?utm_source=claude_desktop",
                    "authors": "Brittany Johnson et al.",
                    "year": 2013
                },
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                },
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many misuses were high severity?": [
        {
            "area": "security",
            "claimId": "security-119",
            "claim": "The large majority of applications that use a cryptographic API misuse it at least once: 88 percent of 11,748 Android apps in 2013, 95 percent of 10,000 apps and 63 percent of 204,788 Maven artefacts in 2018, and 88 percent of 936 Java applications in 2022",
            "grade": "strong",
            "boundary": "Java and Android; about one misuse in four of the most-flagged hashing class is a non-security context, and about half of misuses are high severity",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "An empirical study of cryptographic misuse in android applications",
                    "url": "https://consensus.app/papers/details/99c3caf389c459e7aa2aceabccbfa042/?utm_source=claude_desktop",
                    "authors": "Manuel Egele et al.",
                    "year": 2013
                },
                {
                    "n": 107,
                    "title": "CrySL: An Extensible Approach to Validating the Correct Usage of Cryptographic APIs",
                    "url": "https://consensus.app/papers/details/cfcd7eaa730456c48c883e5e86ce7539/?utm_source=claude_desktop",
                    "authors": "Stefan Krüger et al.",
                    "year": 2018
                },
                {
                    "n": 108,
                    "title": "To Fix or Not to Fix: A Critical Study of Crypto-misuses in the Wild",
                    "url": "https://consensus.app/papers/details/bf796243c02655a6acde6232b2d020e8/?utm_source=claude_desktop",
                    "authors": "A. Wickert et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many of 46 tools could help?": [
        {
            "area": "security",
            "claimId": "security-108",
            "claim": "More than half of 46 static analysis tools give poor warning messages and about three quarters offer hardly any fix support",
            "grade": "moderate",
            "boundary": "Mainly non-proprietary tools scored on 36 usability criteria",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many offer real fix support?": [
        {
            "area": "security",
            "claimId": "security-108",
            "claim": "More than half of 46 static analysis tools give poor warning messages and about three quarters offer hardly any fix support",
            "grade": "moderate",
            "boundary": "Mainly non-proprietary tools scored on 36 usability criteria",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many offered any second factor?": [
        {
            "area": "security",
            "claimId": "security-115",
            "claim": "Only 42 percent of 208 popular account-creating sites offered any multi-factor authentication and 22 percent blocked an obvious hijacking attempt, while signing in through a single-sign-on provider that offers them would raise those to 80 and 73 percent",
            "grade": "moderate",
            "boundary": "Tranco top-5,000 sites in 2023; the SSO gain comes with a tracking trade-off",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "A Study of Multi-Factor and Risk-Based Authentication Availability",
                    "url": "https://consensus.app/papers/details/03c3fa3bdecd55d2ab57f3db0de02ab7/?utm_source=claude_desktop",
                    "authors": "Anthony Gavazzi et al.",
                    "year": null
                }
            ]
        }
    ],
    "How many raised issues were fixed?": [
        {
            "area": "security",
            "claimId": "security-59",
            "claim": "Code review catches security issues that need project knowledge, such as race conditions, access control and regular-expression denial of service, and about 55 percent of raised issues are fixed",
            "grade": "moderate",
            "boundary": "171 npm pull requests with a raised security issue",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Empirical analysis of security-related code reviews in npm packages",
                    "url": "https://consensus.app/papers/details/b954b98491a85a1bbc7fca05fb7f427a/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many real vulnerabilities do scanners miss?": [
        {
            "area": "security",
            "claimId": "security-34",
            "claim": "Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code",
            "grade": "strong",
            "boundary": "C and Java benchmarks against real CVE-bearing code; the miss rate depends on the vulnerability class",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many sites blocked the attempt?": [
        {
            "area": "security",
            "claimId": "security-115",
            "claim": "Only 42 percent of 208 popular account-creating sites offered any multi-factor authentication and 22 percent blocked an obvious hijacking attempt, while signing in through a single-sign-on provider that offers them would raise those to 80 and 73 percent",
            "grade": "moderate",
            "boundary": "Tranco top-5,000 sites in 2023; the SSO gain comes with a tracking trade-off",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "A Study of Multi-Factor and Risk-Based Authentication Availability",
                    "url": "https://consensus.app/papers/details/03c3fa3bdecd55d2ab57f3db0de02ab7/?utm_source=claude_desktop",
                    "authors": "Anthony Gavazzi et al.",
                    "year": null
                }
            ]
        }
    ],
    "How many still required it?": [
        {
            "area": "security",
            "claimId": "security-33",
            "claim": "Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn",
            "grade": "moderate",
            "boundary": "German companies surveyed in 2023 against national guidance withdrawn in 2020; other countries unmeasured",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Evolution of Password Expiry in Companies: Measuring the Adoption of Recommendations by the German Federal Office for Information Security",
                    "url": "https://consensus.app/papers/details/dd45e9034fd752ed92a3e2dd9e392a34/?utm_source=claude_desktop",
                    "authors": "Eva Gerlitz et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many suppress nothing at all?": [
        {
            "area": "security",
            "claimId": "security-104",
            "claim": "Suppressions of static analysis warnings grow continuously over a project's life, about half of them affect no warning at all, and some unintentionally hide future warnings",
            "grade": "moderate",
            "boundary": "46 Python projects plus projects in two other languages, four analysers",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "An Empirical Study of Suppressed Static Analysis Warnings",
                    "url": "https://consensus.app/papers/details/1a279072835c5ce585e9e54e0e266d2f/?utm_source=claude_desktop",
                    "authors": "Huimin Hu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many test emails were clicked?": [
        {
            "area": "security",
            "claimId": "security-90",
            "claim": "Across six US healthcare institutions about one in seven simulated phishing emails was clicked, and repeated campaigns were associated with lower odds of a later click",
            "grade": "moderate",
            "boundary": "2.97 million emails from 2011 to 2018; an association in which campaigns and awareness efforts are confounded",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Assessment of Employee Susceptibility to Phishing Attacks at US Health Care Institutions",
                    "url": "https://consensus.app/papers/details/28279c39a2965a8aad6ce1ec84f2446a/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many vulnerabilities actually follow it?": [
        {
            "area": "security",
            "claimId": "security-61",
            "claim": "Over 80 percent of open-source practitioners support coordinated vulnerability disclosure, about 55 percent of vulnerabilities follow it, and 42 percent are discussed in public issues before disclosure",
            "grade": "moderate",
            "boundary": "8,073 open-source projects from 2017 to 2023 and a practitioner survey",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Study on Vulnerability Disclosure Management of Open Source Software Systems",
                    "url": "https://consensus.app/papers/details/936dee71543a5ced8e0138b6f86ead1e/?utm_source=claude_desktop",
                    "authors": "Shuhan Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many vulnerabilities followed coordinated disclosure?": [
        {
            "area": "security",
            "claimId": "security-61",
            "claim": "Over 80 percent of open-source practitioners support coordinated vulnerability disclosure, about 55 percent of vulnerabilities follow it, and 42 percent are discussed in public issues before disclosure",
            "grade": "moderate",
            "boundary": "8,073 open-source projects from 2017 to 2023 and a practitioner survey",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Study on Vulnerability Disclosure Management of Open Source Software Systems",
                    "url": "https://consensus.app/papers/details/936dee71543a5ced8e0138b6f86ead1e/?utm_source=claude_desktop",
                    "authors": "Shuhan Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many weakness categories did reviewers raise?": [
        {
            "area": "security",
            "claimId": "security-11",
            "claim": "Code reviewers do raise security concerns across the great majority of coding weakness categories, so review is a viable security control and not only a quality one",
            "grade": "moderate",
            "boundary": "Breadth over 40 weakness categories in OpenSSL and PHP; says which kinds reviewers can raise, not how often they do. Frequency is -45",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many were discussed publicly first anyway?": [
        {
            "area": "security",
            "claimId": "security-61",
            "claim": "Over 80 percent of open-source practitioners support coordinated vulnerability disclosure, about 55 percent of vulnerabilities follow it, and 42 percent are discussed in public issues before disclosure",
            "grade": "moderate",
            "boundary": "8,073 open-source projects from 2017 to 2023 and a practitioner survey",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "An Empirical Study on Vulnerability Disclosure Management of Open Source Software Systems",
                    "url": "https://consensus.app/papers/details/936dee71543a5ced8e0138b6f86ead1e/?utm_source=claude_desktop",
                    "authors": "Shuhan Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many were security-related?": [
        {
            "area": "security",
            "claimId": "security-45",
            "claim": "Security defects are not prevalently discussed in code review, so security coverage is thin even where reviewers are capable of it",
            "grade": "moderate",
            "boundary": "OpenStack and Qt; 614 of 20,995 keyword-matched comments were security-related, so prevalence is a share of comments while -11 counts categories. Both hold",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How much code needs inspecting for 99 percent?": [
        {
            "area": "security",
            "claimId": "security-133",
            "claim": "Directing inspection with an incremental learner found 95 percent of a browser's vulnerabilities after inspecting 20 percent of its files, and that effort still ran to thousands of files",
            "grade": "moderate",
            "boundary": "Firefox vulnerability data only",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Improving Vulnerability Inspection Efficiency Using Active Learning",
                    "url": "https://consensus.app/papers/details/05cc47e72fe257a3a6669c25e03ff95a/?utm_source=claude_desktop",
                    "authors": "Zhe Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How much code needs inspecting?": [
        {
            "area": "security",
            "claimId": "security-133",
            "claim": "Directing inspection with an incremental learner found 95 percent of a browser's vulnerabilities after inspecting 20 percent of its files, and that effort still ran to thousands of files",
            "grade": "moderate",
            "boundary": "Firefox vulnerability data only",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Improving Vulnerability Inspection Efficiency Using Active Learning",
                    "url": "https://consensus.app/papers/details/05cc47e72fe257a3a6669c25e03ff95a/?utm_source=claude_desktop",
                    "authors": "Zhe Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How much variance did such models explain?": [
        {
            "area": "security",
            "claimId": "security-04",
            "claim": "Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count",
            "grade": "moderate",
            "boundary": "npm and PyPI Scorecard data; R² of 9 to 12 percent, so the ranking holds and the effect is small",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Do Software Security Practices Yield Fewer Vulnerabilities?",
                    "url": "https://consensus.app/papers/details/c28244a36db75e15b1825779fc30b771/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did a scanner's per-sample verdict match experts?": [
        {
            "area": "security",
            "claimId": "security-135",
            "claim": "On 1,080 AI-generated code samples with a human ground truth, two widely used static security tools matched the truth on only 61 and 65 percent of samples despite near-identical aggregate secure rates",
            "grade": "moderate",
            "boundary": "A 2026 companion-track paper on generated code",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Persistent Human Feedback, LLMs, and Static Analyzers for Secure Code Generation and Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/367701fbd3d4518c8b2151612d437d77/?utm_source=claude_desktop",
                    "authors": "Ehsan Firouzi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did scanner verdicts match experts?": [
        {
            "area": "security",
            "claimId": "security-135",
            "claim": "On 1,080 AI-generated code samples with a human ground truth, two widely used static security tools matched the truth on only 61 and 65 percent of samples despite near-identical aggregate secure rates",
            "grade": "moderate",
            "boundary": "A 2026 companion-track paper on generated code",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Persistent Human Feedback, LLMs, and Static Analyzers for Secure Code Generation and Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/367701fbd3d4518c8b2151612d437d77/?utm_source=claude_desktop",
                    "authors": "Ehsan Firouzi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did tools reach half recall in a category?": [
        {
            "area": "security",
            "claimId": "security-35",
            "claim": "Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50%",
            "grade": "moderate",
            "boundary": "Tools compared on one benchmark; commercial and open tools of the mid-2010s and 2020s, not one vendor",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How often does that end unfixed?": [
        {
            "area": "security",
            "claimId": "security-12",
            "claim": "A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation",
            "grade": "moderate",
            "boundary": "Same two projects; 30 to 36 percent acknowledged, 18 to 20 percent unfixed over disagreement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often does the concern then ship unfixed?": [
        {
            "area": "security",
            "claimId": "security-12",
            "claim": "A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation",
            "grade": "moderate",
            "boundary": "Same two projects; 30 to 36 percent acknowledged, 18 to 20 percent unfixed over disagreement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often does the warning describe it?": [
        {
            "area": "security",
            "claimId": "security-38",
            "claim": "Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains",
            "grade": "moderate",
            "boundary": "76 percent irrelevance measured in C and C++ vulnerability-contributing commits, and 22 percent of those commits carry no warning at all",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study of Static Analysis Tools for Secure Code Review",
                    "url": "https://consensus.app/papers/details/3d2ace70aa3d507eb2c93d78e4904842/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often was that belief wrong?": [
        {
            "area": "security",
            "claimId": "security-121",
            "claim": "Cryptographic APIs designed for simplicity prevent insecure parameter choices, but poor documentation and missing examples made even users of simplified libraries fail, good documentation compensated for functional correctness and not for security, and about 20 percent of functionally correct solutions were believed secure when they were not",
            "grade": "moderate",
            "boundary": "256 Python developers across five libraries in a controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Comparing the Usability of Cryptographic APIs",
                    "url": "https://consensus.app/papers/details/81ed7f917c595e42bd000246b6d05177/?utm_source=claude_desktop",
                    "authors": "Y. Acar et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-122",
            "claim": "Code that encrypts and decrypts correctly is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How reliable is the location?": [
        {
            "area": "security",
            "claimId": "security-40",
            "claim": "Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings",
            "grade": "moderate",
            "boundary": "Model generations of 2024 and 2025 against SAST on repo-level benchmarks; a later model can move both numbers",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Comparison of Static Application Security Testing Tools and Large Language Models for Repo-level Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/fe8b4a17a0965054aa335e67866cab8b/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Large Language Models Versus Static Code Analysis Tools: A Systematic Benchmark for Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/898b91f3d86f577b964417ea163f6ed7/?utm_source=claude_desktop",
                    "authors": "Damian Gnieciak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How susceptible were new hires?": [
        {
            "area": "security",
            "claimId": "security-96",
            "claim": "Susceptibility to phishing falls about 7 percent per year of tenure while reporting rises by a similar amount, and new hires in their first 90 days are markedly more susceptible than tenured staff",
            "grade": "moderate",
            "boundary": "About 300,000 participants at one multinational; the new-hire figure is observational telemetry from 237 organisations",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Old Hands Won’t Click So Easily - Findings of a Large-Scale Phishing Simulation",
                    "url": "https://consensus.app/papers/details/b91a7f6635d15044964b957084761bf2/?utm_source=claude_desktop",
                    "authors": "Cedric Westholt et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "Human cyber risk in the onboarding process: a quantitative assessment of phishing susceptibility among new hires",
                    "url": "https://consensus.app/papers/details/0aacaf950a115bc189fdb16e4c067e5c/?utm_source=claude_desktop",
                    "authors": "Serpil Sevimli Deniz et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How typical is that profile?": [
        {
            "area": "security",
            "claimId": "security-08",
            "claim": "Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them",
            "grade": "moderate",
            "boundary": "Same BSIMM population; the order is of adoption, not of value",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How was usability measured?": [
        {
            "area": "security",
            "claimId": "security-29",
            "claim": "Password strength and usability are not necessarily inversely correlated, so a stricter policy is not automatically a more burdensome one",
            "grade": "moderate",
            "boundary": "Same studies; usability measured by creation time, recall and dropout",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How well do they judge them?": [
        {
            "area": "security",
            "claimId": "security-129",
            "claim": "Average developers do not correctly identify a static analysis security warning, only developers with specific experience beat chance, and tool experience doubled correct answers while security plus tool experience nearly tripled them",
            "grade": "moderate",
            "boundary": "One industry experiment in 2009 with real vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Static Code Analysis to Detect Software Security Vulnerabilities - Does Experience Matter?",
                    "url": "https://consensus.app/papers/details/d2016f9cefe2558193de3688f240f9bf/?utm_source=claude_desktop",
                    "authors": "D. Baca et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-130",
            "claim": "An experienced developer can tell a real security warning from a false one",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How would that change MFA coverage on those sites?": [
        {
            "area": "security",
            "claimId": "security-115",
            "claim": "Only 42 percent of 208 popular account-creating sites offered any multi-factor authentication and 22 percent blocked an obvious hijacking attempt, while signing in through a single-sign-on provider that offers them would raise those to 80 and 73 percent",
            "grade": "moderate",
            "boundary": "Tranco top-5,000 sites in 2023; the SSO gain comes with a tracking trade-off",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "A Study of Multi-Factor and Risk-Based Authentication Availability",
                    "url": "https://consensus.app/papers/details/03c3fa3bdecd55d2ab57f3db0de02ab7/?utm_source=claude_desktop",
                    "authors": "Anthony Gavazzi et al.",
                    "year": null
                }
            ]
        }
    ],
    "Is that combination consistent with the evidence?": [
        {
            "area": "security",
            "claimId": "security-29",
            "claim": "Password strength and usability are not necessarily inversely correlated, so a stricter policy is not automatically a more burdensome one",
            "grade": "moderate",
            "boundary": "Same studies; usability measured by creation time, recall and dropout",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What actually raises detection eightfold?": [
        {
            "area": "security",
            "claimId": "security-42",
            "claim": "Simply asking a reviewer to focus on security during code review increases the probability of vulnerability detection roughly eightfold, and adding a security checklist on top produces no further significant improvement",
            "grade": "moderate",
            "boundary": "One controlled experiment with 150 developers on one vulnerability type; the checklist null is about adding it to a security prompt",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Less is More: Supporting Developers in Vulnerability Detection during Code Review",
                    "url": "https://consensus.app/papers/details/2cc85dc537625b55892839147a065072/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What adoption evidence does the novel scheme likely have?": [
        {
            "area": "security",
            "claimId": "security-111",
            "claim": "Of 623 papers on multi-factor authentication only about 9 percent evaluated users, and the user studies found low adoption unavoidable and avoidance pervasive where use was mandatory",
            "grade": "moderate",
            "boundary": "A systematic review to 2019 with 57 user-focused studies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Evaluating User Perception of Multi-Factor Authentication: A Systematic Review",
                    "url": "https://consensus.app/papers/details/f96bf83165e7575daacdcad0008183f1/?utm_source=claude_desktop",
                    "authors": "Sanchari Das et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What are their first questions actually about?": [
        {
            "area": "security",
            "claimId": "security-101",
            "claim": "The most common question developers ask online about static analysis alerts is how to ignore or filter them, followed by how to confirm a false positive",
            "grade": "moderate",
            "boundary": "280 Stack Overflow questions",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Challenges with Responding to Static Analysis Tool Alerts",
                    "url": "https://consensus.app/papers/details/59d26f3358295ee8aba0ddc214a2e57a/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What barrier do developers name most?": [
        {
            "area": "security",
            "claimId": "security-99",
            "claim": "Developers agree that static analysis is beneficial and still underuse it, and the barriers they name are false positives and the way warnings are presented",
            "grade": "strong",
            "boundary": "20 interviews, then 56 surveys with 11 expert interviews, and a usability audit of 46 tools converge; mostly quality-oriented analysers",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Why don't software developers use static analysis tools to find bugs?",
                    "url": "https://consensus.app/papers/details/95a4b21acfc9566cb6f78bb24f9c6b62/?utm_source=claude_desktop",
                    "authors": "Brittany Johnson et al.",
                    "year": 2013
                },
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                },
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What basis does the evidence give that claim?": [
        {
            "area": "security",
            "claimId": "security-47",
            "claim": "The choice between STRIDE variants has no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority",
            "grade": "moderate",
            "boundary": "One thesis with human-subject experiments; variants compared on threats elicited, not on vulnerabilities shipped",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An empirical investigation into human judgments of security threats",
                    "url": "https://consensus.app/papers/details/9bdab9d4f9775172a0f0817896d4171b/?utm_source=claude_desktop",
                    "authors": "W. Mbaka",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the attacker do with it?": [
        {
            "area": "security",
            "claimId": "security-25",
            "claim": "Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement",
            "grade": "strong",
            "boundary": "Measured on real expired-password histories at one university and confirmed analytically; assumes the attacker holds the old password",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The security of modern password expiration: an algorithmic framework and empirical analysis",
                    "url": "https://consensus.app/papers/details/922c2bacd15c50a4a2e3036476afaf32/?utm_source=claude_desktop",
                    "authors": "Yinqian Zhang et al.",
                    "year": 2010
                },
                {
                    "n": 42,
                    "title": "Quantifying the security advantage of password expiration policies",
                    "url": "https://consensus.app/papers/details/e7c7af3f68d959d1a083a9d5783fd695/?utm_source=claude_desktop",
                    "authors": "Sonia Chiasson et al.",
                    "year": 2015
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can you cite?": [
        {
            "area": "security",
            "claimId": "security-41",
            "claim": "No direct causal evidence exists that threat modelling improves the security of a shipped application, across a review of 109 white and grey literature sources; the absence of evidence is not itself evidence of ineffectiveness",
            "grade": "strong",
            "boundary": "Multivocal review of 109 sources; absence of causal evidence, not evidence of no effect. A question asks what the evidence base contains, never whether threat modelling works",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-54",
            "claim": "Threat modelling has been shown to reduce vulnerabilities in shipped software",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What caveat belongs in the report?": [
        {
            "area": "security",
            "claimId": "security-109",
            "claim": "Accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, MFA cut the risk of compromise by about 99 percent even where credentials had leaked, and an authenticator app outperformed SMS codes while both far outperformed no second factor",
            "grade": "moderate",
            "boundary": "A commercial identity provider's own population of accounts showing suspicious activity, reported by its staff in a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "How effective is multifactor authentication at deterring cyberattacks?",
                    "url": "https://consensus.app/papers/details/e3ba97203a0c5807bb9a8c860429edf0/?utm_source=claude_desktop",
                    "authors": "Lucas Augusto Meyer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What challenge did they name?": [
        {
            "area": "security",
            "claimId": "security-58",
            "claim": "Most developers do not spontaneously focus on security during code review and say they do only when asked, and most companies provide no security training while expecting reviewers to catch security issues",
            "grade": "moderate",
            "boundary": "10 interviews and 182 survey responses, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Software security during modern code review: the developer's perspective",
                    "url": "https://consensus.app/papers/details/396237a14ea15e9bbf37e376fb590fc4/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What change strengthens passwords most?": [
        {
            "area": "security",
            "claimId": "security-28",
            "claim": "Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity",
            "grade": "strong",
            "boundary": "Lab and online studies of policy variants; length policies had minimums of 12 to 16 characters",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                },
                {
                    "n": 29,
                    "title": "Of passwords and people: measuring the effect of password-composition policies",
                    "url": "https://consensus.app/papers/details/1d2a5ef5118255ba8a45a84333f3f756/?utm_source=claude_desktop",
                    "authors": "Saranga Komanduri et al.",
                    "year": 2011
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-55",
            "claim": "Character-class complexity rules produce stronger passwords than length requirements do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What changed click rates most?": [
        {
            "area": "security",
            "claimId": "security-94",
            "claim": "Personalised phrasing raises the click-through rate of a simulated phish, click rates differ between business units, and the timing of training before the simulation did not change the rate",
            "grade": "moderate",
            "boundary": "About 5,000 employees at one financial institution, three simulations",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Evaluating organizational phishing awareness training on an enterprise scale",
                    "url": "https://consensus.app/papers/details/b32bdcbc7c32504b8def40a819782921/?utm_source=claude_desktop",
                    "authors": "D. Hillman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What changed in what they found?": [
        {
            "area": "security",
            "claimId": "security-74",
            "claim": "Priming developers with a social identity did not change what they found in a security code review, and attention to security in review was intermittent and varied in focus",
            "grade": "moderate",
            "boundary": "124 freelance developers in a preregistered controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Influences of developers' perspectives on their engagement with security in code",
                    "url": "https://consensus.app/papers/details/d3d7beee90ec5fa3ad803ea98314d7be/?utm_source=claude_desktop",
                    "authors": "Irum Rauf et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What changed most measurably?": [
        {
            "area": "security",
            "claimId": "security-03",
            "claim": "Adoption of a bundle of measurable repository security practices is associated with fewer open vulnerabilities and substantially faster remediation and dependency-update times",
            "grade": "moderate",
            "boundary": "npm packages, observational; remediation and update times, not exploit outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What class does that ordering push down?": [
        {
            "area": "security",
            "claimId": "security-15",
            "claim": "Developers' perceived frequency of a vulnerability class is not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes",
            "grade": "moderate",
            "boundary": "Same study; perceived frequency and perceived impact are both developer ratings",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What class of flaw did contest data show dominates?": [
        {
            "area": "security",
            "claimId": "security-64",
            "claim": "In a secure-programming contest, vulnerabilities from misunderstanding a security concept appeared in 78 percent of projects while simple mistakes appeared in 21 percent",
            "grade": "moderate",
            "boundary": "94 contest submissions by teams with baseline security experience; not production code",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Understanding security mistakes developers make: Qualitative analysis from Build It, Break It, Fix It",
                    "url": "https://consensus.app/papers/details/f874975787d158a6a2e548fdede8163a/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-65",
            "claim": "Most vulnerabilities come from careless slips that a more attentive developer would avoid",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What could the learning tool recover?": [
        {
            "area": "security",
            "claimId": "security-133",
            "claim": "Directing inspection with an incremental learner found 95 percent of a browser's vulnerabilities after inspecting 20 percent of its files, and that effort still ran to thousands of files",
            "grade": "moderate",
            "boundary": "Firefox vulnerability data only",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Improving Vulnerability Inspection Efficiency Using Active Learning",
                    "url": "https://consensus.app/papers/details/05cc47e72fe257a3a6669c25e03ff95a/?utm_source=claude_desktop",
                    "authors": "Zhe Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did 3,000 GitHub projects show?": [
        {
            "area": "security",
            "claimId": "security-56",
            "claim": "Code review coverage of pull requests is associated with fewer reported security bugs across thousands of GitHub projects",
            "grade": "moderate",
            "boundary": "3,126 projects, observational; security bugs are reported issues, not confirmed vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "A Large-Scale Study of Modern Code Review and Security in Open Source Projects",
                    "url": "https://consensus.app/papers/details/8b170fbd5bc95b578207f609fca163a2/?utm_source=claude_desktop",
                    "authors": "Christopher Thompson et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did 450 projects show?": [
        {
            "area": "security",
            "claimId": "security-60",
            "claim": "Most dependency vulnerabilities persist for a whole year of observation, the resolved ones take three to five months, and project activity, popularity and developer experience do not predict better handling",
            "grade": "moderate",
            "boundary": "450 Java, Python and Ruby projects over 2017 to 2018",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Out of sight, out of mind? How vulnerable dependencies affect open-source projects",
                    "url": "https://consensus.app/papers/details/3dfda4a83ba65a2b92301127a454f9c0/?utm_source=claude_desktop",
                    "authors": "Gede Artha Azriadi Prana et al.",
                    "year": 2021
                },
                {
                    "n": 62,
                    "title": "Insights into Vulnerability Trends in Maven Artifacts: Recurrence, Popularity, and User Behavior",
                    "url": "https://consensus.app/papers/details/87409c529c2b540282c32cd870f18c42/?utm_source=claude_desktop",
                    "authors": "Courtney Bodily et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-63",
            "claim": "Popular, active open-source projects handle their dependency vulnerabilities better than obscure ones",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a 15-month deployment show?": [
        {
            "area": "security",
            "claimId": "security-86",
            "claim": "Embedded training delivered on a failed simulation can make employees more susceptible rather than less, while using employees as a crowd-sourced reporting mechanism detects new campaigns fast at an acceptable operational load",
            "grade": "moderate",
            "boundary": "15 months and 14,000 employees at one company",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a 15-month study find?": [
        {
            "area": "security",
            "claimId": "security-86",
            "claim": "Embedded training delivered on a failed simulation can make employees more susceptible rather than less, while using employees as a crowd-sourced reporting mechanism detects new campaigns fast at an acceptable operational load",
            "grade": "moderate",
            "boundary": "15 months and 14,000 employees at one company",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did adding dynamic and interactive tools show?": [
        {
            "area": "security",
            "claimId": "security-39",
            "claim": "Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone",
            "grade": "moderate",
            "boundary": "One study of web applications against the OWASP Top Ten; more classes, not necessarily more true findings",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "On Combining Static, Dynamic and Interactive Analysis Security Testing Tools to Improve OWASP Top Ten Security Vulnerability Detection in Web Applications",
                    "url": "https://consensus.app/papers/details/3468d12429bb5289aa91c09bd2210d6c/?utm_source=claude_desktop",
                    "authors": "Francesc Mateo Tudela et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did adding the classroom do to susceptibility?": [
        {
            "area": "security",
            "claimId": "security-22",
            "claim": "Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility",
            "grade": "moderate",
            "boundary": "One trial in one organisation; the null is about adding classroom to an already multi-method package",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Effectiveness of and user preferences for security awareness training methodologies",
                    "url": "https://consensus.app/papers/details/71d7799963cf568c9895010842cffd05/?utm_source=claude_desktop",
                    "authors": "Kai Florian Tschakert et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did brand and revenue predict?": [
        {
            "area": "security",
            "claimId": "security-79",
            "claim": "Researchers' supply of bounty reports is nearly inelastic to reward size, a company's revenue and brand do not significantly change its count of valid reports, and programmes receive fewer valid reports as they age",
            "grade": "moderate",
            "boundary": "Proprietary HackerOne data with instrumental variables",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Hacking for good: Leveraging HackerOne data to develop an economic model of Bug Bounties",
                    "url": "https://consensus.app/papers/details/6d7282bb1d3b5c5b86d7004a7451a73e/?utm_source=claude_desktop",
                    "authors": "K. Sridhar et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did browser programmes show?": [
        {
            "area": "security",
            "claimId": "security-76",
            "claim": "Vulnerability reward programmes accounted for about a quarter of patched vulnerabilities in Chrome and Firefox security advisories over three years, at a cost below hiring full-time security researchers",
            "grade": "moderate",
            "boundary": "Two browser programmes from 2010 to 2013",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "An Empirical Study of Vulnerability Rewards Programs",
                    "url": "https://consensus.app/papers/details/588c8209b8be5132aae04e3ed8e2f0b6/?utm_source=claude_desktop",
                    "authors": "Matthew Finifter et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did Chromium data show?": [
        {
            "area": "security",
            "claimId": "security-43",
            "claim": "Linus's Law does not hold for vulnerabilities: files reviewed by more developers are counter-intuitively more likely to be vulnerable, while files reviewed by developers with prior vulnerability-fixing experience are less so",
            "grade": "moderate",
            "boundary": "Chromium only; the association held after controlling for file size, and reviewer security experience reverses it",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "An empirical investigation of socio-technical code review metrics and security vulnerabilities",
                    "url": "https://consensus.app/papers/details/f6f55eb3001c5e79842a52f22150f282/?utm_source=claude_desktop",
                    "authors": "Andrew Meneely et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did combining the two add?": [
        {
            "area": "security",
            "claimId": "security-93",
            "claim": "Informing employees and giving them simulated phishing experience each substantially cut the share who gave away a password, and combining the two added nothing",
            "grade": "moderate",
            "boundary": "Over 10,000 employees of one Dutch ministry",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Informing, simulating experience, or both: A field experiment on phishing risks",
                    "url": "https://consensus.app/papers/details/f4f8a1b2e61159f18cdae4b4de1240dc/?utm_source=claude_desktop",
                    "authors": "A. Baillon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did combining them change?": [
        {
            "area": "security",
            "claimId": "security-39",
            "claim": "Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone",
            "grade": "moderate",
            "boundary": "One study of web applications against the OWASP Top Ten; more classes, not necessarily more true findings",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "On Combining Static, Dynamic and Interactive Analysis Security Testing Tools to Improve OWASP Top Ten Security Vulnerability Detection in Web Applications",
                    "url": "https://consensus.app/papers/details/3468d12429bb5289aa91c09bd2210d6c/?utm_source=claude_desktop",
                    "authors": "Francesc Mateo Tudela et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did comparison of variants find?": [
        {
            "area": "security",
            "claimId": "security-47",
            "claim": "The choice between STRIDE variants has no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority",
            "grade": "moderate",
            "boundary": "One thesis with human-subject experiments; variants compared on threats elicited, not on vulnerabilities shipped",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An empirical investigation into human judgments of security threats",
                    "url": "https://consensus.app/papers/details/9bdab9d4f9775172a0f0817896d4171b/?utm_source=claude_desktop",
                    "authors": "W. Mbaka",
                    "year": 2026
                }
            ]
        }
    ],
    "What did controlled review experiments show?": [
        {
            "area": "security",
            "claimId": "security-44",
            "claim": "No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review",
            "grade": "moderate",
            "boundary": "Controlled experiment with 30 developers on one web application; accuracy measured against seeded vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "An Empirical Study on the Effectiveness of Security Code Review",
                    "url": "https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop",
                    "authors": "A. Edmundson et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did documentation improve in the experiment?": [
        {
            "area": "security",
            "claimId": "security-121",
            "claim": "Cryptographic APIs designed for simplicity prevent insecure parameter choices, but poor documentation and missing examples made even users of simplified libraries fail, good documentation compensated for functional correctness and not for security, and about 20 percent of functionally correct solutions were believed secure when they were not",
            "grade": "moderate",
            "boundary": "256 Python developers across five libraries in a controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Comparing the Usability of Cryptographic APIs",
                    "url": "https://consensus.app/papers/details/81ed7f917c595e42bd000246b6d05177/?utm_source=claude_desktop",
                    "authors": "Y. Acar et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-122",
            "claim": "Code that encrypts and decrypts correctly is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did effective messaging address?": [
        {
            "area": "security",
            "claimId": "security-112",
            "claim": "Messaging that addresses users' motivations and mental models, and design patterns proven in other fields, raised two-factor adoption in controlled experiments averaging over 600,000 participants each",
            "grade": "moderate",
            "boundary": "One social network's own users; effect sizes are per experiment",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Driving 2FA Adoption at Scale: Optimizing Two-Factor Authentication Notification Design Patterns",
                    "url": "https://consensus.app/papers/details/77747ca9e5fb55ffb1b7220bc19d137e/?utm_source=claude_desktop",
                    "authors": "Maximilian Golla et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did evaluation find about its security coverage?": [
        {
            "area": "security",
            "claimId": "security-48",
            "claim": "General-purpose AI code review assistants frequently miss critical vulnerability classes such as injection and cross-site scripting, and direct their feedback at style and typographical issues instead",
            "grade": "moderate",
            "boundary": "One AI review product evaluated on seeded flaws in 2025; the finding is about that product generation",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "GitHub's Copilot Code Review: Can AI Spot Security Flaws Before You Commit?",
                    "url": "https://consensus.app/papers/details/0c81e1e0c31f5ba79316347ea8087252/?utm_source=claude_desktop",
                    "authors": "A. Amro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did expiry buy in password strength?": [
        {
            "area": "security",
            "claimId": "security-26",
            "claim": "Users forced to change passwords do not adopt markedly less secure coping behaviours, but the replacement passwords are no stronger than the ones they replace",
            "grade": "moderate",
            "boundary": "Interview and survey of users under expiry policies; strength measured by guessability estimates",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did files with more reviewers show?": [
        {
            "area": "security",
            "claimId": "security-43",
            "claim": "Linus's Law does not hold for vulnerabilities: files reviewed by more developers are counter-intuitively more likely to be vulnerable, while files reviewed by developers with prior vulnerability-fixing experience are less so",
            "grade": "moderate",
            "boundary": "Chromium only; the association held after controlling for file size, and reviewer security experience reverses it",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "An empirical investigation of socio-technical code review metrics and security vulnerabilities",
                    "url": "https://consensus.app/papers/details/f6f55eb3001c5e79842a52f22150f282/?utm_source=claude_desktop",
                    "authors": "Andrew Meneely et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did formal analysis show?": [
        {
            "area": "security",
            "claimId": "security-118",
            "claim": "Under a threat model with phishing, malware and human omission, hardware-bound second factors resist attack scenarios that code-based two-step variants do not",
            "grade": "moderate",
            "boundary": "A formal, automated protocol analysis, not field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "An Extensive Formal Analysis of Multi-factor Authentication Protocols",
                    "url": "https://consensus.app/papers/details/1bb07ecb21ae5bfb9b2a69c7ed2859e6/?utm_source=claude_desktop",
                    "authors": "Charlie Jacomme et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did GitHub data show about the first reaction?": [
        {
            "area": "security",
            "claimId": "security-62",
            "claim": "A security issue report is resolved sooner when the first reaction is fast and when it references a known vulnerability, and most reports carry no reproduction data",
            "grade": "moderate",
            "boundary": "3,493 reports in 182 GitHub projects; association, not a trial",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "How do developers deal with security issue reports on GitHub?",
                    "url": "https://consensus.app/papers/details/9b77bd7dc1f2510e982eefa8195b5ab9/?utm_source=claude_desktop",
                    "authors": "Noah Bühlmann et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did head-to-head evaluation find?": [
        {
            "area": "security",
            "claimId": "security-35",
            "claim": "Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50%",
            "grade": "moderate",
            "boundary": "Tools compared on one benchmark; commercial and open tools of the mid-2010s and 2020s, not one vendor",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did industrial studies measure per alarm?": [
        {
            "area": "security",
            "claimId": "security-37",
            "claim": "False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost",
            "grade": "moderate",
            "boundary": "Industrial settings, mostly C and Java; per-alarm cost measured as inspection time",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xueying Du et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "Mitigating False Positive Static Analysis Warnings: Progress, Challenges, and Opportunities",
                    "url": "https://consensus.app/papers/details/1255de1af4575f33a42c1789e476740a/?utm_source=claude_desktop",
                    "authors": "Zhaoqiang Guo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did interviews with such users find?": [
        {
            "area": "security",
            "claimId": "security-26",
            "claim": "Users forced to change passwords do not adopt markedly less secure coping behaviours, but the replacement passwords are no stronger than the ones they replace",
            "grade": "moderate",
            "boundary": "Interview and survey of users under expiry policies; strength measured by guessability estimates",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did it actually find?": [
        {
            "area": "security",
            "claimId": "security-89",
            "claim": "Many employees click every simulated phishing link or none regardless of training, message framing had no effect on later clicks, and the training material went unread",
            "grade": "moderate",
            "boundary": "Three trials in one organisation in 2013",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Going Spear Phishing: Exploring Embedded Training and Awareness",
                    "url": "https://consensus.app/papers/details/489899bdb2e659f28a0af02f97f0690f/?utm_source=claude_desktop",
                    "authors": "Deanna D. Caputo et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did large-scale measurement find?": [
        {
            "area": "security",
            "claimId": "security-25",
            "claim": "Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement",
            "grade": "strong",
            "boundary": "Measured on real expired-password histories at one university and confirmed analytically; assumes the attacker holds the old password",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The security of modern password expiration: an algorithmic framework and empirical analysis",
                    "url": "https://consensus.app/papers/details/922c2bacd15c50a4a2e3036476afaf32/?utm_source=claude_desktop",
                    "authors": "Yinqian Zhang et al.",
                    "year": 2010
                },
                {
                    "n": 42,
                    "title": "Quantifying the security advantage of password expiration policies",
                    "url": "https://consensus.app/papers/details/e7c7af3f68d959d1a083a9d5783fd695/?utm_source=claude_desktop",
                    "authors": "Sonia Chiasson et al.",
                    "year": 2015
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did later measurements show?": [
        {
            "area": "security",
            "claimId": "security-119",
            "claim": "The large majority of applications that use a cryptographic API misuse it at least once: 88 percent of 11,748 Android apps in 2013, 95 percent of 10,000 apps and 63 percent of 204,788 Maven artefacts in 2018, and 88 percent of 936 Java applications in 2022",
            "grade": "strong",
            "boundary": "Java and Android; about one misuse in four of the most-flagged hashing class is a non-security context, and about half of misuses are high severity",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "An empirical study of cryptographic misuse in android applications",
                    "url": "https://consensus.app/papers/details/99c3caf389c459e7aa2aceabccbfa042/?utm_source=claude_desktop",
                    "authors": "Manuel Egele et al.",
                    "year": 2013
                },
                {
                    "n": 107,
                    "title": "CrySL: An Extensible Approach to Validating the Correct Usage of Cryptographic APIs",
                    "url": "https://consensus.app/papers/details/cfcd7eaa730456c48c883e5e86ce7539/?utm_source=claude_desktop",
                    "authors": "Stefan Krüger et al.",
                    "year": 2018
                },
                {
                    "n": 108,
                    "title": "To Fix or Not to Fix: A Critical Study of Crypto-misuses in the Wild",
                    "url": "https://consensus.app/papers/details/bf796243c02655a6acde6232b2d020e8/?utm_source=claude_desktop",
                    "authors": "A. Wickert et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did library designers report?": [
        {
            "area": "security",
            "claimId": "security-128",
            "claim": "Designers of cryptographic libraries choose abstraction levels from standards, other libraries, legacy code and intuition, lack systematic knowledge of usability, and rely on self-tests and opinion",
            "grade": "moderate",
            "boundary": "21 interviews with experienced library developers",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "“I’m Pretty Expert and I Still Screw It Up”: Qualitative Insights into Experiences and Challenges of Designing and Implementing Cryptographic Library APIs",
                    "url": "https://consensus.app/papers/details/0596a2be87cf5353a37b18e7433d5327/?utm_source=claude_desktop",
                    "authors": "Philip Klostermeyer et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-120",
            "claim": "Cryptographic API misuse marks a developer who lacks the competence to use the library",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did maintainer discussion recommend instead?": [
        {
            "area": "security",
            "claimId": "security-126",
            "claim": "About 85 percent of cryptographic API uses in open-source Java projects were misuses, not every misuse is severe, documentation rarely carries security caveats, and misuses often originate in third-party code",
            "grade": "moderate",
            "boundary": "Hundreds of Java projects with maintainer feedback",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Java Cryptography Uses in the Wild",
                    "url": "https://consensus.app/papers/details/3b638727c4ad5034a967b2aeb845f032/?utm_source=claude_desktop",
                    "authors": "Mohammadreza Hazhirpasand et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-120",
            "claim": "Cryptographic API misuse marks a developer who lacks the competence to use the library",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did maintainer feedback reveal?": [
        {
            "area": "security",
            "claimId": "security-126",
            "claim": "About 85 percent of cryptographic API uses in open-source Java projects were misuses, not every misuse is severe, documentation rarely carries security caveats, and misuses often originate in third-party code",
            "grade": "moderate",
            "boundary": "Hundreds of Java projects with maintainer feedback",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Java Cryptography Uses in the Wild",
                    "url": "https://consensus.app/papers/details/3b638727c4ad5034a967b2aeb845f032/?utm_source=claude_desktop",
                    "authors": "Mohammadreza Hazhirpasand et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-120",
            "claim": "Cryptographic API misuse marks a developer who lacks the competence to use the library",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did mandated developers produce, compared with motivated ones?": [
        {
            "area": "security",
            "claimId": "security-17",
            "claim": "Developers who are internally motivated toward security produce better security outcomes than those responding to external mandates",
            "grade": "moderate",
            "boundary": "Interview and survey work; outcomes are self-reported quality of security practice",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Software security in practice: knowledge and motivation",
                    "url": "https://consensus.app/papers/details/3bc9080d1dc0549083eaf6f1ab3f8f0a/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did mass-attack data show about weaponisation speed?": [
        {
            "area": "security",
            "claimId": "security-136",
            "claim": "Mass attackers exploit about one vulnerability per software version, prefer vulnerabilities of low attack complexity and are slow to weaponise new ones, because exploit development has large fixed costs",
            "grade": "moderate",
            "boundary": "Two million attack signatures; mass attacks, not targeted ones",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "The Work‐Averse Cyberattacker Model: Theory and Evidence from Two Million Attack Signatures",
                    "url": "https://consensus.app/papers/details/27f012c01a5b554ab5f478639367c232/?utm_source=claude_desktop",
                    "authors": "Luca Allodi et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-137",
            "claim": "An attacker will eventually exploit every vulnerability present in a system",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did most companies provide?": [
        {
            "area": "security",
            "claimId": "security-58",
            "claim": "Most developers do not spontaneously focus on security during code review and say they do only when asked, and most companies provide no security training while expecting reviewers to catch security issues",
            "grade": "moderate",
            "boundary": "10 interviews and 182 survey responses, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Software security during modern code review: the developer's perspective",
                    "url": "https://consensus.app/papers/details/396237a14ea15e9bbf37e376fb590fc4/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did most developers actually do?": [
        {
            "area": "security",
            "claimId": "security-100",
            "claim": "Most developers attend to different warning categories depending on the development context, and while two thirds of open-source projects document how to use a static analyser only about a third enforce it for new contributions",
            "grade": "moderate",
            "boundary": "176 projects and 56 developers",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did most of them admit?": [
        {
            "area": "security",
            "claimId": "security-71",
            "claim": "Developers who copied insecure forum snippets mostly admit they lack the knowledge to validate them, some trust their own skills to do so, and some hold that security is not their responsibility",
            "grade": "moderate",
            "boundary": "133 surveyed and 15 interviewed repository authors of cloned Stack Overflow snippets",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "A Qualitative Investigation of Insecure Code Propagation from Online Forums",
                    "url": "https://consensus.app/papers/details/f04dfad18f0a5a909d9dfab3b989a2aa/?utm_source=claude_desktop",
                    "authors": "Wei Bai et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-72",
            "claim": "A developer who pastes code from a forum checks it for security before committing it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did most reports lack?": [
        {
            "area": "security",
            "claimId": "security-62",
            "claim": "A security issue report is resolved sooner when the first reaction is fast and when it references a known vulnerability, and most reports carry no reproduction data",
            "grade": "moderate",
            "boundary": "3,493 reports in 182 GitHub projects; association, not a trial",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "How do developers deal with security issue reports on GitHub?",
                    "url": "https://consensus.app/papers/details/9b77bd7dc1f2510e982eefa8195b5ab9/?utm_source=claude_desktop",
                    "authors": "Noah Bühlmann et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did most such cases show?": [
        {
            "area": "security",
            "claimId": "security-60",
            "claim": "Most dependency vulnerabilities persist for a whole year of observation, the resolved ones take three to five months, and project activity, popularity and developer experience do not predict better handling",
            "grade": "moderate",
            "boundary": "450 Java, Python and Ruby projects over 2017 to 2018",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Out of sight, out of mind? How vulnerable dependencies affect open-source projects",
                    "url": "https://consensus.app/papers/details/3dfda4a83ba65a2b92301127a454f9c0/?utm_source=claude_desktop",
                    "authors": "Gede Artha Azriadi Prana et al.",
                    "year": 2021
                },
                {
                    "n": 62,
                    "title": "Insights into Vulnerability Trends in Maven Artifacts: Recurrence, Popularity, and User Behavior",
                    "url": "https://consensus.app/papers/details/87409c529c2b540282c32cd870f18c42/?utm_source=claude_desktop",
                    "authors": "Courtney Bodily et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-63",
            "claim": "Popular, active open-source projects handle their dependency vulnerabilities better than obscure ones",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did most such papers omit?": [
        {
            "area": "security",
            "claimId": "security-111",
            "claim": "Of 623 papers on multi-factor authentication only about 9 percent evaluated users, and the user studies found low adoption unavoidable and avoidance pervasive where use was mandatory",
            "grade": "moderate",
            "boundary": "A systematic review to 2019 with 57 user-focused studies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Evaluating User Perception of Multi-Factor Authentication: A Systematic Review",
                    "url": "https://consensus.app/papers/details/f96bf83165e7575daacdcad0008183f1/?utm_source=claude_desktop",
                    "authors": "Sanchari Das et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did most suppressions turn out to be?": [
        {
            "area": "security",
            "claimId": "security-105",
            "claim": "False positives account for a minor share of warning suppressions in Java projects, and many suppressions introduce technical debt instead",
            "grade": "moderate",
            "boundary": "1,425 open-source projects using FindBugs or SpotBugs; a preprint with few citations, so key the direction",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Quieting the Static: A Study of Static Analysis Alert Suppressions",
                    "url": "https://consensus.app/papers/details/6053aff131b25ba0aaac9e5bbe46fb75/?utm_source=claude_desktop",
                    "authors": "Georgios Liargkovas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did per-sample comparison show?": [
        {
            "area": "security",
            "claimId": "security-135",
            "claim": "On 1,080 AI-generated code samples with a human ground truth, two widely used static security tools matched the truth on only 61 and 65 percent of samples despite near-identical aggregate secure rates",
            "grade": "moderate",
            "boundary": "A 2026 companion-track paper on generated code",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Persistent Human Feedback, LLMs, and Static Analyzers for Secure Code Generation and Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/367701fbd3d4518c8b2151612d437d77/?utm_source=claude_desktop",
                    "authors": "Ehsan Firouzi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did policy studies find?": [
        {
            "area": "security",
            "claimId": "security-29",
            "claim": "Password strength and usability are not necessarily inversely correlated, so a stricter policy is not automatically a more burdensome one",
            "grade": "moderate",
            "boundary": "Same studies; usability measured by creation time, recall and dropout",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did practice correlate with?": [
        {
            "area": "security",
            "claimId": "security-66",
            "claim": "Developer secure-coding sentiment and practice correlate weakly with security culture and not with organisation size, and after a breach code security does not rise, or rises only briefly, in almost half of cases",
            "grade": "moderate",
            "boundary": "863 developers surveyed, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "“Immediateshortterm3mthsafterthatlol”: Developer Secure-Coding Sentiment, Practice and Culture in Organisations",
                    "url": "https://consensus.app/papers/details/05a915c928b153f686c19375609d7ae2/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-67",
            "claim": "A breach makes an organisation durably more careful about code security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did practitioners report about that?": [
        {
            "area": "security",
            "claimId": "security-82",
            "claim": "Security practitioners report that remediation, not discovery, is where organisations struggle, and that discovery is hindered by trust, communication, funding and staffing",
            "grade": "moderate",
            "boundary": "53 interviews with practitioners in discovery or management roles",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "\"You've Got Your Nice List of Bugs, Now What?\" Vulnerability Discovery and Management Processes in the Wild",
                    "url": "https://consensus.app/papers/details/4411a60b9f7a579ea87c151428dfb951/?utm_source=claude_desktop",
                    "authors": "Noura Alomar et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-81",
            "claim": "A bug bounty programme can replace an internal security team",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did priming do in the controlled experiment?": [
        {
            "area": "security",
            "claimId": "security-74",
            "claim": "Priming developers with a social identity did not change what they found in a security code review, and attention to security in review was intermittent and varied in focus",
            "grade": "moderate",
            "boundary": "124 freelance developers in a preregistered controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Influences of developers' perspectives on their engagement with security in code",
                    "url": "https://consensus.app/papers/details/d3d7beee90ec5fa3ad803ea98314d7be/?utm_source=claude_desktop",
                    "authors": "Irum Rauf et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did prioritising by warnings gain?": [
        {
            "area": "security",
            "claimId": "security-38",
            "claim": "Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains",
            "grade": "moderate",
            "boundary": "76 percent irrelevance measured in C and C++ vulnerability-contributing commits, and 22 percent of those commits carry no warning at all",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study of Static Analysis Tools for Secure Code Review",
                    "url": "https://consensus.app/papers/details/3d2ace70aa3d507eb2c93d78e4904842/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did re-analysis of those results find?": [
        {
            "area": "security",
            "claimId": "security-106",
            "claim": "The near-perfect results reported for machine-learned filters of false static analysis alarms came from data leakage and duplicated warnings, and their heuristic labels disagree with human judgment",
            "grade": "moderate",
            "boundary": "A re-analysis of the Golden Features studies on Java projects",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Detecting False Alarms from Automatic Static Analysis Tools: How Far are We?",
                    "url": "https://consensus.app/papers/details/09e9c8a6396450eba73a666d37633dbc/?utm_source=claude_desktop",
                    "authors": "H. Kang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-107",
            "claim": "Machine learning can filter the false alarms out of static analysis output almost perfectly",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did rediscovery analysis show about internal patching?": [
        {
            "area": "security",
            "claimId": "security-77",
            "claim": "Vulnerabilities found by external bug hunters differ significantly from those found by internal teams and from those exploited by attackers, so a bounty complements internal effort rather than replacing it",
            "grade": "moderate",
            "boundary": "Chromium and Firefox reward programmes",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "The Benefits of Vulnerability Discovery and Bug Bounty Programs: Case Studies of Chromium and Firefox",
                    "url": "https://consensus.app/papers/details/8d385b0776e95f51bbe93b52b93561f0/?utm_source=claude_desktop",
                    "authors": "Soodeh Atefi et al.",
                    "year": 2023
                },
                {
                    "n": 73,
                    "title": "On the Benefits of Bug Bounty Programs: A Study of Chromium Vulnerabilities",
                    "url": "https://consensus.app/papers/details/33ef3868136a5e5090e4ceb610cd2045/?utm_source=claude_desktop",
                    "authors": "Amutheezan Sivagnanam et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-81",
            "claim": "A bug bounty programme can replace an internal security team",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did repeated campaigns associate with?": [
        {
            "area": "security",
            "claimId": "security-90",
            "claim": "Across six US healthcare institutions about one in seven simulated phishing emails was clicked, and repeated campaigns were associated with lower odds of a later click",
            "grade": "moderate",
            "boundary": "2.97 million emails from 2011 to 2018; an association in which campaigns and awareness efforts are confounded",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Assessment of Employee Susceptibility to Phishing Attacks at US Health Care Institutions",
                    "url": "https://consensus.app/papers/details/28279c39a2965a8aad6ce1ec84f2446a/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did reviewers find easiest?": [
        {
            "area": "security",
            "claimId": "security-131",
            "claim": "Reviewers reject wrong candidate security patches more easily than they recognise correct ones, and adopt a patch more often when told it came from a security-specialised tool, whether or not it is correct",
            "grade": "moderate",
            "boundary": "72 master's students and a limited set of repair tools",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "On the acceptance by code reviewers of candidate security patches suggested by Automated Program Repair tools",
                    "url": "https://consensus.app/papers/details/dcb7d628a4fb5b84899de318de4fecf4/?utm_source=claude_desktop",
                    "authors": "Aurora Papotti et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-132",
            "claim": "A security patch proposed by a security-specialised tool deserves more trust than one from a generic tool",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did reviewers usually do?": [
        {
            "area": "security",
            "claimId": "security-45",
            "claim": "Security defects are not prevalently discussed in code review, so security coverage is thin even where reviewers are capable of it",
            "grade": "moderate",
            "boundary": "OpenStack and Qt; 614 of 20,995 keyword-matched comments were security-related, so prevalence is a share of comments while -11 counts categories. Both hold",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did reviews of measured outcomes report?": [
        {
            "area": "security",
            "claimId": "security-20",
            "claim": "Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30%",
            "grade": "moderate",
            "boundary": "Systematic review of residual risk; thresholds vary by study and by what counts as susceptibility",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A Systematic Review of Residual Risk in Cybersecurity Awareness Training",
                    "url": "https://consensus.app/papers/details/42d94ee1679053b7965842977a012fcc/?utm_source=claude_desktop",
                    "authors": "Venkat Laxmi Sateesh Nutulapati",
                    "year": 2026
                }
            ]
        }
    ],
    "What did rewards do to secure behaviour?": [
        {
            "area": "security",
            "claimId": "security-87",
            "claim": "What effect embedded phishing training has comes from the periodic reminder of the threat and not from its content, which employees rarely consume, and rewards do not improve secure behaviour",
            "grade": "moderate",
            "boundary": "One partner company, mixed methods; delaying the training was as effective as immediate delivery",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Content, Nudges and Incentives: A Study on the Effectiveness and Perception of Embedded Phishing Training",
                    "url": "https://consensus.app/papers/details/602a82ebb81e5d7294a5020cbd10d8ad/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did simplicity alone fail to provide?": [
        {
            "area": "security",
            "claimId": "security-121",
            "claim": "Cryptographic APIs designed for simplicity prevent insecure parameter choices, but poor documentation and missing examples made even users of simplified libraries fail, good documentation compensated for functional correctness and not for security, and about 20 percent of functionally correct solutions were believed secure when they were not",
            "grade": "moderate",
            "boundary": "256 Python developers across five libraries in a controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Comparing the Usability of Cryptographic APIs",
                    "url": "https://consensus.app/papers/details/81ed7f917c595e42bd000246b6d05177/?utm_source=claude_desktop",
                    "authors": "Y. Acar et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-122",
            "claim": "Code that encrypts and decrypts correctly is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did such assistants usually do?": [
        {
            "area": "security",
            "claimId": "security-48",
            "claim": "General-purpose AI code review assistants frequently miss critical vulnerability classes such as injection and cross-site scripting, and direct their feedback at style and typographical issues instead",
            "grade": "moderate",
            "boundary": "One AI review product evaluated on seeded flaws in 2025; the finding is about that product generation",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "GitHub's Copilot Code Review: Can AI Spot Security Flaws Before You Commit?",
                    "url": "https://consensus.app/papers/details/0c81e1e0c31f5ba79316347ea8087252/?utm_source=claude_desktop",
                    "authors": "A. Amro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did such reviewers predict?": [
        {
            "area": "security",
            "claimId": "security-43",
            "claim": "Linus's Law does not hold for vulnerabilities: files reviewed by more developers are counter-intuitively more likely to be vulnerable, while files reviewed by developers with prior vulnerability-fixing experience are less so",
            "grade": "moderate",
            "boundary": "Chromium only; the association held after controlling for file size, and reviewer security experience reverses it",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "An empirical investigation of socio-technical code review metrics and security vulnerabilities",
                    "url": "https://consensus.app/papers/details/f6f55eb3001c5e79842a52f22150f282/?utm_source=claude_desktop",
                    "authors": "Andrew Meneely et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did surveyed developers point to?": [
        {
            "area": "security",
            "claimId": "security-73",
            "claim": "Developers are self-motivated toward security, and the obstacles they name are organisational and process support rather than individual disregard",
            "grade": "moderate",
            "boundary": "123 North American developers, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "'Think secure from the beginning': A Survey with Software Developers",
                    "url": "https://consensus.app/papers/details/19b050ca24fd589cb4a2cdff4fc7bede/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did surveyed developers report?": [
        {
            "area": "security",
            "claimId": "security-73",
            "claim": "Developers are self-motivated toward security, and the obstacles they name are organisational and process support rather than individual disregard",
            "grade": "moderate",
            "boundary": "123 North American developers, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "'Think secure from the beginning': A Survey with Software Developers",
                    "url": "https://consensus.app/papers/details/19b050ca24fd589cb4a2cdff4fc7bede/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the 31,000-person study recommend?": [
        {
            "area": "security",
            "claimId": "security-97",
            "claim": "About two thirds of users never fall for a credential phish across twelve weeks of simulations, so training aimed at individuals outperforms training aimed at groups",
            "grade": "moderate",
            "boundary": "31,000 participants and 144 simulated attacks",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Avoiding the Hook: Influential Factors of Phishing Awareness Training on Click-Rates and a Data-Driven Approach to Predict Email Difficulty Perception",
                    "url": "https://consensus.app/papers/details/56c2992696f4503c9b8b3385e8ca3726/?utm_source=claude_desktop",
                    "authors": "Thomas Sutter et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the acceptance experiment find reviewers good at?": [
        {
            "area": "security",
            "claimId": "security-131",
            "claim": "Reviewers reject wrong candidate security patches more easily than they recognise correct ones, and adopt a patch more often when told it came from a security-specialised tool, whether or not it is correct",
            "grade": "moderate",
            "boundary": "72 master's students and a limited set of repair tools",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "On the acceptance by code reviewers of candidate security patches suggested by Automated Program Repair tools",
                    "url": "https://consensus.app/papers/details/dcb7d628a4fb5b84899de318de4fecf4/?utm_source=claude_desktop",
                    "authors": "Aurora Papotti et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-132",
            "claim": "A security patch proposed by a security-specialised tool deserves more trust than one from a generic tool",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the account-settings study find such users risk?": [
        {
            "area": "security",
            "claimId": "security-116",
            "claim": "Many users of two major consumer account providers would lose access to their account on losing a single authentication device, and account security differs significantly between the two providers",
            "grade": "moderate",
            "boundary": "A study of real users' MFA and recovery settings on Google and Apple accounts",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Evaluating the Influence of Multi-Factor Authentication and Recovery Settings on the Security and Accessibility of User Accounts",
                    "url": "https://consensus.app/papers/details/f7320263cac45761ad718dff8d2d5d81/?utm_source=claude_desktop",
                    "authors": "Andre Büttner et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-117",
            "claim": "Once multi-factor authentication is switched on, account recovery needs no further care",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the assistant's comments mostly address?": [
        {
            "area": "security",
            "claimId": "security-48",
            "claim": "General-purpose AI code review assistants frequently miss critical vulnerability classes such as injection and cross-site scripting, and direct their feedback at style and typographical issues instead",
            "grade": "moderate",
            "boundary": "One AI review product evaluated on seeded flaws in 2025; the finding is about that product generation",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "GitHub's Copilot Code Review: Can AI Spot Security Flaws Before You Commit?",
                    "url": "https://consensus.app/papers/details/0c81e1e0c31f5ba79316347ea8087252/?utm_source=claude_desktop",
                    "authors": "A. Amro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the authors credit?": [
        {
            "area": "security",
            "claimId": "security-125",
            "claim": "About 52 percent of 895 popular Python projects misuse a cryptographic API, well below the rates measured in Java and C, and the design of the Python libraries is credited for the difference",
            "grade": "moderate",
            "boundary": "Static analysis of GitHub projects in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Python Crypto Misuses in the Wild",
                    "url": "https://consensus.app/papers/details/99e244615b8b5125bd81f786a615eb73/?utm_source=claude_desktop",
                    "authors": "A. Wickert et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the benchmark authors recommend?": [
        {
            "area": "security",
            "claimId": "security-40",
            "claim": "Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings",
            "grade": "moderate",
            "boundary": "Model generations of 2024 and 2025 against SAST on repo-level benchmarks; a later model can move both numbers",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Comparison of Static Application Security Testing Tools and Large Language Models for Repo-level Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/fe8b4a17a0965054aa335e67866cab8b/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Large Language Models Versus Static Code Analysis Tools: A Systematic Benchmark for Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/898b91f3d86f577b964417ea163f6ed7/?utm_source=claude_desktop",
                    "authors": "Damian Gnieciak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the case study say drives use?": [
        {
            "area": "security",
            "claimId": "security-16",
            "claim": "Training is positively correlated with security practice use, while perceived ease of use and perceived effectiveness are not consistently correlated with it",
            "grade": "moderate",
            "boundary": "One IBM case study and a practitioner survey; correlation, not a trial",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Surveying Security Practice Adherence in Software Development",
                    "url": "https://consensus.app/papers/details/b1f6e196172e508c8b0d8f6f35652367/?utm_source=claude_desktop",
                    "authors": "P. Morrison et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the click rate look like?": [
        {
            "area": "security",
            "claimId": "security-90",
            "claim": "Across six US healthcare institutions about one in seven simulated phishing emails was clicked, and repeated campaigns were associated with lower odds of a later click",
            "grade": "moderate",
            "boundary": "2.97 million emails from 2011 to 2018; an association in which campaigns and awareness efforts are confounded",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Assessment of Employee Susceptibility to Phishing Attacks at US Health Care Institutions",
                    "url": "https://consensus.app/papers/details/28279c39a2965a8aad6ce1ec84f2446a/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the combined-technique study imply about that report?": [
        {
            "area": "security",
            "claimId": "security-39",
            "claim": "Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone",
            "grade": "moderate",
            "boundary": "One study of web applications against the OWASP Top Ten; more classes, not necessarily more true findings",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "On Combining Static, Dynamic and Interactive Analysis Security Testing Tools to Improve OWASP Top Ten Security Vulnerability Detection in Web Applications",
                    "url": "https://consensus.app/papers/details/3468d12429bb5289aa91c09bd2210d6c/?utm_source=claude_desktop",
                    "authors": "Francesc Mateo Tudela et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the comparison studies find?": [
        {
            "area": "security",
            "claimId": "security-10",
            "claim": "Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws",
            "grade": "strong",
            "boundary": "Compliance measured against payment-card, health and ISO-style standards; a passed audit reflects a point in time and the standard's scope",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Security versus Compliance: An Empirical Study of the Impact of Industry Standards Compliance on Application Security",
                    "url": "https://consensus.app/papers/details/384010011d4c517592ae0d118bde391b/?utm_source=claude_desktop",
                    "authors": "H. Stewart",
                    "year": 2022
                },
                {
                    "n": 38,
                    "title": "Mandatory Standards and Organizational Information Security",
                    "url": "https://consensus.app/papers/details/89b52e1ad749582a956e07678b1e482a/?utm_source=claude_desktop",
                    "authors": "Chul-Ho Lee et al.",
                    "year": 2016
                },
                {
                    "n": 39,
                    "title": "Health-Care Security Strategies for Data Protection and Regulatory Compliance",
                    "url": "https://consensus.app/papers/details/60c9e9aa41235726a62d3b0ec54630b6/?utm_source=claude_desktop",
                    "authors": "Juhee Kwon et al.",
                    "year": 2013
                },
                {
                    "n": 40,
                    "title": "Beyond the Firewall: A Critical Analysis of Payment Card Industry Data Security Standard",
                    "url": "https://consensus.app/papers/details/48111f7466465e51b7ac4fabcda295d0/?utm_source=claude_desktop",
                    "authors": "Faith Tinonetsana et al.",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Examining Differences between Companies that are Compliant and Have Experienced a Data Breach",
                    "url": "https://consensus.app/papers/details/7a103834253958c7855922951dd8154b/?utm_source=claude_desktop",
                    "authors": "É. David",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-50",
            "claim": "Passing a security compliance audit means the system is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the controlled experiment measure?": [
        {
            "area": "security",
            "claimId": "security-124",
            "claim": "Security advice integrated into the API or the IDE, with fix suggestions, significantly improved code security: 73 percent of participants who saw it fixed their insecure code, and an IDE plugin both raised security and sped up cryptographic tasks",
            "grade": "moderate",
            "boundary": "Controlled experiments with 53 and 24 developers",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Developers Deserve Security Warnings, Too: On the Effect of Integrated Security Advice on Cryptographic API Misuse",
                    "url": "https://consensus.app/papers/details/e2cd777307d35f39bbe95ebd3e8cf902/?utm_source=claude_desktop",
                    "authors": "P. Gorski et al.",
                    "year": null
                },
                {
                    "n": 112,
                    "title": "Securing Your Crypto-API Usage Through Tool Support - A Usability Study",
                    "url": "https://consensus.app/papers/details/d435fb4cfba3505fa858567e60e835b7/?utm_source=claude_desktop",
                    "authors": "Stefan Krüger et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the data say about that warning?": [
        {
            "area": "security",
            "claimId": "security-38",
            "claim": "Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains",
            "grade": "moderate",
            "boundary": "76 percent irrelevance measured in C and C++ vulnerability-contributing commits, and 22 percent of those commits carry no warning at all",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study of Static Analysis Tools for Secure Code Review",
                    "url": "https://consensus.app/papers/details/3d2ace70aa3d507eb2c93d78e4904842/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the developers who did import it say?": [
        {
            "area": "security",
            "claimId": "security-71",
            "claim": "Developers who copied insecure forum snippets mostly admit they lack the knowledge to validate them, some trust their own skills to do so, and some hold that security is not their responsibility",
            "grade": "moderate",
            "boundary": "133 surveyed and 15 interviewed repository authors of cloned Stack Overflow snippets",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "A Qualitative Investigation of Insecure Code Propagation from Online Forums",
                    "url": "https://consensus.app/papers/details/f04dfad18f0a5a909d9dfab3b989a2aa/?utm_source=claude_desktop",
                    "authors": "Wei Bai et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-72",
            "claim": "A developer who pastes code from a forum checks it for security before committing it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the economic model attribute the decline to?": [
        {
            "area": "security",
            "claimId": "security-79",
            "claim": "Researchers' supply of bounty reports is nearly inelastic to reward size, a company's revenue and brand do not significantly change its count of valid reports, and programmes receive fewer valid reports as they age",
            "grade": "moderate",
            "boundary": "Proprietary HackerOne data with instrumental variables",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Hacking for good: Leveraging HackerOne data to develop an economic model of Bug Bounties",
                    "url": "https://consensus.app/papers/details/6d7282bb1d3b5c5b86d7004a7451a73e/?utm_source=claude_desktop",
                    "authors": "K. Sridhar et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the enterprise study find?": [
        {
            "area": "security",
            "claimId": "security-94",
            "claim": "Personalised phrasing raises the click-through rate of a simulated phish, click rates differ between business units, and the timing of training before the simulation did not change the rate",
            "grade": "moderate",
            "boundary": "About 5,000 employees at one financial institution, three simulations",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Evaluating organizational phishing awareness training on an enterprise scale",
                    "url": "https://consensus.app/papers/details/b32bdcbc7c32504b8def40a819782921/?utm_source=claude_desktop",
                    "authors": "D. Hillman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the experiment conclude?": [
        {
            "area": "security",
            "claimId": "security-74",
            "claim": "Priming developers with a social identity did not change what they found in a security code review, and attention to security in review was intermittent and varied in focus",
            "grade": "moderate",
            "boundary": "124 freelance developers in a preregistered controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Influences of developers' perspectives on their engagement with security in code",
                    "url": "https://consensus.app/papers/details/d3d7beee90ec5fa3ad803ea98314d7be/?utm_source=claude_desktop",
                    "authors": "Irum Rauf et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the Firefox study make visible?": [
        {
            "area": "security",
            "claimId": "security-133",
            "claim": "Directing inspection with an incremental learner found 95 percent of a browser's vulnerabilities after inspecting 20 percent of its files, and that effort still ran to thousands of files",
            "grade": "moderate",
            "boundary": "Firefox vulnerability data only",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Improving Vulnerability Inspection Efficiency Using Active Learning",
                    "url": "https://consensus.app/papers/details/05cc47e72fe257a3a6669c25e03ff95a/?utm_source=claude_desktop",
                    "authors": "Zhe Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the industry experiment say about average developers?": [
        {
            "area": "security",
            "claimId": "security-129",
            "claim": "Average developers do not correctly identify a static analysis security warning, only developers with specific experience beat chance, and tool experience doubled correct answers while security plus tool experience nearly tripled them",
            "grade": "moderate",
            "boundary": "One industry experiment in 2009 with real vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Static Code Analysis to Detect Software Security Vulnerabilities - Does Experience Matter?",
                    "url": "https://consensus.app/papers/details/d2016f9cefe2558193de3688f240f9bf/?utm_source=claude_desktop",
                    "authors": "D. Baca et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-130",
            "claim": "An experienced developer can tell a real security warning from a false one",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the interview study find about such habits?": [
        {
            "area": "security",
            "claimId": "security-75",
            "claim": "AI coding assistants shift developers' security thinking from writing code to reviewing it, and no observed participant stated a security requirement in an initial prompt even when they knew it",
            "grade": "moderate",
            "boundary": "15 professional engineers interviewed and observed; a 2026 preprint with few citations, so key the direction and not the number",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "From Preventive to Reactive: How AI Coding Assistants Transform Developers' Security Awareness",
                    "url": "https://consensus.app/papers/details/7afa859117815779b0db608df9082877/?utm_source=claude_desktop",
                    "authors": "Faisal Haque Bappy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the interview study recommend?": [
        {
            "area": "security",
            "claimId": "security-83",
            "claim": "Hackers and testers follow similar vulnerability-discovery processes and differ in results mainly through security knowledge and experience",
            "grade": "moderate",
            "boundary": "25 interviews",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Hackers vs. Testers: A Comparison of Software Vulnerability Discovery Processes",
                    "url": "https://consensus.app/papers/details/8a44b53442b85a7e92f2356056641e1f/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the interviews find about process?": [
        {
            "area": "security",
            "claimId": "security-83",
            "claim": "Hackers and testers follow similar vulnerability-discovery processes and differ in results mainly through security knowledge and experience",
            "grade": "moderate",
            "boundary": "25 interviews",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Hackers vs. Testers: A Comparison of Software Vulnerability Discovery Processes",
                    "url": "https://consensus.app/papers/details/8a44b53442b85a7e92f2356056641e1f/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the large GitHub study confirm?": [
        {
            "area": "security",
            "claimId": "security-56",
            "claim": "Code review coverage of pull requests is associated with fewer reported security bugs across thousands of GitHub projects",
            "grade": "moderate",
            "boundary": "3,126 projects, observational; security bugs are reported issues, not confirmed vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "A Large-Scale Study of Modern Code Review and Security in Open Source Projects",
                    "url": "https://consensus.app/papers/details/8b170fbd5bc95b578207f609fca163a2/?utm_source=claude_desktop",
                    "authors": "Christopher Thompson et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the large study build for that?": [
        {
            "area": "security",
            "claimId": "security-97",
            "claim": "About two thirds of users never fall for a credential phish across twelve weeks of simulations, so training aimed at individuals outperforms training aimed at groups",
            "grade": "moderate",
            "boundary": "31,000 participants and 144 simulated attacks",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Avoiding the Hook: Influential Factors of Phishing Awareness Training on Click-Rates and a Data-Driven Approach to Predict Email Difficulty Perception",
                    "url": "https://consensus.app/papers/details/56c2992696f4503c9b8b3385e8ca3726/?utm_source=claude_desktop",
                    "authors": "Thomas Sutter et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the large-scale experiments find?": [
        {
            "area": "security",
            "claimId": "security-112",
            "claim": "Messaging that addresses users' motivations and mental models, and design patterns proven in other fields, raised two-factor adoption in controlled experiments averaging over 600,000 participants each",
            "grade": "moderate",
            "boundary": "One social network's own users; effect sizes are per experiment",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Driving 2FA Adoption at Scale: Optimizing Two-Factor Authentication Notification Design Patterns",
                    "url": "https://consensus.app/papers/details/77747ca9e5fb55ffb1b7220bc19d137e/?utm_source=claude_desktop",
                    "authors": "Maximilian Golla et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did the largest study show?": [
        {
            "area": "security",
            "claimId": "security-07",
            "claim": "Industry-wide adoption of software security activities showed little consistent growth until around 2015 and has increased strongly since",
            "grade": "moderate",
            "boundary": "BSIMM participants, firms that chose to be assessed; adoption is self-reported activity, not effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the long-term company study find?": [
        {
            "area": "security",
            "claimId": "security-86",
            "claim": "Embedded training delivered on a failed simulation can make employees more susceptible rather than less, while using employees as a crowd-sourced reporting mechanism detects new campaigns fast at an acceptable operational load",
            "grade": "moderate",
            "boundary": "15 months and 14,000 employees at one company",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the manipulated-assistant study find about warnings?": [
        {
            "area": "security",
            "claimId": "security-68",
            "claim": "Developers show high trust in AI-generated code, and 32 percent of those warned that an AI suggestion was insecure still accepted a weak password-hashing implementation and called it secure",
            "grade": "moderate",
            "boundary": "76 freelance developers, one password-storage task, a 2025 assistant",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Exploring the Impact of Intervention Methods on Developers’ Security Behavior in a Manipulated ChatGPT Study",
                    "url": "https://consensus.app/papers/details/01bc7fafc52453bf8192683e9b777021/?utm_source=claude_desktop",
                    "authors": "Raphael Serafini et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-69",
            "claim": "A developer who is told that an AI suggestion is insecure rejects it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the meta-analysis find for behaviour?": [
        {
            "area": "security",
            "claimId": "security-19",
            "claim": "Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis",
            "grade": "strong",
            "boundary": "Same meta-analysis; behaviour measured mostly by phishing-click proxies, so the null is about that measure",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the meta-analysis say about attitudes?": [
        {
            "area": "security",
            "claimId": "security-18",
            "claim": "Security awareness training produces a large positive effect on knowledge and attitudes",
            "grade": "strong",
            "boundary": "Meta-analysis of end-user training; knowledge and attitudes measured shortly after training",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Security Education, Training, and Awareness Programs: Literature Review",
                    "url": "https://consensus.app/papers/details/45d215934c785a7c96cadc2ab0c94348/?utm_source=claude_desktop",
                    "authors": "Siqi Hu et al.",
                    "year": 2021
                },
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the multi-source study call the gap?": [
        {
            "area": "security",
            "claimId": "security-123",
            "claim": "Java developers struggle to use cryptographic algorithms correctly while feeling confident about choosing the right concepts, find the APIs too low-level, and prefer task-based interfaces",
            "grade": "moderate",
            "boundary": "100 forum posts, 100 repositories and 48 surveyed developers",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "\"Jumping Through Hoops\": Why do Java Developers Struggle with Cryptography APIs?",
                    "url": "https://consensus.app/papers/details/49686d301dc354088bebfaebb98b571f/?utm_source=claude_desktop",
                    "authors": "Sarah Nadi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the npm review study find humans added?": [
        {
            "area": "security",
            "claimId": "security-59",
            "claim": "Code review catches security issues that need project knowledge, such as race conditions, access control and regular-expression denial of service, and about 55 percent of raised issues are fixed",
            "grade": "moderate",
            "boundary": "171 npm pull requests with a raised security issue",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Empirical analysis of security-related code reviews in npm packages",
                    "url": "https://consensus.app/papers/details/b954b98491a85a1bbc7fca05fb7f427a/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the observational study measure for manager users?": [
        {
            "area": "security",
            "claimId": "security-31",
            "claim": "Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength",
            "grade": "moderate",
            "boundary": "A 154-participant in-situ study; password manager users were few, so the null on manager use is weak",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Let's Go in for a Closer Look: Observing Passwords in Their Natural Habitat",
                    "url": "https://consensus.app/papers/details/a70f8c73c2c851529472c75950d8d7f8/?utm_source=claude_desktop",
                    "authors": "Sarah Pearman et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the payout data show?": [
        {
            "area": "security",
            "claimId": "security-76",
            "claim": "Vulnerability reward programmes accounted for about a quarter of patched vulnerabilities in Chrome and Firefox security advisories over three years, at a cost below hiring full-time security researchers",
            "grade": "moderate",
            "boundary": "Two browser programmes from 2010 to 2013",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "An Empirical Study of Vulnerability Rewards Programs",
                    "url": "https://consensus.app/papers/details/588c8209b8be5132aae04e3ed8e2f0b6/?utm_source=claude_desktop",
                    "authors": "Matthew Finifter et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did the platform analysis find about that goal?": [
        {
            "area": "security",
            "claimId": "security-78",
            "claim": "The probability of finding another bug in a bounty programme decays fast, so researchers switch to newly launched programmes where easy vulnerabilities remain",
            "grade": "moderate",
            "boundary": "35 HackerOne programmes in 2014 and 2015",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Given enough eyeballs, all bugs are shallow? Revisiting Eric Raymond with bug bounty programs",
                    "url": "https://consensus.app/papers/details/d031d84729ec5249808f593642f057d2/?utm_source=claude_desktop",
                    "authors": "T. Maillart et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-80",
            "claim": "Raising the bounty is what brings in more valid vulnerability reports",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the policy studies show about that trade-off?": [
        {
            "area": "security",
            "claimId": "security-29",
            "claim": "Password strength and usability are not necessarily inversely correlated, so a stricter policy is not automatically a more burdensome one",
            "grade": "moderate",
            "boundary": "Same studies; usability measured by creation time, recall and dropout",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the population data support?": [
        {
            "area": "security",
            "claimId": "security-109",
            "claim": "Accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, MFA cut the risk of compromise by about 99 percent even where credentials had leaked, and an authenticator app outperformed SMS codes while both far outperformed no second factor",
            "grade": "moderate",
            "boundary": "A commercial identity provider's own population of accounts showing suspicious activity, reported by its staff in a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "How effective is multifactor authentication at deterring cyberattacks?",
                    "url": "https://consensus.app/papers/details/e3ba97203a0c5807bb9a8c860429edf0/?utm_source=claude_desktop",
                    "authors": "Lucas Augusto Meyer et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-110",
            "claim": "SMS one-time codes protect an account about as well as an authenticator app does",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the post-campaign measurement find?": [
        {
            "area": "security",
            "claimId": "security-98",
            "claim": "Employees who clicked a simulated phish reported higher stress and lower phishing self-efficacy than those who reported it, while both groups rated the campaign positive and effective",
            "grade": "moderate",
            "boundary": "408 employees and 21 interviews at one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Simulated Stress: A Case Study of the Effects of a Simulated Phishing Campaign on Employees' Perception, Stress and Self-Efficacy",
                    "url": "https://consensus.app/papers/details/c23aebe266ff53809221cdc25d8274e1/?utm_source=claude_desktop",
                    "authors": "Markus Schöps et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did the preregistered experiment find?": [
        {
            "area": "security",
            "claimId": "security-74",
            "claim": "Priming developers with a social identity did not change what they found in a security code review, and attention to security in review was intermittent and varied in focus",
            "grade": "moderate",
            "boundary": "124 freelance developers in a preregistered controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Influences of developers' perspectives on their engagement with security in code",
                    "url": "https://consensus.app/papers/details/d3d7beee90ec5fa3ad803ea98314d7be/?utm_source=claude_desktop",
                    "authors": "Irum Rauf et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the prolific reviewer's reports correlate with?": [
        {
            "area": "security",
            "claimId": "security-44",
            "claim": "No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review",
            "grade": "moderate",
            "boundary": "Controlled experiment with 30 developers on one web application; accuracy measured against seeded vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "An Empirical Study on the Effectiveness of Security Code Review",
                    "url": "https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop",
                    "authors": "A. Edmundson et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did the Python measurement suggest?": [
        {
            "area": "security",
            "claimId": "security-125",
            "claim": "About 52 percent of 895 popular Python projects misuse a cryptographic API, well below the rates measured in Java and C, and the design of the Python libraries is credited for the difference",
            "grade": "moderate",
            "boundary": "Static analysis of GitHub projects in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Python Crypto Misuses in the Wild",
                    "url": "https://consensus.app/papers/details/99e244615b8b5125bd81f786a615eb73/?utm_source=claude_desktop",
                    "authors": "A. Wickert et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the re-analysis find about that label?": [
        {
            "area": "security",
            "claimId": "security-106",
            "claim": "The near-perfect results reported for machine-learned filters of false static analysis alarms came from data leakage and duplicated warnings, and their heuristic labels disagree with human judgment",
            "grade": "moderate",
            "boundary": "A re-analysis of the Golden Features studies on Java projects",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Detecting False Alarms from Automatic Static Analysis Tools: How Far are We?",
                    "url": "https://consensus.app/papers/details/09e9c8a6396450eba73a666d37633dbc/?utm_source=claude_desktop",
                    "authors": "H. Kang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-107",
            "claim": "Machine learning can filter the false alarms out of static analysis output almost perfectly",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the rejecting developers doubt?": [
        {
            "area": "security",
            "claimId": "security-134",
            "claim": "No cryptographic-misuse detector was universally better than the others on three benchmarks, and developers rejected 30 of the 39 vulnerability reports they answered over doubts about tool capability, fix correctness and exploitability",
            "grade": "moderate",
            "boundary": "Six tools, three benchmarks and 200 Apache projects",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Automatic Detection of Java Cryptographic API Misuses: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/9ac5eaa0e66158488f83e5978502121e/?utm_source=claude_desktop",
                    "authors": "Y. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the review say a single delivery lacks?": [
        {
            "area": "security",
            "claimId": "security-23",
            "claim": "Simulation-based phishing training reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once",
            "grade": "moderate",
            "boundary": "Review of phishing simulation studies, mostly organisational; adaptive means tailored to prior click behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Assessing the Efficacy of Security Awareness Training in Mitigating Phishing Attacks: A Review",
                    "url": "https://consensus.app/papers/details/8f15fb217be058818a72ff5f9474423e/?utm_source=claude_desktop",
                    "authors": "2025",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the rules change?": [
        {
            "area": "security",
            "claimId": "security-30",
            "claim": "Restrictive composition rules reduce dictionary-word similarity but do not reduce the use of personally meaningful information or password recycling",
            "grade": "moderate",
            "boundary": "One university's policy change; personal information measured by self-report",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Impact of restrictive composition policy on user password choices",
                    "url": "https://consensus.app/papers/details/7153903eceb252e4bc29d7ba599c55a4/?utm_source=claude_desktop",
                    "authors": "John Campbell et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the rules fail to reduce?": [
        {
            "area": "security",
            "claimId": "security-30",
            "claim": "Restrictive composition rules reduce dictionary-word similarity but do not reduce the use of personally meaningful information or password recycling",
            "grade": "moderate",
            "boundary": "One university's policy change; personal information measured by self-report",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Impact of restrictive composition policy on user password choices",
                    "url": "https://consensus.app/papers/details/7153903eceb252e4bc29d7ba599c55a4/?utm_source=claude_desktop",
                    "authors": "John Campbell et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the same employees also show?": [
        {
            "area": "security",
            "claimId": "security-98",
            "claim": "Employees who clicked a simulated phish reported higher stress and lower phishing self-efficacy than those who reported it, while both groups rated the campaign positive and effective",
            "grade": "moderate",
            "boundary": "408 employees and 21 interviews at one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Simulated Stress: A Case Study of the Effects of a Simulated Phishing Campaign on Employees' Perception, Stress and Self-Efficacy",
                    "url": "https://consensus.app/papers/details/c23aebe266ff53809221cdc25d8274e1/?utm_source=claude_desktop",
                    "authors": "Markus Schöps et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did the second tool cost?": [
        {
            "area": "security",
            "claimId": "security-36",
            "claim": "Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review",
            "grade": "moderate",
            "boundary": "C analysers; the false-negative gain comes with a warning volume that roughly multiplies per tool added",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the self-reports show?": [
        {
            "area": "security",
            "claimId": "security-30",
            "claim": "Restrictive composition rules reduce dictionary-word similarity but do not reduce the use of personally meaningful information or password recycling",
            "grade": "moderate",
            "boundary": "One university's policy change; personal information measured by self-report",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Impact of restrictive composition policy on user password choices",
                    "url": "https://consensus.app/papers/details/7153903eceb252e4bc29d7ba599c55a4/?utm_source=claude_desktop",
                    "authors": "John Campbell et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the six-tool comparison show?": [
        {
            "area": "security",
            "claimId": "security-134",
            "claim": "No cryptographic-misuse detector was universally better than the others on three benchmarks, and developers rejected 30 of the 39 vulnerability reports they answered over doubts about tool capability, fix correctness and exploitability",
            "grade": "moderate",
            "boundary": "Six tools, three benchmarks and 200 Apache projects",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Automatic Detection of Java Cryptographic API Misuses: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/9ac5eaa0e66158488f83e5978502121e/?utm_source=claude_desktop",
                    "authors": "Y. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the six-tool study say about a single winner?": [
        {
            "area": "security",
            "claimId": "security-134",
            "claim": "No cryptographic-misuse detector was universally better than the others on three benchmarks, and developers rejected 30 of the 39 vulnerability reports they answered over doubts about tool capability, fix correctness and exploitability",
            "grade": "moderate",
            "boundary": "Six tools, three benchmarks and 200 Apache projects",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Automatic Detection of Java Cryptographic API Misuses: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/9ac5eaa0e66158488f83e5978502121e/?utm_source=claude_desktop",
                    "authors": "Y. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the study distil from them?": [
        {
            "area": "security",
            "claimId": "security-112",
            "claim": "Messaging that addresses users' motivations and mental models, and design patterns proven in other fields, raised two-factor adoption in controlled experiments averaging over 600,000 participants each",
            "grade": "moderate",
            "boundary": "One social network's own users; effect sizes are per experiment",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Driving 2FA Adoption at Scale: Optimizing Two-Factor Authentication Notification Design Patterns",
                    "url": "https://consensus.app/papers/details/77747ca9e5fb55ffb1b7220bc19d137e/?utm_source=claude_desktop",
                    "authors": "Maximilian Golla et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did the systematic review find in recruitment?": [
        {
            "area": "security",
            "claimId": "security-111",
            "claim": "Of 623 papers on multi-factor authentication only about 9 percent evaluated users, and the user studies found low adoption unavoidable and avoidance pervasive where use was mandatory",
            "grade": "moderate",
            "boundary": "A systematic review to 2019 with 57 user-focused studies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Evaluating User Perception of Multi-Factor Authentication: A Systematic Review",
                    "url": "https://consensus.app/papers/details/f96bf83165e7575daacdcad0008183f1/?utm_source=claude_desktop",
                    "authors": "Sanchari Das et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the tailored checklist add?": [
        {
            "area": "security",
            "claimId": "security-42",
            "claim": "Simply asking a reviewer to focus on security during code review increases the probability of vulnerability detection roughly eightfold, and adding a security checklist on top produces no further significant improvement",
            "grade": "moderate",
            "boundary": "One controlled experiment with 150 developers on one vulnerability type; the checklist null is about adding it to a security prompt",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Less is More: Supporting Developers in Vulnerability Detection during Code Review",
                    "url": "https://consensus.app/papers/details/2cc85dc537625b55892839147a065072/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the tools mostly do?": [
        {
            "area": "security",
            "claimId": "security-34",
            "claim": "Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code",
            "grade": "strong",
            "boundary": "C and Java benchmarks against real CVE-bearing code; the miss rate depends on the vulnerability class",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the top-site study measure?": [
        {
            "area": "security",
            "claimId": "security-115",
            "claim": "Only 42 percent of 208 popular account-creating sites offered any multi-factor authentication and 22 percent blocked an obvious hijacking attempt, while signing in through a single-sign-on provider that offers them would raise those to 80 and 73 percent",
            "grade": "moderate",
            "boundary": "Tranco top-5,000 sites in 2023; the SSO gain comes with a tracking trade-off",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "A Study of Multi-Factor and Risk-Based Authentication Availability",
                    "url": "https://consensus.app/papers/details/03c3fa3bdecd55d2ab57f3db0de02ab7/?utm_source=claude_desktop",
                    "authors": "Anthony Gavazzi et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did the trial conclude?": [
        {
            "area": "security",
            "claimId": "security-22",
            "claim": "Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility",
            "grade": "moderate",
            "boundary": "One trial in one organisation; the null is about adding classroom to an already multi-method package",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Effectiveness of and user preferences for security awareness training methodologies",
                    "url": "https://consensus.app/papers/details/71d7799963cf568c9895010842cffd05/?utm_source=claude_desktop",
                    "authors": "Kai Florian Tschakert et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the trial find about that preference?": [
        {
            "area": "security",
            "claimId": "security-22",
            "claim": "Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility",
            "grade": "moderate",
            "boundary": "One trial in one organisation; the null is about adding classroom to an already multi-method package",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Effectiveness of and user preferences for security awareness training methodologies",
                    "url": "https://consensus.app/papers/details/71d7799963cf568c9895010842cffd05/?utm_source=claude_desktop",
                    "authors": "Kai Florian Tschakert et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the trial measure?": [
        {
            "area": "security",
            "claimId": "security-22",
            "claim": "Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility",
            "grade": "moderate",
            "boundary": "One trial in one organisation; the null is about adding classroom to an already multi-method package",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Effectiveness of and user preferences for security awareness training methodologies",
                    "url": "https://consensus.app/papers/details/71d7799963cf568c9895010842cffd05/?utm_source=claude_desktop",
                    "authors": "Kai Florian Tschakert et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the two-organisation measurement show?": [
        {
            "area": "security",
            "claimId": "security-09",
            "claim": "Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture",
            "grade": "moderate",
            "boundary": "Two organisations measured; practice and culture instruments differ, so the finding is about the gap, not its size",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon",
                    "url": "https://consensus.app/papers/details/3d29c6c62d75501b955ef1d3bbef8849/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the usability audit say most tools lack?": [
        {
            "area": "security",
            "claimId": "security-108",
            "claim": "More than half of 46 static analysis tools give poor warning messages and about three quarters offer hardly any fix support",
            "grade": "moderate",
            "boundary": "Mainly non-proprietary tools scored on 36 usability criteria",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the variant comparison find?": [
        {
            "area": "security",
            "claimId": "security-47",
            "claim": "The choice between STRIDE variants has no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority",
            "grade": "moderate",
            "boundary": "One thesis with human-subject experiments; variants compared on threats elicited, not on vulnerabilities shipped",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An empirical investigation into human judgments of security threats",
                    "url": "https://consensus.app/papers/details/9bdab9d4f9775172a0f0817896d4171b/?utm_source=claude_desktop",
                    "authors": "W. Mbaka",
                    "year": 2026
                }
            ]
        }
    ],
    "What did their initial prompts contain?": [
        {
            "area": "security",
            "claimId": "security-75",
            "claim": "AI coding assistants shift developers' security thinking from writing code to reviewing it, and no observed participant stated a security requirement in an initial prompt even when they knew it",
            "grade": "moderate",
            "boundary": "15 professional engineers interviewed and observed; a 2026 preprint with few citations, so key the direction and not the number",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "From Preventive to Reactive: How AI Coding Assistants Transform Developers' Security Awareness",
                    "url": "https://consensus.app/papers/details/7afa859117815779b0db608df9082877/?utm_source=claude_desktop",
                    "authors": "Faisal Haque Bappy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did they ask for?": [
        {
            "area": "security",
            "claimId": "security-123",
            "claim": "Java developers struggle to use cryptographic algorithms correctly while feeling confident about choosing the right concepts, find the APIs too low-level, and prefer task-based interfaces",
            "grade": "moderate",
            "boundary": "100 forum posts, 100 repositories and 48 surveyed developers",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "\"Jumping Through Hoops\": Why do Java Developers Struggle with Cryptography APIs?",
                    "url": "https://consensus.app/papers/details/49686d301dc354088bebfaebb98b571f/?utm_source=claude_desktop",
                    "authors": "Sarah Nadi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did they rely on?": [
        {
            "area": "security",
            "claimId": "security-128",
            "claim": "Designers of cryptographic libraries choose abstraction levels from standards, other libraries, legacy code and intuition, lack systematic knowledge of usability, and rely on self-tests and opinion",
            "grade": "moderate",
            "boundary": "21 interviews with experienced library developers",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "“I’m Pretty Expert and I Still Screw It Up”: Qualitative Insights into Experiences and Challenges of Designing and Implementing Cryptographic Library APIs",
                    "url": "https://consensus.app/papers/details/0596a2be87cf5353a37b18e7433d5327/?utm_source=claude_desktop",
                    "authors": "Philip Klostermeyer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did they say about its value?": [
        {
            "area": "security",
            "claimId": "security-99",
            "claim": "Developers agree that static analysis is beneficial and still underuse it, and the barriers they name are false positives and the way warnings are presented",
            "grade": "strong",
            "boundary": "20 interviews, then 56 surveys with 11 expert interviews, and a usability audit of 46 tools converge; mostly quality-oriented analysers",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Why don't software developers use static analysis tools to find bugs?",
                    "url": "https://consensus.app/papers/details/95a4b21acfc9566cb6f78bb24f9c6b62/?utm_source=claude_desktop",
                    "authors": "Brittany Johnson et al.",
                    "year": 2013
                },
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                },
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did they value in their own approach?": [
        {
            "area": "security",
            "claimId": "security-127",
            "claim": "Almost all open-source developers model threats ad hoc, and structured threat modelling methods are seen as costly with limited benefit for volunteer, decentralised projects",
            "grade": "moderate",
            "boundary": "25 interviews with open-source developers",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "\"Threat modeling is very formal, it's very technical, and also very hard to do correctly\": Investigating Threat Modeling Practices in Open-Source Software Projects",
                    "url": "https://consensus.app/papers/details/d4ee1c1a5866506282b0e4b540a58ecf/?utm_source=claude_desktop",
                    "authors": "Harjot Kaur et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did they want afterwards?": [
        {
            "area": "security",
            "claimId": "security-113",
            "claim": "Users rated five common two-factor methods highly usable over two weeks of daily logins and found setup mostly easy, with a hardware token and a one-time-password app the exceptions",
            "grade": "moderate",
            "boundary": "72 participants on a simulated banking site plus a 30-participant setup study",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "A Usability Study of Five Two-Factor Authentication Methods",
                    "url": "https://consensus.app/papers/details/cc03fdb7926c53a982709dfc742e636d/?utm_source=claude_desktop",
                    "authors": "Ken Reese et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-114",
            "claim": "People who try two-factor authentication find it too cumbersome for daily use",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did those conditions do?": [
        {
            "area": "security",
            "claimId": "security-57",
            "claim": "Time spent on a review, prior mutual reviews between the pair, and reviewing a bug fix raise the odds that a security defect is caught, while more directories under review, a reviewer's total review load and a file's prior commit count lower them",
            "grade": "moderate",
            "boundary": "Chromium OS only, a case-control study of 890 reviews",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Why Security Defects Go Unnoticed During Code Reviews? A Case-Control Study of the Chromium OS Project",
                    "url": "https://consensus.app/papers/details/b5819a6ec7f5542bb247bdaa9142afee/?utm_source=claude_desktop",
                    "authors": "Rajshakhar Paul et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did those interventions achieve?": [
        {
            "area": "security",
            "claimId": "security-68",
            "claim": "Developers show high trust in AI-generated code, and 32 percent of those warned that an AI suggestion was insecure still accepted a weak password-hashing implementation and called it secure",
            "grade": "moderate",
            "boundary": "76 freelance developers, one password-storage task, a 2025 assistant",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Exploring the Impact of Intervention Methods on Developers’ Security Behavior in a Manipulated ChatGPT Study",
                    "url": "https://consensus.app/papers/details/01bc7fafc52453bf8192683e9b777021/?utm_source=claude_desktop",
                    "authors": "Raphael Serafini et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-69",
            "claim": "A developer who is told that an AI suggestion is insecure rejects it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did two large projects show reviewers can do?": [
        {
            "area": "security",
            "claimId": "security-11",
            "claim": "Code reviewers do raise security concerns across the great majority of coding weakness categories, so review is a viable security control and not only a quality one",
            "grade": "moderate",
            "boundary": "Breadth over 40 weakness categories in OpenSSL and PHP; says which kinds reviewers can raise, not how often they do. Frequency is -45",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did two million attack signatures show?": [
        {
            "area": "security",
            "claimId": "security-136",
            "claim": "Mass attackers exploit about one vulnerability per software version, prefer vulnerabilities of low attack complexity and are slow to weaponise new ones, because exploit development has large fixed costs",
            "grade": "moderate",
            "boundary": "Two million attack signatures; mass attacks, not targeted ones",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "The Work‐Averse Cyberattacker Model: Theory and Evidence from Two Million Attack Signatures",
                    "url": "https://consensus.app/papers/details/27f012c01a5b554ab5f478639367c232/?utm_source=claude_desktop",
                    "authors": "Luca Allodi et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-137",
            "claim": "An attacker will eventually exploit every vulnerability present in a system",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did user studies find under mandates?": [
        {
            "area": "security",
            "claimId": "security-111",
            "claim": "Of 623 papers on multi-factor authentication only about 9 percent evaluated users, and the user studies found low adoption unavoidable and avoidance pervasive where use was mandatory",
            "grade": "moderate",
            "boundary": "A systematic review to 2019 with 57 user-focused studies",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Evaluating User Perception of Multi-Factor Authentication: A Systematic Review",
                    "url": "https://consensus.app/papers/details/f96bf83165e7575daacdcad0008183f1/?utm_source=claude_desktop",
                    "authors": "Sanchari Das et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did users under expiry actually do?": [
        {
            "area": "security",
            "claimId": "security-26",
            "claim": "Users forced to change passwords do not adopt markedly less secure coping behaviours, but the replacement passwords are no stronger than the ones they replace",
            "grade": "moderate",
            "boundary": "Interview and survey of users under expiry policies; strength measured by guessability estimates",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did users under expiry policies do?": [
        {
            "area": "security",
            "claimId": "security-26",
            "claim": "Users forced to change passwords do not adopt markedly less secure coping behaviours, but the replacement passwords are no stronger than the ones they replace",
            "grade": "moderate",
            "boundary": "Interview and survey of users under expiry policies; strength measured by guessability estimates",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do developers already believe?": [
        {
            "area": "security",
            "claimId": "security-99",
            "claim": "Developers agree that static analysis is beneficial and still underuse it, and the barriers they name are false positives and the way warnings are presented",
            "grade": "strong",
            "boundary": "20 interviews, then 56 surveys with 11 expert interviews, and a usability audit of 46 tools converge; mostly quality-oriented analysers",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Why don't software developers use static analysis tools to find bugs?",
                    "url": "https://consensus.app/papers/details/95a4b21acfc9566cb6f78bb24f9c6b62/?utm_source=claude_desktop",
                    "authors": "Brittany Johnson et al.",
                    "year": 2013
                },
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                },
                {
                    "n": 93,
                    "title": "A large-scale study of usability criteria addressed by static analysis tools",
                    "url": "https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop",
                    "authors": "Marcus Nachtigall et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do developers ask about most?": [
        {
            "area": "security",
            "claimId": "security-101",
            "claim": "The most common question developers ask online about static analysis alerts is how to ignore or filter them, followed by how to confirm a false positive",
            "grade": "moderate",
            "boundary": "280 Stack Overflow questions",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Challenges with Responding to Static Analysis Tool Alerts",
                    "url": "https://consensus.app/papers/details/59d26f3358295ee8aba0ddc214a2e57a/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What do most say at first?": [
        {
            "area": "security",
            "claimId": "security-58",
            "claim": "Most developers do not spontaneously focus on security during code review and say they do only when asked, and most companies provide no security training while expecting reviewers to catch security issues",
            "grade": "moderate",
            "boundary": "10 interviews and 182 survey responses, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Software security during modern code review: the developer's perspective",
                    "url": "https://consensus.app/papers/details/396237a14ea15e9bbf37e376fb590fc4/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do suppressions do over time?": [
        {
            "area": "security",
            "claimId": "security-104",
            "claim": "Suppressions of static analysis warnings grow continuously over a project's life, about half of them affect no warning at all, and some unintentionally hide future warnings",
            "grade": "moderate",
            "boundary": "46 Python projects plus projects in two other languages, four analysers",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "An Empirical Study of Suppressed Static Analysis Warnings",
                    "url": "https://consensus.app/papers/details/1a279072835c5ce585e9e54e0e266d2f/?utm_source=claude_desktop",
                    "authors": "Huimin Hu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the adoption surveys say about that assumption?": [
        {
            "area": "security",
            "claimId": "security-13",
            "claim": "Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review",
            "grade": "moderate",
            "boundary": "Survey and multivocal review; adoption is self-reported and informal threat modelling would not count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the surveys show?": [
        {
            "area": "security",
            "claimId": "security-13",
            "claim": "Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review",
            "grade": "moderate",
            "boundary": "Survey and multivocal review; adoption is self-reported and informal threat modelling would not count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does adding a second analyser cost?": [
        {
            "area": "security",
            "claimId": "security-36",
            "claim": "Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review",
            "grade": "moderate",
            "boundary": "C analysers; the false-negative gain comes with a warning volume that roughly multiplies per tool added",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does an unusable policy actually cost?": [
        {
            "area": "security",
            "claimId": "security-32",
            "claim": "Unusable password policies impose measurable productivity costs and drive users into insecure workarounds",
            "grade": "strong",
            "boundary": "Two organisations, diary and interview data; cost measured in time and workarounds, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The true cost of unusable password policies: password use in the wild",
                    "url": "https://consensus.app/papers/details/e6dd7f689dfe5139a1c0250121dea01b/?utm_source=claude_desktop",
                    "authors": "P. Inglesant et al.",
                    "year": 2010
                },
                {
                    "n": 44,
                    "title": "The compliance budget: managing security behaviour in organisations",
                    "url": "https://consensus.app/papers/details/4c18bccb45dd5a28ba1cfb284139e793/?utm_source=claude_desktop",
                    "authors": "A. Beautement et al.",
                    "year": 2009
                },
                {
                    "n": 45,
                    "title": "Why we hate IT: two surveys on pre-generated and expiring passwords in an academic setting",
                    "url": "https://consensus.app/papers/details/71911f5b957a56afa8c1200b3dd45874/?utm_source=claude_desktop",
                    "authors": "Michael Farcasin et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does completing the module predict?": [
        {
            "area": "security",
            "claimId": "security-84",
            "claim": "Recently completing annual cybersecurity awareness training has no significant relationship with failing a phishing simulation, and embedded phishing training changes failure rates by a negligible absolute amount",
            "grade": "strong",
            "boundary": "An 8-month randomised experiment over 19,500 healthcare employees, reproduced at a 12,511-employee financial firm and consistent with a 15-month study of 14,000; all measure simulated phishing, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Understanding the Efficacy of Phishing Training in Practice",
                    "url": "https://consensus.app/papers/details/d5c189f5c7c6587292aa5d336e8f5574/?utm_source=claude_desktop",
                    "authors": "Grant Ho et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-85",
            "claim": "Employees who completed this year's awareness training click fewer phishing emails",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does each extra analyser buy?": [
        {
            "area": "security",
            "claimId": "security-36",
            "claim": "Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review",
            "grade": "moderate",
            "boundary": "C analysers; the false-negative gain comes with a warning volume that roughly multiplies per tool added",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does each year of tenure do?": [
        {
            "area": "security",
            "claimId": "security-96",
            "claim": "Susceptibility to phishing falls about 7 percent per year of tenure while reporting rises by a similar amount, and new hires in their first 90 days are markedly more susceptible than tenured staff",
            "grade": "moderate",
            "boundary": "About 300,000 participants at one multinational; the new-hire figure is observational telemetry from 237 organisations",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Old Hands Won’t Click So Easily - Findings of a Large-Scale Phishing Simulation",
                    "url": "https://consensus.app/papers/details/b91a7f6635d15044964b957084761bf2/?utm_source=claude_desktop",
                    "authors": "Cedric Westholt et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "Human cyber risk in the onboarding process: a quantitative assessment of phishing susceptibility among new hires",
                    "url": "https://consensus.app/papers/details/0aacaf950a115bc189fdb16e4c067e5c/?utm_source=claude_desktop",
                    "authors": "Serpil Sevimli Deniz et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does it reliably improve?": [
        {
            "area": "security",
            "claimId": "security-18",
            "claim": "Security awareness training produces a large positive effect on knowledge and attitudes",
            "grade": "strong",
            "boundary": "Meta-analysis of end-user training; knowledge and attitudes measured shortly after training",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Security Education, Training, and Awareness Programs: Literature Review",
                    "url": "https://consensus.app/papers/details/45d215934c785a7c96cadc2ab0c94348/?utm_source=claude_desktop",
                    "authors": "Siqi Hu et al.",
                    "year": 2021
                },
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does its feedback mostly address?": [
        {
            "area": "security",
            "claimId": "security-48",
            "claim": "General-purpose AI code review assistants frequently miss critical vulnerability classes such as injection and cross-site scripting, and direct their feedback at style and typographical issues instead",
            "grade": "moderate",
            "boundary": "One AI review product evaluated on seeded flaws in 2025; the finding is about that product generation",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "GitHub's Copilot Code Review: Can AI Spot Security Flaws Before You Commit?",
                    "url": "https://consensus.app/papers/details/0c81e1e0c31f5ba79316347ea8087252/?utm_source=claude_desktop",
                    "authors": "A. Amro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does personalisation do to click-through?": [
        {
            "area": "security",
            "claimId": "security-94",
            "claim": "Personalised phrasing raises the click-through rate of a simulated phish, click rates differ between business units, and the timing of training before the simulation did not change the rate",
            "grade": "moderate",
            "boundary": "About 5,000 employees at one financial institution, three simulations",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Evaluating organizational phishing awareness training on an enterprise scale",
                    "url": "https://consensus.app/papers/details/b32bdcbc7c32504b8def40a819782921/?utm_source=claude_desktop",
                    "authors": "D. Hillman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that admission point to?": [
        {
            "area": "security",
            "claimId": "security-128",
            "claim": "Designers of cryptographic libraries choose abstraction levels from standards, other libraries, legacy code and intuition, lack systematic knowledge of usability, and rely on self-tests and opinion",
            "grade": "moderate",
            "boundary": "21 interviews with experienced library developers",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "“I’m Pretty Expert and I Still Screw It Up”: Qualitative Insights into Experiences and Challenges of Designing and Implementing Cryptographic Library APIs",
                    "url": "https://consensus.app/papers/details/0596a2be87cf5353a37b18e7433d5327/?utm_source=claude_desktop",
                    "authors": "Philip Klostermeyer et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-120",
            "claim": "Cryptographic API misuse marks a developer who lacks the competence to use the library",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that answering pattern indicate?": [
        {
            "area": "security",
            "claimId": "security-58",
            "claim": "Most developers do not spontaneously focus on security during code review and say they do only when asked, and most companies provide no security training while expecting reviewers to catch security issues",
            "grade": "moderate",
            "boundary": "10 interviews and 182 survey responses, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Software security during modern code review: the developer's perspective",
                    "url": "https://consensus.app/papers/details/396237a14ea15e9bbf37e376fb590fc4/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that count overstate?": [
        {
            "area": "security",
            "claimId": "security-12",
            "claim": "A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation",
            "grade": "moderate",
            "boundary": "Same two projects; 30 to 36 percent acknowledged, 18 to 20 percent unfixed over disagreement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that missing evidence mean?": [
        {
            "area": "security",
            "claimId": "security-41",
            "claim": "No direct causal evidence exists that threat modelling improves the security of a shipped application, across a review of 109 white and grey literature sources; the absence of evidence is not itself evidence of ineffectiveness",
            "grade": "strong",
            "boundary": "Multivocal review of 109 sources; absence of causal evidence, not evidence of no effect. A question asks what the evidence base contains, never whether threat modelling works",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-54",
            "claim": "Threat modelling has been shown to reduce vulnerabilities in shipped software",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that ordering miss?": [
        {
            "area": "security",
            "claimId": "security-15",
            "claim": "Developers' perceived frequency of a vulnerability class is not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes",
            "grade": "moderate",
            "boundary": "Same study; perceived frequency and perceived impact are both developer ratings",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that predict about behaviour?": [
        {
            "area": "security",
            "claimId": "security-19",
            "claim": "Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis",
            "grade": "strong",
            "boundary": "Same meta-analysis; behaviour measured mostly by phishing-click proxies, so the null is about that measure",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that predict about culture?": [
        {
            "area": "security",
            "claimId": "security-09",
            "claim": "Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture",
            "grade": "moderate",
            "boundary": "Two organisations measured; practice and culture instruments differ, so the finding is about the gap, not its size",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon",
                    "url": "https://consensus.app/papers/details/3d29c6c62d75501b955ef1d3bbef8849/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that predict about formats and behaviour?": [
        {
            "area": "security",
            "claimId": "security-24",
            "claim": "Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes",
            "grade": "moderate",
            "boundary": "One study with three delivery methods, measured at knowledge, attitude and behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Assessment of the Impact of Information Security Awareness Training Methods on Knowledge, Attitude, and Behavior",
                    "url": "https://consensus.app/papers/details/a4a9d32a8f545c3d86d51a989067b914/?utm_source=claude_desktop",
                    "authors": "Bader Alkhazi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that process assume?": [
        {
            "area": "security",
            "claimId": "security-129",
            "claim": "Average developers do not correctly identify a static analysis security warning, only developers with specific experience beat chance, and tool experience doubled correct answers while security plus tool experience nearly tripled them",
            "grade": "moderate",
            "boundary": "One industry experiment in 2009 with real vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Static Code Analysis to Detect Software Security Vulnerabilities - Does Experience Matter?",
                    "url": "https://consensus.app/papers/details/d2016f9cefe2558193de3688f240f9bf/?utm_source=claude_desktop",
                    "authors": "D. Baca et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-130",
            "claim": "An experienced developer can tell a real security warning from a false one",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that rate tell you about your code?": [
        {
            "area": "security",
            "claimId": "security-34",
            "claim": "Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code",
            "grade": "strong",
            "boundary": "C and Java benchmarks against real CVE-bearing code; the miss rate depends on the vulnerability class",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that report predict about phishing failures?": [
        {
            "area": "security",
            "claimId": "security-84",
            "claim": "Recently completing annual cybersecurity awareness training has no significant relationship with failing a phishing simulation, and embedded phishing training changes failure rates by a negligible absolute amount",
            "grade": "strong",
            "boundary": "An 8-month randomised experiment over 19,500 healthcare employees, reproduced at a 12,511-employee financial firm and consistent with a 15-month study of 14,000; all measure simulated phishing, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Understanding the Efficacy of Phishing Training in Practice",
                    "url": "https://consensus.app/papers/details/d5c189f5c7c6587292aa5d336e8f5574/?utm_source=claude_desktop",
                    "authors": "Grant Ho et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-85",
            "claim": "Employees who completed this year's awareness training click fewer phishing emails",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that say about its culture?": [
        {
            "area": "security",
            "claimId": "security-09",
            "claim": "Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture",
            "grade": "moderate",
            "boundary": "Two organisations measured; practice and culture instruments differ, so the finding is about the gap, not its size",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon",
                    "url": "https://consensus.app/papers/details/3d29c6c62d75501b955ef1d3bbef8849/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that say about review's reach?": [
        {
            "area": "security",
            "claimId": "security-11",
            "claim": "Code reviewers do raise security concerns across the great majority of coding weakness categories, so review is a viable security control and not only a quality one",
            "grade": "moderate",
            "boundary": "Breadth over 40 weakness categories in OpenSSL and PHP; says which kinds reviewers can raise, not how often they do. Frequency is -45",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that uniformity suggest?": [
        {
            "area": "security",
            "claimId": "security-21",
            "claim": "Most primary studies report training as effective regardless of topic or delivery method, but the literature is dominated by small samples and non-experimental pretest-posttest designs",
            "grade": "strong",
            "boundary": "Review of training methods to 2023; the design weakness is of the literature, not of any one programme",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the app developer study suggest about that gap?": [
        {
            "area": "security",
            "claimId": "security-70",
            "claim": "App developers treat only writing code and choosing an SDK as security-relevant and disregard the surrounding activities, so behaviour that looks secure often has no security rationale behind it",
            "grade": "moderate",
            "boundary": "44 task participants and 274 surveyed app developers, mostly solo or small teams",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Schrödinger's Security: Opening the Box on App Developers' Security Rationale",
                    "url": "https://consensus.app/papers/details/a860545d778951d1913212d3f85ba822/?utm_source=claude_desktop",
                    "authors": "D. Linden et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the audit result tell you?": [
        {
            "area": "security",
            "claimId": "security-10",
            "claim": "Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws",
            "grade": "strong",
            "boundary": "Compliance measured against payment-card, health and ISO-style standards; a passed audit reflects a point in time and the standard's scope",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Security versus Compliance: An Empirical Study of the Impact of Industry Standards Compliance on Application Security",
                    "url": "https://consensus.app/papers/details/384010011d4c517592ae0d118bde391b/?utm_source=claude_desktop",
                    "authors": "H. Stewart",
                    "year": 2022
                },
                {
                    "n": 38,
                    "title": "Mandatory Standards and Organizational Information Security",
                    "url": "https://consensus.app/papers/details/89b52e1ad749582a956e07678b1e482a/?utm_source=claude_desktop",
                    "authors": "Chul-Ho Lee et al.",
                    "year": 2016
                },
                {
                    "n": 39,
                    "title": "Health-Care Security Strategies for Data Protection and Regulatory Compliance",
                    "url": "https://consensus.app/papers/details/60c9e9aa41235726a62d3b0ec54630b6/?utm_source=claude_desktop",
                    "authors": "Juhee Kwon et al.",
                    "year": 2013
                },
                {
                    "n": 40,
                    "title": "Beyond the Firewall: A Critical Analysis of Payment Card Industry Data Security Standard",
                    "url": "https://consensus.app/papers/details/48111f7466465e51b7ac4fabcda295d0/?utm_source=claude_desktop",
                    "authors": "Faith Tinonetsana et al.",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Examining Differences between Companies that are Compliant and Have Experienced a Data Breach",
                    "url": "https://consensus.app/papers/details/7a103834253958c7855922951dd8154b/?utm_source=claude_desktop",
                    "authors": "É. David",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-50",
            "claim": "Passing a security compliance audit means the system is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the browser data recommend?": [
        {
            "area": "security",
            "claimId": "security-77",
            "claim": "Vulnerabilities found by external bug hunters differ significantly from those found by internal teams and from those exploited by attackers, so a bounty complements internal effort rather than replacing it",
            "grade": "moderate",
            "boundary": "Chromium and Firefox reward programmes",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "The Benefits of Vulnerability Discovery and Bug Bounty Programs: Case Studies of Chromium and Firefox",
                    "url": "https://consensus.app/papers/details/8d385b0776e95f51bbe93b52b93561f0/?utm_source=claude_desktop",
                    "authors": "Soodeh Atefi et al.",
                    "year": 2023
                },
                {
                    "n": 73,
                    "title": "On the Benefits of Bug Bounty Programs: A Study of Chromium Vulnerabilities",
                    "url": "https://consensus.app/papers/details/33ef3868136a5e5090e4ceb610cd2045/?utm_source=claude_desktop",
                    "authors": "Amutheezan Sivagnanam et al.",
                    "year": null
                }
            ]
        }
    ],
    "What does the certificate establish?": [
        {
            "area": "security",
            "claimId": "security-10",
            "claim": "Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws",
            "grade": "strong",
            "boundary": "Compliance measured against payment-card, health and ISO-style standards; a passed audit reflects a point in time and the standard's scope",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Security versus Compliance: An Empirical Study of the Impact of Industry Standards Compliance on Application Security",
                    "url": "https://consensus.app/papers/details/384010011d4c517592ae0d118bde391b/?utm_source=claude_desktop",
                    "authors": "H. Stewart",
                    "year": 2022
                },
                {
                    "n": 38,
                    "title": "Mandatory Standards and Organizational Information Security",
                    "url": "https://consensus.app/papers/details/89b52e1ad749582a956e07678b1e482a/?utm_source=claude_desktop",
                    "authors": "Chul-Ho Lee et al.",
                    "year": 2016
                },
                {
                    "n": 39,
                    "title": "Health-Care Security Strategies for Data Protection and Regulatory Compliance",
                    "url": "https://consensus.app/papers/details/60c9e9aa41235726a62d3b0ec54630b6/?utm_source=claude_desktop",
                    "authors": "Juhee Kwon et al.",
                    "year": 2013
                },
                {
                    "n": 40,
                    "title": "Beyond the Firewall: A Critical Analysis of Payment Card Industry Data Security Standard",
                    "url": "https://consensus.app/papers/details/48111f7466465e51b7ac4fabcda295d0/?utm_source=claude_desktop",
                    "authors": "Faith Tinonetsana et al.",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Examining Differences between Companies that are Compliant and Have Experienced a Data Breach",
                    "url": "https://consensus.app/papers/details/7a103834253958c7855922951dd8154b/?utm_source=claude_desktop",
                    "authors": "É. David",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-50",
            "claim": "Passing a security compliance audit means the system is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the combination buy?": [
        {
            "area": "security",
            "claimId": "security-36",
            "claim": "Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review",
            "grade": "moderate",
            "boundary": "C analysers; the false-negative gain comes with a warning volume that roughly multiplies per tool added",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the company survey show that reflects?": [
        {
            "area": "security",
            "claimId": "security-33",
            "claim": "Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn",
            "grade": "moderate",
            "boundary": "German companies surveyed in 2023 against national guidance withdrawn in 2020; other countries unmeasured",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Evolution of Password Expiry in Companies: Measuring the Adoption of Recommendations by the German Federal Office for Information Security",
                    "url": "https://consensus.app/papers/details/dd45e9034fd752ed92a3e2dd9e392a34/?utm_source=claude_desktop",
                    "authors": "Eva Gerlitz et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the company survey suggest?": [
        {
            "area": "security",
            "claimId": "security-33",
            "claim": "Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn",
            "grade": "moderate",
            "boundary": "German companies surveyed in 2023 against national guidance withdrawn in 2020; other countries unmeasured",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Evolution of Password Expiry in Companies: Measuring the Adoption of Recommendations by the German Federal Office for Information Security",
                    "url": "https://consensus.app/papers/details/dd45e9034fd752ed92a3e2dd9e392a34/?utm_source=claude_desktop",
                    "authors": "Eva Gerlitz et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the compliance literature say the certificate proves?": [
        {
            "area": "security",
            "claimId": "security-10",
            "claim": "Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws",
            "grade": "strong",
            "boundary": "Compliance measured against payment-card, health and ISO-style standards; a passed audit reflects a point in time and the standard's scope",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Security versus Compliance: An Empirical Study of the Impact of Industry Standards Compliance on Application Security",
                    "url": "https://consensus.app/papers/details/384010011d4c517592ae0d118bde391b/?utm_source=claude_desktop",
                    "authors": "H. Stewart",
                    "year": 2022
                },
                {
                    "n": 38,
                    "title": "Mandatory Standards and Organizational Information Security",
                    "url": "https://consensus.app/papers/details/89b52e1ad749582a956e07678b1e482a/?utm_source=claude_desktop",
                    "authors": "Chul-Ho Lee et al.",
                    "year": 2016
                },
                {
                    "n": 39,
                    "title": "Health-Care Security Strategies for Data Protection and Regulatory Compliance",
                    "url": "https://consensus.app/papers/details/60c9e9aa41235726a62d3b0ec54630b6/?utm_source=claude_desktop",
                    "authors": "Juhee Kwon et al.",
                    "year": 2013
                },
                {
                    "n": 40,
                    "title": "Beyond the Firewall: A Critical Analysis of Payment Card Industry Data Security Standard",
                    "url": "https://consensus.app/papers/details/48111f7466465e51b7ac4fabcda295d0/?utm_source=claude_desktop",
                    "authors": "Faith Tinonetsana et al.",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Examining Differences between Companies that are Compliant and Have Experienced a Data Breach",
                    "url": "https://consensus.app/papers/details/7a103834253958c7855922951dd8154b/?utm_source=claude_desktop",
                    "authors": "É. David",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-50",
            "claim": "Passing a security compliance audit means the system is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the contest analysis suggest the review missed?": [
        {
            "area": "security",
            "claimId": "security-64",
            "claim": "In a secure-programming contest, vulnerabilities from misunderstanding a security concept appeared in 78 percent of projects while simple mistakes appeared in 21 percent",
            "grade": "moderate",
            "boundary": "94 contest submissions by teams with baseline security experience; not production code",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Understanding security mistakes developers make: Qualitative analysis from Build It, Break It, Fix It",
                    "url": "https://consensus.app/papers/details/f874975787d158a6a2e548fdede8163a/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-65",
            "claim": "Most vulnerabilities come from careless slips that a more attentive developer would avoid",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the controlled review study say about that criterion?": [
        {
            "area": "security",
            "claimId": "security-44",
            "claim": "No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review",
            "grade": "moderate",
            "boundary": "Controlled experiment with 30 developers on one web application; accuracy measured against seeded vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "An Empirical Study on the Effectiveness of Security Code Review",
                    "url": "https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop",
                    "authors": "A. Edmundson et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the diary evidence call that?": [
        {
            "area": "security",
            "claimId": "security-32",
            "claim": "Unusable password policies impose measurable productivity costs and drive users into insecure workarounds",
            "grade": "strong",
            "boundary": "Two organisations, diary and interview data; cost measured in time and workarounds, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The true cost of unusable password policies: password use in the wild",
                    "url": "https://consensus.app/papers/details/e6dd7f689dfe5139a1c0250121dea01b/?utm_source=claude_desktop",
                    "authors": "P. Inglesant et al.",
                    "year": 2010
                },
                {
                    "n": 44,
                    "title": "The compliance budget: managing security behaviour in organisations",
                    "url": "https://consensus.app/papers/details/4c18bccb45dd5a28ba1cfb284139e793/?utm_source=claude_desktop",
                    "authors": "A. Beautement et al.",
                    "year": 2009
                },
                {
                    "n": 45,
                    "title": "Why we hate IT: two surveys on pre-generated and expiring passwords in an academic setting",
                    "url": "https://consensus.app/papers/details/71911f5b957a56afa8c1200b3dd45874/?utm_source=claude_desktop",
                    "authors": "Michael Farcasin et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the difficulty scale predict?": [
        {
            "area": "security",
            "claimId": "security-95",
            "claim": "Lure difficulty on the NIST Phish Scale predicts click rates, from about 7 percent for easy lures to 15 percent for hard ones",
            "grade": "moderate",
            "boundary": "12,511 employees at one firm",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the documentation imply about enforcement?": [
        {
            "area": "security",
            "claimId": "security-100",
            "claim": "Most developers attend to different warning categories depending on the development context, and while two thirds of open-source projects document how to use a static analyser only about a third enforce it for new contributions",
            "grade": "moderate",
            "boundary": "176 projects and 56 developers",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "How developers engage with static analysis tools in different contexts",
                    "url": "https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the ecosystem data predict?": [
        {
            "area": "security",
            "claimId": "security-06",
            "claim": "Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones",
            "grade": "moderate",
            "boundary": "npm ecosystem; maturity measured by age, activity and downloads",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence base actually hold?": [
        {
            "area": "security",
            "claimId": "security-01",
            "claim": "Security activities performed early in the development lifecycle, in requirements and design, are the ones practitioners rate as most impactful",
            "grade": "moderate",
            "boundary": "Practitioner ratings from one agile survey; perceived impact, not measured defect outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-138",
            "claim": "Fixing a vulnerability after release costs a fixed large multiple, such as a hundred times, of fixing it at design time",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the evidence base contain?": [
        {
            "area": "security",
            "claimId": "security-41",
            "claim": "No direct causal evidence exists that threat modelling improves the security of a shipped application, across a review of 109 white and grey literature sources; the absence of evidence is not itself evidence of ineffectiveness",
            "grade": "strong",
            "boundary": "Multivocal review of 109 sources; absence of causal evidence, not evidence of no effect. A question asks what the evidence base contains, never whether threat modelling works",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-54",
            "claim": "Threat modelling has been shown to reduce vulnerabilities in shipped software",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the evidence say about their conviction?": [
        {
            "area": "security",
            "claimId": "security-27",
            "claim": "Repeated security advice is internalised by users as important even when the evidence supporting it is scant",
            "grade": "moderate",
            "boundary": "Same population; the advice studied was password expiry",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        }
    ],
    "What does the evidence say it protects against?": [
        {
            "area": "security",
            "claimId": "security-25",
            "claim": "Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement",
            "grade": "strong",
            "boundary": "Measured on real expired-password histories at one university and confirmed analytically; assumes the attacker holds the old password",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The security of modern password expiration: an algorithmic framework and empirical analysis",
                    "url": "https://consensus.app/papers/details/922c2bacd15c50a4a2e3036476afaf32/?utm_source=claude_desktop",
                    "authors": "Yinqian Zhang et al.",
                    "year": 2010
                },
                {
                    "n": 42,
                    "title": "Quantifying the security advantage of password expiration policies",
                    "url": "https://consensus.app/papers/details/e7c7af3f68d959d1a083a9d5783fd695/?utm_source=claude_desktop",
                    "authors": "Sonia Chiasson et al.",
                    "year": 2015
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the field experiment suggest?": [
        {
            "area": "security",
            "claimId": "security-93",
            "claim": "Informing employees and giving them simulated phishing experience each substantially cut the share who gave away a password, and combining the two added nothing",
            "grade": "moderate",
            "boundary": "Over 10,000 employees of one Dutch ministry",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Informing, simulating experience, or both: A field experiment on phishing risks",
                    "url": "https://consensus.app/papers/details/f4f8a1b2e61159f18cdae4b4de1240dc/?utm_source=claude_desktop",
                    "authors": "A. Baillon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the formal analysis support?": [
        {
            "area": "security",
            "claimId": "security-118",
            "claim": "Under a threat model with phishing, malware and human omission, hardware-bound second factors resist attack scenarios that code-based two-step variants do not",
            "grade": "moderate",
            "boundary": "A formal, automated protocol analysis, not field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "An Extensive Formal Analysis of Multi-factor Authentication Protocols",
                    "url": "https://consensus.app/papers/details/1bb07ecb21ae5bfb9b2a69c7ed2859e6/?utm_source=claude_desktop",
                    "authors": "Charlie Jacomme et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the head-to-head evidence support?": [
        {
            "area": "security",
            "claimId": "security-35",
            "claim": "Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50%",
            "grade": "moderate",
            "boundary": "Tools compared on one benchmark; commercial and open tools of the mid-2010s and 2020s, not one vendor",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the industry curve show since then?": [
        {
            "area": "security",
            "claimId": "security-07",
            "claim": "Industry-wide adoption of software security activities showed little consistent growth until around 2015 and has increased strongly since",
            "grade": "moderate",
            "boundary": "BSIMM participants, firms that chose to be assessed; adoption is self-reported activity, not effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the large observational study predict?": [
        {
            "area": "security",
            "claimId": "security-56",
            "claim": "Code review coverage of pull requests is associated with fewer reported security bugs across thousands of GitHub projects",
            "grade": "moderate",
            "boundary": "3,126 projects, observational; security bugs are reported issues, not confirmed vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "A Large-Scale Study of Modern Code Review and Security in Open Source Projects",
                    "url": "https://consensus.app/papers/details/8b170fbd5bc95b578207f609fca163a2/?utm_source=claude_desktop",
                    "authors": "Christopher Thompson et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the practitioner survey suggest about them?": [
        {
            "area": "security",
            "claimId": "security-02",
            "claim": "The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about",
            "grade": "moderate",
            "boundary": "Same survey; a gap between use and perceived impact, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the study call that certainty?": [
        {
            "area": "security",
            "claimId": "security-27",
            "claim": "Repeated security advice is internalised by users as important even when the evidence supporting it is scant",
            "grade": "moderate",
            "boundary": "Same population; the advice studied was password expiry",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the suppression study warn?": [
        {
            "area": "security",
            "claimId": "security-105",
            "claim": "False positives account for a minor share of warning suppressions in Java projects, and many suppressions introduce technical debt instead",
            "grade": "moderate",
            "boundary": "1,425 open-source projects using FindBugs or SpotBugs; a preprint with few citations, so key the direction",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Quieting the Static: A Study of Static Analysis Alert Suppressions",
                    "url": "https://consensus.app/papers/details/6053aff131b25ba0aaac9e5bbe46fb75/?utm_source=claude_desktop",
                    "authors": "Georgios Liargkovas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the survey gap indicate?": [
        {
            "area": "security",
            "claimId": "security-02",
            "claim": "The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about",
            "grade": "moderate",
            "boundary": "Same survey; a gap between use and perceived impact, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the two-organisation study say about that report?": [
        {
            "area": "security",
            "claimId": "security-09",
            "claim": "Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture",
            "grade": "moderate",
            "boundary": "Two organisations measured; practice and culture instruments differ, so the finding is about the gap, not its size",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon",
                    "url": "https://consensus.app/papers/details/3d29c6c62d75501b955ef1d3bbef8849/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the two-week study suggest?": [
        {
            "area": "security",
            "claimId": "security-113",
            "claim": "Users rated five common two-factor methods highly usable over two weeks of daily logins and found setup mostly easy, with a hardware token and a one-time-password app the exceptions",
            "grade": "moderate",
            "boundary": "72 participants on a simulated banking site plus a 30-participant setup study",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "A Usability Study of Five Two-Factor Authentication Methods",
                    "url": "https://consensus.app/papers/details/cc03fdb7926c53a982709dfc742e636d/?utm_source=claude_desktop",
                    "authors": "Ken Reese et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-114",
            "claim": "People who try two-factor authentication find it too cumbersome for daily use",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the variant evidence suggest about that quarter?": [
        {
            "area": "security",
            "claimId": "security-47",
            "claim": "The choice between STRIDE variants has no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority",
            "grade": "moderate",
            "boundary": "One thesis with human-subject experiments; variants compared on threats elicited, not on vulnerabilities shipped",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An empirical investigation into human judgments of security threats",
                    "url": "https://consensus.app/papers/details/9bdab9d4f9775172a0f0817896d4171b/?utm_source=claude_desktop",
                    "authors": "W. Mbaka",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the vulnerable-change data support?": [
        {
            "area": "security",
            "claimId": "security-46",
            "claim": "Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed",
            "grade": "moderate",
            "boundary": "Ten open-source projects; 1.8 to 24 times more likely, a range that depends on the project",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Identifying the characteristics of vulnerable code changes: an empirical study",
                    "url": "https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does the weakness-category count say?": [
        {
            "area": "security",
            "claimId": "security-11",
            "claim": "Code reviewers do raise security concerns across the great majority of coding weakness categories, so review is a viable security control and not only a quality one",
            "grade": "moderate",
            "boundary": "Breadth over 40 weakness categories in OpenSSL and PHP; says which kinds reviewers can raise, not how often they do. Frequency is -45",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What dominates industrial scanner output?": [
        {
            "area": "security",
            "claimId": "security-37",
            "claim": "False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost",
            "grade": "moderate",
            "boundary": "Industrial settings, mostly C and Java; per-alarm cost measured as inspection time",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xueying Du et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "Mitigating False Positive Static Analysis Warnings: Progress, Challenges, and Opportunities",
                    "url": "https://consensus.app/papers/details/1255de1af4575f33a42c1789e476740a/?utm_source=claude_desktop",
                    "authors": "Zhaoqiang Guo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What dominates their study designs?": [
        {
            "area": "security",
            "claimId": "security-21",
            "claim": "Most primary studies report training as effective regardless of topic or delivery method, but the literature is dominated by small samples and non-experimental pretest-posttest designs",
            "grade": "strong",
            "boundary": "Review of training methods to 2023; the design weakness is of the literature, not of any one programme",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What effect are you actually buying?": [
        {
            "area": "security",
            "claimId": "security-87",
            "claim": "What effect embedded phishing training has comes from the periodic reminder of the threat and not from its content, which employees rarely consume, and rewards do not improve secure behaviour",
            "grade": "moderate",
            "boundary": "One partner company, mixed methods; delaying the training was as effective as immediate delivery",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Content, Nudges and Incentives: A Study on the Effectiveness and Perception of Embedded Phishing Training",
                    "url": "https://consensus.app/papers/details/602a82ebb81e5d7294a5020cbd10d8ad/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What effect did framing have?": [
        {
            "area": "security",
            "claimId": "security-89",
            "claim": "Many employees click every simulated phishing link or none regardless of training, message framing had no effect on later clicks, and the training material went unread",
            "grade": "moderate",
            "boundary": "Three trials in one organisation in 2013",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Going Spear Phishing: Exploring Embedded Training and Awareness",
                    "url": "https://consensus.app/papers/details/489899bdb2e659f28a0af02f97f0690f/?utm_source=claude_desktop",
                    "authors": "Deanna D. Caputo et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What else could explain the gap?": [
        {
            "area": "security",
            "claimId": "security-95",
            "claim": "Lure difficulty on the NIST Phish Scale predicts click rates, from about 7 percent for easy lures to 15 percent for hard ones",
            "grade": "moderate",
            "boundary": "12,511 employees at one firm",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What else does it bring?": [
        {
            "area": "security",
            "claimId": "security-40",
            "claim": "Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings",
            "grade": "moderate",
            "boundary": "Model generations of 2024 and 2025 against SAST on repo-level benchmarks; a later model can move both numbers",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Comparison of Static Application Security Testing Tools and Large Language Models for Repo-level Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/fe8b4a17a0965054aa335e67866cab8b/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Large Language Models Versus Static Code Analysis Tools: A Systematic Benchmark for Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/898b91f3d86f577b964417ea163f6ed7/?utm_source=claude_desktop",
                    "authors": "Damian Gnieciak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains the decline?": [
        {
            "area": "security",
            "claimId": "security-78",
            "claim": "The probability of finding another bug in a bounty programme decays fast, so researchers switch to newly launched programmes where easy vulnerabilities remain",
            "grade": "moderate",
            "boundary": "35 HackerOne programmes in 2014 and 2015",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Given enough eyeballs, all bugs are shallow? Revisiting Eric Raymond with bug bounty programs",
                    "url": "https://consensus.app/papers/details/d031d84729ec5249808f593642f057d2/?utm_source=claude_desktop",
                    "authors": "T. Maillart et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-80",
            "claim": "Raising the bounty is what brings in more valid vulnerability reports",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What flaw did the re-analysis expose in such setups?": [
        {
            "area": "security",
            "claimId": "security-106",
            "claim": "The near-perfect results reported for machine-learned filters of false static analysis alarms came from data leakage and duplicated warnings, and their heuristic labels disagree with human judgment",
            "grade": "moderate",
            "boundary": "A re-analysis of the Golden Features studies on Java projects",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Detecting False Alarms from Automatic Static Analysis Tools: How Far are We?",
                    "url": "https://consensus.app/papers/details/09e9c8a6396450eba73a666d37633dbc/?utm_source=claude_desktop",
                    "authors": "H. Kang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-107",
            "claim": "Machine learning can filter the false alarms out of static analysis output almost perfectly",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened in almost half of cases?": [
        {
            "area": "security",
            "claimId": "security-66",
            "claim": "Developer secure-coding sentiment and practice correlate weakly with security culture and not with organisation size, and after a breach code security does not rise, or rises only briefly, in almost half of cases",
            "grade": "moderate",
            "boundary": "863 developers surveyed, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "“Immediateshortterm3mthsafterthatlol”: Developer Secure-Coding Sentiment, Practice and Culture in Organisations",
                    "url": "https://consensus.app/papers/details/05a915c928b153f686c19375609d7ae2/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-67",
            "claim": "A breach makes an organisation durably more careful about code security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to detection odds?": [
        {
            "area": "security",
            "claimId": "security-57",
            "claim": "Time spent on a review, prior mutual reviews between the pair, and reviewing a bug fix raise the odds that a security defect is caught, while more directories under review, a reviewer's total review load and a file's prior commit count lower them",
            "grade": "moderate",
            "boundary": "Chromium OS only, a case-control study of 890 reviews",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Why Security Defects Go Unnoticed During Code Reviews? A Case-Control Study of the Chromium OS Project",
                    "url": "https://consensus.app/papers/details/b5819a6ec7f5542bb247bdaa9142afee/?utm_source=claude_desktop",
                    "authors": "Rajshakhar Paul et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What happened to personal information use?": [
        {
            "area": "security",
            "claimId": "security-30",
            "claim": "Restrictive composition rules reduce dictionary-word similarity but do not reduce the use of personally meaningful information or password recycling",
            "grade": "moderate",
            "boundary": "One university's policy change; personal information measured by self-report",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Impact of restrictive composition policy on user password choices",
                    "url": "https://consensus.app/papers/details/7153903eceb252e4bc29d7ba599c55a4/?utm_source=claude_desktop",
                    "authors": "John Campbell et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What happened to the wrong patch's acceptance?": [
        {
            "area": "security",
            "claimId": "security-131",
            "claim": "Reviewers reject wrong candidate security patches more easily than they recognise correct ones, and adopt a patch more often when told it came from a security-specialised tool, whether or not it is correct",
            "grade": "moderate",
            "boundary": "72 master's students and a limited set of repair tools",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "On the acceptance by code reviewers of candidate security patches suggested by Automated Program Repair tools",
                    "url": "https://consensus.app/papers/details/dcb7d628a4fb5b84899de318de4fecf4/?utm_source=claude_desktop",
                    "authors": "Aurora Papotti et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-132",
            "claim": "A security patch proposed by a security-specialised tool deserves more trust than one from a generic tool",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to their click rate?": [
        {
            "area": "security",
            "claimId": "security-91",
            "claim": "A mandatory training programme for employees who had clicked at least five simulations did not meaningfully reduce their click rates, which stayed above the rest of the workforce",
            "grade": "moderate",
            "boundary": "One US healthcare system over 20 campaigns",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Evaluation of a mandatory phishing training program for high-risk employees at a US healthcare system",
                    "url": "https://consensus.app/papers/details/9265d7f410215e739ced71eef5140f32/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-92",
            "claim": "Mandatory retraining brings repeat clickers down to the rest of the workforce",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to their later failure rate?": [
        {
            "area": "security",
            "claimId": "security-84",
            "claim": "Recently completing annual cybersecurity awareness training has no significant relationship with failing a phishing simulation, and embedded phishing training changes failure rates by a negligible absolute amount",
            "grade": "strong",
            "boundary": "An 8-month randomised experiment over 19,500 healthcare employees, reproduced at a 12,511-employee financial firm and consistent with a 15-month study of 14,000; all measure simulated phishing, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Understanding the Efficacy of Phishing Training in Practice",
                    "url": "https://consensus.app/papers/details/d5c189f5c7c6587292aa5d336e8f5574/?utm_source=claude_desktop",
                    "authors": "Grant Ho et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale",
                    "url": "https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop",
                    "authors": "Andrew T. Rozema et al.",
                    "year": 2025
                },
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-85",
            "claim": "Employees who completed this year's awareness training click fewer phishing emails",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happens to false positives?": [
        {
            "area": "security",
            "claimId": "security-40",
            "claim": "Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings",
            "grade": "moderate",
            "boundary": "Model generations of 2024 and 2025 against SAST on repo-level benchmarks; a later model can move both numbers",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Comparison of Static Application Security Testing Tools and Large Language Models for Repo-level Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/fe8b4a17a0965054aa335e67866cab8b/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Large Language Models Versus Static Code Analysis Tools: A Systematic Benchmark for Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/898b91f3d86f577b964417ea163f6ed7/?utm_source=claude_desktop",
                    "authors": "Damian Gnieciak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens when that phone is lost?": [
        {
            "area": "security",
            "claimId": "security-116",
            "claim": "Many users of two major consumer account providers would lose access to their account on losing a single authentication device, and account security differs significantly between the two providers",
            "grade": "moderate",
            "boundary": "A study of real users' MFA and recovery settings on Google and Apple accounts",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Evaluating the Influence of Multi-Factor Authentication and Recovery Settings on the Security and Accessibility of User Accounts",
                    "url": "https://consensus.app/papers/details/f7320263cac45761ad718dff8d2d5d81/?utm_source=claude_desktop",
                    "authors": "Andre Büttner et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-117",
            "claim": "Once multi-factor authentication is switched on, account recovery needs no further care",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happens when the compliance budget runs out?": [
        {
            "area": "security",
            "claimId": "security-32",
            "claim": "Unusable password policies impose measurable productivity costs and drive users into insecure workarounds",
            "grade": "strong",
            "boundary": "Two organisations, diary and interview data; cost measured in time and workarounds, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The true cost of unusable password policies: password use in the wild",
                    "url": "https://consensus.app/papers/details/e6dd7f689dfe5139a1c0250121dea01b/?utm_source=claude_desktop",
                    "authors": "P. Inglesant et al.",
                    "year": 2010
                },
                {
                    "n": 44,
                    "title": "The compliance budget: managing security behaviour in organisations",
                    "url": "https://consensus.app/papers/details/4c18bccb45dd5a28ba1cfb284139e793/?utm_source=claude_desktop",
                    "authors": "A. Beautement et al.",
                    "year": 2009
                },
                {
                    "n": 45,
                    "title": "Why we hate IT: two surveys on pre-generated and expiring passwords in an academic setting",
                    "url": "https://consensus.app/papers/details/71911f5b957a56afa8c1200b3dd45874/?utm_source=claude_desktop",
                    "authors": "Michael Farcasin et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is the likely audit result?": [
        {
            "area": "security",
            "claimId": "security-14",
            "claim": "Vulnerability detection effort concentrates in the testing phase rather than being distributed across the lifecycle, despite the lifecycle-wide guidance in secure-SDLC models",
            "grade": "moderate",
            "boundary": "One Python security-smells study, so the testing-phase concentration is observed in one language community",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the main risk in that setup?": [
        {
            "area": "security",
            "claimId": "security-116",
            "claim": "Many users of two major consumer account providers would lose access to their account on losing a single authentication device, and account security differs significantly between the two providers",
            "grade": "moderate",
            "boundary": "A study of real users' MFA and recovery settings on Google and Apple accounts",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Evaluating the Influence of Multi-Factor Authentication and Recovery Settings on the Security and Accessibility of User Accounts",
                    "url": "https://consensus.app/papers/details/f7320263cac45761ad718dff8d2d5d81/?utm_source=claude_desktop",
                    "authors": "Andre Büttner et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-117",
            "claim": "Once multi-factor authentication is switched on, account recovery needs no further care",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is the rational reason?": [
        {
            "area": "security",
            "claimId": "security-78",
            "claim": "The probability of finding another bug in a bounty programme decays fast, so researchers switch to newly launched programmes where easy vulnerabilities remain",
            "grade": "moderate",
            "boundary": "35 HackerOne programmes in 2014 and 2015",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Given enough eyeballs, all bugs are shallow? Revisiting Eric Raymond with bug bounty programs",
                    "url": "https://consensus.app/papers/details/d031d84729ec5249808f593642f057d2/?utm_source=claude_desktop",
                    "authors": "T. Maillart et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-80",
            "claim": "Raising the bounty is what brings in more valid vulnerability reports",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What kind of evidence favours the key?": [
        {
            "area": "security",
            "claimId": "security-118",
            "claim": "Under a threat model with phishing, malware and human omission, hardware-bound second factors resist attack scenarios that code-based two-step variants do not",
            "grade": "moderate",
            "boundary": "A formal, automated protocol analysis, not field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "An Extensive Formal Analysis of Multi-factor Authentication Protocols",
                    "url": "https://consensus.app/papers/details/1bb07ecb21ae5bfb9b2a69c7ed2859e6/?utm_source=claude_desktop",
                    "authors": "Charlie Jacomme et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What kind of evidence supports it?": [
        {
            "area": "security",
            "claimId": "security-56",
            "claim": "Code review coverage of pull requests is associated with fewer reported security bugs across thousands of GitHub projects",
            "grade": "moderate",
            "boundary": "3,126 projects, observational; security bugs are reported issues, not confirmed vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "A Large-Scale Study of Modern Code Review and Security in Open Source Projects",
                    "url": "https://consensus.app/papers/details/8b170fbd5bc95b578207f609fca163a2/?utm_source=claude_desktop",
                    "authors": "Christopher Thompson et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What kind of problem do most such questions show?": [
        {
            "area": "security",
            "claimId": "security-101",
            "claim": "The most common question developers ask online about static analysis alerts is how to ignore or filter them, followed by how to confirm a false positive",
            "grade": "moderate",
            "boundary": "280 Stack Overflow questions",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Challenges with Responding to Static Analysis Tool Alerts",
                    "url": "https://consensus.app/papers/details/59d26f3358295ee8aba0ddc214a2e57a/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What kind of reuse dominated?": [
        {
            "area": "security",
            "claimId": "security-31",
            "claim": "Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength",
            "grade": "moderate",
            "boundary": "A 154-participant in-situ study; password manager users were few, so the null on manager use is weak",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Let's Go in for a Closer Look: Observing Passwords in Their Natural Habitat",
                    "url": "https://consensus.app/papers/details/a70f8c73c2c851529472c75950d8d7f8/?utm_source=claude_desktop",
                    "authors": "Sarah Pearman et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What knowledge gap commonly remained?": [
        {
            "area": "security",
            "claimId": "security-20",
            "claim": "Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30%",
            "grade": "moderate",
            "boundary": "Systematic review of residual risk; thresholds vary by study and by what counts as susceptibility",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A Systematic Review of Residual Risk in Cybersecurity Awareness Training",
                    "url": "https://consensus.app/papers/details/42d94ee1679053b7965842977a012fcc/?utm_source=claude_desktop",
                    "authors": "Venkat Laxmi Sateesh Nutulapati",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits that inference?": [
        {
            "area": "security",
            "claimId": "security-90",
            "claim": "Across six US healthcare institutions about one in seven simulated phishing emails was clicked, and repeated campaigns were associated with lower odds of a later click",
            "grade": "moderate",
            "boundary": "2.97 million emails from 2011 to 2018; an association in which campaigns and awareness efforts are confounded",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Assessment of Employee Susceptibility to Phishing Attacks at US Health Care Institutions",
                    "url": "https://consensus.app/papers/details/28279c39a2965a8aad6ce1ec84f2446a/?utm_source=claude_desktop",
                    "authors": "W. Gordon et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What limits the security benefit?": [
        {
            "area": "security",
            "claimId": "security-45",
            "claim": "Security defects are not prevalently discussed in code review, so security coverage is thin even where reviewers are capable of it",
            "grade": "moderate",
            "boundary": "OpenStack and Qt; 614 of 20,995 keyword-matched comments were security-related, so prevalence is a share of comments while -11 counts categories. Both hold",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What mainly separates the two groups?": [
        {
            "area": "security",
            "claimId": "security-83",
            "claim": "Hackers and testers follow similar vulnerability-discovery processes and differ in results mainly through security knowledge and experience",
            "grade": "moderate",
            "boundary": "25 interviews",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Hackers vs. Testers: A Comparison of Software Vulnerability Discovery Processes",
                    "url": "https://consensus.app/papers/details/8a44b53442b85a7e92f2356056641e1f/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What makes simulation training work?": [
        {
            "area": "security",
            "claimId": "security-23",
            "claim": "Simulation-based phishing training reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once",
            "grade": "moderate",
            "boundary": "Review of phishing simulation studies, mostly organisational; adaptive means tailored to prior click behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Assessing the Efficacy of Security Awareness Training in Mitigating Phishing Attacks: A Review",
                    "url": "https://consensus.app/papers/details/8f15fb217be058818a72ff5f9474423e/?utm_source=claude_desktop",
                    "authors": "2025",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What minimums did the studies use?": [
        {
            "area": "security",
            "claimId": "security-28",
            "claim": "Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity",
            "grade": "strong",
            "boundary": "Lab and online studies of policy variants; length policies had minimums of 12 to 16 characters",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                },
                {
                    "n": 29,
                    "title": "Of passwords and people: measuring the effect of password-composition policies",
                    "url": "https://consensus.app/papers/details/1d2a5ef5118255ba8a45a84333f3f756/?utm_source=claude_desktop",
                    "authors": "Saranga Komanduri et al.",
                    "year": 2011
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-55",
            "claim": "Character-class complexity rules produce stronger passwords than length requirements do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What moved most clearly?": [
        {
            "area": "security",
            "claimId": "security-03",
            "claim": "Adoption of a bundle of measurable repository security practices is associated with fewer open vulnerabilities and substantially faster remediation and dependency-update times",
            "grade": "moderate",
            "boundary": "npm packages, observational; remediation and update times, not exploit outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What obstacles do developers name?": [
        {
            "area": "security",
            "claimId": "security-73",
            "claim": "Developers are self-motivated toward security, and the obstacles they name are organisational and process support rather than individual disregard",
            "grade": "moderate",
            "boundary": "123 North American developers, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "'Think secure from the beginning': A Survey with Software Developers",
                    "url": "https://consensus.app/papers/details/19b050ca24fd589cb4a2cdff4fc7bede/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What order did assessed firms actually follow?": [
        {
            "area": "security",
            "claimId": "security-08",
            "claim": "Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them",
            "grade": "moderate",
            "boundary": "Same BSIMM population; the order is of adoption, not of value",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What order do organisations actually adopt?": [
        {
            "area": "security",
            "claimId": "security-08",
            "claim": "Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them",
            "grade": "moderate",
            "boundary": "Same BSIMM population; the order is of adoption, not of value",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What order does adoption actually take?": [
        {
            "area": "security",
            "claimId": "security-08",
            "claim": "Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them",
            "grade": "moderate",
            "boundary": "Same BSIMM population; the order is of adoption, not of value",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What outcome was most common after a raised concern?": [
        {
            "area": "security",
            "claimId": "security-12",
            "claim": "A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation",
            "grade": "moderate",
            "boundary": "Same two projects; 30 to 36 percent acknowledged, 18 to 20 percent unfixed over disagreement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What predicted review accuracy?": [
        {
            "area": "security",
            "claimId": "security-44",
            "claim": "No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review",
            "grade": "moderate",
            "boundary": "Controlled experiment with 30 developers on one web application; accuracy measured against seeded vulnerabilities",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "An Empirical Study on the Effectiveness of Security Code Review",
                    "url": "https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop",
                    "authors": "A. Edmundson et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What produced that confidence?": [
        {
            "area": "security",
            "claimId": "security-27",
            "claim": "Repeated security advice is internalised by users as important even when the evidence supporting it is scant",
            "grade": "moderate",
            "boundary": "Same population; the advice studied was password expiry",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        }
    ],
    "What produced the conviction?": [
        {
            "area": "security",
            "claimId": "security-27",
            "claim": "Repeated security advice is internalised by users as important even when the evidence supporting it is scant",
            "grade": "moderate",
            "boundary": "Same population; the advice studied was password expiry",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        }
    ],
    "What raised adoption most?": [
        {
            "area": "security",
            "claimId": "security-112",
            "claim": "Messaging that addresses users' motivations and mental models, and design patterns proven in other fields, raised two-factor adoption in controlled experiments averaging over 600,000 participants each",
            "grade": "moderate",
            "boundary": "One social network's own users; effect sizes are per experiment",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Driving 2FA Adoption at Scale: Optimizing Two-Factor Authentication Notification Design Patterns",
                    "url": "https://consensus.app/papers/details/77747ca9e5fb55ffb1b7220bc19d137e/?utm_source=claude_desktop",
                    "authors": "Maximilian Golla et al.",
                    "year": null
                }
            ]
        }
    ],
    "What raised detection most in experiments?": [
        {
            "area": "security",
            "claimId": "security-42",
            "claim": "Simply asking a reviewer to focus on security during code review increases the probability of vulnerability detection roughly eightfold, and adding a security checklist on top produces no further significant improvement",
            "grade": "moderate",
            "boundary": "One controlled experiment with 150 developers on one vulnerability type; the checklist null is about adding it to a security prompt",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Less is More: Supporting Developers in Vulnerability Detection during Code Review",
                    "url": "https://consensus.app/papers/details/2cc85dc537625b55892839147a065072/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What raised the odds of catching one?": [
        {
            "area": "security",
            "claimId": "security-57",
            "claim": "Time spent on a review, prior mutual reviews between the pair, and reviewing a bug fix raise the odds that a security defect is caught, while more directories under review, a reviewer's total review load and a file's prior commit count lower them",
            "grade": "moderate",
            "boundary": "Chromium OS only, a case-control study of 890 reviews",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Why Security Defects Go Unnoticed During Code Reviews? A Case-Control Study of the Chromium OS Project",
                    "url": "https://consensus.app/papers/details/b5819a6ec7f5542bb247bdaa9142afee/?utm_source=claude_desktop",
                    "authors": "Rajshakhar Paul et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What raises detection most?": [
        {
            "area": "security",
            "claimId": "security-39",
            "claim": "Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone",
            "grade": "moderate",
            "boundary": "One study of web applications against the OWASP Top Ten; more classes, not necessarily more true findings",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "On Combining Static, Dynamic and Interactive Analysis Security Testing Tools to Improve OWASP Top Ten Security Vulnerability Detection in Web Applications",
                    "url": "https://consensus.app/papers/details/3468d12429bb5289aa91c09bd2210d6c/?utm_source=claude_desktop",
                    "authors": "Francesc Mateo Tudela et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What reasons did the Java study find alongside false positives?": [
        {
            "area": "security",
            "claimId": "security-105",
            "claim": "False positives account for a minor share of warning suppressions in Java projects, and many suppressions introduce technical debt instead",
            "grade": "moderate",
            "boundary": "1,425 open-source projects using FindBugs or SpotBugs; a preprint with few citations, so key the direction",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Quieting the Static: A Study of Static Analysis Alert Suppressions",
                    "url": "https://consensus.app/papers/details/6053aff131b25ba0aaac9e5bbe46fb75/?utm_source=claude_desktop",
                    "authors": "Georgios Liargkovas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What residual risk does the review predict?": [
        {
            "area": "security",
            "claimId": "security-20",
            "claim": "Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30%",
            "grade": "moderate",
            "boundary": "Systematic review of residual risk; thresholds vary by study and by what counts as susceptibility",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A Systematic Review of Residual Risk in Cybersecurity Awareness Training",
                    "url": "https://consensus.app/papers/details/42d94ee1679053b7965842977a012fcc/?utm_source=claude_desktop",
                    "authors": "Venkat Laxmi Sateesh Nutulapati",
                    "year": 2026
                }
            ]
        }
    ],
    "What residual susceptibility is common?": [
        {
            "area": "security",
            "claimId": "security-20",
            "claim": "Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30%",
            "grade": "moderate",
            "boundary": "Systematic review of residual risk; thresholds vary by study and by what counts as susceptibility",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A Systematic Review of Residual Risk in Cybersecurity Awareness Training",
                    "url": "https://consensus.app/papers/details/42d94ee1679053b7965842977a012fcc/?utm_source=claude_desktop",
                    "authors": "Venkat Laxmi Sateesh Nutulapati",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk does the suppression study attach to it?": [
        {
            "area": "security",
            "claimId": "security-104",
            "claim": "Suppressions of static analysis warnings grow continuously over a project's life, about half of them affect no warning at all, and some unintentionally hide future warnings",
            "grade": "moderate",
            "boundary": "46 Python projects plus projects in two other languages, four analysers",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "An Empirical Study of Suppressed Static Analysis Warnings",
                    "url": "https://consensus.app/papers/details/1a279072835c5ce585e9e54e0e266d2f/?utm_source=claude_desktop",
                    "authors": "Huimin Hu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share are false positives?": [
        {
            "area": "security",
            "claimId": "security-105",
            "claim": "False positives account for a minor share of warning suppressions in Java projects, and many suppressions introduce technical debt instead",
            "grade": "moderate",
            "boundary": "1,425 open-source projects using FindBugs or SpotBugs; a preprint with few citations, so key the direction",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Quieting the Static: A Study of Static Analysis Alert Suppressions",
                    "url": "https://consensus.app/papers/details/6053aff131b25ba0aaac9e5bbe46fb75/?utm_source=claude_desktop",
                    "authors": "Georgios Liargkovas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share did the programmes account for?": [
        {
            "area": "security",
            "claimId": "security-76",
            "claim": "Vulnerability reward programmes accounted for about a quarter of patched vulnerabilities in Chrome and Firefox security advisories over three years, at a cost below hiring full-time security researchers",
            "grade": "moderate",
            "boundary": "Two browser programmes from 2010 to 2013",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "An Empirical Study of Vulnerability Rewards Programs",
                    "url": "https://consensus.app/papers/details/588c8209b8be5132aae04e3ed8e2f0b6/?utm_source=claude_desktop",
                    "authors": "Matthew Finifter et al.",
                    "year": null
                }
            ]
        }
    ],
    "What share of alerts was actionable?": [
        {
            "area": "security",
            "claimId": "security-102",
            "claim": "Between 27 and 50 percent of alerts from a commercial analyser were actionable across five long-running projects, the fixes were two to seven lines, and developers still took a median of 96 days to fix them",
            "grade": "moderate",
            "boundary": "Linux, Firefox, Samba, Kodi and Ovirt-engine after five or more years of Coverity use",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "How Do Developers Act on Static Analysis Alerts? An Empirical Study of Coverity Usage",
                    "url": "https://consensus.app/papers/details/618f61c98d3756238f33bcee5c19a486/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-103",
            "claim": "An actionable static analysis alert gets fixed promptly once it is raised",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share should you expect?": [
        {
            "area": "security",
            "claimId": "security-45",
            "claim": "Security defects are not prevalently discussed in code review, so security coverage is thin even where reviewers are capable of it",
            "grade": "moderate",
            "boundary": "OpenStack and Qt; 614 of 20,995 keyword-matched comments were security-related, so prevalence is a share of comments while -11 counts categories. Both hold",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share was actually addressed?": [
        {
            "area": "security",
            "claimId": "security-12",
            "claim": "A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation",
            "grade": "moderate",
            "boundary": "Same two projects; 30 to 36 percent acknowledged, 18 to 20 percent unfixed over disagreement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What shortens resolution time most?": [
        {
            "area": "security",
            "claimId": "security-62",
            "claim": "A security issue report is resolved sooner when the first reaction is fast and when it references a known vulnerability, and most reports carry no reproduction data",
            "grade": "moderate",
            "boundary": "3,493 reports in 182 GitHub projects; association, not a trial",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "How do developers deal with security issue reports on GitHub?",
                    "url": "https://consensus.app/papers/details/9b77bd7dc1f2510e982eefa8195b5ab9/?utm_source=claude_desktop",
                    "authors": "Noah Bühlmann et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What should you expect in practice?": [
        {
            "area": "security",
            "claimId": "security-106",
            "claim": "The near-perfect results reported for machine-learned filters of false static analysis alarms came from data leakage and duplicated warnings, and their heuristic labels disagree with human judgment",
            "grade": "moderate",
            "boundary": "A re-analysis of the Golden Features studies on Java projects",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Detecting False Alarms from Automatic Static Analysis Tools: How Far are We?",
                    "url": "https://consensus.app/papers/details/09e9c8a6396450eba73a666d37633dbc/?utm_source=claude_desktop",
                    "authors": "H. Kang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-107",
            "claim": "Machine learning can filter the false alarms out of static analysis output almost perfectly",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What was the second most common question?": [
        {
            "area": "security",
            "claimId": "security-101",
            "claim": "The most common question developers ask online about static analysis alerts is how to ignore or filter them, followed by how to confirm a false positive",
            "grade": "moderate",
            "boundary": "280 Stack Overflow questions",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Challenges with Responding to Static Analysis Tool Alerts",
                    "url": "https://consensus.app/papers/details/59d26f3358295ee8aba0ddc214a2e57a/?utm_source=claude_desktop",
                    "authors": "Nasif Imtiaz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What weakens that evidence base?": [
        {
            "area": "security",
            "claimId": "security-21",
            "claim": "Most primary studies report training as effective regardless of topic or delivery method, but the literature is dominated by small samples and non-experimental pretest-posttest designs",
            "grade": "strong",
            "boundary": "Review of training methods to 2023; the design weakness is of the literature, not of any one programme",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "When did adoption start growing strongly?": [
        {
            "area": "security",
            "claimId": "security-07",
            "claim": "Industry-wide adoption of software security activities showed little consistent growth until around 2015 and has increased strongly since",
            "grade": "moderate",
            "boundary": "BSIMM participants, firms that chose to be assessed; adoption is self-reported activity, not effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Where did most say they would look?": [
        {
            "area": "security",
            "claimId": "security-66",
            "claim": "Developer secure-coding sentiment and practice correlate weakly with security culture and not with organisation size, and after a breach code security does not rise, or rises only briefly, in almost half of cases",
            "grade": "moderate",
            "boundary": "863 developers surveyed, self-report",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "“Immediateshortterm3mthsafterthatlol”: Developer Secure-Coding Sentiment, Practice and Culture in Organisations",
                    "url": "https://consensus.app/papers/details/05a915c928b153f686c19375609d7ae2/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-67",
            "claim": "A breach makes an organisation durably more careful about code security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where did the cost appear?": [
        {
            "area": "security",
            "claimId": "security-32",
            "claim": "Unusable password policies impose measurable productivity costs and drive users into insecure workarounds",
            "grade": "strong",
            "boundary": "Two organisations, diary and interview data; cost measured in time and workarounds, not breaches",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The true cost of unusable password policies: password use in the wild",
                    "url": "https://consensus.app/papers/details/e6dd7f689dfe5139a1c0250121dea01b/?utm_source=claude_desktop",
                    "authors": "P. Inglesant et al.",
                    "year": 2010
                },
                {
                    "n": 44,
                    "title": "The compliance budget: managing security behaviour in organisations",
                    "url": "https://consensus.app/papers/details/4c18bccb45dd5a28ba1cfb284139e793/?utm_source=claude_desktop",
                    "authors": "A. Beautement et al.",
                    "year": 2009
                },
                {
                    "n": 45,
                    "title": "Why we hate IT: two surveys on pre-generated and expiring passwords in an academic setting",
                    "url": "https://consensus.app/papers/details/71911f5b957a56afa8c1200b3dd45874/?utm_source=claude_desktop",
                    "authors": "Michael Farcasin et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Where did their security thinking move?": [
        {
            "area": "security",
            "claimId": "security-75",
            "claim": "AI coding assistants shift developers' security thinking from writing code to reviewing it, and no observed participant stated a security requirement in an initial prompt even when they knew it",
            "grade": "moderate",
            "boundary": "15 professional engineers interviewed and observed; a 2026 preprint with few citations, so key the direction and not the number",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "From Preventive to Reactive: How AI Coding Assistants Transform Developers' Security Awareness",
                    "url": "https://consensus.app/papers/details/7afa859117815779b0db608df9082877/?utm_source=claude_desktop",
                    "authors": "Faisal Haque Bappy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do they actually struggle?": [
        {
            "area": "security",
            "claimId": "security-123",
            "claim": "Java developers struggle to use cryptographic algorithms correctly while feeling confident about choosing the right concepts, find the APIs too low-level, and prefer task-based interfaces",
            "grade": "moderate",
            "boundary": "100 forum posts, 100 repositories and 48 surveyed developers",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "\"Jumping Through Hoops\": Why do Java Developers Struggle with Cryptography APIs?",
                    "url": "https://consensus.app/papers/details/49686d301dc354088bebfaebb98b571f/?utm_source=claude_desktop",
                    "authors": "Sarah Nadi et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-120",
            "claim": "Cryptographic API misuse marks a developer who lacks the competence to use the library",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where does detection actually concentrate?": [
        {
            "area": "security",
            "claimId": "security-14",
            "claim": "Vulnerability detection effort concentrates in the testing phase rather than being distributed across the lifecycle, despite the lifecycle-wide guidance in secure-SDLC models",
            "grade": "moderate",
            "boundary": "One Python security-smells study, so the testing-phase concentration is observed in one language community",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does detection effort actually concentrate?": [
        {
            "area": "security",
            "claimId": "security-14",
            "claim": "Vulnerability detection effort concentrates in the testing phase rather than being distributed across the lifecycle, despite the lifecycle-wide guidance in secure-SDLC models",
            "grade": "moderate",
            "boundary": "One Python security-smells study, so the testing-phase concentration is observed in one language community",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does format actually matter?": [
        {
            "area": "security",
            "claimId": "security-24",
            "claim": "Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes",
            "grade": "moderate",
            "boundary": "One study with three delivery methods, measured at knowledge, attitude and behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Assessment of the Impact of Information Security Awareness Training Methods on Knowledge, Attitude, and Behavior",
                    "url": "https://consensus.app/papers/details/a4a9d32a8f545c3d86d51a989067b914/?utm_source=claude_desktop",
                    "authors": "Bader Alkhazi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does its adoption actually sit?": [
        {
            "area": "security",
            "claimId": "security-13",
            "claim": "Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review",
            "grade": "moderate",
            "boundary": "Survey and multivocal review; adoption is self-reported and informal threat modelling would not count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does that effect come from?": [
        {
            "area": "security",
            "claimId": "security-87",
            "claim": "What effect embedded phishing training has comes from the periodic reminder of the threat and not from its content, which employees rarely consume, and rewards do not improve secure behaviour",
            "grade": "moderate",
            "boundary": "One partner company, mixed methods; delaying the training was as effective as immediate delivery",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Content, Nudges and Incentives: A Study on the Effectiveness and Perception of Embedded Phishing Training",
                    "url": "https://consensus.app/papers/details/602a82ebb81e5d7294a5020cbd10d8ad/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where does the bundle pay off most?": [
        {
            "area": "security",
            "claimId": "security-06",
            "claim": "Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones",
            "grade": "moderate",
            "boundary": "npm ecosystem; maturity measured by age, activity and downloads",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does the ecosystem data say the return concentrates?": [
        {
            "area": "security",
            "claimId": "security-06",
            "claim": "Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones",
            "grade": "moderate",
            "boundary": "npm ecosystem; maturity measured by age, activity and downloads",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does the evidence say those two part ways?": [
        {
            "area": "security",
            "claimId": "security-19",
            "claim": "Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis",
            "grade": "strong",
            "boundary": "Same meta-analysis; behaviour measured mostly by phishing-click proxies, so the null is about that measure",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where was the effect large?": [
        {
            "area": "security",
            "claimId": "security-18",
            "claim": "Security awareness training produces a large positive effect on knowledge and attitudes",
            "grade": "strong",
            "boundary": "Meta-analysis of end-user training; knowledge and attitudes measured shortly after training",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Security Education, Training, and Awareness Programs: Literature Review",
                    "url": "https://consensus.app/papers/details/45d215934c785a7c96cadc2ab0c94348/?utm_source=claude_desktop",
                    "authors": "Siqi Hu et al.",
                    "year": 2021
                },
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where were formats nearly equivalent?": [
        {
            "area": "security",
            "claimId": "security-24",
            "claim": "Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes",
            "grade": "moderate",
            "boundary": "One study with three delivery methods, measured at knowledge, attitude and behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Assessment of the Impact of Information Security Awareness Training Methods on Knowledge, Attitude, and Behavior",
                    "url": "https://consensus.app/papers/details/a4a9d32a8f545c3d86d51a989067b914/?utm_source=claude_desktop",
                    "authors": "Bader Alkhazi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which activities did they count as security-relevant?": [
        {
            "area": "security",
            "claimId": "security-70",
            "claim": "App developers treat only writing code and choosing an SDK as security-relevant and disregard the surrounding activities, so behaviour that looks secure often has no security rationale behind it",
            "grade": "moderate",
            "boundary": "44 task participants and 274 surveyed app developers, mostly solo or small teams",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Schrödinger's Security: Opening the Box on App Developers' Security Rationale",
                    "url": "https://consensus.app/papers/details/a860545d778951d1913212d3f85ba822/?utm_source=claude_desktop",
                    "authors": "D. Linden et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which activity had a security rationale?": [
        {
            "area": "security",
            "claimId": "security-70",
            "claim": "App developers treat only writing code and choosing an SDK as security-relevant and disregard the surrounding activities, so behaviour that looks secure often has no security rationale behind it",
            "grade": "moderate",
            "boundary": "44 task participants and 274 surveyed app developers, mostly solo or small teams",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Schrödinger's Security: Opening the Box on App Developers' Security Rationale",
                    "url": "https://consensus.app/papers/details/a860545d778951d1913212d3f85ba822/?utm_source=claude_desktop",
                    "authors": "D. Linden et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which addresses the more common flaw class?": [
        {
            "area": "security",
            "claimId": "security-64",
            "claim": "In a secure-programming contest, vulnerabilities from misunderstanding a security concept appeared in 78 percent of projects while simple mistakes appeared in 21 percent",
            "grade": "moderate",
            "boundary": "94 contest submissions by teams with baseline security experience; not production code",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Understanding security mistakes developers make: Qualitative analysis from Build It, Break It, Fix It",
                    "url": "https://consensus.app/papers/details/f874975787d158a6a2e548fdede8163a/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-65",
            "claim": "Most vulnerabilities come from careless slips that a more attentive developer would avoid",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which changes carry most risk?": [
        {
            "area": "security",
            "claimId": "security-46",
            "claim": "Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed",
            "grade": "moderate",
            "boundary": "Ten open-source projects; 1.8 to 24 times more likely, a range that depends on the project",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Identifying the characteristics of vulnerable code changes: an empirical study",
                    "url": "https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which checks matter most?": [
        {
            "area": "security",
            "claimId": "security-04",
            "claim": "Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count",
            "grade": "moderate",
            "boundary": "npm and PyPI Scorecard data; R² of 9 to 12 percent, so the ranking holds and the effect is small",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Do Software Security Practices Yield Fewer Vulnerabilities?",
                    "url": "https://consensus.app/papers/details/c28244a36db75e15b1825779fc30b771/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which choice did the Chromium data favour?": [
        {
            "area": "security",
            "claimId": "security-43",
            "claim": "Linus's Law does not hold for vulnerabilities: files reviewed by more developers are counter-intuitively more likely to be vulnerable, while files reviewed by developers with prior vulnerability-fixing experience are less so",
            "grade": "moderate",
            "boundary": "Chromium only; the association held after controlling for file size, and reviewer security experience reverses it",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "An empirical investigation of socio-technical code review metrics and security vulnerabilities",
                    "url": "https://consensus.app/papers/details/f6f55eb3001c5e79842a52f22150f282/?utm_source=claude_desktop",
                    "authors": "Andrew Meneely et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which cohort did the data single out?": [
        {
            "area": "security",
            "claimId": "security-96",
            "claim": "Susceptibility to phishing falls about 7 percent per year of tenure while reporting rises by a similar amount, and new hires in their first 90 days are markedly more susceptible than tenured staff",
            "grade": "moderate",
            "boundary": "About 300,000 participants at one multinational; the new-hire figure is observational telemetry from 237 organisations",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Old Hands Won’t Click So Easily - Findings of a Large-Scale Phishing Simulation",
                    "url": "https://consensus.app/papers/details/b91a7f6635d15044964b957084761bf2/?utm_source=claude_desktop",
                    "authors": "Cedric Westholt et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "Human cyber risk in the onboarding process: a quantitative assessment of phishing susceptibility among new hires",
                    "url": "https://consensus.app/papers/details/0aacaf950a115bc189fdb16e4c067e5c/?utm_source=claude_desktop",
                    "authors": "Serpil Sevimli Deniz et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which combination did the data mark highest risk?": [
        {
            "area": "security",
            "claimId": "security-46",
            "claim": "Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed",
            "grade": "moderate",
            "boundary": "Ten open-source projects; 1.8 to 24 times more likely, a range that depends on the project",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Identifying the characteristics of vulnerable code changes: an empirical study",
                    "url": "https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which condition worked against detection?": [
        {
            "area": "security",
            "claimId": "security-57",
            "claim": "Time spent on a review, prior mutual reviews between the pair, and reviewing a bug fix raise the odds that a security defect is caught, while more directories under review, a reviewer's total review load and a file's prior commit count lower them",
            "grade": "moderate",
            "boundary": "Chromium OS only, a case-control study of 890 reviews",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Why Security Defects Go Unnoticed During Code Reviews? A Case-Control Study of the Chromium OS Project",
                    "url": "https://consensus.app/papers/details/b5819a6ec7f5542bb247bdaa9142afee/?utm_source=claude_desktop",
                    "authors": "Rajshakhar Paul et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which design reduced susceptibility most?": [
        {
            "area": "security",
            "claimId": "security-23",
            "claim": "Simulation-based phishing training reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once",
            "grade": "moderate",
            "boundary": "Review of phishing simulation studies, mostly organisational; adaptive means tailored to prior click behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Assessing the Efficacy of Security Awareness Training in Mitigating Phishing Attacks: A Review",
                    "url": "https://consensus.app/papers/details/8f15fb217be058818a72ff5f9474423e/?utm_source=claude_desktop",
                    "authors": "2025",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which did the data favour reviewing?": [
        {
            "area": "security",
            "claimId": "security-46",
            "claim": "Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed",
            "grade": "moderate",
            "boundary": "Ten open-source projects; 1.8 to 24 times more likely, a range that depends on the project",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Identifying the characteristics of vulnerable code changes: an empirical study",
                    "url": "https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which did the experiments support for security?": [
        {
            "area": "security",
            "claimId": "security-124",
            "claim": "Security advice integrated into the API or the IDE, with fix suggestions, significantly improved code security: 73 percent of participants who saw it fixed their insecure code, and an IDE plugin both raised security and sped up cryptographic tasks",
            "grade": "moderate",
            "boundary": "Controlled experiments with 53 and 24 developers",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Developers Deserve Security Warnings, Too: On the Effect of Integrated Security Advice on Cryptographic API Misuse",
                    "url": "https://consensus.app/papers/details/e2cd777307d35f39bbe95ebd3e8cf902/?utm_source=claude_desktop",
                    "authors": "P. Gorski et al.",
                    "year": null
                },
                {
                    "n": 112,
                    "title": "Securing Your Crypto-API Usage Through Tool Support - A Usability Study",
                    "url": "https://consensus.app/papers/details/d435fb4cfba3505fa858567e60e835b7/?utm_source=claude_desktop",
                    "authors": "Stefan Krüger et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which did the long-term study support?": [
        {
            "area": "security",
            "claimId": "security-86",
            "claim": "Embedded training delivered on a failed simulation can make employees more susceptible rather than less, while using employees as a crowd-sourced reporting mechanism detects new campaigns fast at an acceptable operational load",
            "grade": "moderate",
            "boundary": "15 months and 14,000 employees at one company",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study",
                    "url": "https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop",
                    "authors": "Daniele Lain et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which factor correlated with practice use?": [
        {
            "area": "security",
            "claimId": "security-16",
            "claim": "Training is positively correlated with security practice use, while perceived ease of use and perceived effectiveness are not consistently correlated with it",
            "grade": "moderate",
            "boundary": "One IBM case study and a practitioner survey; correlation, not a trial",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Surveying Security Practice Adherence in Software Development",
                    "url": "https://consensus.app/papers/details/b1f6e196172e508c8b0d8f6f35652367/?utm_source=claude_desktop",
                    "authors": "P. Morrison et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which factor tracked actual use?": [
        {
            "area": "security",
            "claimId": "security-16",
            "claim": "Training is positively correlated with security practice use, while perceived ease of use and perceived effectiveness are not consistently correlated with it",
            "grade": "moderate",
            "boundary": "One IBM case study and a practitioner survey; correlation, not a trial",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Surveying Security Practice Adherence in Software Development",
                    "url": "https://consensus.app/papers/details/b1f6e196172e508c8b0d8f6f35652367/?utm_source=claude_desktop",
                    "authors": "P. Morrison et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which flaws appeared in most projects?": [
        {
            "area": "security",
            "claimId": "security-64",
            "claim": "In a secure-programming contest, vulnerabilities from misunderstanding a security concept appeared in 78 percent of projects while simple mistakes appeared in 21 percent",
            "grade": "moderate",
            "boundary": "94 contest submissions by teams with baseline security experience; not production code",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Understanding security mistakes developers make: Qualitative analysis from Build It, Break It, Fix It",
                    "url": "https://consensus.app/papers/details/f874975787d158a6a2e548fdede8163a/?utm_source=claude_desktop",
                    "authors": "Daniel Votipka et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-65",
            "claim": "Most vulnerabilities come from careless slips that a more attentive developer would avoid",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which gains more from them?": [
        {
            "area": "security",
            "claimId": "security-06",
            "claim": "Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones",
            "grade": "moderate",
            "boundary": "npm ecosystem; maturity measured by age, activity and downloads",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which is cheaper to run in practice?": [
        {
            "area": "security",
            "claimId": "security-37",
            "claim": "False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost",
            "grade": "moderate",
            "boundary": "Industrial settings, mostly C and Java; per-alarm cost measured as inspection time",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xueying Du et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "Mitigating False Positive Static Analysis Warnings: Progress, Challenges, and Opportunities",
                    "url": "https://consensus.app/papers/details/1255de1af4575f33a42c1789e476740a/?utm_source=claude_desktop",
                    "authors": "Zhaoqiang Guo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which is likelier to be vulnerable?": [
        {
            "area": "security",
            "claimId": "security-46",
            "claim": "Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed",
            "grade": "moderate",
            "boundary": "Ten open-source projects; 1.8 to 24 times more likely, a range that depends on the project",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Identifying the characteristics of vulnerable code changes: an empirical study",
                    "url": "https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which issues need the human?": [
        {
            "area": "security",
            "claimId": "security-59",
            "claim": "Code review catches security issues that need project knowledge, such as race conditions, access control and regular-expression denial of service, and about 55 percent of raised issues are fixed",
            "grade": "moderate",
            "boundary": "171 npm pull requests with a raised security issue",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Empirical analysis of security-related code reviews in npm packages",
                    "url": "https://consensus.app/papers/details/b954b98491a85a1bbc7fca05fb7f427a/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which kinds did review catch?": [
        {
            "area": "security",
            "claimId": "security-59",
            "claim": "Code review catches security issues that need project knowledge, such as race conditions, access control and regular-expression denial of service, and about 55 percent of raised issues are fixed",
            "grade": "moderate",
            "boundary": "171 npm pull requests with a raised security issue",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Empirical analysis of security-related code reviews in npm packages",
                    "url": "https://consensus.app/papers/details/b954b98491a85a1bbc7fca05fb7f427a/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which lever did the experiment support?": [
        {
            "area": "security",
            "claimId": "security-42",
            "claim": "Simply asking a reviewer to focus on security during code review increases the probability of vulnerability detection roughly eightfold, and adding a security checklist on top produces no further significant improvement",
            "grade": "moderate",
            "boundary": "One controlled experiment with 150 developers on one vulnerability type; the checklist null is about adding it to a security prompt",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Less is More: Supporting Developers in Vulnerability Detection during Code Review",
                    "url": "https://consensus.app/papers/details/2cc85dc537625b55892839147a065072/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which methods caused setup trouble?": [
        {
            "area": "security",
            "claimId": "security-113",
            "claim": "Users rated five common two-factor methods highly usable over two weeks of daily logins and found setup mostly easy, with a hardware token and a one-time-password app the exceptions",
            "grade": "moderate",
            "boundary": "72 participants on a simulated banking site plus a 30-participant setup study",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "A Usability Study of Five Two-Factor Authentication Methods",
                    "url": "https://consensus.app/papers/details/cc03fdb7926c53a982709dfc742e636d/?utm_source=claude_desktop",
                    "authors": "Ken Reese et al.",
                    "year": null
                }
            ]
        }
    ],
    "Which of those did they treat as security-relevant?": [
        {
            "area": "security",
            "claimId": "security-70",
            "claim": "App developers treat only writing code and choosing an SDK as security-relevant and disregard the surrounding activities, so behaviour that looks secure often has no security rationale behind it",
            "grade": "moderate",
            "boundary": "44 task participants and 274 surveyed app developers, mostly solo or small teams",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Schrödinger's Security: Opening the Box on App Developers' Security Rationale",
                    "url": "https://consensus.app/papers/details/a860545d778951d1913212d3f85ba822/?utm_source=claude_desktop",
                    "authors": "D. Linden et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which outcome carries the result?": [
        {
            "area": "security",
            "claimId": "security-03",
            "claim": "Adoption of a bundle of measurable repository security practices is associated with fewer open vulnerabilities and substantially faster remediation and dependency-update times",
            "grade": "moderate",
            "boundary": "npm packages, observational; remediation and update times, not exploit outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which phase did practitioners rate most impactful?": [
        {
            "area": "security",
            "claimId": "security-01",
            "claim": "Security activities performed early in the development lifecycle, in requirements and design, are the ones practitioners rate as most impactful",
            "grade": "moderate",
            "boundary": "Practitioner ratings from one agile survey; perceived impact, not measured defect outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which phase do practitioners rate highest?": [
        {
            "area": "security",
            "claimId": "security-01",
            "claim": "Security activities performed early in the development lifecycle, in requirements and design, are the ones practitioners rate as most impactful",
            "grade": "moderate",
            "boundary": "Practitioner ratings from one agile survey; perceived impact, not measured defect outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which policy did the studies find stronger?": [
        {
            "area": "security",
            "claimId": "security-28",
            "claim": "Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity",
            "grade": "strong",
            "boundary": "Lab and online studies of policy variants; length policies had minimums of 12 to 16 characters",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                },
                {
                    "n": 29,
                    "title": "Of passwords and people: measuring the effect of password-composition policies",
                    "url": "https://consensus.app/papers/details/1d2a5ef5118255ba8a45a84333f3f756/?utm_source=claude_desktop",
                    "authors": "Saranga Komanduri et al.",
                    "year": 2011
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-55",
            "claim": "Character-class complexity rules produce stronger passwords than length requirements do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which policy produced stronger passwords?": [
        {
            "area": "security",
            "claimId": "security-28",
            "claim": "Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity",
            "grade": "strong",
            "boundary": "Lab and online studies of policy variants; length policies had minimums of 12 to 16 characters",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                },
                {
                    "n": 29,
                    "title": "Of passwords and people: measuring the effect of password-composition policies",
                    "url": "https://consensus.app/papers/details/1d2a5ef5118255ba8a45a84333f3f756/?utm_source=claude_desktop",
                    "authors": "Saranga Komanduri et al.",
                    "year": 2011
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-55",
            "claim": "Character-class complexity rules produce stronger passwords than length requirements do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which practice ranked highest for vulnerability count?": [
        {
            "area": "security",
            "claimId": "security-04",
            "claim": "Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count",
            "grade": "moderate",
            "boundary": "npm and PyPI Scorecard data; R² of 9 to 12 percent, so the ranking holds and the effect is small",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Do Software Security Practices Yield Fewer Vulnerabilities?",
                    "url": "https://consensus.app/papers/details/c28244a36db75e15b1825779fc30b771/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which produced better outcomes?": [
        {
            "area": "security",
            "claimId": "security-17",
            "claim": "Developers who are internally motivated toward security produce better security outcomes than those responding to external mandates",
            "grade": "moderate",
            "boundary": "Interview and survey work; outcomes are self-reported quality of security practice",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Software security in practice: knowledge and motivation",
                    "url": "https://consensus.app/papers/details/3bc9080d1dc0549083eaf6f1ab3f8f0a/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which produced better security outcomes?": [
        {
            "area": "security",
            "claimId": "security-17",
            "claim": "Developers who are internally motivated toward security produce better security outcomes than those responding to external mandates",
            "grade": "moderate",
            "boundary": "Interview and survey work; outcomes are self-reported quality of security practice",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Software security in practice: knowledge and motivation",
                    "url": "https://consensus.app/papers/details/3bc9080d1dc0549083eaf6f1ab3f8f0a/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which second factor held up best?": [
        {
            "area": "security",
            "claimId": "security-118",
            "claim": "Under a threat model with phishing, malware and human omission, hardware-bound second factors resist attack scenarios that code-based two-step variants do not",
            "grade": "moderate",
            "boundary": "A formal, automated protocol analysis, not field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "An Extensive Formal Analysis of Multi-factor Authentication Protocols",
                    "url": "https://consensus.app/papers/details/1bb07ecb21ae5bfb9b2a69c7ed2859e6/?utm_source=claude_desktop",
                    "authors": "Charlie Jacomme et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which stage did they name?": [
        {
            "area": "security",
            "claimId": "security-82",
            "claim": "Security practitioners report that remediation, not discovery, is where organisations struggle, and that discovery is hindered by trust, communication, funding and staffing",
            "grade": "moderate",
            "boundary": "53 interviews with practitioners in discovery or management roles",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "\"You've Got Your Nice List of Bugs, Now What?\" Vulnerability Discovery and Management Processes in the Wild",
                    "url": "https://consensus.app/papers/details/4411a60b9f7a579ea87c151428dfb951/?utm_source=claude_desktop",
                    "authors": "Noura Alomar et al.",
                    "year": null
                }
            ]
        }
    ],
    "Which tracked vulnerability count most?": [
        {
            "area": "security",
            "claimId": "security-04",
            "claim": "Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count",
            "grade": "moderate",
            "boundary": "npm and PyPI Scorecard data; R² of 9 to 12 percent, so the ranking holds and the effect is small",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Do Software Security Practices Yield Fewer Vulnerabilities?",
                    "url": "https://consensus.app/papers/details/c28244a36db75e15b1825779fc30b771/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why could it not answer the question?": [
        {
            "area": "security",
            "claimId": "security-89",
            "claim": "Many employees click every simulated phishing link or none regardless of training, message framing had no effect on later clicks, and the training material went unread",
            "grade": "moderate",
            "boundary": "Three trials in one organisation in 2013",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Going Spear Phishing: Exploring Embedded Training and Awareness",
                    "url": "https://consensus.app/papers/details/489899bdb2e659f28a0af02f97f0690f/?utm_source=claude_desktop",
                    "authors": "Deanna D. Caputo et al.",
                    "year": 2013
                }
            ]
        }
    ],
};
