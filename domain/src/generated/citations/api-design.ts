// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: api_design

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how much memory does that log need?": [
        {
            "area": "api_design",
            "claimId": "api_design-143",
            "claim": "The memory that a rate limiter needs depends on the algorithm: a sliding window log stores one timestamp per request, so for one million users at a limit of 100 it needs about 800 MB, while a token bucket needs about 16 MB.",
            "grade": "moderate",
            "boundary": "Arithmetic and implementation on Redis. One preprint gives the figures, one review states the proportional cost.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                }
            ]
        }
    ],
    "About how much memory does the log need?": [
        {
            "area": "api_design",
            "claimId": "api_design-143",
            "claim": "The memory that a rate limiter needs depends on the algorithm: a sliding window log stores one timestamp per request, so for one million users at a limit of 100 it needs about 800 MB, while a token bucket needs about 16 MB.",
            "grade": "moderate",
            "boundary": "Arithmetic and implementation on Redis. One preprint gives the figures, one review states the proportional cost.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                }
            ]
        }
    ],
    "About how much would a token bucket need?": [
        {
            "area": "api_design",
            "claimId": "api_design-143",
            "claim": "The memory that a rate limiter needs depends on the algorithm: a sliding window log stores one timestamp per request, so for one million users at a limit of 100 it needs about 800 MB, while a token bucket needs about 16 MB.",
            "grade": "moderate",
            "boundary": "Arithmetic and implementation on Redis. One preprint gives the figures, one review states the proportional cost.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                }
            ]
        }
    ],
    "Above about what load did webhooks win?": [
        {
            "area": "api_design",
            "claimId": "api_design-127",
            "claim": "A provider that pushes events by webhook uses fewer resources and responds faster than one that clients poll, and the gap grows with traffic.",
            "grade": "moderate",
            "boundary": "A thesis test of CPU, memory and response time (Dunér), a callback case study (Sayyed) and a Telegram bot comparison where webhooks won above about 1,000 incoming requests (Kavats). Small studies. Webhook delivery failures belong to systems_integration.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Scalability of push and pull based event notification : A comparison between webhooks and polling",
                    "url": "https://consensus.app/papers/details/w:fe84271c-cf4b-415c-9913-c92bd462acf1/?utm_source=claude_desktop",
                    "authors": "Daniel Dunér et al.",
                    "year": 2020
                },
                {
                    "n": 163,
                    "title": "Optimizing Callback Service Architecture for High-Throughput Applications",
                    "url": "https://consensus.app/papers/details/w:965bea3a-f788-40cc-ae63-f4157ffe245e/?utm_source=claude_desktop",
                    "authors": "Zahir Sayyed",
                    "year": 2025
                },
                {
                    "n": 164,
                    "title": "ANALYSIS OF CONNECTION METHODS OF TELEGRAM ROBOTS WITH SERVER PART",
                    "url": "https://consensus.app/papers/details/w:d332fa56-545a-4bc2-878c-2eee5d7dc9b6/?utm_source=claude_desktop",
                    "authors": "Elena Aleksandrovna Kavats et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Among 500 such APIs, what share was strictly RESTful?": [
        {
            "area": "api_design",
            "claimId": "api_design-03",
            "claim": "Few public web APIs that claim to be RESTful follow all REST constraints: of 500 such APIs, 0.8 percent complied strictly with all REST principles",
            "grade": "strong",
            "boundary": "500 websites from the Alexa top 4,000 that claim a REST API, judged from their documentation in 2018. The 0.8 percent counts strict compliance with every principle, not partial adherence.",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An Analysis of Public REST Web Service APIs",
                    "url": "https://consensus.app/papers/details/w:f5982b40-2af4-431d-8199-0d36d4ee0380/?utm_source=claude_desktop",
                    "authors": "Andy Neumann et al.",
                    "year": 2018
                },
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                },
                {
                    "n": 6,
                    "title": "Evaluating the RESTfulness of “APIs from the Rough”",
                    "url": "https://consensus.app/papers/details/w:db1ab8c8-2e78-4f60-88cc-64701ab2f6d7/?utm_source=claude_desktop",
                    "authors": "Arne Koschel et al.",
                    "year": 2019
                },
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "At most, how much lower was HTTP/2 latency?": [
        {
            "area": "api_design",
            "claimId": "api_design-98",
            "claim": "On fast networks HTTP/3 can be slower than HTTP/2: over high-speed links the QUIC and HTTP/3 stack lost up to 45.2 percent of its data rate, and for REST APIs on a good network HTTP/2 had up to 29.3 percent lower latency.",
            "grade": "moderate",
            "boundary": "High-bandwidth wired and cellular links in 2024, a controlled cloud REST benchmark in 2026, and an early HTTP/3 implementation in 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 123,
                    "title": "An Early Benchmark of Quality of Experience Between HTTP/2 and HTTP/3 using Lighthouse",
                    "url": "https://consensus.app/papers/details/w:2218cae5-8625-4677-b718-d8bb754b2e2a/?utm_source=claude_desktop",
                    "authors": "Darius Saif et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Below what message count did polling match WebSocket?": [
        {
            "area": "api_design",
            "claimId": "api_design-123",
            "claim": "With few clients or few messages, HTTP polling performs about as well as WebSocket, so WebSocket adds complexity without a measurable gain.",
            "grade": "moderate",
            "boundary": "Lab tests with small client counts (Effendi) and fewer than about 100 messages (Łasocha).",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                },
                {
                    "n": 154,
                    "title": "Comparison of WebSocket and HTTP protocol performance",
                    "url": "https://consensus.app/papers/details/w:c0d470ed-4e18-4bc0-9a56-6fd1a8a3b180/?utm_source=claude_desktop",
                    "authors": "Wojciech Łasocha et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Below what size did compression stop paying?": [
        {
            "area": "api_design",
            "claimId": "api_design-100",
            "claim": "Compressing very small API messages does not pay: below about 50 to 200 bytes, depending on the codec, compression expanded JSON-RPC messages, while larger payloads saved up to 50 percent.",
            "grade": "moderate",
            "boundary": "MCP JSON-RPC payloads on embedded ARM hardware, and IoT and web transfers at the network edge.",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Lossless Compression for the Model Context Protocol: Energy Consumption, Latency, and Bandwidth Trade-Offs",
                    "url": "https://consensus.app/papers/details/w:33501f00-6521-4ace-8053-29b351c44613/?utm_source=claude_desktop",
                    "authors": "Kalyani Rohidas Vaidya et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "Optimizing IoT and Web Traffic Using Selective Edge Compression",
                    "url": "https://consensus.app/papers/details/w:06185fd8-21f1-41d2-a518-3df41de5f601/?utm_source=claude_desktop",
                    "authors": "Melissaris",
                    "year": 2020
                }
            ]
        }
    ],
    "By how much did median JSON bytes fall after migration?": [
        {
            "area": "api_design",
            "claimId": "api_design-56",
            "claim": "Moving clients from REST to GraphQL cuts response size: in seven migrated systems the JSON returned fell by 94 percent in fields and 99 percent in bytes (median), and field selection made responses up to 94 percent smaller",
            "grade": "moderate",
            "boundary": "Seven systems migrated from REST to GraphQL in one study, plus one NestJS benchmark. Response size only. It compares with standard REST endpoints, not with REST endpoints tuned for the client.",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Migrating to GraphQL: A Practical Assessment",
                    "url": "https://consensus.app/papers/details/w:acb147b0-1f79-4bbc-8e17-68268f3de055/?utm_source=claude_desktop",
                    "authors": "Gleison Brito",
                    "year": 2019
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                }
            ]
        }
    ],
    "By how much did that swap shrink payload size?": [
        {
            "area": "api_design",
            "claimId": "api_design-120",
            "claim": "Keeping a REST API but replacing JSON with Protocol Buffers cut payload size by 60 to 80 percent and response time by about 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "Two Java web applications, one industrial (Shatnawi), and one e-commerce microservice platform (Adrianto). Local test environments without real network latency.",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Enhancing Data Serialization Efficiency in REST Services: Migrating from JSON to Protocol Buffers",
                    "url": "https://consensus.app/papers/details/w:055ef98d-5e6c-4944-9a40-80caefb3b93d/?utm_source=claude_desktop",
                    "authors": "Anas Shatnawi et al.",
                    "year": 2025
                },
                {
                    "n": 153,
                    "title": "Analisis Performa Arsitektur Microservices pada Platform E-Commerce Waltmart Menggunakan Protocol Buffers, Redis Caching, Message Queue, dan Kubernetes",
                    "url": "https://consensus.app/papers/details/w:d42c7614-b79d-4065-99cd-3b5094502697/?utm_source=claude_desktop",
                    "authors": "Dennise Adrianto et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which queries did static predictions miss most?": [
        {
            "area": "api_design",
            "claimId": "api_design-116",
            "claim": "Static GraphQL cost analysis predicts real load worst for nested queries, and a learned estimator predicted query cost far more accurately than worst-case static analysis.",
            "grade": "moderate",
            "boundary": "Query-response data from public commercial APIs (Mavroudeas) and a Node.js testbed with several static tools (Schwertfeger thesis).",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Learning GraphQL Query Cost",
                    "url": "https://consensus.app/papers/details/w:ac6a4a2d-8768-46e9-83bc-5b5360a8f2e2/?utm_source=claude_desktop",
                    "authors": "Georgios Mavroudeas et al.",
                    "year": 2021
                },
                {
                    "n": 144,
                    "title": "En empirisk utvärdering av ett nytt adaptivt verktyg för statisk kostnadsanalys av frågor i GraphQL-API:er",
                    "url": "https://consensus.app/papers/details/w:51790f90-76f5-4f57-87de-80a8b37a8e63/?utm_source=claude_desktop",
                    "authors": "Alina Schwertfeger et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How accurate was the learned cost estimator, by comparison?": [
        {
            "area": "api_design",
            "claimId": "api_design-116",
            "claim": "Static GraphQL cost analysis predicts real load worst for nested queries, and a learned estimator predicted query cost far more accurately than worst-case static analysis.",
            "grade": "moderate",
            "boundary": "Query-response data from public commercial APIs (Mavroudeas) and a Node.js testbed with several static tools (Schwertfeger thesis).",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Learning GraphQL Query Cost",
                    "url": "https://consensus.app/papers/details/w:ac6a4a2d-8768-46e9-83bc-5b5360a8f2e2/?utm_source=claude_desktop",
                    "authors": "Georgios Mavroudeas et al.",
                    "year": 2021
                },
                {
                    "n": 144,
                    "title": "En empirisk utvärdering av ett nytt adaptivt verktyg för statisk kostnadsanalys av frågor i GraphQL-API:er",
                    "url": "https://consensus.app/papers/details/w:51790f90-76f5-4f57-87de-80a8b37a8e63/?utm_source=claude_desktop",
                    "authors": "Alina Schwertfeger et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How broad is the source of those byte figures?": [
        {
            "area": "api_design",
            "claimId": "api_design-122",
            "claim": "Polling costs more bandwidth per update than WebSocket because each polled message carries full HTTP headers: one measured update cost about 82 bytes over WebSocket against an estimated 499 bytes with long polling.",
            "grade": "moderate",
            "boundary": "A crawl of the Tranco top one million sites (Murley) and a small packet-level test (Liu). The byte figures come from one site and are estimates.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                },
                {
                    "n": 159,
                    "title": "Research of Web Real-Time Communication Based on Web Socket",
                    "url": "https://consensus.app/papers/details/w:7e70e1ea-2c33-496a-901b-617bf8873a92/?utm_source=claude_desktop",
                    "authors": "Qigang Liu et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "How common are redundant calls in production apps?": [
        {
            "area": "api_design",
            "claimId": "api_design-28",
            "claim": "Missing cache headers and redundant API calls are common in production web applications: each affected 67 percent of 18 measured sites",
            "grade": "moderate",
            "boundary": "18 production web applications measured by one automated tool in a preprint, plus a study of client-side cache performance in mobile web browsing. Small sample. It counts how often the problems occur, not their cost.",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Software Testing at the Network Layer: Automated HTTP API Quality Assessment and Security Analysis of Production Web Applications",
                    "url": "https://consensus.app/papers/details/w:811fc2df-bb41-43a1-8a69-f1a859d819c8/?utm_source=claude_desktop",
                    "authors": "Ali Hassaan Mughal et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                }
            ]
        }
    ],
    "How common is this misuse in real APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-08",
            "claim": "HTTP status code misuse is frequent and systematic in real REST APIs, for example a success code on a response that carries an error",
            "grade": "moderate",
            "boundary": "Static analysis of 2,625 real-world OpenAPI specifications and black-box tests of 25 REST APIs, both from 2026, one of them a preprint. It shows that misuse is common, not what it costs clients.",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Detecting HTTP Status Code Misuses in REST APIs via Static and Dynamic Analysis",
                    "url": "https://consensus.app/papers/details/w:c9dd09db-f139-4d66-a901-61e3d6545257/?utm_source=claude_desktop",
                    "authors": "A. Decrop et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "Your OK is a KO to Me: Automated Identification of Anti-Patterns in REST API HTTP Responses",
                    "url": "https://consensus.app/papers/details/w:3a886ffd-7627-478e-8e99-cfd063a33b95/?utm_source=claude_desktop",
                    "authors": "Sofia Mari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How common were origin validation flaws among CORS sites?": [
        {
            "area": "api_design",
            "claimId": "api_design-30",
            "claim": "Many CORS policies are misconfigured: of 6,862 sites in the top 50,000 that use CORS, 2,014 (29.4 percent) had at least one flaw in origin validation",
            "grade": "moderate",
            "boundary": "The Tranco top 50,000 websites, measured once in 2023, with 6,862 sites that use CORS. Flaws in origin validation only. A flaw is a weak validation rule, not a confirmed attack on each site.",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Mind the CORS",
                    "url": "https://consensus.app/papers/details/w:9cca90a9-267d-43c4-aa4a-8b568abf1794/?utm_source=claude_desktop",
                    "authors": "Matteo Golinelli et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How complete were developer-written OpenAPI files found?": [
        {
            "area": "api_design",
            "claimId": "api_design-63",
            "claim": "Developer-written OpenAPI descriptions leave out much of the implemented API: across 53 real APIs, generated specifications covered on average 43.54 percent more entities than the developer-provided ones, and REST API designers report that specifications are often missing, vague or outdated",
            "grade": "moderate",
            "boundary": "53 real APIs with specifications generated by one LLM tool and compared with the developer files, plus interviews with ten REST API designers. The 43.54 percent is the tool gain over the developer files, not a direct count of missing parts.",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "LRASGen: LLM-based RESTful API Specification Generation",
                    "url": "https://consensus.app/papers/details/w:eacb550a-b306-4b55-af97-67c74b7a9fa7/?utm_source=claude_desktop",
                    "authors": "Sida Deng",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How consistent are company REST style guides?": [
        {
            "area": "api_design",
            "claimId": "api_design-42",
            "claim": "Company REST API style guides disagree with each other: a comparison of guidelines from different companies found a lack of consistency on several topics and different readings of simple and intuitive, and practitioners tailor guidelines to their own organization",
            "grade": "moderate",
            "boundary": "32 published guideline sets, each from a different company (Murphy et al., 2017), plus interviews with 16 industry experts. It compares the text of guidelines, not the APIs built with them.",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Preliminary Analysis of REST API Style Guidelines",
                    "url": "https://consensus.app/papers/details/w:852ab41d-57b1-4207-9e79-ca3ff4cb1a4d/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy"
                },
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How consistent was the Protocol Buffers deserialization gain?": [
        {
            "area": "api_design",
            "claimId": "api_design-118",
            "claim": "Protocol Buffers messages are smaller and serialize faster than the same data in JSON.",
            "grade": "strong",
            "boundary": "Controlled benchmarks in Rust, Java, PHP, JavaScript and Ada, and a Kafka pipeline. Deserialization and data access are not always faster.",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Serialization Trade-Offs in Distributed Systems: A Comparative Analysis of JSON, Protocol Buffers, and FlatBuffers Under Varying Width and Nesting Depth",
                    "url": "https://consensus.app/papers/details/w:90b439e0-b5b1-482c-9c84-dbe92e03a3f4/?utm_source=claude_desktop",
                    "authors": "Haberlah Johannes et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Perfomance Evaluation of Java, JavaScript and PHP Serialization Libraries for XML, JSON and Binary Formats",
                    "url": "https://consensus.app/papers/details/w:37b6e330-5345-4849-b415-c4021458f1d7/?utm_source=claude_desktop",
                    "authors": "Jan Vaňura et al.",
                    "year": 2018
                },
                {
                    "n": 149,
                    "title": "Evaluating the Performance of Serialization Protocols in Apache Kafka",
                    "url": "https://consensus.app/papers/details/w:d868e918-fbf3-4fa6-a46c-c5650dc276e9/?utm_source=claude_desktop",
                    "authors": "Tobias Myastovskiy",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Ada code generation support for Google Protocol Buffers",
                    "url": "https://consensus.app/papers/details/w:48094a6d-e04e-4ebc-92e9-aed34c30a284/?utm_source=claude_desktop",
                    "authors": "Niklas Ekendahl",
                    "year": 2013
                }
            ]
        }
    ],
    "How deep is research on web API usability metrics?": [
        {
            "area": "api_design",
            "claimId": "api_design-70",
            "claim": "Research on web API usability metrics is thin: a mapping study found 96 usability metrics, 40 percent of them about learnability, and only 14 percent explicitly about web APIs.",
            "grade": "moderate",
            "boundary": "Published literature on API usability metrics up to 2024.",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Web API Usability: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:5be90a7e-9bea-43d2-9b38-7ce2a510526c/?utm_source=claude_desktop",
                    "authors": "Ariel Machini et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did a REST endpoint tailored to the query perform?": [
        {
            "area": "api_design",
            "claimId": "api_design-12",
            "claim": "Whether REST or GraphQL performs better depends on the query: REST was faster for flat queries and large result sets, and GraphQL was faster for nested queries and returned smaller responses when the client selected fields",
            "grade": "moderate",
            "boundary": "Single-application benchmarks. The REST side is a standard endpoint per resource. In one thesis a REST endpoint written for the nested query beat both standard REST and GraphQL on every metric (Östlund 2026, REST VS GRAPHQL: A PERFORMANCE COMPARISON UNDER VARYING LOAD AND QUERY COMPLEXITY, https://consensus.app/papers/details/w:0fb90ea7-f751-4e40-a1f8-747be4cf83c9/?utm_source=claude_desktop). The claim compares GraphQL with naive REST, not with REST tuned for the query.",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Comparison of REST and GraphQL web technology performance",
                    "url": "https://consensus.app/papers/details/w:c3350a72-dced-42b0-a03d-0ff76a5fe61f/?utm_source=claude_desktop",
                    "authors": "Mateusz Mikuła and Mariusz Dzieńkowski",
                    "year": 2020
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "REST and GraphQL comparative analysis",
                    "url": "https://consensus.app/papers/details/w:8488e415-3349-49e4-824e-4ca8fc247039/?utm_source=claude_desktop",
                    "authors": "Piotr Margański and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 34,
                    "title": "Evaluating GraphQL and REST API Services Performance in a Massive and Intensive Accessible Information System",
                    "url": "https://consensus.app/papers/details/w:570ce123-b931-458f-a009-ab0a8ba4302c/?utm_source=claude_desktop",
                    "authors": "Armin Lawi et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did breaking changes per release trend?": [
        {
            "area": "api_design",
            "claimId": "api_design-22",
            "claim": "In one provider's collection of public REST APIs, the number of breaking changes per release tended to fall as new versions were released",
            "grade": "moderate",
            "boundary": "Azure APIs in the APIs.guru collection only. The same study found that most changes in the dataset were non-breaking, and it does not claim the trend for other providers.",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Exploratory Analysis of the Structural Evolution of public REST APIs",
                    "url": "https://consensus.app/papers/details/w:cd058f9a-0a86-4e02-b409-a8d17c9037eb/?utm_source=claude_desktop",
                    "authors": "Nicolás Robles et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did experience change the rule-breaking comprehension gap?": [
        {
            "area": "api_design",
            "claimId": "api_design-01",
            "claim": "Violating common RESTful API design rules lowers how well developers understand an API: in a controlled experiment with 105 participants, the violating version did significantly worse on comprehension for 11 of 12 rules, and experience made no difference",
            "grade": "moderate",
            "boundary": "105 participants from industry and academia answered comprehension questions about short API snippets in two versions. The experiment did not measure a real integration task or a full API.",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Do RESTful API design rules have an impact on the understandability of Web APIs?",
                    "url": "https://consensus.app/papers/details/w:8af48303-d744-45c7-ad7a-1b9c7e6902da/?utm_source=claude_desktop",
                    "authors": "Justus Bogner et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-40",
            "claim": "Experienced developers are not slowed down by an API that breaks REST design rules",
            "grade": "folklore",
            "boundary": "Contradicted by [1], where violations did worse on comprehension for 11 of 12 rules and experience made no difference",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did expert and non-expert ratings compare?": [
        {
            "area": "api_design",
            "claimId": "api_design-71",
            "claim": "Web API consumers and developers rate documentation as the factor with the most influence on usability and the number of consecutive parameters of the same type as the least, and experts do not rate the factors significantly differently from non-experts.",
            "grade": "moderate",
            "boundary": "An exploratory survey of web API consumers and developers. It measures perception, not usability.",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "An empirical study on web API usability: The consumer-developer perspective",
                    "url": "https://consensus.app/papers/details/w:3f7b3afe-deaa-42cf-a109-437170a7ab95/?utm_source=claude_desktop",
                    "authors": "Ariel Machini et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did experts rate the Richardson level 3 rules?": [
        {
            "area": "api_design",
            "claimId": "api_design-05",
            "claim": "Industry API experts rate the design rules for Richardson level 2 as critical and the rules for level 3 as less important: of 82 rules, they rated 28 high, 17 medium and 37 low in importance",
            "grade": "moderate",
            "boundary": "A Delphi study with eight web API experts from industry who rated a catalog of 82 rules. It measures perceived importance, not a measured effect on quality.",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "How did GraphQL gains change as network latency rose?": [
        {
            "area": "api_design",
            "claimId": "api_design-117",
            "claim": "GraphQL's latency gain over REST comes from fewer round trips, not smaller payloads: in shallow workflows field selection cut payload but not latency, while the gain grew with network latency.",
            "grade": "moderate",
            "boundary": "A serverless image pipeline (Jin) and a federated GraphQL benchmark of 2,700 traced requests over three user journeys (Kumar, a Zenodo preprint).",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "GraphQL vs. REST: A Performance and Cost Investigation for Serverless Applications",
                    "url": "https://consensus.app/papers/details/w:4955645f-117a-4b22-99f0-ba071d76b4c2/?utm_source=claude_desktop",
                    "authors": "Runjie Jin et al.",
                    "year": 2024
                },
                {
                    "n": 146,
                    "title": "Efficient Data Fetching Strategies Using Federated GraphQL in Distributed Frontend Systems",
                    "url": "https://consensus.app/papers/details/w:df7ff17a-c5b4-48e4-958a-1f94408351d0/?utm_source=claude_desktop",
                    "authors": "Ashok Kumar",
                    "year": 2024
                }
            ]
        }
    ],
    "How did gRPC payload size compare in benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-61",
            "claim": "gRPC sends smaller payloads than REST with JSON: benchmarks found the smallest data volume for gRPC, an exchange volume about 2.5 times smaller, and lower payloads under load",
            "grade": "moderate",
            "boundary": "Bench tests of REST with JSON against gRPC on test setups, in journal, conference and student work. Payload size only. Speed is a separate and contested question in row api_design-62.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Performance comparison of programming interfaces on the example of REST API, GraphQL and gRPC",
                    "url": "https://consensus.app/papers/details/w:4d7202b1-ddc5-4678-ad58-1e3bb1981f0c/?utm_source=claude_desktop",
                    "authors": "Mariusz Śliwa and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 73,
                    "title": "COMPARATIVE ANALYSIS OF INTER-SERVICE COMMUNICATION USING REST AND GRPC IN .NET 8 ENVIRONMENT",
                    "url": "https://consensus.app/papers/details/w:2b1263b8-a940-48a3-9b2e-3082ee29c345/?utm_source=claude_desktop",
                    "authors": "Kira Bobrovnikova",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "An Empirical Evaluation of gRPC and REST Communication Patterns in Microservice Architectures",
                    "url": "https://consensus.app/papers/details/w:feb43cdb-eda8-4a60-bbe7-8ed3359a1999/?utm_source=claude_desktop",
                    "authors": "T. Vairam",
                    "year": 2026
                }
            ]
        }
    ],
    "How did gRPC success rate hold up against REST?": [
        {
            "area": "api_design",
            "claimId": "api_design-128",
            "claim": "As concurrency rises, gRPC keeps tail latency and success rate more stable than REST over HTTP/1.1.",
            "grade": "moderate",
            "boundary": "Bench tests of one service each, 100 to 500 clients (Bazhenov) and 10 to 500 workers under TLS 1.3 (Ramadan). REST ran on HTTP/1.1 in both, so the protocol version is confounded with the style.",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Comparing gRPC and REST API in search of a faster and more compatible architecture",
                    "url": "https://consensus.app/papers/details/w:c9b2ea47-42f6-41fd-b9ba-91b892d004b1/?utm_source=claude_desktop",
                    "authors": "Artem Eduardovich Bazhenov et al.",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "gRPC (HTTP/2) vs REST (HTTP/1.1) in Distributed Systems: Performance, Scalability, and the Cryptographic Cost of TLS 1.3",
                    "url": "https://consensus.app/papers/details/w:6042a24c-0bf2-49bb-ad45-e1583df1f82a/?utm_source=claude_desktop",
                    "authors": "Silwan Ismaiel Ramadan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did HTTP/3 compare there with HTTP/2?": [
        {
            "area": "api_design",
            "claimId": "api_design-98",
            "claim": "On fast networks HTTP/3 can be slower than HTTP/2: over high-speed links the QUIC and HTTP/3 stack lost up to 45.2 percent of its data rate, and for REST APIs on a good network HTTP/2 had up to 29.3 percent lower latency.",
            "grade": "moderate",
            "boundary": "High-bandwidth wired and cellular links in 2024, a controlled cloud REST benchmark in 2026, and an early HTTP/3 implementation in 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 123,
                    "title": "An Early Benchmark of Quality of Experience Between HTTP/2 and HTTP/3 using Lighthouse",
                    "url": "https://consensus.app/papers/details/w:2218cae5-8625-4677-b718-d8bb754b2e2a/?utm_source=claude_desktop",
                    "authors": "Darius Saif et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-112",
            "claim": "HTTP/3 is always faster than HTTP/2.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 142,
                    "title": "Last-mile queueing and HTTP/3 performance: A large-scale empirical evaluation on real access networks",
                    "url": "https://consensus.app/papers/details/w:57ea8336-32ee-49cd-9a9c-91413412b938/?utm_source=claude_desktop",
                    "authors": "Astrit Krasniqi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did industry experts rate the level 3 rules?": [
        {
            "area": "api_design",
            "claimId": "api_design-05",
            "claim": "Industry API experts rate the design rules for Richardson level 2 as critical and the rules for level 3 as less important: of 82 rules, they rated 28 high, 17 medium and 37 low in importance",
            "grade": "moderate",
            "boundary": "A Delphi study with eight web API experts from industry who rated a catalog of 82 rules. It measures perceived importance, not a measured effect on quality.",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "How did JSON perform in Node.js benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-119",
            "claim": "The serialization library and runtime change speed as much as the format does: JSON performed exceptionally well in Node.js, and libraries for the same format differed hugely in processing time.",
            "grade": "moderate",
            "boundary": "Benchmarks in Java, JavaScript, Python and PHP with 49 libraries (Vaňura) and three runtimes (Ait bel mehdi).",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Cross-Language Performance and Usability Comparison of JSON, XML and Protocol Buffers in Java, JavaScript and Python",
                    "url": "https://consensus.app/papers/details/w:12450243-4ace-437f-87cb-cc24d2716993/?utm_source=claude_desktop",
                    "authors": "Khaoula Ait bel mehdi et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Perfomance Evaluation of Java, JavaScript and PHP Serialization Libraries for XML, JSON and Binary Formats",
                    "url": "https://consensus.app/papers/details/w:37b6e330-5345-4849-b415-c4021458f1d7/?utm_source=claude_desktop",
                    "authors": "Jan Vaňura et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How did most commercial API limits look?": [
        {
            "area": "api_design",
            "claimId": "api_design-153",
            "claim": "Almost every commercial API sets usage limits: of 268 real-world APIs, 95.9 percent had limitations, 78.7 percent had rates, 59.7 percent had quotas and 42.5 percent had both, and these limits were usually simple, such as monthly requests or requests per second.",
            "grade": "moderate",
            "boundary": "268 public APIs with published plans, analyzed to build the Pricing4APIs model.",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "How did most interviewed providers ship such a change?": [
        {
            "area": "api_design",
            "claimId": "api_design-159",
            "claim": "Providers avoid breaking changes by extension: all 17 practitioners in one study planned workarounds before a breaking change, and 11 of them extended the API by adding or duplicating endpoints, messages and fields.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did most microservice teams in one study version?": [
        {
            "area": "api_design",
            "claimId": "api_design-160",
            "claim": "Most microservice teams version with a simple integer, not semantic versioning: all 17 practitioners raised the API version on a breaking change, 12 used integers such as v1 and v2, and the endpoint carried only the major version.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did N+1 fixing tools compare in benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-59",
            "claim": "How a GraphQL server resolves nested fields, the N+1 problem, has a significant effect on its performance, and tools that solve it differ in how much they help",
            "grade": "moderate",
            "boundary": "Benchmarks and student theses on one server. Which strategy wins depends on query shape: a dependency-aware scheduler beat DataLoader batching on high fan-out queries and lost on deep linear chains (Reuterswärd 2026, Dependency-Aware Execution Scheduling in GraphQL Servers, https://consensus.app/papers/details/w:e778d196-ffbe-4128-9e1b-9abe23a66e4d/?utm_source=claude_desktop). In a federated gateway the same strategies helped some workloads and hurt others (Queirós 2023, Explorar performance com Apollo Federation, https://consensus.app/papers/details/w:6955d2bb-55e8-433e-a57b-cfeb7930a533/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Evaluating execution strategies of GraphQL queries",
                    "url": "https://consensus.app/papers/details/w:2f55bb94-f7b3-46a8-a5ec-862754dae5b9/?utm_source=claude_desktop",
                    "authors": "Piotr Roksela",
                    "year": 2020
                },
                {
                    "n": 69,
                    "title": "Prestanda i ett GraphQL-API : Ett experiment med databaser och verktyg för hantering av N+1-problemet",
                    "url": "https://consensus.app/papers/details/w:8b629604-6aba-4f28-b92f-d7fa7c0d35a9/?utm_source=claude_desktop",
                    "authors": "Martin Fooladi and Pontus Åkerberg",
                    "year": 2024
                }
            ]
        }
    ],
    "How did one GraphQL request change fetch time?": [
        {
            "area": "api_design",
            "claimId": "api_design-57",
            "claim": "One GraphQL query can replace many REST calls: studies report between 17 and 1,002 REST requests reduced to one GraphQL request, and for a workflow of five sequential calls, fetch time fell by a factor of 2 to 4",
            "grade": "moderate",
            "boundary": "Numbers from a systematic mapping study and from one tool evaluation in 2026. The gain depends on how many REST calls a workflow needs. It measures request count and fetch time, not server cost.",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                },
                {
                    "n": 65,
                    "title": "GraphQLify: Automated and Type Safety-Preserving GraphQL API Adoption",
                    "url": "https://consensus.app/papers/details/w:e3f8b996-694f-4f26-9055-6198c109ef95/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen",
                    "year": 2026
                }
            ]
        }
    ],
    "How did polling compare with WebSocket for few clients?": [
        {
            "area": "api_design",
            "claimId": "api_design-123",
            "claim": "With few clients or few messages, HTTP polling performs about as well as WebSocket, so WebSocket adds complexity without a measurable gain.",
            "grade": "moderate",
            "boundary": "Lab tests with small client counts (Effendi) and fewer than about 100 messages (Łasocha).",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                },
                {
                    "n": 154,
                    "title": "Comparison of WebSocket and HTTP protocol performance",
                    "url": "https://consensus.app/papers/details/w:c0d470ed-4e18-4bc0-9a56-6fd1a8a3b180/?utm_source=claude_desktop",
                    "authors": "Wojciech Łasocha et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-134",
            "claim": "WebSocket is the better choice than polling at any scale.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did private APIs compare on naming quality?": [
        {
            "area": "api_design",
            "claimId": "api_design-34",
            "claim": "Private REST APIs have the poorest linguistic design: of 37 public, partner and private APIs with more than 2,500 endpoints, private APIs lacked linguistic design quality the most",
            "grade": "moderate",
            "boundary": "37 public, partner and private REST APIs with more than 2,500 endpoints, judged by an automated detector from one research group. Linguistic quality only, not usability.",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating the Linguistic Design Quality of Public, Partner, and Private REST APIs",
                    "url": "https://consensus.app/papers/details/w:5102f8a3-21b3-44cb-be8b-3b4329d67f0b/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2022
                }
            ]
        }
    ],
    "How did professional API designers mostly learn design?": [
        {
            "area": "api_design",
            "claimId": "api_design-74",
            "claim": "Professional API designers mostly learn API design on the job with little formal training, find it hard to tell which use cases users will value most, and lack tools to collect aggregate feedback after an API is released.",
            "grade": "moderate",
            "boundary": "Interviews with 24 professionals involved in API design at 7 major companies. The APIs are not limited to web APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "API Designers in the Field: Design Practices and Challenges for Creating Usable APIs",
                    "url": "https://consensus.app/papers/details/w:7c08643a-06a5-4554-9747-f8baa3061d55/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How did prose only constraints fail against live endpoints?": [
        {
            "area": "api_design",
            "claimId": "api_design-76",
            "claim": "How a provider writes a parameter constraint decides whether a bad request gets an honest error: against live endpoints of 27 vendors, machine-checkable constraints returned an honest error in 111 of 111 cases, while prose-only constraints failed silently in 44 of 61.",
            "grade": "moderate",
            "boundary": "219 schema-derived perturbations against commercial endpoints reached through one aggregation layer. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did prose-only constraints behave on live endpoints?": [
        {
            "area": "api_design",
            "claimId": "api_design-76",
            "claim": "How a provider writes a parameter constraint decides whether a bad request gets an honest error: against live endpoints of 27 vendors, machine-checkable constraints returned an honest error in 111 of 111 cases, while prose-only constraints failed silently in 44 of 61.",
            "grade": "moderate",
            "boundary": "219 schema-derived perturbations against commercial endpoints reached through one aggregation layer. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-88",
            "claim": "An OpenAPI description that validates is complete enough for automated and agent clients.",
            "grade": "folklore",
            "boundary": "The assumption is described and contradicted in the Hermes case, where stable, widely used APIs failed agent tasks and every operation had deficiencies. SilentProbe contradicts it at scale, with constraints in prose that the schema does not encode",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Making OpenAPI Documentation Agent-Ready: Detecting Documentation and REST Smells with a Multi-Agent LLM System",
                    "url": "https://consensus.app/papers/details/w:5af36dd3-c79c-496b-9726-ea8c8412adb9/?utm_source=claude_desktop",
                    "authors": "Rayfran Rocha Lima et al.",
                    "year": 2026
                },
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did Protocol Buffers serialization speed compare with JSON?": [
        {
            "area": "api_design",
            "claimId": "api_design-118",
            "claim": "Protocol Buffers messages are smaller and serialize faster than the same data in JSON.",
            "grade": "strong",
            "boundary": "Controlled benchmarks in Rust, Java, PHP, JavaScript and Ada, and a Kafka pipeline. Deserialization and data access are not always faster.",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Serialization Trade-Offs in Distributed Systems: A Comparative Analysis of JSON, Protocol Buffers, and FlatBuffers Under Varying Width and Nesting Depth",
                    "url": "https://consensus.app/papers/details/w:90b439e0-b5b1-482c-9c84-dbe92e03a3f4/?utm_source=claude_desktop",
                    "authors": "Haberlah Johannes et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Perfomance Evaluation of Java, JavaScript and PHP Serialization Libraries for XML, JSON and Binary Formats",
                    "url": "https://consensus.app/papers/details/w:37b6e330-5345-4849-b415-c4021458f1d7/?utm_source=claude_desktop",
                    "authors": "Jan Vaňura et al.",
                    "year": 2018
                },
                {
                    "n": 149,
                    "title": "Evaluating the Performance of Serialization Protocols in Apache Kafka",
                    "url": "https://consensus.app/papers/details/w:d868e918-fbf3-4fa6-a46c-c5650dc276e9/?utm_source=claude_desktop",
                    "authors": "Tobias Myastovskiy",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Ada code generation support for Google Protocol Buffers",
                    "url": "https://consensus.app/papers/details/w:48094a6d-e04e-4ebc-92e9-aed34c30a284/?utm_source=claude_desktop",
                    "authors": "Niklas Ekendahl",
                    "year": 2013
                }
            ]
        }
    ],
    "How did public API sizes change over time?": [
        {
            "area": "api_design",
            "claimId": "api_design-20",
            "claim": "Web APIs mostly grow in size over their history, although some shrink",
            "grade": "moderate",
            "boundary": "OpenAPI descriptions mined from open source repositories, with histories of up to seven years. Size means the number of operations only. Public repository APIs, not private ones.",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "A Large-scale Empirical Assessment of Web API Size Evolution",
                    "url": "https://consensus.app/papers/details/w:99bf1630-0d7a-4495-a529-af46a10ce6ad/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro et al.",
                    "year": 2022
                },
                {
                    "n": 24,
                    "title": "Towards Large-Scale Empirical Assessment of Web APIs Evolution",
                    "url": "https://consensus.app/papers/details/w:352479bf-578c-4138-9f78-faabfc7dd15b/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-21",
            "claim": "A backward-compatible web API only ever grows",
            "grade": "folklore",
            "boundary": "The expectation is documented and contradicted in [24], which found APIs with a more variable history, and in [23]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did recovery suggestions change agent completion on Anthropic models?": [
        {
            "area": "api_design",
            "claimId": "api_design-78",
            "claim": "Machine-readable recovery suggestions in validation error responses raised LLM agent task completion by 36.7 to 40.0 percentage points over plain-English diagnoses on Anthropic models, but the lift was not significant on gpt-4o-mini.",
            "grade": "moderate",
            "boundary": "A pilot with 30 runs per cell, three LLMs, ten adversarial tasks and APIs that the authors built, with a replication on a second author-built API. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Self-Reflective APIs: Structure Beats Verbosity for AI Agent Recovery",
                    "url": "https://consensus.app/papers/details/w:66d2a335-ca13-483a-b086-e5ce8c25183d/?utm_source=claude_desktop",
                    "authors": "Arquimedes Canedo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did reported and shipped REST practice compare?": [
        {
            "area": "api_design",
            "claimId": "api_design-85",
            "claim": "REST practitioners report that they apply most of 17 REST design criteria, but the services that they ship show heterogeneous practices against REST principles, and the two differ statistically.",
            "grade": "moderate",
            "boundary": "A master's thesis with a limited set of REST services and a practitioner survey. It follows up the 2012 study of the top 20 'RESTful' services.",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The \"RESTful\" Services: Are they \"RESTful\" Yet? : - A Follow-up Study",
                    "url": "https://consensus.app/papers/details/w:f42b8d78-acf7-4af7-9d66-5a1deb4b8f99/?utm_source=claude_desktop",
                    "authors": "Jacob Yousif",
                    "year": 2022
                }
            ]
        }
    ],
    "How did REST designers describe their API docs?": [
        {
            "area": "api_design",
            "claimId": "api_design-09",
            "claim": "REST API designers report that specifications and documentation are often missing, vague or outdated, and that standard error reporting is not sufficient for end users or for debugging",
            "grade": "moderate",
            "boundary": "Interviews with ten REST API designers. It reports their experience, not a measured rate of missing documentation.",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did REST patterns relate to naming in Google APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-36",
            "claim": "How RESTful an API is and how well it is named are largely unrelated: in Google APIs, most pairs of REST patterns and linguistic patterns showed no or a negligible relationship",
            "grade": "moderate",
            "boundary": "Holds for Google APIs only. A thesis on 326 endpoints of ten public APIs (Studying the Relation between Linguistic and Design Quality in RESTful APIs, Larsson et al., 2020) found a significant overall relation with eight weak and two moderate pairwise relations, but its linguistic detector proved inaccurate, so it neither confirms nor refutes the row outside Google.",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Are Developers Equally Concerned About Making Their APIs RESTful and the Linguistic Quality? A Study on Google APIs",
                    "url": "https://consensus.app/papers/details/w:05a5fcc0-3380-4386-8381-b8e248b004dc/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2021
                },
                {
                    "n": 44,
                    "title": "Are APIs with Poor Design Subject to Poor Lexicon? : A Google Perspective",
                    "url": "https://consensus.app/papers/details/w:87d040a6-217a-41cf-8ce5-fbbb436c88f1/?utm_source=claude_desktop",
                    "authors": "Ahmad Sadia and Osama Zarraa",
                    "year": 2020
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-37",
            "claim": "An API that follows REST design principles also has good names",
            "grade": "folklore",
            "boundary": "Contradicted by [43] and [44], which found a negligible relationship between RESTful design quality and linguistic quality in Google APIs",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did rules plus a linter affect requirement fulfillment?": [
        {
            "area": "api_design",
            "claimId": "api_design-72",
            "claim": "Published design rules plus an API linter improved API design work: in a controlled experiment with 34 developers, requirement fulfillment was about 10 percent higher than with no protocol, and 73 percent of 33 surveyed API consumers preferred the rule-aligned designs.",
            "grade": "moderate",
            "boundary": "One controlled experiment (n=34) and one consumer survey (n=33) on the API Improvement Proposals and linter of one large provider.",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "AI-Enhanced API Design: A New Paradigm in Usability and Efficiency",
                    "url": "https://consensus.app/papers/details/w:c9c3e789-e663-49c5-99eb-3e8a3794588f/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did such analyses misjudge query cost?": [
        {
            "area": "api_design",
            "claimId": "api_design-58",
            "claim": "A GraphQL response can be much larger than its query suggests, and static query cost analyses that ignore common GraphQL conventions both over-estimate and under-estimate the cost",
            "grade": "moderate",
            "boundary": "A formal analysis of GraphQL with experiments on its implementations, and one cost analysis tested on two commercial GraphQL APIs. The cost result compares static analyses with each other, not with a real attack.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "How did such reviews relate to usability lab studies?": [
        {
            "area": "api_design",
            "claimId": "api_design-73",
            "claim": "At a provider with hundreds of public web APIs, the usability problems of fast API growth had no single dominant issue, and a lightweight distributed design review process was reported to improve the APIs while it augmented, and did not replace, usability lab studies.",
            "grade": "moderate",
            "boundary": "Two experience reports from Google by overlapping authors. No controlled measurement.",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "API Design Reviews at Scale",
                    "url": "https://consensus.app/papers/details/w:07dd4137-d28f-4856-b71b-7825ab6d9723/?utm_source=claude_desktop",
                    "authors": "Andrew Macvean et al.",
                    "year": 2016
                },
                {
                    "n": 92,
                    "title": "API Usability at Scale",
                    "url": "https://consensus.app/papers/details/w:0890d5e6-da15-4896-8a3a-4b33e58a6ddf/?utm_source=claude_desktop",
                    "authors": "Andrew Macvean et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How did surveyed API users rank consecutive same-type parameters?": [
        {
            "area": "api_design",
            "claimId": "api_design-71",
            "claim": "Web API consumers and developers rate documentation as the factor with the most influence on usability and the number of consecutive parameters of the same type as the least, and experts do not rate the factors significantly differently from non-experts.",
            "grade": "moderate",
            "boundary": "An exploratory survey of web API consumers and developers. It measures perception, not usability.",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "An empirical study on web API usability: The consumer-developer perspective",
                    "url": "https://consensus.app/papers/details/w:3f7b3afe-deaa-42cf-a109-437170a7ab95/?utm_source=claude_desktop",
                    "authors": "Ariel Machini et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did surveyed developers judge well-named APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-38",
            "claim": "API developers in a survey judged that APIs which follow linguistic patterns are easier to understand and read",
            "grade": "moderate",
            "boundary": "One thesis survey of API developers. It measures what developers judge, not measured comprehension.",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Linguistic patterns and antipatterns detection and their impact on understandability and readability of APIs",
                    "url": "https://consensus.app/papers/details/w:9c27d716-dc8f-48b5-b3cb-28eaaf2f92cc/?utm_source=claude_desktop",
                    "authors": "Krishno Dey",
                    "year": 2025
                }
            ]
        }
    ],
    "How did that provider's API producers rate the program?": [
        {
            "area": "api_design",
            "claimId": "api_design-43",
            "claim": "API producers at a large API provider rated its published design rules, its API linter and its readability program positively",
            "grade": "moderate",
            "boundary": "API producers at one large provider rated the program in a survey and interviews. A separate controlled experiment with 34 developers (Ahmad et al., 2024, CHI EA) found about 10 percent more requirement fulfillment with the design rules and linter than with no protocol.",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "API Governance at Scale",
                    "url": "https://consensus.app/papers/details/w:f63bdf6c-0864-49e2-a485-eeec80eeaa41/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the 32 guides read simple and intuitive?": [
        {
            "area": "api_design",
            "claimId": "api_design-42",
            "claim": "Company REST API style guides disagree with each other: a comparison of guidelines from different companies found a lack of consistency on several topics and different readings of simple and intuitive, and practitioners tailor guidelines to their own organization",
            "grade": "moderate",
            "boundary": "32 published guideline sets, each from a different company (Murphy et al., 2017), plus interviews with 16 industry experts. It compares the text of guidelines, not the APIs built with them.",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Preliminary Analysis of REST API Style Guidelines",
                    "url": "https://consensus.app/papers/details/w:852ab41d-57b1-4207-9e79-ca3ff4cb1a4d/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy"
                },
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the caching saving vary across sites?": [
        {
            "area": "api_design",
            "claimId": "api_design-109",
            "claim": "Client-side caching cuts the downstream traffic of a repeat page load by more than half on average, but the saving ranges from extreme to none across sites.",
            "grade": "moderate",
            "boundary": "Active measurements of popular websites around 2010.",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Traffic Properties, Client Side Cachability and CDN Usage of Popular Web Sites",
                    "url": "https://consensus.app/papers/details/w:042068e6-8601-4e69-942a-560f13d09eaf/?utm_source=claude_desktop",
                    "authors": "Joachim Charzinski",
                    "year": 2010
                }
            ]
        }
    ],
    "How did the mobile gain compare?": [
        {
            "area": "api_design",
            "claimId": "api_design-104",
            "claim": "Caching helps mobile page loads much less than desktop page loads: a perfect cache hit ratio cut median page load time by 34 percent on desktop but by only 13 percent on mobile.",
            "grade": "moderate",
            "boundary": "Controlled reproduction with mobile devices that have slow CPUs, 2016.",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Caching doesn't improve mobile web performance (much)",
                    "url": "https://consensus.app/papers/details/w:ccdcc29f-cf57-42fb-b1e7-ca5d21e1d815/?utm_source=claude_desktop",
                    "authors": "Jamshed Vesuna et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-113",
            "claim": "A higher cache hit ratio reliably makes mobile page loads faster.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 132,
                    "title": "Caching doesn't improve mobile web performance (much)",
                    "url": "https://consensus.app/papers/details/w:ccdcc29f-cf57-42fb-b1e7-ca5d21e1d815/?utm_source=claude_desktop",
                    "authors": "Jamshed Vesuna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How did the redesign score on timed understandability?": [
        {
            "area": "api_design",
            "claimId": "api_design-69",
            "claim": "Redesigning a poorly structured web API around a domain-driven design model raised developer understandability: the mean Timed Actual Understandability score was 0.39 for the redesigned API against 0.24 for the original.",
            "grade": "moderate",
            "boundary": "One case study with a crossover and between-subjects evaluation of one API. Sample size is not stated in the abstract.",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Implementation of Domain-Driven Design to Improve Developer Understandability of Web APIs",
                    "url": "https://consensus.app/papers/details/w:1aa39c7e-43f1-4755-9b11-2557739ca22e/?utm_source=claude_desktop",
                    "authors": "Alif Taufiqurrahman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did their Android energy use compare?": [
        {
            "area": "api_design",
            "claimId": "api_design-131",
            "claim": "On mobile devices, simple polling uses the most energy, while long polling and WebSocket use about the same.",
            "grade": "moderate",
            "boundary": "Android phones and browsers (Ayala, two studies), an iOS and Android app (van Mansvelt thesis) and a REST against WebSocket test (Herwig). On iOS WebSocket was more efficient.",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "An Empirical Study of Power Consumption of Web-Based Communications in Mobile Phones",
                    "url": "https://consensus.app/papers/details/w:8f2ab29c-225d-4794-8476-86d7eaf67a84/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2017
                },
                {
                    "n": 173,
                    "title": "A Comparision Between HTTP Long Polling and Websocket from a Battery Perspective",
                    "url": "https://consensus.app/papers/details/w:719018c2-11e2-4562-b64a-4a2268222568/?utm_source=claude_desktop",
                    "authors": "Julius van Mansvelt et al.",
                    "year": 2018
                },
                {
                    "n": 174,
                    "title": "Assessment of REST and WebSocket in regards to their energy consumption for mobile applications",
                    "url": "https://consensus.app/papers/details/w:90c525c1-733b-46be-aad2-162ed7ffb7f3/?utm_source=claude_desktop",
                    "authors": "Volker Herwig et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-135",
            "claim": "WebSocket drains less battery than long polling because it is the newer technology.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "An Empirical Study of Power Consumption of Web-Based Communications in Mobile Phones",
                    "url": "https://consensus.app/papers/details/w:8f2ab29c-225d-4794-8476-86d7eaf67a84/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did webhook response time compare with polling?": [
        {
            "area": "api_design",
            "claimId": "api_design-127",
            "claim": "A provider that pushes events by webhook uses fewer resources and responds faster than one that clients poll, and the gap grows with traffic.",
            "grade": "moderate",
            "boundary": "A thesis test of CPU, memory and response time (Dunér), a callback case study (Sayyed) and a Telegram bot comparison where webhooks won above about 1,000 incoming requests (Kavats). Small studies. Webhook delivery failures belong to systems_integration.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Scalability of push and pull based event notification : A comparison between webhooks and polling",
                    "url": "https://consensus.app/papers/details/w:fe84271c-cf4b-415c-9913-c92bd462acf1/?utm_source=claude_desktop",
                    "authors": "Daniel Dunér et al.",
                    "year": 2020
                },
                {
                    "n": 163,
                    "title": "Optimizing Callback Service Architecture for High-Throughput Applications",
                    "url": "https://consensus.app/papers/details/w:965bea3a-f788-40cc-ae63-f4157ffe245e/?utm_source=claude_desktop",
                    "authors": "Zahir Sayyed",
                    "year": 2025
                },
                {
                    "n": 164,
                    "title": "ANALYSIS OF CONNECTION METHODS OF TELEGRAM ROBOTS WITH SERVER PART",
                    "url": "https://consensus.app/papers/details/w:d332fa56-545a-4bc2-878c-2eee5d7dc9b6/?utm_source=claude_desktop",
                    "authors": "Elena Aleksandrovna Kavats et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do REST practitioners report treating strict guidelines?": [
        {
            "area": "api_design",
            "claimId": "api_design-02",
            "claim": "REST API practitioners name adherence to conventions as the most important factor in API usability, but they resist strict guidelines and follow some guidelines while they reject others",
            "grade": "moderate",
            "boundary": "Interviews with 16 REST API experts from industry. It reports what practitioners say, not a measured effect of conventions.",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How do web APIs change in size over their history?": [
        {
            "area": "api_design",
            "claimId": "api_design-20",
            "claim": "Web APIs mostly grow in size over their history, although some shrink",
            "grade": "moderate",
            "boundary": "OpenAPI descriptions mined from open source repositories, with histories of up to seven years. Size means the number of operations only. Public repository APIs, not private ones.",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "A Large-scale Empirical Assessment of Web API Size Evolution",
                    "url": "https://consensus.app/papers/details/w:99bf1630-0d7a-4495-a529-af46a10ce6ad/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro et al.",
                    "year": 2022
                },
                {
                    "n": 24,
                    "title": "Towards Large-Scale Empirical Assessment of Web APIs Evolution",
                    "url": "https://consensus.app/papers/details/w:352479bf-578c-4138-9f78-faabfc7dd15b/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-21",
            "claim": "A backward-compatible web API only ever grows",
            "grade": "folklore",
            "boundary": "The expectation is documented and contradicted in [24], which found APIs with a more variable history, and in [23]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How does 20 compare with the public median?": [
        {
            "area": "api_design",
            "claimId": "api_design-45",
            "claim": "Static analysis of more than 2,300 public OpenAPI descriptions found a median of 20 REST design rule violations per API: a missing Content-Type and a missing 401 response were the most frequent, and tunneling other methods through GET or POST was rare (0.26 percent)",
            "grade": "moderate",
            "boundary": "More than 2,300 public OpenAPI descriptions, checked by a research tool with 14 rules, 91 percent precision and 68 percent recall. Descriptions only, not running services. The low recall means that the median can understate the real count.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "How does HTTP/2 fare as packet loss rises?": [
        {
            "area": "api_design",
            "claimId": "api_design-96",
            "claim": "HTTP/2 loses its advantage over HTTP/1.1 as packet loss rises, and under high loss HTTP/1.1 can be faster.",
            "grade": "moderate",
            "boundary": "Cloned Alexa top 200 pages on smartphones through a proxy, and a review of published measurements. Not API traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Can HTTP/2 Really Help Web Performance on Smartphones?",
                    "url": "https://consensus.app/papers/details/w:ccb29931-4834-4a69-a3a1-b2f442acf8b2/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2016
                },
                {
                    "n": 116,
                    "title": "A Brief Overview on HTTP",
                    "url": "https://consensus.app/papers/details/w:038fd660-7a22-4957-8f0c-de588e55ab04/?utm_source=claude_desktop",
                    "authors": "Justus Wendroth",
                    "year": 2022
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-110",
            "claim": "Moving a site or API to HTTP/2 makes it faster than HTTP/1.1.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 140,
                    "title": "Evaluating HTTP/1.1 and HTTP/2 performance with dependency graph properties",
                    "url": "https://consensus.app/papers/details/w:69bbf91a-7105-453c-852a-55207af78aae/?utm_source=claude_desktop",
                    "authors": "Eeway Erika Hsu",
                    "year": 2017
                },
                {
                    "n": 121,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah et al.",
                    "year": 2019
                },
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How does the log's memory compare to the bucket's?": [
        {
            "area": "api_design",
            "claimId": "api_design-143",
            "claim": "The memory that a rate limiter needs depends on the algorithm: a sliding window log stores one timestamp per request, so for one million users at a limit of 100 it needs about 800 MB, while a token bucket needs about 16 MB.",
            "grade": "moderate",
            "boundary": "Arithmetic and implementation on Redis. One preprint gives the figures, one review states the proportional cost.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the webhook advantage change as traffic grows?": [
        {
            "area": "api_design",
            "claimId": "api_design-127",
            "claim": "A provider that pushes events by webhook uses fewer resources and responds faster than one that clients poll, and the gap grows with traffic.",
            "grade": "moderate",
            "boundary": "A thesis test of CPU, memory and response time (Dunér), a callback case study (Sayyed) and a Telegram bot comparison where webhooks won above about 1,000 incoming requests (Kavats). Small studies. Webhook delivery failures belong to systems_integration.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Scalability of push and pull based event notification : A comparison between webhooks and polling",
                    "url": "https://consensus.app/papers/details/w:fe84271c-cf4b-415c-9913-c92bd462acf1/?utm_source=claude_desktop",
                    "authors": "Daniel Dunér et al.",
                    "year": 2020
                },
                {
                    "n": 163,
                    "title": "Optimizing Callback Service Architecture for High-Throughput Applications",
                    "url": "https://consensus.app/papers/details/w:965bea3a-f788-40cc-ae63-f4157ffe245e/?utm_source=claude_desktop",
                    "authors": "Zahir Sayyed",
                    "year": 2025
                },
                {
                    "n": 164,
                    "title": "ANALYSIS OF CONNECTION METHODS OF TELEGRAM ROBOTS WITH SERVER PART",
                    "url": "https://consensus.app/papers/details/w:d332fa56-545a-4bc2-878c-2eee5d7dc9b6/?utm_source=claude_desktop",
                    "authors": "Elena Aleksandrovna Kavats et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How far did the OpenAPI path-count tail reach?": [
        {
            "area": "api_design",
            "claimId": "api_design-83",
            "claim": "Most published OpenAPI descriptions describe small APIs: across four sources with 1,275,568 valid specifications, the median path count was 3 to 8, with a long tail up to 2,882 paths.",
            "grade": "moderate",
            "boundary": "Specifications mined from GitHub, SwaggerHub, BigQuery and APIs.guru. Many are student projects or templates.",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "APIstic: A Large Collection of OpenAPI Metrics",
                    "url": "https://consensus.app/papers/details/w:b3a05330-cb6f-4b6c-ad7d-8fbe5a3ffc54/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How far does that trend finding reach?": [
        {
            "area": "api_design",
            "claimId": "api_design-22",
            "claim": "In one provider's collection of public REST APIs, the number of breaking changes per release tended to fall as new versions were released",
            "grade": "moderate",
            "boundary": "Azure APIs in the APIs.guru collection only. The same study found that most changes in the dataset were non-breaking, and it does not claim the trend for other providers.",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Exploratory Analysis of the Structural Evolution of public REST APIs",
                    "url": "https://consensus.app/papers/details/w:cd058f9a-0a86-4e02-b409-a8d17c9037eb/?utm_source=claude_desktop",
                    "authors": "Nicolás Robles et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How large were most microservice pattern effects?": [
        {
            "area": "api_design",
            "claimId": "api_design-39",
            "claim": "Microservice API patterns improve understandability: in a controlled experiment, five of six patterns made participants answer faster or more correctly, mostly with small effects",
            "grade": "moderate",
            "boundary": "65 participants and six microservice API patterns, in small API examples. Most effects were small.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "How Do Microservice API Patterns Impact Understandability? A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:790022a1-762c-496b-9417-039818041fab/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "How many announcing sites served content over HTTP/2?": [
        {
            "area": "api_design",
            "claimId": "api_design-92",
            "claim": "Many sites that announce HTTP/2 do not serve content with it: in October 2015, 68,000 of the Alexa top 1 million announced support and about 10,000 served content over HTTP/2, and a few infrastructures drove most adoption.",
            "grade": "moderate",
            "boundary": "Alexa top 1 million sites from 2014 to 2015, and the IPv4 space with .com, .net and .org domains in 2017. Early adoption only.",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                },
                {
                    "n": 110,
                    "title": "To HTTP/2, or Not To HTTP/2, That Is The Question",
                    "url": "https://consensus.app/papers/details/w:e0329a29-fa7a-49c8-a405-20dce76f8ac1/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2015
                },
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many assessed operations had a deficiency?": [
        {
            "area": "api_design",
            "claimId": "api_design-77",
            "claim": "Production OpenAPI documentation that is structurally valid can still be deficient everywhere: an assessment of 16 production APIs with about 600 endpoints found 2,450 documentation and REST smells, with deficiencies in every analyzed operation.",
            "grade": "moderate",
            "boundary": "One organization's microservice ecosystem, assessed with an LLM-based detector that practitioners validated. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Making OpenAPI Documentation Agent-Ready: Detecting Documentation and REST Smells with a Multi-Agent LLM System",
                    "url": "https://consensus.app/papers/details/w:5af36dd3-c79c-496b-9726-ea8c8412adb9/?utm_source=claude_desktop",
                    "authors": "Rayfran Rocha Lima et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many breaking changes needed manual migration guidance?": [
        {
            "area": "api_design",
            "claimId": "api_design-161",
            "claim": "A large share of the changes between web API versions break clients, and not all of them can be migrated automatically: in 13 version increments with 3,896 changes, 1,132 were breaking and 424 of those needed manual migration guidance from the service developers.",
            "grade": "moderate",
            "boundary": "13 version increments of web services described in OpenAPI or built with the Apodini framework, with generated Swift client libraries.",
            "role": "key",
            "sources": [
                {
                    "n": 199,
                    "title": "Reducing the Impact of Breaking Changes to Web Service Clients During Web API Evolution",
                    "url": "https://consensus.app/papers/details/w:3af3572d-99d8-4e95-9c0b-7b3505ff4752/?utm_source=claude_desktop",
                    "authors": "Paul Schmiedmayer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many can pass in one minute at worst?": [
        {
            "area": "api_design",
            "claimId": "api_design-141",
            "claim": "A fixed window or token bucket limiter set to L requests per window can admit about twice L within one window at a window boundary, and only a sliding window log enforces the limit exactly.",
            "grade": "moderate",
            "boundary": "Synthetic traces and Redis-based implementations. A limit of 100 requests per minute in one review, 3,853 trials in one preprint. No production traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                },
                {
                    "n": 182,
                    "title": "A Comparative Survey of API Rate-Limiting Algorithms: Token Bucket, Leaky Bucket, and Sliding Window",
                    "url": "https://consensus.app/papers/details/w:4867f501-63c3-4f1c-89d3-a8283687bbf3/?utm_source=claude_desktop",
                    "authors": "Umair Saleem",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many claimed REST APIs complied strictly?": [
        {
            "area": "api_design",
            "claimId": "api_design-03",
            "claim": "Few public web APIs that claim to be RESTful follow all REST constraints: of 500 such APIs, 0.8 percent complied strictly with all REST principles",
            "grade": "strong",
            "boundary": "500 websites from the Alexa top 4,000 that claim a REST API, judged from their documentation in 2018. The 0.8 percent counts strict compliance with every principle, not partial adherence.",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An Analysis of Public REST Web Service APIs",
                    "url": "https://consensus.app/papers/details/w:f5982b40-2af4-431d-8199-0d36d4ee0380/?utm_source=claude_desktop",
                    "authors": "Andy Neumann et al.",
                    "year": 2018
                },
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                },
                {
                    "n": 6,
                    "title": "Evaluating the RESTfulness of “APIs from the Rough”",
                    "url": "https://consensus.app/papers/details/w:db1ab8c8-2e78-4f60-88cc-64701ab2f6d7/?utm_source=claude_desktop",
                    "authors": "Arne Koschel et al.",
                    "year": 2019
                },
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "How many clients did SSE serve relative to polling?": [
        {
            "area": "api_design",
            "claimId": "api_design-124",
            "claim": "Whether server push or polling serves more clients depends on the delay clients accept: Server-Sent Events served more than twice as many clients as polling for immediate updates, but polling can serve more once a set delay is acceptable.",
            "grade": "moderate",
            "boundary": "An open data benchmark with up to 25,000 clients (Van de Vyvere) and a Node.js test with up to 1,000 clients (Effendi).",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many commercial APIs set usage limits?": [
        {
            "area": "api_design",
            "claimId": "api_design-153",
            "claim": "Almost every commercial API sets usage limits: of 268 real-world APIs, 95.9 percent had limitations, 78.7 percent had rates, 59.7 percent had quotas and 42.5 percent had both, and these limits were usually simple, such as monthly requests or requests per second.",
            "grade": "moderate",
            "boundary": "268 public APIs with published plans, analyzed to build the Pricing4APIs model.",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "How many definitions of API management did one review find?": [
        {
            "area": "api_design",
            "claimId": "api_design-150",
            "claim": "API management has no agreed definition: a systematic review found 24 different definitions of the topic, 114 practices and 39 capabilities.",
            "grade": "moderate",
            "boundary": "Academic literature only, in one systematic review.",
            "role": "key",
            "sources": [
                {
                    "n": 192,
                    "title": "Identification of Practices and Capabilities in API Management: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/w:716e2421-b22b-4f27-9733-5a9322b273cb/?utm_source=claude_desktop",
                    "authors": "Max Mathijssen et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How many deployed HTTP systems fully conform to the specs?": [
        {
            "area": "api_design",
            "claimId": "api_design-44",
            "claim": "Almost no deployed HTTP system or published API description conforms fully to the HTTP specifications: most of 9,990 live hosts broke at least one of 106 rules, only about 1 percent of 3,916 OpenAPI documents had no violation of 390 rules, and few popular websites implement HTTP completely",
            "grade": "strong",
            "boundary": "9,990 live hosts tested against 106 rules, 3,916 OpenAPI documents checked against 390 rules, and popular websites studied in 2008. The sources do not show that each violation breaks a client.",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Who's Breaking the Rules? Studying Conformance to the HTTP Specifications and its Security Impact",
                    "url": "https://consensus.app/papers/details/w:3e5887c5-c7a3-405a-8666-25eee79c20b1/?utm_source=claude_desktop",
                    "authors": "Jannis Rautenstrauch and Ben Stock",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Broken Contracts? Towards Automated Conformance Testing for HTTP Semantics",
                    "url": "https://consensus.app/papers/details/w:67ced665-2b72-45c6-963a-0212327ea491/?utm_source=claude_desktop",
                    "authors": "Matthias Keckl",
                    "year": 2026
                },
                {
                    "n": 49,
                    "title": "Non-compliant and Proud: A Case Study of HTTP Compliance",
                    "url": "https://consensus.app/papers/details/w:c8dd1e41-2693-4f81-95a7-af2a908cb951/?utm_source=claude_desktop",
                    "authors": "Paul Adamczyk",
                    "year": 2008
                }
            ]
        }
    ],
    "How many endpoints in mined specs had descriptions?": [
        {
            "area": "api_design",
            "claimId": "api_design-84",
            "claim": "Most endpoints in published OpenAPI descriptions carry a natural-language description, and documented security coverage tends to be either absent or present on most paths.",
            "grade": "moderate",
            "boundary": "The same 1,275,568 mined specifications. A description that exists can still be incomplete, as the SilentProbe row shows for constraints.",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "APIstic: A Large Collection of OpenAPI Metrics",
                    "url": "https://consensus.app/papers/details/w:b3a05330-cb6f-4b6c-ad7d-8fbe5a3ffc54/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many expert-built violations did the linter catch?": [
        {
            "area": "api_design",
            "claimId": "api_design-80",
            "claim": "A static linter for REST design rules in OpenAPI descriptions catches most but not all violations: against 111 expert-built violations it reached 91 percent precision and 68 percent recall, with recall from 46 to 100 percent per rule.",
            "grade": "moderate",
            "boundary": "One research prototype with 14 rules, evaluated on violations that seven API experts constructed.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "How many measured apps had each problem?": [
        {
            "area": "api_design",
            "claimId": "api_design-28",
            "claim": "Missing cache headers and redundant API calls are common in production web applications: each affected 67 percent of 18 measured sites",
            "grade": "moderate",
            "boundary": "18 production web applications measured by one automated tool in a preprint, plus a study of client-side cache performance in mobile web browsing. Small sample. It counts how often the problems occur, not their cost.",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Software Testing at the Network Layer: Automated HTTP API Quality Assessment and Security Analysis of Production Web Applications",
                    "url": "https://consensus.app/papers/details/w:811fc2df-bb41-43a1-8a69-f1a859d819c8/?utm_source=claude_desktop",
                    "authors": "Ali Hassaan Mughal et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                }
            ]
        }
    ],
    "How many of 15 HTTP/2 proxies were fully compliant?": [
        {
            "area": "api_design",
            "claimId": "api_design-108",
            "claim": "Popular HTTP server and proxy software itself deviates from the RFCs: none of 12 popular and 3 cloud HTTP/2 proxies was fully compliant across 156 tests, and a model-based tester found RFC violations in current Apache and Nginx.",
            "grade": "moderate",
            "boundary": "HTTP/2 proxies tested in 2025, and HTTP/1.1 servers tested in 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "The Developer, the RFC, and the Middlebox: An HTTP/2 Compliance Story",
                    "url": "https://consensus.app/papers/details/w:f0c40b11-3a33-486a-93eb-393292b94daf/?utm_source=claude_desktop",
                    "authors": "Mahmoud Attia et al.",
                    "year": 2025
                },
                {
                    "n": 138,
                    "title": "Model-based testing of networked applications",
                    "url": "https://consensus.app/papers/details/w:fe104891-fabe-4a0f-b68a-4ed5945a4f11/?utm_source=claude_desktop",
                    "authors": "Yishuai Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How many of 17 practitioners called behavior changes breaking?": [
        {
            "area": "api_design",
            "claimId": "api_design-158",
            "claim": "Microservice practitioners treat only structural changes as breaking: all 17 interviewees counted deletions and renames, but only 5 treated behavioral changes, such as a changed timezone, as breaking, and some made behavioral changes on purpose to avoid structural ones.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with REST and event-driven microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of 17 practitioners extended APIs this way?": [
        {
            "area": "api_design",
            "claimId": "api_design-159",
            "claim": "Providers avoid breaking changes by extension: all 17 practitioners in one study planned workarounds before a breaking change, and 11 of them extended the API by adding or duplicating endpoints, messages and fields.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of 17 practitioners linked compatibility to debt?": [
        {
            "area": "api_design",
            "claimId": "api_design-140",
            "claim": "Keeping an API backward compatible has a cost: 9 of 17 practitioners in 11 companies said that backward compatibility increases technical debt in the APIs that they publish.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with REST and event-driven microservice APIs. Interview data.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of 17 practitioners treated such changes as breaking?": [
        {
            "area": "api_design",
            "claimId": "api_design-158",
            "claim": "Microservice practitioners treat only structural changes as breaking: all 17 interviewees counted deletions and renames, but only 5 treated behavioral changes, such as a changed timezone, as breaking, and some made behavioral changes on purpose to avoid structural ones.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with REST and event-driven microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of 17 practitioners used plain integers?": [
        {
            "area": "api_design",
            "claimId": "api_design-160",
            "claim": "Most microservice teams version with a simple integer, not semantic versioning: all 17 practitioners raised the API version on a breaking change, 12 used integers such as v1 and v2, and the endpoint carried only the major version.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of 5.38 million HTTP/2 domains used push?": [
        {
            "area": "api_design",
            "claimId": "api_design-93",
            "claim": "HTTP/2 server push is rarely used and does not reliably help: only a few hundred of 5.38 million HTTP/2 domains used it, and push sped up some pages and slowed others.",
            "grade": "moderate",
            "boundary": "Internet-wide scans in 2017 and the Alexa top 1 million. Web pages, not API calls.",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                },
                {
                    "n": 112,
                    "title": "Are HTTP/2 Servers Ready Yet?",
                    "url": "https://consensus.app/papers/details/w:ca7d0e1b-1c9f-4c7b-84c7-76a1762cfc8b/?utm_source=claude_desktop",
                    "authors": "Muhui Jiang et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many of 9,990 live hosts broke a rule?": [
        {
            "area": "api_design",
            "claimId": "api_design-44",
            "claim": "Almost no deployed HTTP system or published API description conforms fully to the HTTP specifications: most of 9,990 live hosts broke at least one of 106 rules, only about 1 percent of 3,916 OpenAPI documents had no violation of 390 rules, and few popular websites implement HTTP completely",
            "grade": "strong",
            "boundary": "9,990 live hosts tested against 106 rules, 3,916 OpenAPI documents checked against 390 rules, and popular websites studied in 2008. The sources do not show that each violation breaks a client.",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Who's Breaking the Rules? Studying Conformance to the HTTP Specifications and its Security Impact",
                    "url": "https://consensus.app/papers/details/w:3e5887c5-c7a3-405a-8666-25eee79c20b1/?utm_source=claude_desktop",
                    "authors": "Jannis Rautenstrauch and Ben Stock",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Broken Contracts? Towards Automated Conformance Testing for HTTP Semantics",
                    "url": "https://consensus.app/papers/details/w:67ced665-2b72-45c6-963a-0212327ea491/?utm_source=claude_desktop",
                    "authors": "Matthias Keckl",
                    "year": 2026
                },
                {
                    "n": 49,
                    "title": "Non-compliant and Proud: A Case Study of HTTP Compliance",
                    "url": "https://consensus.app/papers/details/w:c8dd1e41-2693-4f81-95a7-af2a908cb951/?utm_source=claude_desktop",
                    "authors": "Paul Adamczyk",
                    "year": 2008
                }
            ]
        }
    ],
    "How many of the six patterns helped?": [
        {
            "area": "api_design",
            "claimId": "api_design-39",
            "claim": "Microservice API patterns improve understandability: in a controlled experiment, five of six patterns made participants answer faster or more correctly, mostly with small effects",
            "grade": "moderate",
            "boundary": "65 participants and six microservice API patterns, in small API examples. Most effects were small.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "How Do Microservice API Patterns Impact Understandability? A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:790022a1-762c-496b-9417-039818041fab/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of them ran a production-scale test?": [
        {
            "area": "api_design",
            "claimId": "api_design-15",
            "claim": "Published REST against GraphQL comparisons are small benchmarks with no standard method or production-scale test, and they reach no consensus on which performs better",
            "grade": "moderate",
            "boundary": "A systematic review, a systematic mapping study of 84 primary studies and one benchmark study. It describes the state of that literature, not which style is faster.",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Performance Comparison of API Protocols: A Systematic Review of REST, GRPC and Graph QL",
                    "url": "https://consensus.app/papers/details/w:fc511153-a288-4342-8739-d1dd57a25a25/?utm_source=claude_desktop",
                    "authors": "Munir Ali Mohammed et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Performance Analysis of Web Microservices with Technological Convergence between REST and GraphQL API Architectures",
                    "url": "https://consensus.app/papers/details/w:4d14b795-4627-4b82-8fb0-2ce1aa519119/?utm_source=claude_desktop",
                    "authors": "Carlos Arturo Aguilar-Díaz et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                }
            ]
        }
    ],
    "How many public REST APIs let clients pick versions?": [
        {
            "area": "api_design",
            "claimId": "api_design-66",
            "claim": "About two thirds of 500 public REST APIs let a client select the major version in the request",
            "grade": "moderate",
            "boundary": "500 websites from the Alexa top 4,000 that claim a REST API, analyzed in 2018. 65.4 percent exposed the major version in the request.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many requests can pass in sixty seconds?": [
        {
            "area": "api_design",
            "claimId": "api_design-141",
            "claim": "A fixed window or token bucket limiter set to L requests per window can admit about twice L within one window at a window boundary, and only a sliding window log enforces the limit exactly.",
            "grade": "moderate",
            "boundary": "Synthetic traces and Redis-based implementations. A limit of 100 requests per minute in one review, 3,853 trials in one preprint. No production traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                },
                {
                    "n": 182,
                    "title": "A Comparative Survey of API Rate-Limiting Algorithms: Token Bucket, Leaky Bucket, and Sliding Window",
                    "url": "https://consensus.app/papers/details/w:4867f501-63c3-4f1c-89d3-a8283687bbf3/?utm_source=claude_desktop",
                    "authors": "Umair Saleem",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many REST APIs in mobile traffic did this?": [
        {
            "area": "api_design",
            "claimId": "api_design-48",
            "claim": "Many real REST APIs put implementation or format extensions such as .php or .json in their URLs, while most of them meet the other URL naming heuristics",
            "grade": "moderate",
            "boundary": "More than 78 GB of mobile HTTP traffic from one Italian provider on one day, grouped by host name. Mobile traffic in Italy only. The URL heuristics read request metadata, not API documentation.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How many standard comparison methods did reviews find?": [
        {
            "area": "api_design",
            "claimId": "api_design-15",
            "claim": "Published REST against GraphQL comparisons are small benchmarks with no standard method or production-scale test, and they reach no consensus on which performs better",
            "grade": "moderate",
            "boundary": "A systematic review, a systematic mapping study of 84 primary studies and one benchmark study. It describes the state of that literature, not which style is faster.",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Performance Comparison of API Protocols: A Systematic Review of REST, GRPC and Graph QL",
                    "url": "https://consensus.app/papers/details/w:fc511153-a288-4342-8739-d1dd57a25a25/?utm_source=claude_desktop",
                    "authors": "Munir Ali Mohammed et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Performance Analysis of Web Microservices with Technological Convergence between REST and GraphQL API Architectures",
                    "url": "https://consensus.app/papers/details/w:4d14b795-4627-4b82-8fb0-2ce1aa519119/?utm_source=claude_desktop",
                    "authors": "Carlos Arturo Aguilar-Díaz et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                }
            ]
        }
    ],
    "How many studies measure rate limit impact on clients?": [
        {
            "area": "api_design",
            "claimId": "api_design-24",
            "claim": "The effect of an API rate limit on the success and failure rates that clients see can be predicted from the workload and the limit, with a low prediction error, and few studies measure that effect at all",
            "grade": "moderate",
            "boundary": "One analytical model of rate limit impact on client success and failure rates, validated in two experiments, one on a private cloud and one on Google Cloud Platform. Microservice back ends only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Impact of API Rate Limit on Reliability of Microservices-Based Architectures",
                    "url": "https://consensus.app/papers/details/w:35ba3ddf-9654-4cbd-905a-29e50f8e490b/?utm_source=claude_desktop",
                    "authors": "Amine El Malki et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many version identifier formats appeared across mined specifications?": [
        {
            "area": "api_design",
            "claimId": "api_design-65",
            "claim": "Providers version their APIs in many different ways: across 603,293 API specifications, developers used more than 50 version identifier formats and a mix of metadata, URL, header and dynamic versioning, and some APIs served up to 14 versions at the same time",
            "grade": "moderate",
            "boundary": "OpenAPI specifications mined from open source repositories and public API collections. Public descriptions only. It describes how providers version, not which method works best.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "How Are Web APIs Versioned in Practice? A Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/w:e828a904-b65e-40d3-99a9-dbbb6a4be353/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "An Empirical Study of Web API Versioning Practices",
                    "url": "https://consensus.app/papers/details/w:4cbabf85-27d6-47b9-a170-b8a1a56535cd/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2023
                }
            ]
        }
    ],
    "How many versions did some public APIs serve at once?": [
        {
            "area": "api_design",
            "claimId": "api_design-65",
            "claim": "Providers version their APIs in many different ways: across 603,293 API specifications, developers used more than 50 version identifier formats and a mix of metadata, URL, header and dynamic versioning, and some APIs served up to 14 versions at the same time",
            "grade": "moderate",
            "boundary": "OpenAPI specifications mined from open source repositories and public API collections. Public descriptions only. It describes how providers version, not which method works best.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "How Are Web APIs Versioned in Practice? A Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/w:e828a904-b65e-40d3-99a9-dbbb6a4be353/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "An Empirical Study of Web API Versioning Practices",
                    "url": "https://consensus.app/papers/details/w:4cbabf85-27d6-47b9-a170-b8a1a56535cd/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2023
                }
            ]
        }
    ],
    "How much CPU did Subscriptions use versus plain WebSocket?": [
        {
            "area": "api_design",
            "claimId": "api_design-133",
            "claim": "A higher-level layer over WebSocket costs throughput and CPU: GraphQL Subscriptions delivered messages at about half the speed with 4.3 times the CPU, and socket.io reached about 60 percent of plain WebSocket throughput at 1,000 clients.",
            "grade": "moderate",
            "boundary": "Cloud testbed with up to 10,000 virtual users (Kondaurov) and Node.js and Go servers with up to 1,000 clients (Fernando). In broadcast tests under high load the library difference disappeared.",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Quantitative Assessment of Overhead in GraphQL Subscriptions Compared to WebSocket Protocol under Load",
                    "url": "https://consensus.app/papers/details/w:7fe6e646-f4f5-4a7e-88df-d6f4e3130bd8/?utm_source=claude_desktop",
                    "authors": "S. N. Kondaurov et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Comparative Performance Benchmarking of WebSocket Libraries on Node.js and Golang",
                    "url": "https://consensus.app/papers/details/w:877ad2fb-5459-4a40-94c0-108d4d2ad827/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much data rate did the HTTP/3 stack lose?": [
        {
            "area": "api_design",
            "claimId": "api_design-98",
            "claim": "On fast networks HTTP/3 can be slower than HTTP/2: over high-speed links the QUIC and HTTP/3 stack lost up to 45.2 percent of its data rate, and for REST APIs on a good network HTTP/2 had up to 29.3 percent lower latency.",
            "grade": "moderate",
            "boundary": "High-bandwidth wired and cellular links in 2024, a controlled cloud REST benchmark in 2026, and an early HTTP/3 implementation in 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 123,
                    "title": "An Early Benchmark of Quality of Experience Between HTTP/2 and HTTP/3 using Lighthouse",
                    "url": "https://consensus.app/papers/details/w:2218cae5-8625-4677-b718-d8bb754b2e2a/?utm_source=claude_desktop",
                    "authors": "Darius Saif et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much did gzip cut JSON payloads?": [
        {
            "area": "api_design",
            "claimId": "api_design-99",
            "claim": "HTTP compression is near universal and saves much of the traffic: over 95 percent of top websites used it, saving about 75 percent of page traffic, and gzip cut JSON and XML payloads by 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "The top 500 websites in 2014, and mobile apps on iOS and Android in 2025.",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Automatic and dynamic configuration of data compression for web servers",
                    "url": "https://consensus.app/papers/details/w:401d12e4-7f85-4050-ae0f-abb55cf7e4d8/?utm_source=claude_desktop",
                    "authors": "Eyal Zohar and Yuval Cassuto",
                    "year": 2014
                },
                {
                    "n": 125,
                    "title": "EVALUATING THE PERFORMANCE OF GZIP ALGORITHMS FOR HTTP TRAFFIC COMPRESSION IN MOBILE APPLICATIONS: A COMPARATIVE STUDY ON IOS AND ANDROID",
                    "url": "https://consensus.app/papers/details/w:704b123c-eb07-4fa2-8ecf-fd8d21164508/?utm_source=claude_desktop",
                    "authors": "Асоян А. А.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did libraries for the same format differ?": [
        {
            "area": "api_design",
            "claimId": "api_design-119",
            "claim": "The serialization library and runtime change speed as much as the format does: JSON performed exceptionally well in Node.js, and libraries for the same format differed hugely in processing time.",
            "grade": "moderate",
            "boundary": "Benchmarks in Java, JavaScript, Python and PHP with 49 libraries (Vaňura) and three runtimes (Ait bel mehdi).",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Cross-Language Performance and Usability Comparison of JSON, XML and Protocol Buffers in Java, JavaScript and Python",
                    "url": "https://consensus.app/papers/details/w:12450243-4ace-437f-87cb-cc24d2716993/?utm_source=claude_desktop",
                    "authors": "Khaoula Ait bel mehdi et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Perfomance Evaluation of Java, JavaScript and PHP Serialization Libraries for XML, JSON and Binary Formats",
                    "url": "https://consensus.app/papers/details/w:37b6e330-5345-4849-b415-c4021458f1d7/?utm_source=claude_desktop",
                    "authors": "Jan Vaňura et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How much does GraphQL call reduction help this app?": [
        {
            "area": "api_design",
            "claimId": "api_design-57",
            "claim": "One GraphQL query can replace many REST calls: studies report between 17 and 1,002 REST requests reduced to one GraphQL request, and for a workflow of five sequential calls, fetch time fell by a factor of 2 to 4",
            "grade": "moderate",
            "boundary": "Numbers from a systematic mapping study and from one tool evaluation in 2026. The gain depends on how many REST calls a workflow needs. It measures request count and fetch time, not server cost.",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                },
                {
                    "n": 65,
                    "title": "GraphQLify: Automated and Type Safety-Preserving GraphQL API Adoption",
                    "url": "https://consensus.app/papers/details/w:e3f8b996-694f-4f26-9055-6198c109ef95/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does gzip typically cut JSON payloads?": [
        {
            "area": "api_design",
            "claimId": "api_design-99",
            "claim": "HTTP compression is near universal and saves much of the traffic: over 95 percent of top websites used it, saving about 75 percent of page traffic, and gzip cut JSON and XML payloads by 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "The top 500 websites in 2014, and mobile apps on iOS and Android in 2025.",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Automatic and dynamic configuration of data compression for web servers",
                    "url": "https://consensus.app/papers/details/w:401d12e4-7f85-4050-ae0f-abb55cf7e4d8/?utm_source=claude_desktop",
                    "authors": "Eyal Zohar and Yuval Cassuto",
                    "year": 2014
                },
                {
                    "n": 125,
                    "title": "EVALUATING THE PERFORMANCE OF GZIP ALGORITHMS FOR HTTP TRAFFIC COMPRESSION IN MOBILE APPLICATIONS: A COMPARATIVE STUDY ON IOS AND ANDROID",
                    "url": "https://consensus.app/papers/details/w:704b123c-eb07-4fa2-8ecf-fd8d21164508/?utm_source=claude_desktop",
                    "authors": "Асоян А. А.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much downstream traffic did client caching save on average?": [
        {
            "area": "api_design",
            "claimId": "api_design-109",
            "claim": "Client-side caching cuts the downstream traffic of a repeat page load by more than half on average, but the saving ranges from extreme to none across sites.",
            "grade": "moderate",
            "boundary": "Active measurements of popular websites around 2010.",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Traffic Properties, Client Side Cachability and CDN Usage of Popular Web Sites",
                    "url": "https://consensus.app/papers/details/w:042068e6-8601-4e69-942a-560f13d09eaf/?utm_source=claude_desktop",
                    "authors": "Joachim Charzinski",
                    "year": 2010
                }
            ]
        }
    ],
    "How much higher was fulfillment with rules and linter?": [
        {
            "area": "api_design",
            "claimId": "api_design-72",
            "claim": "Published design rules plus an API linter improved API design work: in a controlled experiment with 34 developers, requirement fulfillment was about 10 percent higher than with no protocol, and 73 percent of 33 surveyed API consumers preferred the rule-aligned designs.",
            "grade": "moderate",
            "boundary": "One controlled experiment (n=34) and one consumer survey (n=33) on the API Improvement Proposals and linter of one large provider.",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "AI-Enhanced API Design: A New Paradigm in Usability and Efficiency",
                    "url": "https://consensus.app/papers/details/w:c9c3e789-e663-49c5-99eb-3e8a3794588f/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much interest did GraphQL security posts draw?": [
        {
            "area": "api_design",
            "claimId": "api_design-130",
            "claim": "In 45,000 Stack Overflow posts on GraphQL, most discussion concerned the client and server layers, and security was a difficult, low-interest topic.",
            "grade": "moderate",
            "boundary": "Stack Overflow questions and answers, analysed with topic modelling. A preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "GraphQL Adoption and Challenges: Community-Driven Insights from StackOverflow Discussions",
                    "url": "https://consensus.app/papers/details/w:aa7e04d0-05cb-4d13-81e9-e8fb0d5481bc/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much JSON traffic was uncacheable on one CDN?": [
        {
            "area": "api_design",
            "claimId": "api_design-103",
            "claim": "Much API traffic is not cacheable: on a major CDN, JSON responses formed a growing majority of HTTP requests, and more than 55 percent of JSON traffic was uncacheable.",
            "grade": "moderate",
            "boundary": "One major CDN (Akamai) in 2019, where mobile apps made at least 52 percent of JSON traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Characterizing JSON Traffic Patterns on a CDN",
                    "url": "https://consensus.app/papers/details/w:dfb015cd-626c-4e24-927e-b34a4ab9b9a1/?utm_source=claude_desktop",
                    "authors": "Santiago Vargas et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How much latency did distributed limiting add?": [
        {
            "area": "api_design",
            "claimId": "api_design-145",
            "claim": "Rate limiting that is enforced across many nodes can add little overhead: a load balancer approach kept latency overhead below 1 percent in some configurations, and distributed limiters policed thousands of flows with less than 3 percent overhead.",
            "grade": "moderate",
            "boundary": "Experiments on Google Cloud Platform with a microservice benchmark, and a 2007 network-level design. Overhead depends on configuration and state synchronization.",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                },
                {
                    "n": 187,
                    "title": "Cloud control with distributed rate limiting",
                    "url": "https://consensus.app/papers/details/w:12367707-d108-4e5f-8c65-0e1c68aa353a/?utm_source=claude_desktop",
                    "authors": "Barath Raghavan et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "How much more did generated specs cover on average?": [
        {
            "area": "api_design",
            "claimId": "api_design-63",
            "claim": "Developer-written OpenAPI descriptions leave out much of the implemented API: across 53 real APIs, generated specifications covered on average 43.54 percent more entities than the developer-provided ones, and REST API designers report that specifications are often missing, vague or outdated",
            "grade": "moderate",
            "boundary": "53 real APIs with specifications generated by one LLM tool and compared with the developer files, plus interviews with ten REST API designers. The 43.54 percent is the tool gain over the developer files, not a direct count of missing parts.",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "LRASGen: LLM-based RESTful API Specification Generation",
                    "url": "https://consensus.app/papers/details/w:eacb550a-b306-4b55-af97-67c74b7a9fa7/?utm_source=claude_desktop",
                    "authors": "Sida Deng",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How much of 73 best practices did Google Cloud follow?": [
        {
            "area": "api_design",
            "claimId": "api_design-49",
            "claim": "Even the REST APIs of major cloud providers follow only part of the published best practices: Google Cloud followed 66 percent, OpenStack 62 percent and OCCI 56 percent of 73 practices",
            "grade": "moderate",
            "boundary": "The REST APIs of three cloud computing providers, checked against 73 practices in 2016. Three APIs in one domain. The result describes those APIs in 2016.",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Are REST APIs for Cloud Computing Well-Designed? An Exploratory Study",
                    "url": "https://consensus.app/papers/details/w:557d601c-1b9c-43c7-b0d8-94742aad600e/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2016
                }
            ]
        }
    ],
    "How much of popular library APIs went unused?": [
        {
            "area": "api_design",
            "claimId": "api_design-146",
            "claim": "With enough clients, almost every public element of a published API gets used by someone: in the 94 most popular Maven libraries, for more than half of them fewer than 2 percent of types had no client, while 12 percent of types served 75 percent of clients.",
            "grade": "moderate",
            "boundary": "Java library APIs on Maven Central, 829,410 client artifacts and 2.2 million dependencies. Not HTTP APIs. Type use, not behavior.",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-163",
            "claim": "Because most clients use only a small core of an API, the rest of a popular API can change without breaking anyone.",
            "grade": "folklore",
            "boundary": "Java library APIs on Maven Central. The belief is documented as a commonly accepted intuition.",
            "role": "distractor",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much page traffic did compression save?": [
        {
            "area": "api_design",
            "claimId": "api_design-99",
            "claim": "HTTP compression is near universal and saves much of the traffic: over 95 percent of top websites used it, saving about 75 percent of page traffic, and gzip cut JSON and XML payloads by 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "The top 500 websites in 2014, and mobile apps on iOS and Android in 2025.",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Automatic and dynamic configuration of data compression for web servers",
                    "url": "https://consensus.app/papers/details/w:401d12e4-7f85-4050-ae0f-abb55cf7e4d8/?utm_source=claude_desktop",
                    "authors": "Eyal Zohar and Yuval Cassuto",
                    "year": 2014
                },
                {
                    "n": 125,
                    "title": "EVALUATING THE PERFORMANCE OF GZIP ALGORITHMS FOR HTTP TRAFFIC COMPRESSION IN MOBILE APPLICATIONS: A COMPARATIVE STUDY ON IOS AND ANDROID",
                    "url": "https://consensus.app/papers/details/w:704b123c-eb07-4fa2-8ecf-fd8d21164508/?utm_source=claude_desktop",
                    "authors": "Асоян А. А.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much slower was the median visual load?": [
        {
            "area": "api_design",
            "claimId": "api_design-95",
            "claim": "Where HTTP/2 underperforms, the cause is mainly the implementation and not the protocol: browsers prioritize HTTP/2 streams in widely different ways, and naive schemes gave over 25 percent slower median visual load times.",
            "grade": "moderate",
            "boundary": "Browser and server implementations from 2017 and 2018, tested on emulated networks with 40 realistic web pages.",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "HTTP/2 Prioritization and its Impact on Web Performance",
                    "url": "https://consensus.app/papers/details/w:23043392-55ca-46ab-aee7-9d79968d5591/?utm_source=claude_desktop",
                    "authors": "Maarten Wijnants et al.",
                    "year": 2018
                },
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How much smaller was the gRPC exchange volume?": [
        {
            "area": "api_design",
            "claimId": "api_design-61",
            "claim": "gRPC sends smaller payloads than REST with JSON: benchmarks found the smallest data volume for gRPC, an exchange volume about 2.5 times smaller, and lower payloads under load",
            "grade": "moderate",
            "boundary": "Bench tests of REST with JSON against gRPC on test setups, in journal, conference and student work. Payload size only. Speed is a separate and contested question in row api_design-62.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Performance comparison of programming interfaces on the example of REST API, GraphQL and gRPC",
                    "url": "https://consensus.app/papers/details/w:4d7202b1-ddc5-4678-ad58-1e3bb1981f0c/?utm_source=claude_desktop",
                    "authors": "Mariusz Śliwa and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 73,
                    "title": "COMPARATIVE ANALYSIS OF INTER-SERVICE COMMUNICATION USING REST AND GRPC IN .NET 8 ENVIRONMENT",
                    "url": "https://consensus.app/papers/details/w:2b1263b8-a940-48a3-9b2e-3082ee29c345/?utm_source=claude_desktop",
                    "authors": "Kira Bobrovnikova",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "An Empirical Evaluation of gRPC and REST Communication Patterns in Microservice Architectures",
                    "url": "https://consensus.app/papers/details/w:feb43cdb-eda8-4a60-bbe7-8ed3359a1999/?utm_source=claude_desktop",
                    "authors": "T. Vairam",
                    "year": 2026
                }
            ]
        }
    ],
    "How much vocabulary do cloud REST APIs share?": [
        {
            "area": "api_design",
            "claimId": "api_design-35",
            "claim": "Providers in one domain do not share a vocabulary: across 16 cloud computing REST APIs, 90 percent of the terms (3,561 of 3,947) were used by only one provider",
            "grade": "moderate",
            "boundary": "16 cloud computing REST APIs and 3,947 terms. One domain only. It measures shared words, not whether clients find the APIs harder to use.",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                }
            ]
        }
    ],
    "How often did checkable constraints yield an honest error?": [
        {
            "area": "api_design",
            "claimId": "api_design-76",
            "claim": "How a provider writes a parameter constraint decides whether a bad request gets an honest error: against live endpoints of 27 vendors, machine-checkable constraints returned an honest error in 111 of 111 cases, while prose-only constraints failed silently in 44 of 61.",
            "grade": "moderate",
            "boundary": "219 schema-derived perturbations against commercial endpoints reached through one aggregation layer. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did mined API histories show shrinking?": [
        {
            "area": "api_design",
            "claimId": "api_design-20",
            "claim": "Web APIs mostly grow in size over their history, although some shrink",
            "grade": "moderate",
            "boundary": "OpenAPI descriptions mined from open source repositories, with histories of up to seven years. Size means the number of operations only. Public repository APIs, not private ones.",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "A Large-scale Empirical Assessment of Web API Size Evolution",
                    "url": "https://consensus.app/papers/details/w:99bf1630-0d7a-4495-a529-af46a10ce6ad/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro et al.",
                    "year": 2022
                },
                {
                    "n": 24,
                    "title": "Towards Large-Scale Empirical Assessment of Web APIs Evolution",
                    "url": "https://consensus.app/papers/details/w:352479bf-578c-4138-9f78-faabfc7dd15b/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-21",
            "claim": "A backward-compatible web API only ever grows",
            "grade": "folklore",
            "boundary": "The expectation is documented and contradicted in [24], which found APIs with a more variable history, and in [23]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How often did networks edit a preset Cache-Control header?": [
        {
            "area": "api_design",
            "claimId": "api_design-53",
            "claim": "The cache headers that a server sets do not always reach the client unchanged: 25 percent of measured networks modified HTTP headers, and 5 percent edited a preset Cache-Control header",
            "grade": "moderate",
            "boundary": "One measurement of HTTP header manipulation across networks, published in 2017. It measures networks that modify headers, not servers. It does not measure how often API clients are affected.",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Exploring HTTP Header Manipulation In-The-Wild",
                    "url": "https://consensus.app/papers/details/w:9c13932e-8971-49ae-b378-0127e5b8af6f/?utm_source=claude_desktop",
                    "authors": "Gareth Tyson",
                    "year": 2017
                }
            ]
        }
    ],
    "How often did producers record why they deprecated?": [
        {
            "area": "api_design",
            "claimId": "api_design-149",
            "claim": "Producers deprecate API features for many reasons and rarely write the reason down: for 374 deprecated methods in four Java APIs, the Javadoc alone was not enough to learn why, and 12 reasons were found in code, issues and commits.",
            "grade": "moderate",
            "boundary": "Four mainstream Java library APIs. Not web APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Why are Features Deprecated? An Investigation Into the Motivation Behind Deprecation",
                    "url": "https://consensus.app/papers/details/w:9673848b-267c-4136-b765-dc03837580f6/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How often did public descriptions tunnel methods?": [
        {
            "area": "api_design",
            "claimId": "api_design-45",
            "claim": "Static analysis of more than 2,300 public OpenAPI descriptions found a median of 20 REST design rule violations per API: a missing Content-Type and a missing 401 response were the most frequent, and tunneling other methods through GET or POST was rare (0.26 percent)",
            "grade": "moderate",
            "boundary": "More than 2,300 public OpenAPI descriptions, checked by a research tool with 14 rules, 91 percent precision and 68 percent recall. Descriptions only, not running services. The low recall means that the median can understate the real count.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "How often do OpenAPI descriptions declare rate limit headers?": [
        {
            "area": "api_design",
            "claimId": "api_design-67",
            "claim": "Rate limits are rarely machine readable in an API description: OpenAPI has no construct for them, only 316 of 168,402 OpenAPI descriptions declared limit information through response headers, and API limitations are neither structured nor standardized",
            "grade": "moderate",
            "boundary": "168,402 OpenAPI descriptions and 268 commercial APIs in the Pricing4APIs dataset. Public descriptions only. Limits that the prose documentation states are not machine readable and are not counted.",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "API Rate Limit Adoption -- A pattern collection",
                    "url": "https://consensus.app/papers/details/w:4e49c2e0-ea2f-47d2-8c99-6067fd8e5da8/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2023
                },
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "How often do OpenAPI files declare rate limits?": [
        {
            "area": "api_design",
            "claimId": "api_design-67",
            "claim": "Rate limits are rarely machine readable in an API description: OpenAPI has no construct for them, only 316 of 168,402 OpenAPI descriptions declared limit information through response headers, and API limitations are neither structured nor standardized",
            "grade": "moderate",
            "boundary": "168,402 OpenAPI descriptions and 268 commercial APIs in the Pricing4APIs dataset. Public descriptions only. Limits that the prose documentation states are not machine readable and are not counted.",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "API Rate Limit Adoption -- A pattern collection",
                    "url": "https://consensus.app/papers/details/w:4e49c2e0-ea2f-47d2-8c99-6067fd8e5da8/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2023
                },
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "How often do published OpenAPI parameters declare constraints?": [
        {
            "area": "api_design",
            "claimId": "api_design-75",
            "claim": "Most published OpenAPI descriptions leave parameter constraints out of the machine-readable schema: of 721,320 parameters in 2,501 documents, 15.2 percent declared any machine-checkable constraint and 7.5 percent an enumeration, while 40.1 percent of documents stated at least one constraint only in prose.",
            "grade": "moderate",
            "boundary": "2,501 independently published OpenAPI documents. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often do real APIs misuse status codes this way?": [
        {
            "area": "api_design",
            "claimId": "api_design-08",
            "claim": "HTTP status code misuse is frequent and systematic in real REST APIs, for example a success code on a response that carries an error",
            "grade": "moderate",
            "boundary": "Static analysis of 2,625 real-world OpenAPI specifications and black-box tests of 25 REST APIs, both from 2026, one of them a preprint. It shows that misuse is common, not what it costs clients.",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Detecting HTTP Status Code Misuses in REST APIs via Static and Dynamic Analysis",
                    "url": "https://consensus.app/papers/details/w:c9dd09db-f139-4d66-a901-61e3d6545257/?utm_source=claude_desktop",
                    "authors": "A. Decrop et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "Your OK is a KO to Me: Automated Identification of Anti-Patterns in REST API HTTP Responses",
                    "url": "https://consensus.app/papers/details/w:3a886ffd-7627-478e-8e99-cfd063a33b95/?utm_source=claude_desktop",
                    "authors": "Sofia Mari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often do servers today vary content by User-Agent?": [
        {
            "area": "api_design",
            "claimId": "api_design-101",
            "claim": "Servers today rarely use the User-Agent string to serve different content: 270,048 pages from 11,252 domains were the same across three browsers and two User-Agent strings before JavaScript ran.",
            "grade": "moderate",
            "boundary": "A 2023 crawl of 11,252 domains. It measures server-side differential serving before scripts run, not client-side adaptation.",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "UA-Radar: Exploring the Impact of User Agents on the Web",
                    "url": "https://consensus.app/papers/details/w:38f72440-8e7a-4f7d-931e-1fe276f7fa0e/?utm_source=claude_desktop",
                    "authors": "Jean Luc Intumwayase et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often were the linter's flags correct?": [
        {
            "area": "api_design",
            "claimId": "api_design-80",
            "claim": "A static linter for REST design rules in OpenAPI descriptions catches most but not all violations: against 111 expert-built violations it reached 91 percent precision and 68 percent recall, with recall from 46 to 100 percent per rule.",
            "grade": "moderate",
            "boundary": "One research prototype with 14 rules, evaluated on violations that seven API experts constructed.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "How related were REST patterns and naming in Google APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-36",
            "claim": "How RESTful an API is and how well it is named are largely unrelated: in Google APIs, most pairs of REST patterns and linguistic patterns showed no or a negligible relationship",
            "grade": "moderate",
            "boundary": "Holds for Google APIs only. A thesis on 326 endpoints of ten public APIs (Studying the Relation between Linguistic and Design Quality in RESTful APIs, Larsson et al., 2020) found a significant overall relation with eight weak and two moderate pairwise relations, but its linguistic detector proved inaccurate, so it neither confirms nor refutes the row outside Google.",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Are Developers Equally Concerned About Making Their APIs RESTful and the Linguistic Quality? A Study on Google APIs",
                    "url": "https://consensus.app/papers/details/w:05a5fcc0-3380-4386-8381-b8e248b004dc/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2021
                },
                {
                    "n": 44,
                    "title": "Are APIs with Poor Design Subject to Poor Lexicon? : A Google Perspective",
                    "url": "https://consensus.app/papers/details/w:87d040a6-217a-41cf-8ce5-fbbb436c88f1/?utm_source=claude_desktop",
                    "authors": "Ahmad Sadia and Osama Zarraa",
                    "year": 2020
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-37",
            "claim": "An API that follows REST design principles also has good names",
            "grade": "folklore",
            "boundary": "Contradicted by [43] and [44], which found a negligible relationship between RESTful design quality and linguistic quality in Google APIs",
            "role": "distractor",
            "sources": []
        }
    ],
    "How reliable is query length as a response-size guide?": [
        {
            "area": "api_design",
            "claimId": "api_design-58",
            "claim": "A GraphQL response can be much larger than its query suggests, and static query cost analyses that ignore common GraphQL conventions both over-estimate and under-estimate the cost",
            "grade": "moderate",
            "boundary": "A formal analysis of GraphQL with experiments on its implementations, and one cost analysis tested on two commercial GraphQL APIs. The cost result compares static analyses with each other, not with a real attack.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "How uniform were versioning practices across public specifications?": [
        {
            "area": "api_design",
            "claimId": "api_design-65",
            "claim": "Providers version their APIs in many different ways: across 603,293 API specifications, developers used more than 50 version identifier formats and a mix of metadata, URL, header and dynamic versioning, and some APIs served up to 14 versions at the same time",
            "grade": "moderate",
            "boundary": "OpenAPI specifications mined from open source repositories and public API collections. Public descriptions only. It describes how providers version, not which method works best.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "How Are Web APIs Versioned in Practice? A Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/w:e828a904-b65e-40d3-99a9-dbbb6a4be353/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "An Empirical Study of Web API Versioning Practices",
                    "url": "https://consensus.app/papers/details/w:4cbabf85-27d6-47b9-a170-b8a1a56535cd/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2023
                }
            ]
        }
    ],
    "How varied are status codes in real API traffic?": [
        {
            "area": "api_design",
            "claimId": "api_design-90",
            "claim": "Real REST API traffic now uses a rich set of HTTP status codes: in one day of 2015 mobile traffic, responses were mostly 2xx and 3xx with errors mainly 404 and 403, against a 2005 dataset with only 5 codes where 200 made up 88 percent.",
            "grade": "moderate",
            "boundary": "78 GB of HTTP traffic from one Italian mobile provider over one day in October 2015. The 2005 figure is a secondary report inside the same paper.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How well did agents recover from a bare wait instruction?": [
        {
            "area": "api_design",
            "claimId": "api_design-79",
            "claim": "Error messages written for human developers misdirect agent clients: in 150 MCP servers, 949 of 3,001 error messages gave a next step, and naming a server tool in that step raised recovery to 84 percent on expired credentials and 88 percent on a rate limit, against 45 percent for a terminal command and 6 percent for a bare instruction to wait.",
            "grade": "moderate",
            "boundary": "150 widely used MCP servers and five OpenAI models on function-calling tasks. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "MCP Error Messages Written for Developers Hurt the Most Capable Agents Most",
                    "url": "https://consensus.app/papers/details/w:0a73f77f-bb66-4d78-9a9b-cdd94dbe9d42/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did REST self-reports predict shipped services?": [
        {
            "area": "api_design",
            "claimId": "api_design-85",
            "claim": "REST practitioners report that they apply most of 17 REST design criteria, but the services that they ship show heterogeneous practices against REST principles, and the two differ statistically.",
            "grade": "moderate",
            "boundary": "A master's thesis with a limited set of REST services and a practitioner survey. It follows up the 2012 study of the top 20 'RESTful' services.",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The \"RESTful\" Services: Are they \"RESTful\" Yet? : - A Follow-up Study",
                    "url": "https://consensus.app/papers/details/w:f42b8d78-acf7-4af7-9d66-5a1deb4b8f99/?utm_source=claude_desktop",
                    "authors": "Jacob Yousif",
                    "year": 2022
                }
            ]
        }
    ],
    "In popular Maven libraries, how many types had no client?": [
        {
            "area": "api_design",
            "claimId": "api_design-146",
            "claim": "With enough clients, almost every public element of a published API gets used by someone: in the 94 most popular Maven libraries, for more than half of them fewer than 2 percent of types had no client, while 12 percent of types served 75 percent of clients.",
            "grade": "moderate",
            "boundary": "Java library APIs on Maven Central, 829,410 client artifacts and 2.2 million dependencies. Not HTTP APIs. Type use, not behavior.",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-163",
            "claim": "Because most clients use only a small core of an API, the rest of a popular API can change without breaking anyone.",
            "grade": "folklore",
            "boundary": "Java library APIs on Maven Central. The belief is documented as a commonly accepted intuition.",
            "role": "distractor",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "In popular Maven libraries, how many types went unused?": [
        {
            "area": "api_design",
            "claimId": "api_design-146",
            "claim": "With enough clients, almost every public element of a published API gets used by someone: in the 94 most popular Maven libraries, for more than half of them fewer than 2 percent of types had no client, while 12 percent of types served 75 percent of clients.",
            "grade": "moderate",
            "boundary": "Java library APIs on Maven Central, 829,410 client artifacts and 2.2 million dependencies. Not HTTP APIs. Type use, not behavior.",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-163",
            "claim": "Because most clients use only a small core of an API, the rest of a popular API can change without breaking anyone.",
            "grade": "folklore",
            "boundary": "Java library APIs on Maven Central. The belief is documented as a commonly accepted intuition.",
            "role": "distractor",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "In which cases did those HTTP/1 tweaks stay useful?": [
        {
            "area": "api_design",
            "claimId": "api_design-94",
            "claim": "Most HTTP/1.1 performance practices still apply under HTTP/2: concatenation, embedding and sharding remained useful in most non-extreme cases, and sharding made HTTP/2 more resilient to loss and jitter.",
            "grade": "moderate",
            "boundary": "Web page loads in controlled tests and on the Alexa top 1 million, 2015 to 2020.",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                },
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-111",
            "claim": "HTTP/2 makes the old HTTP/1 page tweaks such as concatenation and domain sharding unnecessary or harmful.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 141,
                    "title": "Debugging Modern Web Protocols",
                    "url": "https://consensus.app/papers/details/w:73e6b195-72ec-46f7-8cbe-5d8e869dcbb6/?utm_source=claude_desktop",
                    "authors": "Robin Marx",
                    "year": 2020
                },
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                },
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Of 12 rules, how many hurt comprehension when broken?": [
        {
            "area": "api_design",
            "claimId": "api_design-01",
            "claim": "Violating common RESTful API design rules lowers how well developers understand an API: in a controlled experiment with 105 participants, the violating version did significantly worse on comprehension for 11 of 12 rules, and experience made no difference",
            "grade": "moderate",
            "boundary": "105 participants from industry and academia answered comprehension questions about short API snippets in two versions. The experiment did not measure a real integration task or a full API.",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Do RESTful API design rules have an impact on the understandability of Web APIs?",
                    "url": "https://consensus.app/papers/details/w:8af48303-d744-45c7-ad7a-1b9c7e6902da/?utm_source=claude_desktop",
                    "authors": "Justus Bogner et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "On what share of real pairs did it answer?": [
        {
            "area": "api_design",
            "claimId": "api_design-155",
            "claim": "A schema change can be checked for compatibility before any data exists: a JSON subschema checker was correct whenever it gave an answer (100 percent precision) and answered for 93.5 percent of thousands of real schema pairs, and it found 43 unknown bugs.",
            "grade": "moderate",
            "boundary": "Thousands of real JSON schemas from several domains, web APIs among them.",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "Finding data compatibility bugs with JSON subschema checking",
                    "url": "https://consensus.app/papers/details/w:78c38326-bf0e-43ef-b73e-d703e2245521/?utm_source=claude_desktop",
                    "authors": "Andrew Habib et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Roughly how big was the gain on Anthropic models?": [
        {
            "area": "api_design",
            "claimId": "api_design-78",
            "claim": "Machine-readable recovery suggestions in validation error responses raised LLM agent task completion by 36.7 to 40.0 percentage points over plain-English diagnoses on Anthropic models, but the lift was not significant on gpt-4o-mini.",
            "grade": "moderate",
            "boundary": "A pilot with 30 runs per cell, three LLMs, ten adversarial tasks and APIs that the authors built, with a replication on a second author-built API. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Self-Reflective APIs: Structure Beats Verbosity for AI Agent Recovery",
                    "url": "https://consensus.app/papers/details/w:66d2a335-ca13-483a-b086-e5ce8c25183d/?utm_source=claude_desktop",
                    "authors": "Arquimedes Canedo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Roughly what did the redesigned API score?": [
        {
            "area": "api_design",
            "claimId": "api_design-69",
            "claim": "Redesigning a poorly structured web API around a domain-driven design model raised developer understandability: the mean Timed Actual Understandability score was 0.39 for the redesigned API against 0.24 for the original.",
            "grade": "moderate",
            "boundary": "One case study with a crossover and between-subjects evaluation of one API. Sample size is not stated in the abstract.",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Implementation of Domain-Driven Design to Improve Developer Understandability of Web APIs",
                    "url": "https://consensus.app/papers/details/w:1aa39c7e-43f1-4755-9b11-2557739ca22e/?utm_source=claude_desktop",
                    "authors": "Alif Taufiqurrahman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Roughly what recovery rate did naming a tool reach?": [
        {
            "area": "api_design",
            "claimId": "api_design-79",
            "claim": "Error messages written for human developers misdirect agent clients: in 150 MCP servers, 949 of 3,001 error messages gave a next step, and naming a server tool in that step raised recovery to 84 percent on expired credentials and 88 percent on a rate limit, against 45 percent for a terminal command and 6 percent for a bare instruction to wait.",
            "grade": "moderate",
            "boundary": "150 widely used MCP servers and five OpenAI models on function-calling tasks. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "MCP Error Messages Written for Developers Hurt the Most Capable Agents Most",
                    "url": "https://consensus.app/papers/details/w:0a73f77f-bb66-4d78-9a9b-cdd94dbe9d42/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Roughly what share of those requests failed silently?": [
        {
            "area": "api_design",
            "claimId": "api_design-76",
            "claim": "How a provider writes a parameter constraint decides whether a bad request gets an honest error: against live endpoints of 27 vendors, machine-checkable constraints returned an honest error in 111 of 111 cases, while prose-only constraints failed silently in 44 of 61.",
            "grade": "moderate",
            "boundary": "219 schema-derived perturbations against commercial endpoints reached through one aggregation layer. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Under high loss, which protocol can be faster?": [
        {
            "area": "api_design",
            "claimId": "api_design-96",
            "claim": "HTTP/2 loses its advantage over HTTP/1.1 as packet loss rises, and under high loss HTTP/1.1 can be faster.",
            "grade": "moderate",
            "boundary": "Cloned Alexa top 200 pages on smartphones through a proxy, and a review of published measurements. Not API traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Can HTTP/2 Really Help Web Performance on Smartphones?",
                    "url": "https://consensus.app/papers/details/w:ccb29931-4834-4a69-a3a1-b2f442acf8b2/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2016
                },
                {
                    "n": 116,
                    "title": "A Brief Overview on HTTP",
                    "url": "https://consensus.app/papers/details/w:038fd660-7a22-4957-8f0c-de588e55ab04/?utm_source=claude_desktop",
                    "authors": "Justus Wendroth",
                    "year": 2022
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-110",
            "claim": "Moving a site or API to HTTP/2 makes it faster than HTTP/1.1.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 140,
                    "title": "Evaluating HTTP/1.1 and HTTP/2 performance with dependency graph properties",
                    "url": "https://consensus.app/papers/details/w:69bbf91a-7105-453c-852a-55207af78aae/?utm_source=claude_desktop",
                    "authors": "Eeway Erika Hsu",
                    "year": 2017
                },
                {
                    "n": 121,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah et al.",
                    "year": 2019
                },
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What breaks the limit when workers run concurrently?": [
        {
            "area": "api_design",
            "claimId": "api_design-142",
            "claim": "A rate limiter that reads its counter and then writes it in two steps admits more requests than its limit when requests arrive at the same time, while a limiter whose admission is one atomic operation holds the limit.",
            "grade": "moderate",
            "boundary": "Redis with 1 to 64 workers, and SQLite and PostgreSQL with bursts of simultaneous requests. Laboratory trials.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 185,
                    "title": "Send Quota Enforcement in One Time Password Delivery Packages: An Empirical Study of Admission Designs Under Concurrent Requests",
                    "url": "https://consensus.app/papers/details/w:25c57bfd-e6b4-45ea-a9a5-a8974a20f77d/?utm_source=claude_desktop",
                    "authors": "Naveed Ahmad",
                    "year": 2026
                }
            ]
        }
    ],
    "What can a burst at the boundary let through?": [
        {
            "area": "api_design",
            "claimId": "api_design-141",
            "claim": "A fixed window or token bucket limiter set to L requests per window can admit about twice L within one window at a window boundary, and only a sliding window log enforces the limit exactly.",
            "grade": "moderate",
            "boundary": "Synthetic traces and Redis-based implementations. A limit of 100 requests per minute in one review, 3,853 trials in one preprint. No production traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                },
                {
                    "n": 182,
                    "title": "A Comparative Survey of API Rate-Limiting Algorithms: Token Bucket, Leaky Bucket, and Sliding Window",
                    "url": "https://consensus.app/papers/details/w:4867f501-63c3-4f1c-89d3-a8283687bbf3/?utm_source=claude_desktop",
                    "authors": "Umair Saleem",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can check this schema change for compatibility?": [
        {
            "area": "api_design",
            "claimId": "api_design-155",
            "claim": "A schema change can be checked for compatibility before any data exists: a JSON subschema checker was correct whenever it gave an answer (100 percent precision) and answered for 93.5 percent of thousands of real schema pairs, and it found 43 unknown bugs.",
            "grade": "moderate",
            "boundary": "Thousands of real JSON schemas from several domains, web APIs among them.",
            "role": "key",
            "sources": [
                {
                    "n": 196,
                    "title": "Finding data compatibility bugs with JSON subschema checking",
                    "url": "https://consensus.app/papers/details/w:78c38326-bf0e-43ef-b73e-d703e2245521/?utm_source=claude_desktop",
                    "authors": "Andrew Habib et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What can predict their success rate under the limit?": [
        {
            "area": "api_design",
            "claimId": "api_design-24",
            "claim": "The effect of an API rate limit on the success and failure rates that clients see can be predicted from the workload and the limit, with a low prediction error, and few studies measure that effect at all",
            "grade": "moderate",
            "boundary": "One analytical model of rate limit impact on client success and failure rates, validated in two experiments, one on a private cloud and one on Google Cloud Platform. Microservice back ends only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Impact of API Rate Limit on Reliability of Microservices-Based Architectures",
                    "url": "https://consensus.app/papers/details/w:35ba3ddf-9654-4cbd-905a-29e50f8e490b/?utm_source=claude_desktop",
                    "authors": "Amine El Malki et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What can the ten designer interviews support?": [
        {
            "area": "api_design",
            "claimId": "api_design-09",
            "claim": "REST API designers report that specifications and documentation are often missing, vague or outdated, and that standard error reporting is not sufficient for end users or for debugging",
            "grade": "moderate",
            "boundary": "Interviews with ten REST API designers. It reports their experience, not a measured rate of missing documentation.",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What change holds the limit under concurrency?": [
        {
            "area": "api_design",
            "claimId": "api_design-142",
            "claim": "A rate limiter that reads its counter and then writes it in two steps admits more requests than its limit when requests arrive at the same time, while a limiter whose admission is one atomic operation holds the limit.",
            "grade": "moderate",
            "boundary": "Redis with 1 to 64 workers, and SQLite and PostgreSQL with bursts of simultaneous requests. Laboratory trials.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 185,
                    "title": "Send Quota Enforcement in One Time Password Delivery Packages: An Empirical Study of Admission Designs Under Concurrent Requests",
                    "url": "https://consensus.app/papers/details/w:25c57bfd-e6b4-45ea-a9a5-a8974a20f77d/?utm_source=claude_desktop",
                    "authors": "Naveed Ahmad",
                    "year": 2026
                }
            ]
        }
    ],
    "What changed serialization speed as much as format did?": [
        {
            "area": "api_design",
            "claimId": "api_design-119",
            "claim": "The serialization library and runtime change speed as much as the format does: JSON performed exceptionally well in Node.js, and libraries for the same format differed hugely in processing time.",
            "grade": "moderate",
            "boundary": "Benchmarks in Java, JavaScript, Python and PHP with 49 libraries (Vaňura) and three runtimes (Ait bel mehdi).",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Cross-Language Performance and Usability Comparison of JSON, XML and Protocol Buffers in Java, JavaScript and Python",
                    "url": "https://consensus.app/papers/details/w:12450243-4ace-437f-87cb-cc24d2716993/?utm_source=claude_desktop",
                    "authors": "Khaoula Ait bel mehdi et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Perfomance Evaluation of Java, JavaScript and PHP Serialization Libraries for XML, JSON and Binary Formats",
                    "url": "https://consensus.app/papers/details/w:37b6e330-5345-4849-b415-c4021458f1d7/?utm_source=claude_desktop",
                    "authors": "Jan Vaňura et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What cost do most revalidations still carry?": [
        {
            "area": "api_design",
            "claimId": "api_design-106",
            "claim": "Most cache revalidations find the cached copy unchanged, so a conditional request saves the transfer but still costs a round trip.",
            "grade": "moderate",
            "boundary": "Web traces and proxy traces from 1997 and 2010. Web objects, not API responses.",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Speculative Validation of Web Objects for Further Reducing the User-Perceived Latency",
                    "url": "https://consensus.app/papers/details/w:46519b70-09bd-456a-a314-cdeb7a247962/?utm_source=claude_desktop",
                    "authors": "Josep Domènech et al.",
                    "year": 2010
                },
                {
                    "n": 135,
                    "title": "The Measured Access Characteristics of World-Wide-Web Client Proxy Caches",
                    "url": "https://consensus.app/papers/details/w:7fe5c04f-17a6-4638-b082-f681066d6028/?utm_source=claude_desktop",
                    "authors": "Bradley M. Duska et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What coupling did providers report from lagging consumers?": [
        {
            "area": "api_design",
            "claimId": "api_design-19",
            "claim": "Consumers that stay on outdated versions push the provider API toward design degradation, and providers report tight organizational coupling and consumer lock-in as the result",
            "grade": "moderate",
            "boundary": "The same 17 interviews in 11 companies. The degradation is what participants report, not a measured design metric.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What data do the expiry studies rest on?": [
        {
            "area": "api_design",
            "claimId": "api_design-105",
            "claim": "Expiration times that are too short or left to browser heuristics make clients download unchanged content again: redundant transfers and miscached resources were major causes of poor client-side cache performance.",
            "grade": "moderate",
            "boundary": "Hundreds of websites crawled for mobile browsing in 2015, and a WebTV client trace of 347 million requests in 2000.",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                },
                {
                    "n": 133,
                    "title": "Thin-client Web access patterns: Measurements from a cache-busting proxy",
                    "url": "https://consensus.app/papers/details/w:7e7a255b-84c8-4fe7-a2e9-8e16f15229e0/?utm_source=claude_desktop",
                    "authors": "Terence Kelly",
                    "year": 2002
                }
            ]
        }
    ],
    "What decided the winner in push and polling benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-124",
            "claim": "Whether server push or polling serves more clients depends on the delay clients accept: Server-Sent Events served more than twice as many clients as polling for immediate updates, but polling can serve more once a set delay is acceptable.",
            "grade": "moderate",
            "boundary": "An open data benchmark with up to 25,000 clients (Van de Vyvere) and a Node.js test with up to 1,000 clients (Effendi).",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What decides the right rate limiting algorithm?": [
        {
            "area": "api_design",
            "claimId": "api_design-144",
            "claim": "No rate limiting algorithm is best in every case: comparisons find that the right choice depends on burst tolerance, accuracy, memory and ease of implementation.",
            "grade": "moderate",
            "boundary": "Reviews and implementation comparisons of five or six common algorithms on synthetic traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                },
                {
                    "n": 186,
                    "title": "Selection of A Suitable Algorithm for the Implementation of Rate-Limiter Based on Bucket4j",
                    "url": "https://consensus.app/papers/details/w:79627c78-b644-41b7-a9d3-e4c896b14a7f/?utm_source=claude_desktop",
                    "authors": "Maxim Bartkov and D. Borovikov",
                    "year": 2022
                },
                {
                    "n": 182,
                    "title": "A Comparative Survey of API Rate-Limiting Algorithms: Token Bucket, Leaky Bucket, and Sliding Window",
                    "url": "https://consensus.app/papers/details/w:4867f501-63c3-4f1c-89d3-a8283687bbf3/?utm_source=claude_desktop",
                    "authors": "Umair Saleem",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 2015 mobile REST traffic show?": [
        {
            "area": "api_design",
            "claimId": "api_design-90",
            "claim": "Real REST API traffic now uses a rich set of HTTP status codes: in one day of 2015 mobile traffic, responses were mostly 2xx and 3xx with errors mainly 404 and 403, against a 2005 dataset with only 5 codes where 200 made up 88 percent.",
            "grade": "moderate",
            "boundary": "78 GB of HTTP traffic from one Italian mobile provider over one day in October 2015. The 2005 figure is a secondary report inside the same paper.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did 9 of 17 practitioners say this adds?": [
        {
            "area": "api_design",
            "claimId": "api_design-140",
            "claim": "Keeping an API backward compatible has a cost: 9 of 17 practitioners in 11 companies said that backward compatibility increases technical debt in the APIs that they publish.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with REST and event-driven microservice APIs. Interview data.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a benchmark find about compatibility checkers?": [
        {
            "area": "api_design",
            "claimId": "api_design-156",
            "claim": "Backward compatibility checkers miss some breaks: every Java compatibility tool in one benchmark failed to detect certain API incompatibilities, and the tools were few and rarely maintained.",
            "grade": "moderate",
            "boundary": "Java library compatibility tools on a compact benchmark. Not web API tools.",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "API Evolution and Compatibility: A Data Corpus and Tool Evaluation.",
                    "url": "https://consensus.app/papers/details/w:0fafdc3e-9981-4a13-b486-0963b699bc14/?utm_source=claude_desktop",
                    "authors": "Kamil Ježek and Jens B. Dietrich",
                    "year": 2017
                }
            ]
        }
    ],
    "What did a benchmark find about Java compatibility tools?": [
        {
            "area": "api_design",
            "claimId": "api_design-156",
            "claim": "Backward compatibility checkers miss some breaks: every Java compatibility tool in one benchmark failed to detect certain API incompatibilities, and the tools were few and rarely maintained.",
            "grade": "moderate",
            "boundary": "Java library compatibility tools on a compact benchmark. Not web API tools.",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "API Evolution and Compatibility: A Data Corpus and Tool Evaluation.",
                    "url": "https://consensus.app/papers/details/w:0fafdc3e-9981-4a13-b486-0963b699bc14/?utm_source=claude_desktop",
                    "authors": "Kamil Ježek and Jens B. Dietrich",
                    "year": 2017
                }
            ]
        }
    ],
    "What did a comparison of company style guides find?": [
        {
            "area": "api_design",
            "claimId": "api_design-42",
            "claim": "Company REST API style guides disagree with each other: a comparison of guidelines from different companies found a lack of consistency on several topics and different readings of simple and intuitive, and practitioners tailor guidelines to their own organization",
            "grade": "moderate",
            "boundary": "32 published guideline sets, each from a different company (Murphy et al., 2017), plus interviews with 16 industry experts. It compares the text of guidelines, not the APIs built with them.",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Preliminary Analysis of REST API Style Guidelines",
                    "url": "https://consensus.app/papers/details/w:852ab41d-57b1-4207-9e79-ca3ff4cb1a4d/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy"
                },
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a controlled comprehension experiment find?": [
        {
            "area": "api_design",
            "claimId": "api_design-01",
            "claim": "Violating common RESTful API design rules lowers how well developers understand an API: in a controlled experiment with 105 participants, the violating version did significantly worse on comprehension for 11 of 12 rules, and experience made no difference",
            "grade": "moderate",
            "boundary": "105 participants from industry and academia answered comprehension questions about short API snippets in two versions. The experiment did not measure a real integration task or a full API.",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Do RESTful API design rules have an impact on the understandability of Web APIs?",
                    "url": "https://consensus.app/papers/details/w:8af48303-d744-45c7-ad7a-1b9c7e6902da/?utm_source=claude_desktop",
                    "authors": "Justus Bogner et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a crawl of top front pages find?": [
        {
            "area": "api_design",
            "claimId": "api_design-126",
            "claim": "HTTP polling remains much more common than WebSocket on popular websites, and WebSocket adoption stalled in the two to three years before 2021.",
            "grade": "moderate",
            "boundary": "Front pages of the Tranco top one million sites, unauthenticated crawls. Authenticated and deep WebSocket use is undercounted.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a developer survey say about naming patterns?": [
        {
            "area": "api_design",
            "claimId": "api_design-38",
            "claim": "API developers in a survey judged that APIs which follow linguistic patterns are easier to understand and read",
            "grade": "moderate",
            "boundary": "One thesis survey of API developers. It measures what developers judge, not measured comprehension.",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Linguistic patterns and antipatterns detection and their impact on understandability and readability of APIs",
                    "url": "https://consensus.app/papers/details/w:9c27d716-dc8f-48b5-b3cb-28eaaf2f92cc/?utm_source=claude_desktop",
                    "authors": "Krishno Dey",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a fast-growing API provider report about usability problems?": [
        {
            "area": "api_design",
            "claimId": "api_design-73",
            "claim": "At a provider with hundreds of public web APIs, the usability problems of fast API growth had no single dominant issue, and a lightweight distributed design review process was reported to improve the APIs while it augmented, and did not replace, usability lab studies.",
            "grade": "moderate",
            "boundary": "Two experience reports from Google by overlapping authors. No controlled measurement.",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "API Design Reviews at Scale",
                    "url": "https://consensus.app/papers/details/w:07dd4137-d28f-4856-b71b-7825ab6d9723/?utm_source=claude_desktop",
                    "authors": "Andrew Macvean et al.",
                    "year": 2016
                },
                {
                    "n": 92,
                    "title": "API Usability at Scale",
                    "url": "https://consensus.app/papers/details/w:0890d5e6-da15-4896-8a3a-4b33e58a6ddf/?utm_source=claude_desktop",
                    "authors": "Andrew Macvean et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did a four-company study name as the main challenge?": [
        {
            "area": "api_design",
            "claimId": "api_design-151",
            "claim": "In companies that build APIs, the tools for API development are not the main problem: in a case study of four companies, the major challenge was to choose an API management model for the business context, and documentation and usability got less rigor.",
            "grade": "moderate",
            "boundary": "Four Finnish software companies, two consultancies and two product companies. Descriptive case study.",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "State of the Practice in Application Programming Interfaces (APIs): A Case Study",
                    "url": "https://consensus.app/papers/details/w:bbf2e12f-77a8-4344-bc4d-25e8bed7ab38/?utm_source=claude_desktop",
                    "authors": "Mikko Raatikainen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a measurement of real CORS deployments find?": [
        {
            "area": "api_design",
            "claimId": "api_design-31",
            "claim": "Developers do not understand CORS well, and its policy model and its interactions with other web mechanisms lead to misconfiguration",
            "grade": "moderate",
            "boundary": "One measurement study of real-world CORS use, published in 2018. The source offers the policy model and its complex interactions as a possible cause. It does not survey developers directly.",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "We Still Don't Have Secure Cross-Domain Requests: an Empirical Study of CORS",
                    "url": "https://consensus.app/papers/details/w:b1bab231-56e0-439e-854f-a82a3b33402b/?utm_source=claude_desktop",
                    "authors": "2018"
                }
            ]
        }
    ],
    "What did a study of real limit patterns find?": [
        {
            "area": "api_design",
            "claimId": "api_design-25",
            "claim": "No shared standard exists for how to configure an API rate limit, and some API management platforms do not support the techniques that a provider needs",
            "grade": "moderate",
            "boundary": "Rate limit patterns mined from real-world web APIs and their documentation, and 268 commercial APIs in the Pricing4APIs dataset. The finding is that no consensus exists on configuration or on how limits are communicated to clients.",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "API Rate Limit Adoption -- A pattern collection",
                    "url": "https://consensus.app/papers/details/w:4e49c2e0-ea2f-47d2-8c99-6067fd8e5da8/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2023
                },
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a thesis find on a CPU-saturated server?": [
        {
            "area": "api_design",
            "claimId": "api_design-121",
            "claim": "At high message rates or many clients, WebSocket delivers lower latency and uses less server CPU and memory than HTTP polling.",
            "grade": "strong",
            "boundary": "Lab benchmarks with up to 1,000 clients. A CPU-saturated server reversed the order in one thesis, where long polling did best (Tangen 2015).",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Comparison of WebSocket and HTTP protocol performance",
                    "url": "https://consensus.app/papers/details/w:c0d470ed-4e18-4bc0-9a56-6fd1a8a3b180/?utm_source=claude_desktop",
                    "authors": "Wojciech Łasocha et al.",
                    "year": 2021
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                },
                {
                    "n": 156,
                    "title": "WEBSOCKETS VS. HTTP POLLING: IMPLICATIONS FOR HIGH-FREQUENCY DATA STREAMING APPLICATIONS",
                    "url": "https://consensus.app/papers/details/w:3b70f3ae-a214-423f-8e1b-a123a31ff506/?utm_source=claude_desktop",
                    "authors": "Ubon Asuquo Obonguko",
                    "year": 2025
                },
                {
                    "n": 157,
                    "title": "Real-Time Transmission of GNSS Data in Web Applications Using Socket.IO",
                    "url": "https://consensus.app/papers/details/w:93d77e70-3392-4727-b329-83fdf79a59da/?utm_source=claude_desktop",
                    "authors": "Basil Andy Lease et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-134",
            "claim": "WebSocket is the better choice than polling at any scale.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did algorithm comparisons say the choice depends on?": [
        {
            "area": "api_design",
            "claimId": "api_design-144",
            "claim": "No rate limiting algorithm is best in every case: comparisons find that the right choice depends on burst tolerance, accuracy, memory and ease of implementation.",
            "grade": "moderate",
            "boundary": "Reviews and implementation comparisons of five or six common algorithms on synthetic traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                },
                {
                    "n": 186,
                    "title": "Selection of A Suitable Algorithm for the Implementation of Rate-Limiter Based on Bucket4j",
                    "url": "https://consensus.app/papers/details/w:79627c78-b644-41b7-a9d3-e4c896b14a7f/?utm_source=claude_desktop",
                    "authors": "Maxim Bartkov and D. Borovikov",
                    "year": 2022
                },
                {
                    "n": 182,
                    "title": "A Comparative Survey of API Rate-Limiting Algorithms: Token Bucket, Leaky Bucket, and Sliding Window",
                    "url": "https://consensus.app/papers/details/w:4867f501-63c3-4f1c-89d3-a8283687bbf3/?utm_source=claude_desktop",
                    "authors": "Umair Saleem",
                    "year": 2026
                }
            ]
        }
    ],
    "What did an assessment of valid production specs find?": [
        {
            "area": "api_design",
            "claimId": "api_design-77",
            "claim": "Production OpenAPI documentation that is structurally valid can still be deficient everywhere: an assessment of 16 production APIs with about 600 endpoints found 2,450 documentation and REST smells, with deficiencies in every analyzed operation.",
            "grade": "moderate",
            "boundary": "One organization's microservice ecosystem, assessed with an LLM-based detector that practitioners validated. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Making OpenAPI Documentation Agent-Ready: Detecting Documentation and REST Smells with a Multi-Agent LLM System",
                    "url": "https://consensus.app/papers/details/w:5af36dd3-c79c-496b-9726-ea8c8412adb9/?utm_source=claude_desktop",
                    "authors": "Rayfran Rocha Lima et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-88",
            "claim": "An OpenAPI description that validates is complete enough for automated and agent clients.",
            "grade": "folklore",
            "boundary": "The assumption is described and contradicted in the Hermes case, where stable, widely used APIs failed agent tasks and every operation had deficiencies. SilentProbe contradicts it at scale, with constraints in prose that the schema does not encode",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Making OpenAPI Documentation Agent-Ready: Detecting Documentation and REST Smells with a Multi-Agent LLM System",
                    "url": "https://consensus.app/papers/details/w:5af36dd3-c79c-496b-9726-ea8c8412adb9/?utm_source=claude_desktop",
                    "authors": "Rayfran Rocha Lima et al.",
                    "year": 2026
                },
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did an experiment find for most microservice patterns?": [
        {
            "area": "api_design",
            "claimId": "api_design-39",
            "claim": "Microservice API patterns improve understandability: in a controlled experiment, five of six patterns made participants answer faster or more correctly, mostly with small effects",
            "grade": "moderate",
            "boundary": "65 participants and six microservice API patterns, in small API examples. Most effects were small.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "How Do Microservice API Patterns Impact Understandability? A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:790022a1-762c-496b-9417-039818041fab/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "What did analysis of 2,625 OpenAPI specs show?": [
        {
            "area": "api_design",
            "claimId": "api_design-08",
            "claim": "HTTP status code misuse is frequent and systematic in real REST APIs, for example a success code on a response that carries an error",
            "grade": "moderate",
            "boundary": "Static analysis of 2,625 real-world OpenAPI specifications and black-box tests of 25 REST APIs, both from 2026, one of them a preprint. It shows that misuse is common, not what it costs clients.",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Detecting HTTP Status Code Misuses in REST APIs via Static and Dynamic Analysis",
                    "url": "https://consensus.app/papers/details/w:c9dd09db-f139-4d66-a901-61e3d6545257/?utm_source=claude_desktop",
                    "authors": "A. Decrop et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "Your OK is a KO to Me: Automated Identification of Anti-Patterns in REST API HTTP Responses",
                    "url": "https://consensus.app/papers/details/w:3a886ffd-7627-478e-8e99-cfd063a33b95/?utm_source=claude_desktop",
                    "authors": "Sofia Mari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did antipattern detection across 12 popular APIs show?": [
        {
            "area": "api_design",
            "claimId": "api_design-82",
            "claim": "Widely used REST APIs differ sharply in design quality: detection of eight REST antipatterns and five patterns in 12 APIs found more antipatterns in Twitter and DropBox and more patterns in Facebook and BestBuy.",
            "grade": "moderate",
            "boundary": "12 public REST APIs, analyzed with a heuristic detector around 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Detection of REST Patterns and Antipatterns: A Heuristics-Based Approach",
                    "url": "https://consensus.app/papers/details/w:4677d786-9773-4048-b24a-26cf3ce656c8/?utm_source=claude_desktop",
                    "authors": "Francis Palma et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did API designers at seven companies find hard?": [
        {
            "area": "api_design",
            "claimId": "api_design-74",
            "claim": "Professional API designers mostly learn API design on the job with little formal training, find it hard to tell which use cases users will value most, and lack tools to collect aggregate feedback after an API is released.",
            "grade": "moderate",
            "boundary": "Interviews with 24 professionals involved in API design at 7 major companies. The APIs are not limited to web APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "API Designers in the Field: Design Practices and Challenges for Creating Usable APIs",
                    "url": "https://consensus.app/papers/details/w:7c08643a-06a5-4554-9747-f8baa3061d55/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did audits of shipped RESTful services show?": [
        {
            "area": "api_design",
            "claimId": "api_design-85",
            "claim": "REST practitioners report that they apply most of 17 REST design criteria, but the services that they ship show heterogeneous practices against REST principles, and the two differ statistically.",
            "grade": "moderate",
            "boundary": "A master's thesis with a limited set of REST services and a practitioner survey. It follows up the 2012 study of the top 20 'RESTful' services.",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The \"RESTful\" Services: Are they \"RESTful\" Yet? : - A Follow-up Study",
                    "url": "https://consensus.app/papers/details/w:f42b8d78-acf7-4af7-9d66-5a1deb4b8f99/?utm_source=claude_desktop",
                    "authors": "Jacob Yousif",
                    "year": 2022
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-87",
            "claim": "An API that exposes its functions over HTTP with JSON is RESTful.",
            "grade": "folklore",
            "boundary": "Documented as a widespread belief in [Fielding 2017], [Davis 2012] and the Delphi study [8]. Contradicted by api_design-03 and by the analysis of the top 20 'RESTful' services, where hardly any was truly RESTful",
            "role": "distractor",
            "sources": [
                {
                    "n": 103,
                    "title": "Reflections on the REST architectural style and \"principled design of the modern web architecture\" (impact paper award)",
                    "url": "https://consensus.app/papers/details/w:7eea0344-0ab4-45b0-86b5-a973c88f94e7/?utm_source=claude_desktop",
                    "authors": "Roy T. Fielding et al.",
                    "year": 2017
                },
                {
                    "n": 104,
                    "title": "What if the web were not RESTful?",
                    "url": "https://consensus.app/papers/details/w:92bf4ee1-ffc1-4177-890d-056bf2cd5ea8/?utm_source=claude_desktop",
                    "authors": "Cornelia Davis",
                    "year": 2012
                },
                {
                    "n": 105,
                    "title": "Today’s Top “RESTful” Services and Why They Are Not RESTful",
                    "url": "https://consensus.app/papers/details/w:8fae9882-29fd-42e0-a043-7af36d8d87c7/?utm_source=claude_desktop",
                    "authors": "Dominik Renzel et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did bad requests mostly get under prose-only limits?": [
        {
            "area": "api_design",
            "claimId": "api_design-76",
            "claim": "How a provider writes a parameter constraint decides whether a bad request gets an honest error: against live endpoints of 27 vendors, machine-checkable constraints returned an honest error in 111 of 111 cases, while prose-only constraints failed silently in 44 of 61.",
            "grade": "moderate",
            "boundary": "219 schema-derived perturbations against commercial endpoints reached through one aggregation layer. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did benchmarks find this resolution choice affects?": [
        {
            "area": "api_design",
            "claimId": "api_design-59",
            "claim": "How a GraphQL server resolves nested fields, the N+1 problem, has a significant effect on its performance, and tools that solve it differ in how much they help",
            "grade": "moderate",
            "boundary": "Benchmarks and student theses on one server. Which strategy wins depends on query shape: a dependency-aware scheduler beat DataLoader batching on high fan-out queries and lost on deep linear chains (Reuterswärd 2026, Dependency-Aware Execution Scheduling in GraphQL Servers, https://consensus.app/papers/details/w:e778d196-ffbe-4128-9e1b-9abe23a66e4d/?utm_source=claude_desktop). In a federated gateway the same strategies helped some workloads and hurt others (Queirós 2023, Explorar performance com Apollo Federation, https://consensus.app/papers/details/w:6955d2bb-55e8-433e-a57b-cfeb7930a533/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Evaluating execution strategies of GraphQL queries",
                    "url": "https://consensus.app/papers/details/w:2f55bb94-f7b3-46a8-a5ec-862754dae5b9/?utm_source=claude_desktop",
                    "authors": "Piotr Roksela",
                    "year": 2020
                },
                {
                    "n": 69,
                    "title": "Prestanda i ett GraphQL-API : Ett experiment med databaser och verktyg för hantering av N+1-problemet",
                    "url": "https://consensus.app/papers/details/w:8b629604-6aba-4f28-b92f-d7fa7c0d35a9/?utm_source=claude_desktop",
                    "authors": "Martin Fooladi and Pontus Åkerberg",
                    "year": 2024
                }
            ]
        }
    ],
    "What did cache studies blame for poor performance?": [
        {
            "area": "api_design",
            "claimId": "api_design-105",
            "claim": "Expiration times that are too short or left to browser heuristics make clients download unchanged content again: redundant transfers and miscached resources were major causes of poor client-side cache performance.",
            "grade": "moderate",
            "boundary": "Hundreds of websites crawled for mobile browsing in 2015, and a WebTV client trace of 347 million requests in 2000.",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                },
                {
                    "n": 133,
                    "title": "Thin-client Web access patterns: Measurements from a cache-busting proxy",
                    "url": "https://consensus.app/papers/details/w:7e7a255b-84c8-4fe7-a2e9-8e16f15229e0/?utm_source=claude_desktop",
                    "authors": "Terence Kelly",
                    "year": 2002
                }
            ]
        }
    ],
    "What did compression do to tiny messages?": [
        {
            "area": "api_design",
            "claimId": "api_design-100",
            "claim": "Compressing very small API messages does not pay: below about 50 to 200 bytes, depending on the codec, compression expanded JSON-RPC messages, while larger payloads saved up to 50 percent.",
            "grade": "moderate",
            "boundary": "MCP JSON-RPC payloads on embedded ARM hardware, and IoT and web transfers at the network edge.",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Lossless Compression for the Model Context Protocol: Energy Consumption, Latency, and Bandwidth Trade-Offs",
                    "url": "https://consensus.app/papers/details/w:33501f00-6521-4ace-8053-29b351c44613/?utm_source=claude_desktop",
                    "authors": "Kalyani Rohidas Vaidya et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "Optimizing IoT and Web Traffic Using Selective Edge Compression",
                    "url": "https://consensus.app/papers/details/w:06185fd8-21f1-41d2-a518-3df41de5f601/?utm_source=claude_desktop",
                    "authors": "Melissaris",
                    "year": 2020
                }
            ]
        }
    ],
    "What did crawls find about these validators?": [
        {
            "area": "api_design",
            "claimId": "api_design-51",
            "claim": "The HTTP change validators Last-Modified and ETag are often missing or wrong, and a significant fraction of responses carry detectable errors in timestamp header fields",
            "grade": "moderate",
            "boundary": "Web crawl studies of HTTP response headers, published in 2004 and 2007. The data comes before current server software and current APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Concerning Etags and Datestamps",
                    "url": "https://consensus.app/papers/details/w:4a23a6cf-6b58-4970-92fd-95b92d1a3148/?utm_source=claude_desktop",
                    "authors": "Lars Clausen"
                },
                {
                    "n": 59,
                    "title": "Errors in timestamp-based HTTP header values",
                    "url": "https://consensus.app/papers/details/w:c798541c-b74c-427a-8fa8-3d6e65a27398/?utm_source=claude_desktop",
                    "authors": "Jeffrey C. Mogul"
                }
            ]
        }
    ],
    "What did depth limited queries still cause on GitHub?": [
        {
            "area": "api_design",
            "claimId": "api_design-115",
            "claim": "A nesting-depth limit alone does not bound the cost of a GraphQL query: on the GitHub and Yelp APIs, queries inside the depth limit still produced exponential responses, timeouts or rate-limit overruns through large nested lists.",
            "grade": "moderate",
            "boundary": "Two public commercial APIs (GitHub, Yelp), measured in 2017 to 2020. Both also used other limits that were also bypassed.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "What did designers report about standard error reporting?": [
        {
            "area": "api_design",
            "claimId": "api_design-09",
            "claim": "REST API designers report that specifications and documentation are often missing, vague or outdated, and that standard error reporting is not sufficient for end users or for debugging",
            "grade": "moderate",
            "boundary": "Interviews with ten REST API designers. It reports their experience, not a measured rate of missing documentation.",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did developers who run both styles conclude?": [
        {
            "area": "api_design",
            "claimId": "api_design-16",
            "claim": "Developers at a company that runs both styles judge that neither GraphQL nor REST can replace the other",
            "grade": "moderate",
            "boundary": "Developers at one company that runs both styles [20]. A benchmark of the GitHub, GitLab and Star Wars APIs in both forms reached the same conclusion (Gluhak 2023, Comparison of Graph and REST APIs, https://consensus.app/papers/details/w:4fcedcba-2fe1-43a1-b5fe-5f61b7e61dd0/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Can GraphQL Replace REST? A Study of Their Efficiency and Viability",
                    "url": "https://consensus.app/papers/details/w:956cc2a3-5cf4-4593-baf8-347dde1017e6/?utm_source=claude_desktop",
                    "authors": "Sri Lakshmi Vadlamani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did experience change in the REST comprehension experiment?": [
        {
            "area": "api_design",
            "claimId": "api_design-01",
            "claim": "Violating common RESTful API design rules lowers how well developers understand an API: in a controlled experiment with 105 participants, the violating version did significantly worse on comprehension for 11 of 12 rules, and experience made no difference",
            "grade": "moderate",
            "boundary": "105 participants from industry and academia answered comprehension questions about short API snippets in two versions. The experiment did not measure a real integration task or a full API.",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Do RESTful API design rules have an impact on the understandability of Web APIs?",
                    "url": "https://consensus.app/papers/details/w:8af48303-d744-45c7-ad7a-1b9c7e6902da/?utm_source=claude_desktop",
                    "authors": "Justus Bogner et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-40",
            "claim": "Experienced developers are not slowed down by an API that breaks REST design rules",
            "grade": "folklore",
            "boundary": "Contradicted by [1], where violations did worse on comprehension for 11 of 12 rules and experience made no difference",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did field selection cut in shallow workflows?": [
        {
            "area": "api_design",
            "claimId": "api_design-117",
            "claim": "GraphQL's latency gain over REST comes from fewer round trips, not smaller payloads: in shallow workflows field selection cut payload but not latency, while the gain grew with network latency.",
            "grade": "moderate",
            "boundary": "A serverless image pipeline (Jin) and a federated GraphQL benchmark of 2,700 traced requests over three user journeys (Kumar, a Zenodo preprint).",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "GraphQL vs. REST: A Performance and Cost Investigation for Serverless Applications",
                    "url": "https://consensus.app/papers/details/w:4955645f-117a-4b22-99f0-ba071d76b4c2/?utm_source=claude_desktop",
                    "authors": "Runjie Jin et al.",
                    "year": 2024
                },
                {
                    "n": 146,
                    "title": "Efficient Data Fetching Strategies Using Federated GraphQL in Distributed Frontend Systems",
                    "url": "https://consensus.app/papers/details/w:df7ff17a-c5b4-48e4-958a-1f94408351d0/?utm_source=claude_desktop",
                    "authors": "Ashok Kumar",
                    "year": 2024
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-14",
            "claim": "GraphQL is faster than REST, so a move to GraphQL improves API performance",
            "grade": "folklore",
            "boundary": "The belief is documented in [34]. Searched for and contradicted by [13], [15] and [17], where REST was faster for flat queries and large results",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did formal analysis find about GraphQL response size?": [
        {
            "area": "api_design",
            "claimId": "api_design-58",
            "claim": "A GraphQL response can be much larger than its query suggests, and static query cost analyses that ignore common GraphQL conventions both over-estimate and under-estimate the cost",
            "grade": "moderate",
            "boundary": "A formal analysis of GraphQL with experiments on its implementations, and one cost analysis tested on two commercial GraphQL APIs. The cost result compares static analyses with each other, not with a real attack.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "What did fuzzing of new cloud API versions find?": [
        {
            "area": "api_design",
            "claimId": "api_design-23",
            "claim": "A new version of a provider's REST API can break requests that worked before, in the service as well as in its specification: 17 versions of one cloud API held 14 regressions, 5 in the specifications and 9 in the services",
            "grade": "moderate",
            "boundary": "17 versions of the Azure networking APIs deployed between 2016 and 2019, tested with a stateful fuzzer. One provider and one API family. The count shows that regressions occur, not how often they occur elsewhere.",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Differential regression testing for REST APIs",
                    "url": "https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did interviewed API designers say they lack?": [
        {
            "area": "api_design",
            "claimId": "api_design-74",
            "claim": "Professional API designers mostly learn API design on the job with little formal training, find it hard to tell which use cases users will value most, and lack tools to collect aggregate feedback after an API is released.",
            "grade": "moderate",
            "boundary": "Interviews with 24 professionals involved in API design at 7 major companies. The APIs are not limited to web APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "API Designers in the Field: Design Practices and Challenges for Creating Usable APIs",
                    "url": "https://consensus.app/papers/details/w:7c08643a-06a5-4554-9747-f8baa3061d55/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did interviewed teams put in the endpoint path?": [
        {
            "area": "api_design",
            "claimId": "api_design-160",
            "claim": "Most microservice teams version with a simple integer, not semantic versioning: all 17 practitioners raised the API version on a breaking change, 12 used integers such as v1 and v2, and the endpoint carried only the major version.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did large JSON-RPC payloads save at best?": [
        {
            "area": "api_design",
            "claimId": "api_design-100",
            "claim": "Compressing very small API messages does not pay: below about 50 to 200 bytes, depending on the codec, compression expanded JSON-RPC messages, while larger payloads saved up to 50 percent.",
            "grade": "moderate",
            "boundary": "MCP JSON-RPC payloads on embedded ARM hardware, and IoT and web transfers at the network edge.",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Lossless Compression for the Model Context Protocol: Energy Consumption, Latency, and Bandwidth Trade-Offs",
                    "url": "https://consensus.app/papers/details/w:33501f00-6521-4ace-8053-29b351c44613/?utm_source=claude_desktop",
                    "authors": "Kalyani Rohidas Vaidya et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "Optimizing IoT and Web Traffic Using Selective Edge Compression",
                    "url": "https://consensus.app/papers/details/w:06185fd8-21f1-41d2-a518-3df41de5f601/?utm_source=claude_desktop",
                    "authors": "Melissaris",
                    "year": 2020
                }
            ]
        }
    ],
    "What did limiter overhead depend on in experiments?": [
        {
            "area": "api_design",
            "claimId": "api_design-145",
            "claim": "Rate limiting that is enforced across many nodes can add little overhead: a load balancer approach kept latency overhead below 1 percent in some configurations, and distributed limiters policed thousands of flows with less than 3 percent overhead.",
            "grade": "moderate",
            "boundary": "Experiments on Google Cloud Platform with a microservice benchmark, and a 2007 network-level design. Overhead depends on configuration and state synchronization.",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                },
                {
                    "n": 187,
                    "title": "Cloud control with distributed rate limiting",
                    "url": "https://consensus.app/papers/details/w:12367707-d108-4e5f-8c65-0e1c68aa353a/?utm_source=claude_desktop",
                    "authors": "Barath Raghavan et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What did long polling cost for that update?": [
        {
            "area": "api_design",
            "claimId": "api_design-122",
            "claim": "Polling costs more bandwidth per update than WebSocket because each polled message carries full HTTP headers: one measured update cost about 82 bytes over WebSocket against an estimated 499 bytes with long polling.",
            "grade": "moderate",
            "boundary": "A crawl of the Tranco top one million sites (Murley) and a small packet-level test (Liu). The byte figures come from one site and are estimates.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                },
                {
                    "n": 159,
                    "title": "Research of Web Real-Time Communication Based on Web Socket",
                    "url": "https://consensus.app/papers/details/w:7e70e1ea-2c33-496a-901b-617bf8873a92/?utm_source=claude_desktop",
                    "authors": "Qigang Liu et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did machine readable recovery hints add for agents?": [
        {
            "area": "api_design",
            "claimId": "api_design-78",
            "claim": "Machine-readable recovery suggestions in validation error responses raised LLM agent task completion by 36.7 to 40.0 percentage points over plain-English diagnoses on Anthropic models, but the lift was not significant on gpt-4o-mini.",
            "grade": "moderate",
            "boundary": "A pilot with 30 runs per cell, three LLMs, ten adversarial tasks and APIs that the authors built, with a replication on a second author-built API. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Self-Reflective APIs: Structure Beats Verbosity for AI Agent Recovery",
                    "url": "https://consensus.app/papers/details/w:66d2a335-ca13-483a-b086-e5ce8c25183d/?utm_source=claude_desktop",
                    "authors": "Arquimedes Canedo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did measurements find about push?": [
        {
            "area": "api_design",
            "claimId": "api_design-93",
            "claim": "HTTP/2 server push is rarely used and does not reliably help: only a few hundred of 5.38 million HTTP/2 domains used it, and push sped up some pages and slowed others.",
            "grade": "moderate",
            "boundary": "Internet-wide scans in 2017 and the Alexa top 1 million. Web pages, not API calls.",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                },
                {
                    "n": 112,
                    "title": "Are HTTP/2 Servers Ready Yet?",
                    "url": "https://consensus.app/papers/details/w:ca7d0e1b-1c9f-4c7b-84c7-76a1762cfc8b/?utm_source=claude_desktop",
                    "authors": "Muhui Jiang et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-114",
            "claim": "HTTP/2 server push makes pages load faster.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did median update latency track in that benchmark?": [
        {
            "area": "api_design",
            "claimId": "api_design-125",
            "claim": "Polling latency is bounded by the polling interval: median update latency tracked a 100 ms poll interval and rose with longer intervals, while push delivered updates sooner.",
            "grade": "moderate",
            "boundary": "A preprint benchmark of database sync with up to 50 writers (Dhanda) and the open data benchmark (Van de Vyvere).",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarking Real-Time Database Synchronisation Architectures: REST Polling, WebSocket Push, and CockroachDB CDC",
                    "url": "https://consensus.app/papers/details/w:cdd0f148-ae30-40af-85bb-b29173a8b315/?utm_source=claude_desktop",
                    "authors": "Kunal Dhanda",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did most interviewed providers do instead of breaking?": [
        {
            "area": "api_design",
            "claimId": "api_design-159",
            "claim": "Providers avoid breaking changes by extension: all 17 practitioners in one study planned workarounds before a breaking change, and 11 of them extended the API by adding or duplicating endpoints, messages and fields.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did most practitioners do before a breaking change?": [
        {
            "area": "api_design",
            "claimId": "api_design-159",
            "claim": "Providers avoid breaking changes by extension: all 17 practitioners in one study planned workarounds before a breaking change, and 11 of them extended the API by adding or duplicating endpoints, messages and fields.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did naming antipattern detection in such APIs find?": [
        {
            "area": "api_design",
            "claimId": "api_design-33",
            "claim": "Linguistic antipatterns, poor naming and documentation of URIs, occur in major public REST APIs: detection studies found them in 15 and 18 widely used APIs such as Facebook and Twitter, in 19 IoT APIs and in microservice APIs, with non-pertinent documentation the most common",
            "grade": "moderate",
            "boundary": "Detection tools run on 15 to 19 APIs per study: named public APIs, IoT APIs and microservice APIs. Results depend on the accuracy of each detector. It shows that the antipatterns occur, not their effect on users.",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Semantic Analysis of RESTful APIs for the Detection of Linguistic Patterns and Antipatterns",
                    "url": "https://consensus.app/papers/details/w:0bd17a0b-ac22-4f31-8f46-1f7fff6b9f7d/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2017
                },
                {
                    "n": 38,
                    "title": "Are RESTful APIs Well-Designed? Detection of their Linguistic (Anti)Patterns",
                    "url": "https://consensus.app/papers/details/w:81c6a396-1205-400e-b2f6-28bbe511020f/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2015
                },
                {
                    "n": 40,
                    "title": "Assessing the linguistic quality of REST APIs for IoT applications",
                    "url": "https://consensus.app/papers/details/w:b2ae65cc-dd7f-49de-ab87-0449a0b053f9/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2022
                },
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                },
                {
                    "n": 42,
                    "title": "Assessing the Linguistic Design Quality of APIs of Distributed Systems and Microservices",
                    "url": "https://consensus.app/papers/details/w:1532085a-4fc1-40ba-89dd-5a2776395c75/?utm_source=claude_desktop",
                    "authors": "Krishno Dey",
                    "year": 2024
                }
            ]
        }
    ],
    "What did networks do to preset Cache-Control headers?": [
        {
            "area": "api_design",
            "claimId": "api_design-53",
            "claim": "The cache headers that a server sets do not always reach the client unchanged: 25 percent of measured networks modified HTTP headers, and 5 percent edited a preset Cache-Control header",
            "grade": "moderate",
            "boundary": "One measurement of HTTP header manipulation across networks, published in 2017. It measures networks that modify headers, not servers. It does not measure how often API clients are affected.",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Exploring HTTP Header Manipulation In-The-Wild",
                    "url": "https://consensus.app/papers/details/w:9c13932e-8971-49ae-b378-0127e5b8af6f/?utm_source=claude_desktop",
                    "authors": "Gareth Tyson",
                    "year": 2017
                }
            ]
        }
    ],
    "What did one case study report from tool dependence?": [
        {
            "area": "api_design",
            "claimId": "api_design-27",
            "claim": "API-first development has almost no academic study, and in one case study the dependence on tools forced changes to the specification and limited automated implementation",
            "grade": "moderate",
            "boundary": "Two Spanish-language papers, one case study and one adoption guide. The tool problems come from the one case study. Neither paper compares API-first with code-first work.",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Adopción de enfoque API-First: Caso de estudio",
                    "url": "https://consensus.app/papers/details/w:6d0ed8e5-12a5-462b-86b1-3c70347fe1c1/?utm_source=claude_desktop",
                    "authors": "Gustavo Guanuco et al.",
                    "year": 2024
                },
                {
                    "n": 30,
                    "title": "Propuesta y aplicación de una Guía Técnica para adoptar API-FIRST",
                    "url": "https://consensus.app/papers/details/w:62b6cda2-bb9f-47b8-8bb6-b5663af5bebb/?utm_source=claude_desktop",
                    "authors": "Juan Gabriel Enriquez et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did one model show about predicting that effect?": [
        {
            "area": "api_design",
            "claimId": "api_design-24",
            "claim": "The effect of an API rate limit on the success and failure rates that clients see can be predicted from the workload and the limit, with a low prediction error, and few studies measure that effect at all",
            "grade": "moderate",
            "boundary": "One analytical model of rate limit impact on client success and failure rates, validated in two experiments, one on a private cloud and one on Google Cloud Platform. Microservice back ends only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Impact of API Rate Limit on Reliability of Microservices-Based Architectures",
                    "url": "https://consensus.app/papers/details/w:35ba3ddf-9654-4cbd-905a-29e50f8e490b/?utm_source=claude_desktop",
                    "authors": "Amine El Malki et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did page load studies find about these tweaks?": [
        {
            "area": "api_design",
            "claimId": "api_design-94",
            "claim": "Most HTTP/1.1 performance practices still apply under HTTP/2: concatenation, embedding and sharding remained useful in most non-extreme cases, and sharding made HTTP/2 more resilient to loss and jitter.",
            "grade": "moderate",
            "boundary": "Web page loads in controlled tests and on the Alexa top 1 million, 2015 to 2020.",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                },
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-111",
            "claim": "HTTP/2 makes the old HTTP/1 page tweaks such as concatenation and domain sharding unnecessary or harmful.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 141,
                    "title": "Debugging Modern Web Protocols",
                    "url": "https://consensus.app/papers/details/w:73e6b195-72ec-46f7-8cbe-5d8e869dcbb6/?utm_source=claude_desktop",
                    "authors": "Robin Marx",
                    "year": 2020
                },
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                },
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did practitioners name as a main evolution challenge?": [
        {
            "area": "api_design",
            "claimId": "api_design-18",
            "claim": "Teams that evolve their own microservice APIs rely mainly on backward compatibility, versioning and close collaboration between teams, and they name change impact analysis and poor communication of changes as main challenges",
            "grade": "moderate",
            "boundary": "17 developers, architects and managers in 11 companies, interviewed about their own REST and event-driven microservice APIs. Interview data, no measurement of outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did practitioners rely on most to evolve APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-18",
            "claim": "Teams that evolve their own microservice APIs rely mainly on backward compatibility, versioning and close collaboration between teams, and they name change impact analysis and poor communication of changes as main challenges",
            "grade": "moderate",
            "boundary": "17 developers, architects and managers in 11 companies, interviewed about their own REST and event-driven microservice APIs. Interview data, no measurement of outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did practitioners say backward compatibility increases?": [
        {
            "area": "api_design",
            "claimId": "api_design-140",
            "claim": "Keeping an API backward compatible has a cost: 9 of 17 practitioners in 11 companies said that backward compatibility increases technical debt in the APIs that they publish.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with REST and event-driven microservice APIs. Interview data.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did providers report this does to their API?": [
        {
            "area": "api_design",
            "claimId": "api_design-19",
            "claim": "Consumers that stay on outdated versions push the provider API toward design degradation, and providers report tight organizational coupling and consumer lock-in as the result",
            "grade": "moderate",
            "boundary": "The same 17 interviews in 11 companies. The degradation is what participants report, not a measured design metric.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did queries inside depth limits still cause?": [
        {
            "area": "api_design",
            "claimId": "api_design-115",
            "claim": "A nesting-depth limit alone does not bound the cost of a GraphQL query: on the GitHub and Yelp APIs, queries inside the depth limit still produced exponential responses, timeouts or rate-limit overruns through large nested lists.",
            "grade": "moderate",
            "boundary": "Two public commercial APIs (GitHub, Yelp), measured in 2017 to 2020. Both also used other limits that were also bypassed.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "What did redundant functionality do to breakage?": [
        {
            "area": "api_design",
            "claimId": "api_design-152",
            "claim": "Developers find a behavioral change harder and slower to classify against semantic versioning than a binary change, and redundant functionality in an API makes more endpoints and consumers break.",
            "grade": "moderate",
            "boundary": "One master's thesis with interviews and controlled experiments. The abstract does not give the number of participants.",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "An empirical investigation into problems caused by breaking changes in API evolution",
                    "url": "https://consensus.app/papers/details/w:444701c2-68b4-4aaf-b946-034991e376af/?utm_source=claude_desktop",
                    "authors": "Erik Dackebro",
                    "year": 2019
                }
            ]
        }
    ],
    "What did research find about platform support for limits?": [
        {
            "area": "api_design",
            "claimId": "api_design-25",
            "claim": "No shared standard exists for how to configure an API rate limit, and some API management platforms do not support the techniques that a provider needs",
            "grade": "moderate",
            "boundary": "Rate limit patterns mined from real-world web APIs and their documentation, and 268 commercial APIs in the Pricing4APIs dataset. The finding is that no consensus exists on configuration or on how limits are communicated to clients.",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "API Rate Limit Adoption -- A pattern collection",
                    "url": "https://consensus.app/papers/details/w:4e49c2e0-ea2f-47d2-8c99-6067fd8e5da8/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2023
                },
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "What did research name as a cause of misconfiguration?": [
        {
            "area": "api_design",
            "claimId": "api_design-31",
            "claim": "Developers do not understand CORS well, and its policy model and its interactions with other web mechanisms lead to misconfiguration",
            "grade": "moderate",
            "boundary": "One measurement study of real-world CORS use, published in 2018. The source offers the policy model and its complex interactions as a possible cause. It does not survey developers directly.",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "We Still Don't Have Secure Cross-Domain Requests: an Empirical Study of CORS",
                    "url": "https://consensus.app/papers/details/w:b1bab231-56e0-439e-854f-a82a3b33402b/?utm_source=claude_desktop",
                    "authors": "2018"
                }
            ]
        }
    ],
    "What did researchers manage against those limits?": [
        {
            "area": "api_design",
            "claimId": "api_design-115",
            "claim": "A nesting-depth limit alone does not bound the cost of a GraphQL query: on the GitHub and Yelp APIs, queries inside the depth limit still produced exponential responses, timeouts or rate-limit overruns through large nested lists.",
            "grade": "moderate",
            "boundary": "Two public commercial APIs (GitHub, Yelp), measured in 2017 to 2020. Both also used other limits that were also bypassed.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "What did REST and naming pattern pairs show at Google?": [
        {
            "area": "api_design",
            "claimId": "api_design-36",
            "claim": "How RESTful an API is and how well it is named are largely unrelated: in Google APIs, most pairs of REST patterns and linguistic patterns showed no or a negligible relationship",
            "grade": "moderate",
            "boundary": "Holds for Google APIs only. A thesis on 326 endpoints of ten public APIs (Studying the Relation between Linguistic and Design Quality in RESTful APIs, Larsson et al., 2020) found a significant overall relation with eight weak and two moderate pairwise relations, but its linguistic detector proved inaccurate, so it neither confirms nor refutes the row outside Google.",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Are Developers Equally Concerned About Making Their APIs RESTful and the Linguistic Quality? A Study on Google APIs",
                    "url": "https://consensus.app/papers/details/w:05a5fcc0-3380-4386-8381-b8e248b004dc/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2021
                },
                {
                    "n": 44,
                    "title": "Are APIs with Poor Design Subject to Poor Lexicon? : A Google Perspective",
                    "url": "https://consensus.app/papers/details/w:87d040a6-217a-41cf-8ce5-fbbb436c88f1/?utm_source=claude_desktop",
                    "authors": "Ahmad Sadia and Osama Zarraa",
                    "year": 2020
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-37",
            "claim": "An API that follows REST design principles also has good names",
            "grade": "folklore",
            "boundary": "Contradicted by [43] and [44], which found a negligible relationship between RESTful design quality and linguistic quality in Google APIs",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did semantic classification cut against syntactic detectors?": [
        {
            "area": "api_design",
            "claimId": "api_design-154",
            "claim": "Syntactic breaking change detectors for REST API descriptions raise many false alarms: an approach that classified the meaning of each change cut false positives by 63.1 percent against syntactic methods on version pairs from six providers.",
            "grade": "moderate",
            "boundary": "624 version pairs from APIs.guru for Azure, AWS, Google Cloud, Stripe, Twilio and Box. Precision and recall were measured on 112 endpoint changes.",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "A Semantic Analysis Framework for REST API Evolution Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:19445803-2dfe-427b-b52d-3331722714be/?utm_source=claude_desktop",
                    "authors": "Shivam Vats et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did semantic classification cut against syntactic diffs?": [
        {
            "area": "api_design",
            "claimId": "api_design-154",
            "claim": "Syntactic breaking change detectors for REST API descriptions raise many false alarms: an approach that classified the meaning of each change cut false positives by 63.1 percent against syntactic methods on version pairs from six providers.",
            "grade": "moderate",
            "boundary": "624 version pairs from APIs.guru for Azure, AWS, Google Cloud, Stripe, Twilio and Box. Precision and recall were measured on 112 endpoint changes.",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "A Semantic Analysis Framework for REST API Evolution Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:19445803-2dfe-427b-b52d-3331722714be/?utm_source=claude_desktop",
                    "authors": "Shivam Vats et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did semantic classification do to false alarms?": [
        {
            "area": "api_design",
            "claimId": "api_design-154",
            "claim": "Syntactic breaking change detectors for REST API descriptions raise many false alarms: an approach that classified the meaning of each change cut false positives by 63.1 percent against syntactic methods on version pairs from six providers.",
            "grade": "moderate",
            "boundary": "624 version pairs from APIs.guru for Azure, AWS, Google Cloud, Stripe, Twilio and Box. Precision and recall were measured on 112 endpoint changes.",
            "role": "key",
            "sources": [
                {
                    "n": 195,
                    "title": "A Semantic Analysis Framework for REST API Evolution Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:19445803-2dfe-427b-b52d-3331722714be/?utm_source=claude_desktop",
                    "authors": "Shivam Vats et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did semantic oracles find in 36 real APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-47",
            "claim": "Real REST APIs break HTTP method semantics in ways that only a sequence of calls shows: fuzzing with HTTP semantic oracles, such as a check that PUT is idempotent, found 166 faults in 36 real-world APIs",
            "grade": "moderate",
            "boundary": "36 real-world APIs from one research corpus, tested with nine oracles added to one fuzzer. Preprint. It counts faults that the oracles found, not their effect on clients.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Validating HTTP Semantics in REST APIs With Constructed Call Sequence Scenarios",
                    "url": "https://consensus.app/papers/details/w:4bf40a3d-b907-49c0-bf30-1862e782fb10/?utm_source=claude_desktop",
                    "authors": "Ömür Şahin and Andrea Arcuri",
                    "year": 2026
                }
            ]
        }
    ],
    "What did server push do to other pages?": [
        {
            "area": "api_design",
            "claimId": "api_design-93",
            "claim": "HTTP/2 server push is rarely used and does not reliably help: only a few hundred of 5.38 million HTTP/2 domains used it, and push sped up some pages and slowed others.",
            "grade": "moderate",
            "boundary": "Internet-wide scans in 2017 and the Alexa top 1 million. Web pages, not API calls.",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                },
                {
                    "n": 112,
                    "title": "Are HTTP/2 Servers Ready Yet?",
                    "url": "https://consensus.app/papers/details/w:ca7d0e1b-1c9f-4c7b-84c7-76a1762cfc8b/?utm_source=claude_desktop",
                    "authors": "Muhui Jiang et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-114",
            "claim": "HTTP/2 server push makes pages load faster.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did sharding do under loss and jitter?": [
        {
            "area": "api_design",
            "claimId": "api_design-94",
            "claim": "Most HTTP/1.1 performance practices still apply under HTTP/2: concatenation, embedding and sharding remained useful in most non-extreme cases, and sharding made HTTP/2 more resilient to loss and jitter.",
            "grade": "moderate",
            "boundary": "Web page loads in controlled tests and on the Alexa top 1 million, 2015 to 2020.",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                },
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did smartphone experiments find about push energy?": [
        {
            "area": "api_design",
            "claimId": "api_design-132",
            "claim": "Neither push nor pull notification is the more energy-efficient choice in every case: picking by payload size and interval saved up to 19 percent energy.",
            "grade": "moderate",
            "boundary": "Smartphone notification experiments from one group (Burgstahler, two studies) and Android browser tests (Ayala).",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Push vs. Pull: An Energy Perspective (Short Paper)",
                    "url": "https://consensus.app/papers/details/w:041f940f-4fdb-4f9e-937f-cc46478a44fb/?utm_source=claude_desktop",
                    "authors": "Daniel Burgstahler et al.",
                    "year": 2013
                },
                {
                    "n": 176,
                    "title": "Switching Push and Pull: An Energy Efficient Notification Approach",
                    "url": "https://consensus.app/papers/details/w:32e81ad5-302c-4944-ad6f-c601dae8863d/?utm_source=claude_desktop",
                    "authors": "Daniel Burgstahler et al.",
                    "year": 2014
                },
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did tests find WebSocket adds at this scale?": [
        {
            "area": "api_design",
            "claimId": "api_design-123",
            "claim": "With few clients or few messages, HTTP polling performs about as well as WebSocket, so WebSocket adds complexity without a measurable gain.",
            "grade": "moderate",
            "boundary": "Lab tests with small client counts (Effendi) and fewer than about 100 messages (Łasocha).",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                },
                {
                    "n": 154,
                    "title": "Comparison of WebSocket and HTTP protocol performance",
                    "url": "https://consensus.app/papers/details/w:c0d470ed-4e18-4bc0-9a56-6fd1a8a3b180/?utm_source=claude_desktop",
                    "authors": "Wojciech Łasocha et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-134",
            "claim": "WebSocket is the better choice than polling at any scale.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that rebuild conclude about replacing one style?": [
        {
            "area": "api_design",
            "claimId": "api_design-16",
            "claim": "Developers at a company that runs both styles judge that neither GraphQL nor REST can replace the other",
            "grade": "moderate",
            "boundary": "Developers at one company that runs both styles [20]. A benchmark of the GitHub, GitLab and Star Wars APIs in both forms reached the same conclusion (Gluhak 2023, Comparison of Graph and REST APIs, https://consensus.app/papers/details/w:4fcedcba-2fe1-43a1-b5fe-5f61b7e61dd0/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Can GraphQL Replace REST? A Study of Their Efficiency and Viability",
                    "url": "https://consensus.app/papers/details/w:956cc2a3-5cf4-4593-baf8-347dde1017e6/?utm_source=claude_desktop",
                    "authors": "Sri Lakshmi Vadlamani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did that WebSocket layer cost in benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-133",
            "claim": "A higher-level layer over WebSocket costs throughput and CPU: GraphQL Subscriptions delivered messages at about half the speed with 4.3 times the CPU, and socket.io reached about 60 percent of plain WebSocket throughput at 1,000 clients.",
            "grade": "moderate",
            "boundary": "Cloud testbed with up to 10,000 virtual users (Kondaurov) and Node.js and Go servers with up to 1,000 clients (Fernando). In broadcast tests under high load the library difference disappeared.",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Quantitative Assessment of Overhead in GraphQL Subscriptions Compared to WebSocket Protocol under Load",
                    "url": "https://consensus.app/papers/details/w:7fe6e646-f4f5-4a7e-88df-d6f4e3130bd8/?utm_source=claude_desktop",
                    "authors": "S. N. Kondaurov et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Comparative Performance Benchmarking of WebSocket Libraries on Node.js and Golang",
                    "url": "https://consensus.app/papers/details/w:877ad2fb-5459-4a40-94c0-108d4d2ad827/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the GraphQL schema study actually examine?": [
        {
            "area": "api_design",
            "claimId": "api_design-17",
            "claim": "A majority of GraphQL APIs are open to denial of service through complex queries, because their schemas do not limit query cost",
            "grade": "moderate",
            "boundary": "16 commercial GraphQL schemas and 8,399 schemas mined from GitHub, analyzed in 2019. Open to denial of service means that the schema permits queries with very large responses. The study did not attack live services.",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "An Empirical Study of GraphQL Schemas",
                    "url": "https://consensus.app/papers/details/w:3a2178bf-a612-4eb3-80cc-d1fe480217ba/?utm_source=claude_desktop",
                    "authors": "Erik Wittern et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the gRPC payload benchmarks run on?": [
        {
            "area": "api_design",
            "claimId": "api_design-61",
            "claim": "gRPC sends smaller payloads than REST with JSON: benchmarks found the smallest data volume for gRPC, an exchange volume about 2.5 times smaller, and lower payloads under load",
            "grade": "moderate",
            "boundary": "Bench tests of REST with JSON against gRPC on test setups, in journal, conference and student work. Payload size only. Speed is a separate and contested question in row api_design-62.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Performance comparison of programming interfaces on the example of REST API, GraphQL and gRPC",
                    "url": "https://consensus.app/papers/details/w:4d7202b1-ddc5-4678-ad58-1e3bb1981f0c/?utm_source=claude_desktop",
                    "authors": "Mariusz Śliwa and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 73,
                    "title": "COMPARATIVE ANALYSIS OF INTER-SERVICE COMMUNICATION USING REST AND GRPC IN .NET 8 ENVIRONMENT",
                    "url": "https://consensus.app/papers/details/w:2b1263b8-a940-48a3-9b2e-3082ee29c345/?utm_source=claude_desktop",
                    "authors": "Kira Bobrovnikova",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "An Empirical Evaluation of gRPC and REST Communication Patterns in Microservice Architectures",
                    "url": "https://consensus.app/papers/details/w:feb43cdb-eda8-4a60-bbe7-8ed3359a1999/?utm_source=claude_desktop",
                    "authors": "T. Vairam",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the hypermedia version cost in latency?": [
        {
            "area": "api_design",
            "claimId": "api_design-06",
            "claim": "Adding hypermedia links to an otherwise identical API cut the URLs hardcoded in the client from 17 to 2, but raised the payload by 223 to 314 percent and the latency by 104 to 248 percent",
            "grade": "moderate",
            "boundary": "One experiment with two identical inventory APIs in FastAPI and SQLite, with 1,000 GET requests on each of two endpoints. One local setup. The maintainability gain counts hardcoded URLs only.",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Impacto de HATEOAS en el rendimiento y la mantenibilidad de APIs REST: comparativa entre los niveles 2 y 3 del RMM",
                    "url": "https://consensus.app/papers/details/w:7de3575e-3fe7-4b77-9342-3f10c61fc405/?utm_source=claude_desktop",
                    "authors": "Patricio Neptali Vaca Escobar and Jenny Graciela Tamayo Guallpa",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the iOS study find for WebSocket?": [
        {
            "area": "api_design",
            "claimId": "api_design-131",
            "claim": "On mobile devices, simple polling uses the most energy, while long polling and WebSocket use about the same.",
            "grade": "moderate",
            "boundary": "Android phones and browsers (Ayala, two studies), an iOS and Android app (van Mansvelt thesis) and a REST against WebSocket test (Herwig). On iOS WebSocket was more efficient.",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "An Empirical Study of Power Consumption of Web-Based Communications in Mobile Phones",
                    "url": "https://consensus.app/papers/details/w:8f2ab29c-225d-4794-8476-86d7eaf67a84/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2017
                },
                {
                    "n": 173,
                    "title": "A Comparision Between HTTP Long Polling and Websocket from a Battery Perspective",
                    "url": "https://consensus.app/papers/details/w:719018c2-11e2-4562-b64a-4a2268222568/?utm_source=claude_desktop",
                    "authors": "Julius van Mansvelt et al.",
                    "year": 2018
                },
                {
                    "n": 174,
                    "title": "Assessment of REST and WebSocket in regards to their energy consumption for mobile applications",
                    "url": "https://consensus.app/papers/details/w:90c525c1-733b-46be-aad2-162ed7ffb7f3/?utm_source=claude_desktop",
                    "authors": "Volker Herwig et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the links do to payload size?": [
        {
            "area": "api_design",
            "claimId": "api_design-06",
            "claim": "Adding hypermedia links to an otherwise identical API cut the URLs hardcoded in the client from 17 to 2, but raised the payload by 223 to 314 percent and the latency by 104 to 248 percent",
            "grade": "moderate",
            "boundary": "One experiment with two identical inventory APIs in FastAPI and SQLite, with 1,000 GET requests on each of two endpoints. One local setup. The maintainability gain counts hardcoded URLs only.",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Impacto de HATEOAS en el rendimiento y la mantenibilidad de APIs REST: comparativa entre los niveles 2 y 3 del RMM",
                    "url": "https://consensus.app/papers/details/w:7de3575e-3fe7-4b77-9342-3f10c61fc405/?utm_source=claude_desktop",
                    "authors": "Patricio Neptali Vaca Escobar and Jenny Graciela Tamayo Guallpa",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the naming survey leave unmeasured?": [
        {
            "area": "api_design",
            "claimId": "api_design-38",
            "claim": "API developers in a survey judged that APIs which follow linguistic patterns are easier to understand and read",
            "grade": "moderate",
            "boundary": "One thesis survey of API developers. It measures what developers judge, not measured comprehension.",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Linguistic patterns and antipatterns detection and their impact on understandability and readability of APIs",
                    "url": "https://consensus.app/papers/details/w:9c27d716-dc8f-48b5-b3cb-28eaaf2f92cc/?utm_source=claude_desktop",
                    "authors": "Krishno Dey",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the Protocol Buffers test environments lack?": [
        {
            "area": "api_design",
            "claimId": "api_design-120",
            "claim": "Keeping a REST API but replacing JSON with Protocol Buffers cut payload size by 60 to 80 percent and response time by about 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "Two Java web applications, one industrial (Shatnawi), and one e-commerce microservice platform (Adrianto). Local test environments without real network latency.",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Enhancing Data Serialization Efficiency in REST Services: Migrating from JSON to Protocol Buffers",
                    "url": "https://consensus.app/papers/details/w:055ef98d-5e6c-4944-9a40-80caefb3b93d/?utm_source=claude_desktop",
                    "authors": "Anas Shatnawi et al.",
                    "year": 2025
                },
                {
                    "n": 153,
                    "title": "Analisis Performa Arsitektur Microservices pada Platform E-Commerce Waltmart Menggunakan Protocol Buffers, Redis Caching, Message Queue, dan Kubernetes",
                    "url": "https://consensus.app/papers/details/w:d42c7614-b79d-4065-99cd-3b5094502697/?utm_source=claude_desktop",
                    "authors": "Dennise Adrianto et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the recovery hints do on gpt-4o-mini?": [
        {
            "area": "api_design",
            "claimId": "api_design-78",
            "claim": "Machine-readable recovery suggestions in validation error responses raised LLM agent task completion by 36.7 to 40.0 percentage points over plain-English diagnoses on Anthropic models, but the lift was not significant on gpt-4o-mini.",
            "grade": "moderate",
            "boundary": "A pilot with 30 runs per cell, three LLMs, ten adversarial tasks and APIs that the authors built, with a replication on a second author-built API. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Self-Reflective APIs: Structure Beats Verbosity for AI Agent Recovery",
                    "url": "https://consensus.app/papers/details/w:66d2a335-ca13-483a-b086-e5ce8c25183d/?utm_source=claude_desktop",
                    "authors": "Arquimedes Canedo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the REST rules experiment actually measure?": [
        {
            "area": "api_design",
            "claimId": "api_design-01",
            "claim": "Violating common RESTful API design rules lowers how well developers understand an API: in a controlled experiment with 105 participants, the violating version did significantly worse on comprehension for 11 of 12 rules, and experience made no difference",
            "grade": "moderate",
            "boundary": "105 participants from industry and academia answered comprehension questions about short API snippets in two versions. The experiment did not measure a real integration task or a full API.",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Do RESTful API design rules have an impact on the understandability of Web APIs?",
                    "url": "https://consensus.app/papers/details/w:8af48303-d744-45c7-ad7a-1b9c7e6902da/?utm_source=claude_desktop",
                    "authors": "Justus Bogner et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the same change give desktop?": [
        {
            "area": "api_design",
            "claimId": "api_design-104",
            "claim": "Caching helps mobile page loads much less than desktop page loads: a perfect cache hit ratio cut median page load time by 34 percent on desktop but by only 13 percent on mobile.",
            "grade": "moderate",
            "boundary": "Controlled reproduction with mobile devices that have slow CPUs, 2016.",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Caching doesn't improve mobile web performance (much)",
                    "url": "https://consensus.app/papers/details/w:ccdcc29f-cf57-42fb-b1e7-ca5d21e1d815/?utm_source=claude_desktop",
                    "authors": "Jamshed Vesuna et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-113",
            "claim": "A higher cache hit ratio reliably makes mobile page loads faster.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 132,
                    "title": "Caching doesn't improve mobile web performance (much)",
                    "url": "https://consensus.app/papers/details/w:ccdcc29f-cf57-42fb-b1e7-ca5d21e1d815/?utm_source=claude_desktop",
                    "authors": "Jamshed Vesuna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the style guide comparison actually examine?": [
        {
            "area": "api_design",
            "claimId": "api_design-42",
            "claim": "Company REST API style guides disagree with each other: a comparison of guidelines from different companies found a lack of consistency on several topics and different readings of simple and intuitive, and practitioners tailor guidelines to their own organization",
            "grade": "moderate",
            "boundary": "32 published guideline sets, each from a different company (Murphy et al., 2017), plus interviews with 16 industry experts. It compares the text of guidelines, not the APIs built with them.",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Preliminary Analysis of REST API Style Guidelines",
                    "url": "https://consensus.app/papers/details/w:852ab41d-57b1-4207-9e79-ca3ff4cb1a4d/?utm_source=claude_desktop",
                    "authors": "Lauren M. Murphy"
                },
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the URL extension study actually read?": [
        {
            "area": "api_design",
            "claimId": "api_design-48",
            "claim": "Many real REST APIs put implementation or format extensions such as .php or .json in their URLs, while most of them meet the other URL naming heuristics",
            "grade": "moderate",
            "boundary": "More than 78 GB of mobile HTTP traffic from one Italian provider on one day, grouped by host name. Mobile traffic in Italy only. The URL heuristics read request metadata, not API documentation.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did those studies measure besides request count?": [
        {
            "area": "api_design",
            "claimId": "api_design-57",
            "claim": "One GraphQL query can replace many REST calls: studies report between 17 and 1,002 REST requests reduced to one GraphQL request, and for a workflow of five sequential calls, fetch time fell by a factor of 2 to 4",
            "grade": "moderate",
            "boundary": "Numbers from a systematic mapping study and from one tool evaluation in 2026. The gain depends on how many REST calls a workflow needs. It measures request count and fetch time, not server cost.",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                },
                {
                    "n": 65,
                    "title": "GraphQLify: Automated and Type Safety-Preserving GraphQL API Adoption",
                    "url": "https://consensus.app/papers/details/w:e3f8b996-694f-4f26-9055-6198c109ef95/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen",
                    "year": 2026
                }
            ]
        }
    ],
    "What did visual design change in a reference-page experiment?": [
        {
            "area": "api_design",
            "claimId": "api_design-81",
            "claim": "In API reference topics, the information content changed how fast developers judged a topic's relevance, while visual design changed only how credible and professional the topic looked, not the time to judge relevance.",
            "grade": "moderate",
            "boundary": "698 information-seeking tasks by 201 developers in 30 countries, in a remote experiment. A doctoral thesis.",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "The Effect of Visual Design and Information Content on Readers’ Assessments of API Reference Topics",
                    "url": "https://consensus.app/papers/details/w:5515f2ec-53c2-427c-bc31-460e772279cc/?utm_source=claude_desktop",
                    "authors": "Robert B. Watson",
                    "year": 2015
                }
            ]
        }
    ],
    "What do antipattern detection studies show about users?": [
        {
            "area": "api_design",
            "claimId": "api_design-33",
            "claim": "Linguistic antipatterns, poor naming and documentation of URIs, occur in major public REST APIs: detection studies found them in 15 and 18 widely used APIs such as Facebook and Twitter, in 19 IoT APIs and in microservice APIs, with non-pertinent documentation the most common",
            "grade": "moderate",
            "boundary": "Detection tools run on 15 to 19 APIs per study: named public APIs, IoT APIs and microservice APIs. Results depend on the accuracy of each detector. It shows that the antipatterns occur, not their effect on users.",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Semantic Analysis of RESTful APIs for the Detection of Linguistic Patterns and Antipatterns",
                    "url": "https://consensus.app/papers/details/w:0bd17a0b-ac22-4f31-8f46-1f7fff6b9f7d/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2017
                },
                {
                    "n": 38,
                    "title": "Are RESTful APIs Well-Designed? Detection of their Linguistic (Anti)Patterns",
                    "url": "https://consensus.app/papers/details/w:81c6a396-1205-400e-b2f6-28bbe511020f/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2015
                },
                {
                    "n": 40,
                    "title": "Assessing the linguistic quality of REST APIs for IoT applications",
                    "url": "https://consensus.app/papers/details/w:b2ae65cc-dd7f-49de-ab87-0449a0b053f9/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2022
                },
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                },
                {
                    "n": 42,
                    "title": "Assessing the Linguistic Design Quality of APIs of Distributed Systems and Microservices",
                    "url": "https://consensus.app/papers/details/w:1532085a-4fc1-40ba-89dd-5a2776395c75/?utm_source=claude_desktop",
                    "authors": "Krishno Dey",
                    "year": 2024
                }
            ]
        }
    ],
    "What do conformance studies show about client breakage?": [
        {
            "area": "api_design",
            "claimId": "api_design-44",
            "claim": "Almost no deployed HTTP system or published API description conforms fully to the HTTP specifications: most of 9,990 live hosts broke at least one of 106 rules, only about 1 percent of 3,916 OpenAPI documents had no violation of 390 rules, and few popular websites implement HTTP completely",
            "grade": "strong",
            "boundary": "9,990 live hosts tested against 106 rules, 3,916 OpenAPI documents checked against 390 rules, and popular websites studied in 2008. The sources do not show that each violation breaks a client.",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Who's Breaking the Rules? Studying Conformance to the HTTP Specifications and its Security Impact",
                    "url": "https://consensus.app/papers/details/w:3e5887c5-c7a3-405a-8666-25eee79c20b1/?utm_source=claude_desktop",
                    "authors": "Jannis Rautenstrauch and Ben Stock",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Broken Contracts? Towards Automated Conformance Testing for HTTP Semantics",
                    "url": "https://consensus.app/papers/details/w:67ced665-2b72-45c6-963a-0212327ea491/?utm_source=claude_desktop",
                    "authors": "Matthias Keckl",
                    "year": 2026
                },
                {
                    "n": 49,
                    "title": "Non-compliant and Proud: A Case Study of HTTP Compliance",
                    "url": "https://consensus.app/papers/details/w:c8dd1e41-2693-4f81-95a7-af2a908cb951/?utm_source=claude_desktop",
                    "authors": "Paul Adamczyk",
                    "year": 2008
                }
            ]
        }
    ],
    "What do most revalidations find?": [
        {
            "area": "api_design",
            "claimId": "api_design-106",
            "claim": "Most cache revalidations find the cached copy unchanged, so a conditional request saves the transfer but still costs a round trip.",
            "grade": "moderate",
            "boundary": "Web traces and proxy traces from 1997 and 2010. Web objects, not API responses.",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Speculative Validation of Web Objects for Further Reducing the User-Perceived Latency",
                    "url": "https://consensus.app/papers/details/w:46519b70-09bd-456a-a314-cdeb7a247962/?utm_source=claude_desktop",
                    "authors": "Josep Domènech et al.",
                    "year": 2010
                },
                {
                    "n": 135,
                    "title": "The Measured Access Characteristics of World-Wide-Web Client Proxy Caches",
                    "url": "https://consensus.app/papers/details/w:7fe5c04f-17a6-4638-b082-f681066d6028/?utm_source=claude_desktop",
                    "authors": "Bradley M. Duska et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What do providers report outdated consumers cause?": [
        {
            "area": "api_design",
            "claimId": "api_design-19",
            "claim": "Consumers that stay on outdated versions push the provider API toward design degradation, and providers report tight organizational coupling and consumer lock-in as the result",
            "grade": "moderate",
            "boundary": "The same 17 interviews in 11 companies. The degradation is what participants report, not a measured design metric.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do published REST and GraphQL comparisons agree on?": [
        {
            "area": "api_design",
            "claimId": "api_design-15",
            "claim": "Published REST against GraphQL comparisons are small benchmarks with no standard method or production-scale test, and they reach no consensus on which performs better",
            "grade": "moderate",
            "boundary": "A systematic review, a systematic mapping study of 84 primary studies and one benchmark study. It describes the state of that literature, not which style is faster.",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Performance Comparison of API Protocols: A Systematic Review of REST, GRPC and Graph QL",
                    "url": "https://consensus.app/papers/details/w:fc511153-a288-4342-8739-d1dd57a25a25/?utm_source=claude_desktop",
                    "authors": "Munir Ali Mohammed et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Performance Analysis of Web Microservices with Technological Convergence between REST and GraphQL API Architectures",
                    "url": "https://consensus.app/papers/details/w:4d14b795-4627-4b82-8fb0-2ce1aa519119/?utm_source=claude_desktop",
                    "authors": "Carlos Arturo Aguilar-Díaz et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-14",
            "claim": "GraphQL is faster than REST, so a move to GraphQL improves API performance",
            "grade": "folklore",
            "boundary": "The belief is documented in [34]. Searched for and contradicted by [13], [15] and [17], where REST was faster for flat queries and large results",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do REST API designers report about standard error reporting?": [
        {
            "area": "api_design",
            "claimId": "api_design-09",
            "claim": "REST API designers report that specifications and documentation are often missing, vague or outdated, and that standard error reporting is not sufficient for end users or for debugging",
            "grade": "moderate",
            "boundary": "Interviews with ten REST API designers. It reports their experience, not a measured rate of missing documentation.",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do the endpoint descriptions not guarantee?": [
        {
            "area": "api_design",
            "claimId": "api_design-84",
            "claim": "Most endpoints in published OpenAPI descriptions carry a natural-language description, and documented security coverage tends to be either absent or present on most paths.",
            "grade": "moderate",
            "boundary": "The same 1,275,568 mined specifications. A description that exists can still be incomplete, as the SilentProbe row shows for constraints.",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "APIstic: A Large Collection of OpenAPI Metrics",
                    "url": "https://consensus.app/papers/details/w:b3a05330-cb6f-4b6c-ad7d-8fbe5a3ffc54/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do those misuse studies leave unmeasured?": [
        {
            "area": "api_design",
            "claimId": "api_design-08",
            "claim": "HTTP status code misuse is frequent and systematic in real REST APIs, for example a success code on a response that carries an error",
            "grade": "moderate",
            "boundary": "Static analysis of 2,625 real-world OpenAPI specifications and black-box tests of 25 REST APIs, both from 2026, one of them a preprint. It shows that misuse is common, not what it costs clients.",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Detecting HTTP Status Code Misuses in REST APIs via Static and Dynamic Analysis",
                    "url": "https://consensus.app/papers/details/w:c9dd09db-f139-4d66-a901-61e3d6545257/?utm_source=claude_desktop",
                    "authors": "A. Decrop et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "Your OK is a KO to Me: Automated Identification of Anti-Patterns in REST API HTTP Responses",
                    "url": "https://consensus.app/papers/details/w:3a886ffd-7627-478e-8e99-cfd063a33b95/?utm_source=claude_desktop",
                    "authors": "Sofia Mari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does a conditional request still cost when unchanged?": [
        {
            "area": "api_design",
            "claimId": "api_design-106",
            "claim": "Most cache revalidations find the cached copy unchanged, so a conditional request saves the transfer but still costs a round trip.",
            "grade": "moderate",
            "boundary": "Web traces and proxy traces from 1997 and 2010. Web objects, not API responses.",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Speculative Validation of Web Objects for Further Reducing the User-Perceived Latency",
                    "url": "https://consensus.app/papers/details/w:46519b70-09bd-456a-a314-cdeb7a247962/?utm_source=claude_desktop",
                    "authors": "Josep Domènech et al.",
                    "year": 2010
                },
                {
                    "n": 135,
                    "title": "The Measured Access Characteristics of World-Wide-Web Client Proxy Caches",
                    "url": "https://consensus.app/papers/details/w:7fe5c04f-17a6-4638-b082-f681066d6028/?utm_source=claude_desktop",
                    "authors": "Bradley M. Duska et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What does benchmark evidence predict for this export?": [
        {
            "area": "api_design",
            "claimId": "api_design-12",
            "claim": "Whether REST or GraphQL performs better depends on the query: REST was faster for flat queries and large result sets, and GraphQL was faster for nested queries and returned smaller responses when the client selected fields",
            "grade": "moderate",
            "boundary": "Single-application benchmarks. The REST side is a standard endpoint per resource. In one thesis a REST endpoint written for the nested query beat both standard REST and GraphQL on every metric (Östlund 2026, REST VS GRAPHQL: A PERFORMANCE COMPARISON UNDER VARYING LOAD AND QUERY COMPLEXITY, https://consensus.app/papers/details/w:0fb90ea7-f751-4e40-a1f8-747be4cf83c9/?utm_source=claude_desktop). The claim compares GraphQL with naive REST, not with REST tuned for the query.",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Comparison of REST and GraphQL web technology performance",
                    "url": "https://consensus.app/papers/details/w:c3350a72-dced-42b0-a03d-0ff76a5fe61f/?utm_source=claude_desktop",
                    "authors": "Mateusz Mikuła and Mariusz Dzieńkowski",
                    "year": 2020
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "REST and GraphQL comparative analysis",
                    "url": "https://consensus.app/papers/details/w:8488e415-3349-49e4-824e-4ca8fc247039/?utm_source=claude_desktop",
                    "authors": "Piotr Margański and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 34,
                    "title": "Evaluating GraphQL and REST API Services Performance in a Massive and Intensive Accessible Information System",
                    "url": "https://consensus.app/papers/details/w:570ce123-b931-458f-a009-ab0a8ba4302c/?utm_source=claude_desktop",
                    "authors": "Armin Lawi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-14",
            "claim": "GraphQL is faster than REST, so a move to GraphQL improves API performance",
            "grade": "folklore",
            "boundary": "The belief is documented in [34]. Searched for and contradicted by [13], [15] and [17], where REST was faster for flat queries and large results",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that count tell you about other providers?": [
        {
            "area": "api_design",
            "claimId": "api_design-23",
            "claim": "A new version of a provider's REST API can break requests that worked before, in the service as well as in its specification: 17 versions of one cloud API held 14 regressions, 5 in the specifications and 9 in the services",
            "grade": "moderate",
            "boundary": "17 versions of the Azure networking APIs deployed between 2016 and 2019, tested with a stateful fuzzer. One provider and one API family. The count shows that regressions occur, not how often they occur elsewhere.",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Differential regression testing for REST APIs",
                    "url": "https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that fault count say about client impact?": [
        {
            "area": "api_design",
            "claimId": "api_design-47",
            "claim": "Real REST APIs break HTTP method semantics in ways that only a sequence of calls shows: fuzzing with HTTP semantic oracles, such as a check that PUT is idempotent, found 166 faults in 36 real-world APIs",
            "grade": "moderate",
            "boundary": "36 real-world APIs from one research corpus, tested with nine oracles added to one fuzzer. Preprint. It counts faults that the oracles found, not their effect on clients.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Validating HTTP Semantics in REST APIs With Constructed Call Sequence Scenarios",
                    "url": "https://consensus.app/papers/details/w:4bf40a3d-b907-49c0-bf30-1862e782fb10/?utm_source=claude_desktop",
                    "authors": "Ömür Şahin and Andrea Arcuri",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that HTTP/2 loss evidence not cover?": [
        {
            "area": "api_design",
            "claimId": "api_design-96",
            "claim": "HTTP/2 loses its advantage over HTTP/1.1 as packet loss rises, and under high loss HTTP/1.1 can be faster.",
            "grade": "moderate",
            "boundary": "Cloned Alexa top 200 pages on smartphones through a proxy, and a review of published measurements. Not API traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Can HTTP/2 Really Help Web Performance on Smartphones?",
                    "url": "https://consensus.app/papers/details/w:ccb29931-4834-4a69-a3a1-b2f442acf8b2/?utm_source=claude_desktop",
                    "authors": "Yi Liu et al.",
                    "year": 2016
                },
                {
                    "n": 116,
                    "title": "A Brief Overview on HTTP",
                    "url": "https://consensus.app/papers/details/w:038fd660-7a22-4957-8f0c-de588e55ab04/?utm_source=claude_desktop",
                    "authors": "Justus Wendroth",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the 0.8% figure actually count?": [
        {
            "area": "api_design",
            "claimId": "api_design-03",
            "claim": "Few public web APIs that claim to be RESTful follow all REST constraints: of 500 such APIs, 0.8 percent complied strictly with all REST principles",
            "grade": "strong",
            "boundary": "500 websites from the Alexa top 4,000 that claim a REST API, judged from their documentation in 2018. The 0.8 percent counts strict compliance with every principle, not partial adherence.",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An Analysis of Public REST Web Service APIs",
                    "url": "https://consensus.app/papers/details/w:f5982b40-2af4-431d-8199-0d36d4ee0380/?utm_source=claude_desktop",
                    "authors": "Andy Neumann et al.",
                    "year": 2018
                },
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                },
                {
                    "n": 6,
                    "title": "Evaluating the RESTfulness of “APIs from the Rough”",
                    "url": "https://consensus.app/papers/details/w:db1ab8c8-2e78-4f60-88cc-64701ab2f6d7/?utm_source=claude_desktop",
                    "authors": "Arne Koschel et al.",
                    "year": 2019
                },
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the cloud vocabulary finding not show?": [
        {
            "area": "api_design",
            "claimId": "api_design-35",
            "claim": "Providers in one domain do not share a vocabulary: across 16 cloud computing REST APIs, 90 percent of the terms (3,561 of 3,947) were used by only one provider",
            "grade": "moderate",
            "boundary": "16 cloud computing REST APIs and 3,947 terms. One domain only. It measures shared words, not whether clients find the APIs harder to use.",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the dual-style evidence support instead?": [
        {
            "area": "api_design",
            "claimId": "api_design-16",
            "claim": "Developers at a company that runs both styles judge that neither GraphQL nor REST can replace the other",
            "grade": "moderate",
            "boundary": "Developers at one company that runs both styles [20]. A benchmark of the GitHub, GitLab and Star Wars APIs in both forms reached the same conclusion (Gluhak 2023, Comparison of Graph and REST APIs, https://consensus.app/papers/details/w:4fcedcba-2fe1-43a1-b5fe-5f61b7e61dd0/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Can GraphQL Replace REST? A Study of Their Efficiency and Viability",
                    "url": "https://consensus.app/papers/details/w:956cc2a3-5cf4-4593-baf8-347dde1017e6/?utm_source=claude_desktop",
                    "authors": "Sri Lakshmi Vadlamani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the gRPC payload evidence settle about speed?": [
        {
            "area": "api_design",
            "claimId": "api_design-61",
            "claim": "gRPC sends smaller payloads than REST with JSON: benchmarks found the smallest data volume for gRPC, an exchange volume about 2.5 times smaller, and lower payloads under load",
            "grade": "moderate",
            "boundary": "Bench tests of REST with JSON against gRPC on test setups, in journal, conference and student work. Payload size only. Speed is a separate and contested question in row api_design-62.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Performance comparison of programming interfaces on the example of REST API, GraphQL and gRPC",
                    "url": "https://consensus.app/papers/details/w:4d7202b1-ddc5-4678-ad58-1e3bb1981f0c/?utm_source=claude_desktop",
                    "authors": "Mariusz Śliwa and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 73,
                    "title": "COMPARATIVE ANALYSIS OF INTER-SERVICE COMMUNICATION USING REST AND GRPC IN .NET 8 ENVIRONMENT",
                    "url": "https://consensus.app/papers/details/w:2b1263b8-a940-48a3-9b2e-3082ee29c345/?utm_source=claude_desktop",
                    "authors": "Kira Bobrovnikova",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "An Empirical Evaluation of gRPC and REST Communication Patterns in Microservice Architectures",
                    "url": "https://consensus.app/papers/details/w:feb43cdb-eda8-4a60-bbe7-8ed3359a1999/?utm_source=claude_desktop",
                    "authors": "T. Vairam",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the private API ranking leave unmeasured?": [
        {
            "area": "api_design",
            "claimId": "api_design-34",
            "claim": "Private REST APIs have the poorest linguistic design: of 37 public, partner and private APIs with more than 2,500 endpoints, private APIs lacked linguistic design quality the most",
            "grade": "moderate",
            "boundary": "37 public, partner and private REST APIs with more than 2,500 endpoints, judged by an automated detector from one research group. Linguistic quality only, not usability.",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating the Linguistic Design Quality of Public, Partner, and Private REST APIs",
                    "url": "https://consensus.app/papers/details/w:5102f8a3-21b3-44cb-be8b-3b4329d67f0b/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the research on API-first actually show?": [
        {
            "area": "api_design",
            "claimId": "api_design-27",
            "claim": "API-first development has almost no academic study, and in one case study the dependence on tools forced changes to the specification and limited automated implementation",
            "grade": "moderate",
            "boundary": "Two Spanish-language papers, one case study and one adoption guide. The tool problems come from the one case study. Neither paper compares API-first with code-first work.",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Adopción de enfoque API-First: Caso de estudio",
                    "url": "https://consensus.app/papers/details/w:6d0ed8e5-12a5-462b-86b1-3c70347fe1c1/?utm_source=claude_desktop",
                    "authors": "Gustavo Guanuco et al.",
                    "year": 2024
                },
                {
                    "n": 30,
                    "title": "Propuesta y aplicación de una Guía Técnica para adoptar API-FIRST",
                    "url": "https://consensus.app/papers/details/w:62b6cda2-bb9f-47b8-8bb6-b5663af5bebb/?utm_source=claude_desktop",
                    "authors": "Juan Gabriel Enriquez et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-26",
            "claim": "API-first (design-first) development has been shown to reduce integration failures and to speed delivery",
            "grade": "folklore",
            "boundary": "Asserted in [35] and [36] with no measurement. [36] states that it gives none. [29] and [30] report that academic studies of API-first are scarce. The pass 2 design-first query returned one team burndown chart, one anonymous case report and one interview thesis, and no controlled measurement",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does too short an expiry cause?": [
        {
            "area": "api_design",
            "claimId": "api_design-105",
            "claim": "Expiration times that are too short or left to browser heuristics make clients download unchanged content again: redundant transfers and miscached resources were major causes of poor client-side cache performance.",
            "grade": "moderate",
            "boundary": "Hundreds of websites crawled for mobile browsing in 2015, and a WebTV client trace of 347 million requests in 2000.",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                },
                {
                    "n": 133,
                    "title": "Thin-client Web access patterns: Measurements from a cache-busting proxy",
                    "url": "https://consensus.app/papers/details/w:7e7a255b-84c8-4fe7-a2e9-8e16f15229e0/?utm_source=claude_desktop",
                    "authors": "Terence Kelly",
                    "year": 2002
                }
            ]
        }
    ],
    "What dominates the bytes of each polled update?": [
        {
            "area": "api_design",
            "claimId": "api_design-122",
            "claim": "Polling costs more bandwidth per update than WebSocket because each polled message carries full HTTP headers: one measured update cost about 82 bytes over WebSocket against an estimated 499 bytes with long polling.",
            "grade": "moderate",
            "boundary": "A crawl of the Tranco top one million sites (Murley) and a small packet-level test (Liu). The byte figures come from one site and are estimates.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                },
                {
                    "n": 159,
                    "title": "Research of Web Real-Time Communication Based on Web Socket",
                    "url": "https://consensus.app/papers/details/w:7e70e1ea-2c33-496a-901b-617bf8873a92/?utm_source=claude_desktop",
                    "authors": "Qigang Liu et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What drives GraphQL latency gains over REST?": [
        {
            "area": "api_design",
            "claimId": "api_design-117",
            "claim": "GraphQL's latency gain over REST comes from fewer round trips, not smaller payloads: in shallow workflows field selection cut payload but not latency, while the gain grew with network latency.",
            "grade": "moderate",
            "boundary": "A serverless image pipeline (Jin) and a federated GraphQL benchmark of 2,700 traced requests over three user journeys (Kumar, a Zenodo preprint).",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "GraphQL vs. REST: A Performance and Cost Investigation for Serverless Applications",
                    "url": "https://consensus.app/papers/details/w:4955645f-117a-4b22-99f0-ba071d76b4c2/?utm_source=claude_desktop",
                    "authors": "Runjie Jin et al.",
                    "year": 2024
                },
                {
                    "n": 146,
                    "title": "Efficient Data Fetching Strategies Using Federated GraphQL in Distributed Frontend Systems",
                    "url": "https://consensus.app/papers/details/w:df7ff17a-c5b4-48e4-958a-1f94408351d0/?utm_source=claude_desktop",
                    "authors": "Ashok Kumar",
                    "year": 2024
                }
            ]
        }
    ],
    "What else differed between gRPC and REST there?": [
        {
            "area": "api_design",
            "claimId": "api_design-128",
            "claim": "As concurrency rises, gRPC keeps tail latency and success rate more stable than REST over HTTP/1.1.",
            "grade": "moderate",
            "boundary": "Bench tests of one service each, 100 to 500 clients (Bazhenov) and 10 to 500 workers under TLS 1.3 (Ramadan). REST ran on HTTP/1.1 in both, so the protocol version is confounded with the style.",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Comparing gRPC and REST API in search of a faster and more compatible architecture",
                    "url": "https://consensus.app/papers/details/w:c9b2ea47-42f6-41fd-b9ba-91b892d004b1/?utm_source=claude_desktop",
                    "authors": "Artem Eduardovich Bazhenov et al.",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "gRPC (HTTP/2) vs REST (HTTP/1.1) in Distributed Systems: Performance, Scalability, and the Cryptographic Cost of TLS 1.3",
                    "url": "https://consensus.app/papers/details/w:6042a24c-0bf2-49bb-ad45-e1583df1f82a/?utm_source=claude_desktop",
                    "authors": "Silwan Ismaiel Ramadan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else must you limit besides nesting depth?": [
        {
            "area": "api_design",
            "claimId": "api_design-115",
            "claim": "A nesting-depth limit alone does not bound the cost of a GraphQL query: on the GitHub and Yelp APIs, queries inside the depth limit still produced exponential responses, timeouts or rate-limit overruns through large nested lists.",
            "grade": "moderate",
            "boundary": "Two public commercial APIs (GitHub, Yelp), measured in 2017 to 2020. Both also used other limits that were also bypassed.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "What evidence do the Google review reports offer?": [
        {
            "area": "api_design",
            "claimId": "api_design-73",
            "claim": "At a provider with hundreds of public web APIs, the usability problems of fast API growth had no single dominant issue, and a lightweight distributed design review process was reported to improve the APIs while it augmented, and did not replace, usability lab studies.",
            "grade": "moderate",
            "boundary": "Two experience reports from Google by overlapping authors. No controlled measurement.",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "API Design Reviews at Scale",
                    "url": "https://consensus.app/papers/details/w:07dd4137-d28f-4856-b71b-7825ab6d9723/?utm_source=claude_desktop",
                    "authors": "Andrew Macvean et al.",
                    "year": 2016
                },
                {
                    "n": 92,
                    "title": "API Usability at Scale",
                    "url": "https://consensus.app/papers/details/w:0890d5e6-da15-4896-8a3a-4b33e58a6ddf/?utm_source=claude_desktop",
                    "authors": "Andrew Macvean et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What happened to message size in controlled benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-118",
            "claim": "Protocol Buffers messages are smaller and serialize faster than the same data in JSON.",
            "grade": "strong",
            "boundary": "Controlled benchmarks in Rust, Java, PHP, JavaScript and Ada, and a Kafka pipeline. Deserialization and data access are not always faster.",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Serialization Trade-Offs in Distributed Systems: A Comparative Analysis of JSON, Protocol Buffers, and FlatBuffers Under Varying Width and Nesting Depth",
                    "url": "https://consensus.app/papers/details/w:90b439e0-b5b1-482c-9c84-dbe92e03a3f4/?utm_source=claude_desktop",
                    "authors": "Haberlah Johannes et al.",
                    "year": 2026
                },
                {
                    "n": 148,
                    "title": "Perfomance Evaluation of Java, JavaScript and PHP Serialization Libraries for XML, JSON and Binary Formats",
                    "url": "https://consensus.app/papers/details/w:37b6e330-5345-4849-b415-c4021458f1d7/?utm_source=claude_desktop",
                    "authors": "Jan Vaňura et al.",
                    "year": 2018
                },
                {
                    "n": 149,
                    "title": "Evaluating the Performance of Serialization Protocols in Apache Kafka",
                    "url": "https://consensus.app/papers/details/w:d868e918-fbf3-4fa6-a46c-c5650dc276e9/?utm_source=claude_desktop",
                    "authors": "Tobias Myastovskiy",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Ada code generation support for Google Protocol Buffers",
                    "url": "https://consensus.app/papers/details/w:48094a6d-e04e-4ebc-92e9-aed34c30a284/?utm_source=claude_desktop",
                    "authors": "Niklas Ekendahl",
                    "year": 2013
                }
            ]
        }
    ],
    "What happened to other federated workloads under it?": [
        {
            "area": "api_design",
            "claimId": "api_design-59",
            "claim": "How a GraphQL server resolves nested fields, the N+1 problem, has a significant effect on its performance, and tools that solve it differ in how much they help",
            "grade": "moderate",
            "boundary": "Benchmarks and student theses on one server. Which strategy wins depends on query shape: a dependency-aware scheduler beat DataLoader batching on high fan-out queries and lost on deep linear chains (Reuterswärd 2026, Dependency-Aware Execution Scheduling in GraphQL Servers, https://consensus.app/papers/details/w:e778d196-ffbe-4128-9e1b-9abe23a66e4d/?utm_source=claude_desktop). In a federated gateway the same strategies helped some workloads and hurt others (Queirós 2023, Explorar performance com Apollo Federation, https://consensus.app/papers/details/w:6955d2bb-55e8-433e-a57b-cfeb7930a533/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Evaluating execution strategies of GraphQL queries",
                    "url": "https://consensus.app/papers/details/w:2f55bb94-f7b3-46a8-a5ec-862754dae5b9/?utm_source=claude_desktop",
                    "authors": "Piotr Roksela",
                    "year": 2020
                },
                {
                    "n": 69,
                    "title": "Prestanda i ett GraphQL-API : Ett experiment med databaser och verktyg för hantering av N+1-problemet",
                    "url": "https://consensus.app/papers/details/w:8b629604-6aba-4f28-b92f-d7fa7c0d35a9/?utm_source=claude_desktop",
                    "authors": "Martin Fooladi and Pontus Åkerberg",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to response size in migrated systems?": [
        {
            "area": "api_design",
            "claimId": "api_design-56",
            "claim": "Moving clients from REST to GraphQL cuts response size: in seven migrated systems the JSON returned fell by 94 percent in fields and 99 percent in bytes (median), and field selection made responses up to 94 percent smaller",
            "grade": "moderate",
            "boundary": "Seven systems migrated from REST to GraphQL in one study, plus one NestJS benchmark. Response size only. It compares with standard REST endpoints, not with REST endpoints tuned for the client.",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Migrating to GraphQL: A Practical Assessment",
                    "url": "https://consensus.app/papers/details/w:acb147b0-1f79-4bbc-8e17-68268f3de055/?utm_source=claude_desktop",
                    "authors": "Gleison Brito",
                    "year": 2019
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to response time in two Java applications?": [
        {
            "area": "api_design",
            "claimId": "api_design-120",
            "claim": "Keeping a REST API but replacing JSON with Protocol Buffers cut payload size by 60 to 80 percent and response time by about 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "Two Java web applications, one industrial (Shatnawi), and one e-commerce microservice platform (Adrianto). Local test environments without real network latency.",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Enhancing Data Serialization Efficiency in REST Services: Migrating from JSON to Protocol Buffers",
                    "url": "https://consensus.app/papers/details/w:055ef98d-5e6c-4944-9a40-80caefb3b93d/?utm_source=claude_desktop",
                    "authors": "Anas Shatnawi et al.",
                    "year": 2025
                },
                {
                    "n": 153,
                    "title": "Analisis Performa Arsitektur Microservices pada Platform E-Commerce Waltmart Menggunakan Protocol Buffers, Redis Caching, Message Queue, dan Kubernetes",
                    "url": "https://consensus.app/papers/details/w:d42c7614-b79d-4065-99cd-3b5094502697/?utm_source=claude_desktop",
                    "authors": "Dennise Adrianto et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the library throughput gap there?": [
        {
            "area": "api_design",
            "claimId": "api_design-133",
            "claim": "A higher-level layer over WebSocket costs throughput and CPU: GraphQL Subscriptions delivered messages at about half the speed with 4.3 times the CPU, and socket.io reached about 60 percent of plain WebSocket throughput at 1,000 clients.",
            "grade": "moderate",
            "boundary": "Cloud testbed with up to 10,000 virtual users (Kondaurov) and Node.js and Go servers with up to 1,000 clients (Fernando). In broadcast tests under high load the library difference disappeared.",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Quantitative Assessment of Overhead in GraphQL Subscriptions Compared to WebSocket Protocol under Load",
                    "url": "https://consensus.app/papers/details/w:7fe6e646-f4f5-4a7e-88df-d6f4e3130bd8/?utm_source=claude_desktop",
                    "authors": "S. N. Kondaurov et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Comparative Performance Benchmarking of WebSocket Libraries on Node.js and Golang",
                    "url": "https://consensus.app/papers/details/w:877ad2fb-5459-4a40-94c0-108d4d2ad827/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to understandability after a domain-driven redesign?": [
        {
            "area": "api_design",
            "claimId": "api_design-69",
            "claim": "Redesigning a poorly structured web API around a domain-driven design model raised developer understandability: the mean Timed Actual Understandability score was 0.39 for the redesigned API against 0.24 for the original.",
            "grade": "moderate",
            "boundary": "One case study with a crossover and between-subjects evaluation of one API. Sample size is not stated in the abstract.",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Implementation of Domain-Driven Design to Improve Developer Understandability of Web APIs",
                    "url": "https://consensus.app/papers/details/w:1aa39c7e-43f1-4755-9b11-2557739ca22e/?utm_source=claude_desktop",
                    "authors": "Alif Taufiqurrahman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to URLs hardcoded in the client?": [
        {
            "area": "api_design",
            "claimId": "api_design-06",
            "claim": "Adding hypermedia links to an otherwise identical API cut the URLs hardcoded in the client from 17 to 2, but raised the payload by 223 to 314 percent and the latency by 104 to 248 percent",
            "grade": "moderate",
            "boundary": "One experiment with two identical inventory APIs in FastAPI and SQLite, with 1,000 GET requests on each of two endpoints. One local setup. The maintainability gain counts hardcoded URLs only.",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Impacto de HATEOAS en el rendimiento y la mantenibilidad de APIs REST: comparativa entre los niveles 2 y 3 del RMM",
                    "url": "https://consensus.app/papers/details/w:7de3575e-3fe7-4b77-9342-3f10c61fc405/?utm_source=claude_desktop",
                    "authors": "Patricio Neptali Vaca Escobar and Jenny Graciela Tamayo Guallpa",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to WebSocket adoption before 2021?": [
        {
            "area": "api_design",
            "claimId": "api_design-126",
            "claim": "HTTP polling remains much more common than WebSocket on popular websites, and WebSocket adoption stalled in the two to three years before 2021.",
            "grade": "moderate",
            "boundary": "Front pages of the Tranco top one million sites, unauthenticated crawls. Authenticated and deep WebSocket use is undercounted.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What happens to reusable responses without directives?": [
        {
            "area": "api_design",
            "claimId": "api_design-52",
            "claim": "Missing or inaccurate cache directives leave reusable responses uncached: over 33 percent of unchanged HTML resources carried no Last-Modified time or other directive, 15 to 40 percent of web objects could not be cached, and proper server configuration could make more than 30 percent of uncachable objects cachable",
            "grade": "strong",
            "boundary": "Studies of web resources and web objects from 1999 to 2015, mostly page resources such as HTML. Web pages, not API responses. The 30 percent gain is an estimate, not a measured change.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Towards a better understanding of Web resources and server responses for improved caching",
                    "url": "https://consensus.app/papers/details/w:4aa8def7-cfb0-4491-ab96-04c0068096c7/?utm_source=claude_desktop",
                    "authors": "Craig E. Wills and Mikhail Mikhailov",
                    "year": 1999
                },
                {
                    "n": 54,
                    "title": "Examining the Cacheability of User-Requested Web Resources",
                    "url": "https://consensus.app/papers/details/w:33c08536-4bdd-4536-a054-da10330bcd90/?utm_source=claude_desktop",
                    "authors": "Craig Wills and Mikhail Mikhailov",
                    "year": 1999
                },
                {
                    "n": 55,
                    "title": "Web Caching Performance: How Much Is Lost Unwarily?",
                    "url": "https://consensus.app/papers/details/w:ed5674ec-ead5-447e-a233-39f60c1b7e03/?utm_source=claude_desktop",
                    "authors": "Junli Yuan and Chi‐Hung Chi",
                    "year": 2003
                },
                {
                    "n": 56,
                    "title": "Cachability of Web Objects",
                    "url": "https://consensus.app/papers/details/w:f621bd00-2736-48ce-94c9-6b164b918532/?utm_source=claude_desktop",
                    "authors": "Xiaohui Zhang",
                    "year": 2000
                },
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                }
            ]
        }
    ],
    "What happens to the limit under simultaneous requests?": [
        {
            "area": "api_design",
            "claimId": "api_design-142",
            "claim": "A rate limiter that reads its counter and then writes it in two steps admits more requests than its limit when requests arrive at the same time, while a limiter whose admission is one atomic operation holds the limit.",
            "grade": "moderate",
            "boundary": "Redis with 1 to 64 workers, and SQLite and PostgreSQL with bursts of simultaneous requests. Laboratory trials.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 185,
                    "title": "Send Quota Enforcement in One Time Password Delivery Packages: An Empirical Study of Admission Designs Under Concurrent Requests",
                    "url": "https://consensus.app/papers/details/w:25c57bfd-e6b4-45ea-a9a5-a8974a20f77d/?utm_source=claude_desktop",
                    "authors": "Naveed Ahmad",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens when simultaneous requests arrive at the limit?": [
        {
            "area": "api_design",
            "claimId": "api_design-142",
            "claim": "A rate limiter that reads its counter and then writes it in two steps admits more requests than its limit when requests arrive at the same time, while a limiter whose admission is one atomic operation holds the limit.",
            "grade": "moderate",
            "boundary": "Redis with 1 to 64 workers, and SQLite and PostgreSQL with bursts of simultaneous requests. Laboratory trials.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 185,
                    "title": "Send Quota Enforcement in One Time Password Delivery Packages: An Empirical Study of Admission Designs Under Concurrent Requests",
                    "url": "https://consensus.app/papers/details/w:25c57bfd-e6b4-45ea-a9a5-a8974a20f77d/?utm_source=claude_desktop",
                    "authors": "Naveed Ahmad",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the main limit of the 67% figure?": [
        {
            "area": "api_design",
            "claimId": "api_design-28",
            "claim": "Missing cache headers and redundant API calls are common in production web applications: each affected 67 percent of 18 measured sites",
            "grade": "moderate",
            "boundary": "18 production web applications measured by one automated tool in a preprint, plus a study of client-side cache performance in mobile web browsing. Small sample. It counts how often the problems occur, not their cost.",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Software Testing at the Network Layer: Automated HTTP API Quality Assessment and Security Analysis of Production Web Applications",
                    "url": "https://consensus.app/papers/details/w:811fc2df-bb41-43a1-8a69-f1a859d819c8/?utm_source=claude_desktop",
                    "authors": "Ali Hassaan Mughal et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                }
            ]
        }
    ],
    "What kind of API does deprecation research mostly study?": [
        {
            "area": "api_design",
            "claimId": "api_design-148",
            "claim": "Research on API deprecation mostly studies library APIs: a mapping of 36 primary studies names remote APIs, the joint view of suppliers and clients, and avoiding deprecation as open gaps.",
            "grade": "moderate",
            "boundary": "36 primary studies in a systematic mapping, 2022.",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "API Deprecation: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:20a8e790-2b7e-478e-b399-4314611bae06/?utm_source=claude_desktop",
                    "authors": "Leif Bonorden and Matthias Riebisch",
                    "year": 2022
                }
            ]
        }
    ],
    "What kind of change does a spec diff miss?": [
        {
            "area": "api_design",
            "claimId": "api_design-64",
            "claim": "A diff of two API specifications sees structural changes and misses behavioral ones: the standard OpenAPI diff tool detects no behavioral change, and in one cloud API, 9 of 14 regressions were in the service and not in its specification",
            "grade": "moderate",
            "boundary": "The OpenAPI diff tool evaluation and 17 versions of one cloud API. A 2026 study of 624 version pairs from six providers adds that syntactic diffs also flag changes as breaking that are not, so a diff errs in both directions.",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Managing API Evolution in Microservice Architecture",
                    "url": "https://consensus.app/papers/details/w:b9c6e234-869a-4c6e-8d96-0f0559b991a1/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher",
                    "year": 2024
                },
                {
                    "n": 26,
                    "title": "Differential regression testing for REST APIs",
                    "url": "https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What kind of evidence do the REST expert interviews give?": [
        {
            "area": "api_design",
            "claimId": "api_design-02",
            "claim": "REST API practitioners name adherence to conventions as the most important factor in API usability, but they resist strict guidelines and follow some guidelines while they reject others",
            "grade": "moderate",
            "boundary": "Interviews with 16 REST API experts from industry. It reports what practitioners say, not a measured effect of conventions.",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What kind of evidence is the producers' praise?": [
        {
            "area": "api_design",
            "claimId": "api_design-43",
            "claim": "API producers at a large API provider rated its published design rules, its API linter and its readability program positively",
            "grade": "moderate",
            "boundary": "API producers at one large provider rated the program in a survey and interviews. A separate controlled experiment with 34 developers (Ahmad et al., 2024, CHI EA) found about 10 percent more requirement fulfillment with the design rules and linter than with no protocol.",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "API Governance at Scale",
                    "url": "https://consensus.app/papers/details/w:f63bdf6c-0864-49e2-a485-eeec80eeaa41/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of publication is that topic study?": [
        {
            "area": "api_design",
            "claimId": "api_design-130",
            "claim": "In 45,000 Stack Overflow posts on GraphQL, most discussion concerned the client and server layers, and security was a difficult, low-interest topic.",
            "grade": "moderate",
            "boundary": "Stack Overflow questions and answers, analysed with topic modelling. A preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "GraphQL Adoption and Challenges: Community-Driven Insights from StackOverflow Discussions",
                    "url": "https://consensus.app/papers/details/w:aa7e04d0-05cb-4d13-81e9-e8fb0d5481bc/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of tests make up most comparison studies?": [
        {
            "area": "api_design",
            "claimId": "api_design-15",
            "claim": "Published REST against GraphQL comparisons are small benchmarks with no standard method or production-scale test, and they reach no consensus on which performs better",
            "grade": "moderate",
            "boundary": "A systematic review, a systematic mapping study of 84 primary studies and one benchmark study. It describes the state of that literature, not which style is faster.",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Performance Comparison of API Protocols: A Systematic Review of REST, GRPC and Graph QL",
                    "url": "https://consensus.app/papers/details/w:fc511153-a288-4342-8739-d1dd57a25a25/?utm_source=claude_desktop",
                    "authors": "Munir Ali Mohammed et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Performance Analysis of Web Microservices with Technological Convergence between REST and GraphQL API Architectures",
                    "url": "https://consensus.app/papers/details/w:4d14b795-4627-4b82-8fb0-2ce1aa519119/?utm_source=claude_desktop",
                    "authors": "Carlos Arturo Aguilar-Díaz et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                }
            ]
        }
    ],
    "What latency cost did the keyed design show?": [
        {
            "area": "api_design",
            "claimId": "api_design-68",
            "claim": "Transactional idempotency keys prevent duplicate effects from retried requests: in fault-injection runs, naive order designs created one order per retried submission, while a design with idempotency keys showed no invariant violation at about 2.7 times the median latency",
            "grade": "moderate",
            "boundary": "One reference design on a single PostgreSQL database, in seven fault-injection experiments with ten runs each. Preprint. The zero violations belong to the whole design, which combines idempotency keys with other patterns, not to the keys alone.",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Order Systems That Do Not Lose Money: A Reference Design and Fault-Injection Evaluation of Consistency Patterns on a Single Relational Database",
                    "url": "https://consensus.app/papers/details/w:d420c783-b035-4194-b695-171b302b8ccc/?utm_source=claude_desktop",
                    "authors": "Nitesh Das",
                    "year": 2026
                }
            ]
        }
    ],
    "What median cut did a perfect hit ratio give mobile?": [
        {
            "area": "api_design",
            "claimId": "api_design-104",
            "claim": "Caching helps mobile page loads much less than desktop page loads: a perfect cache hit ratio cut median page load time by 34 percent on desktop but by only 13 percent on mobile.",
            "grade": "moderate",
            "boundary": "Controlled reproduction with mobile devices that have slow CPUs, 2016.",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Caching doesn't improve mobile web performance (much)",
                    "url": "https://consensus.app/papers/details/w:ccdcc29f-cf57-42fb-b1e7-ca5d21e1d815/?utm_source=claude_desktop",
                    "authors": "Jamshed Vesuna et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-113",
            "claim": "A higher cache hit ratio reliably makes mobile page loads faster.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 132,
                    "title": "Caching doesn't improve mobile web performance (much)",
                    "url": "https://consensus.app/papers/details/w:ccdcc29f-cf57-42fb-b1e7-ca5d21e1d815/?utm_source=claude_desktop",
                    "authors": "Jamshed Vesuna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What overhead did distributed limiters add in experiments?": [
        {
            "area": "api_design",
            "claimId": "api_design-145",
            "claim": "Rate limiting that is enforced across many nodes can add little overhead: a load balancer approach kept latency overhead below 1 percent in some configurations, and distributed limiters policed thousands of flows with less than 3 percent overhead.",
            "grade": "moderate",
            "boundary": "Experiments on Google Cloud Platform with a microservice benchmark, and a 2007 network-level design. Overhead depends on configuration and state synchronization.",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                },
                {
                    "n": 187,
                    "title": "Cloud control with distributed rate limiting",
                    "url": "https://consensus.app/papers/details/w:12367707-d108-4e5f-8c65-0e1c68aa353a/?utm_source=claude_desktop",
                    "authors": "Barath Raghavan et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What pattern did documented security coverage show?": [
        {
            "area": "api_design",
            "claimId": "api_design-84",
            "claim": "Most endpoints in published OpenAPI descriptions carry a natural-language description, and documented security coverage tends to be either absent or present on most paths.",
            "grade": "moderate",
            "boundary": "The same 1,275,568 mined specifications. A description that exists can still be incomplete, as the SilentProbe row shows for constraints.",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "APIstic: A Large Collection of OpenAPI Metrics",
                    "url": "https://consensus.app/papers/details/w:b3a05330-cb6f-4b6c-ad7d-8fbe5a3ffc54/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What population did the soft 404 finding cover?": [
        {
            "area": "api_design",
            "claimId": "api_design-91",
            "claim": "Soft 404s are common on the web: of about 62,000 custom 404 pages found by following 11 million redirecting URIs, 47 percent returned a success code for missing content.",
            "grade": "moderate",
            "boundary": "Web pages reached through redirects in a web archive crawl, not API endpoints.",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Not Here, Go There: Analyzing Redirection Patterns on the Web",
                    "url": "https://consensus.app/papers/details/w:0cd849fb-18a4-431d-809b-f9dbaec4b4c8/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Web Redirection Patterns Unraveled: From Lost Links to Unexpected Detours",
                    "url": "https://consensus.app/papers/details/w:c0f39c61-cbcd-4094-bd8b-6d7efbe9cd27/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What produced the zero violations in that study?": [
        {
            "area": "api_design",
            "claimId": "api_design-68",
            "claim": "Transactional idempotency keys prevent duplicate effects from retried requests: in fault-injection runs, naive order designs created one order per retried submission, while a design with idempotency keys showed no invariant violation at about 2.7 times the median latency",
            "grade": "moderate",
            "boundary": "One reference design on a single PostgreSQL database, in seven fault-injection experiments with ten runs each. Preprint. The zero violations belong to the whole design, which combines idempotency keys with other patterns, not to the keys alone.",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Order Systems That Do Not Lose Money: A Reference Design and Fault-Injection Evaluation of Consistency Patterns on a Single Relational Database",
                    "url": "https://consensus.app/papers/details/w:d420c783-b035-4194-b695-171b302b8ccc/?utm_source=claude_desktop",
                    "authors": "Nitesh Das",
                    "year": 2026
                }
            ]
        }
    ],
    "What purpose drove many confirmed library breaking changes?": [
        {
            "area": "api_design",
            "claimId": "api_design-157",
            "claim": "Library maintainers break their APIs on purpose: in a field study of 400 Java libraries, the 59 breaking changes that developers confirmed were mostly made to add features, to make the API simpler with fewer elements, or to improve maintainability.",
            "grade": "moderate",
            "boundary": "400 popular Java libraries watched for about four months, with answers from the developers of 19 projects. Not web APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 198,
                    "title": "Why and how Java developers break APIs",
                    "url": "https://consensus.app/papers/details/w:9cb84fec-fb41-4012-95cb-e8653ead11ca/?utm_source=claude_desktop",
                    "authors": "Aline Brito et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What range of REST calls did one query replace?": [
        {
            "area": "api_design",
            "claimId": "api_design-57",
            "claim": "One GraphQL query can replace many REST calls: studies report between 17 and 1,002 REST requests reduced to one GraphQL request, and for a workflow of five sequential calls, fetch time fell by a factor of 2 to 4",
            "grade": "moderate",
            "boundary": "Numbers from a systematic mapping study and from one tool evaluation in 2026. The gain depends on how many REST calls a workflow needs. It measures request count and fetch time, not server cost.",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "GraphQL: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop",
                    "authors": "Antonio Quiña‐Mera",
                    "year": 2023
                },
                {
                    "n": 65,
                    "title": "GraphQLify: Automated and Type Safety-Preserving GraphQL API Adoption",
                    "url": "https://consensus.app/papers/details/w:e3f8b996-694f-4f26-9055-6198c109ef95/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen",
                    "year": 2026
                }
            ]
        }
    ],
    "What recall did the REST linter reach on expert violations?": [
        {
            "area": "api_design",
            "claimId": "api_design-80",
            "claim": "A static linter for REST design rules in OpenAPI descriptions catches most but not all violations: against 111 expert-built violations it reached 91 percent precision and 68 percent recall, with recall from 46 to 100 percent per rule.",
            "grade": "moderate",
            "boundary": "One research prototype with 14 rules, evaluated on violations that seven API experts constructed.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "What risk did a study find in most such schemas?": [
        {
            "area": "api_design",
            "claimId": "api_design-17",
            "claim": "A majority of GraphQL APIs are open to denial of service through complex queries, because their schemas do not limit query cost",
            "grade": "moderate",
            "boundary": "16 commercial GraphQL schemas and 8,399 schemas mined from GitHub, analyzed in 2019. Open to denial of service means that the schema permits queries with very large responses. The study did not attack live services.",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "An Empirical Study of GraphQL Schemas",
                    "url": "https://consensus.app/papers/details/w:3a2178bf-a612-4eb3-80cc-d1fe480217ba/?utm_source=claude_desktop",
                    "authors": "Erik Wittern et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What scheme did most interviewed microservice teams use?": [
        {
            "area": "api_design",
            "claimId": "api_design-160",
            "claim": "Most microservice teams version with a simple integer, not semantic versioning: all 17 practitioners raised the API version on a breaking change, 12 used integers such as v1 and v2, and the endpoint carried only the major version.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What scope did those queue-based load tests cover?": [
        {
            "area": "api_design",
            "claimId": "api_design-129",
            "claim": "An asynchronous queue-based interface stays stable under load where synchronous request-response degrades, but request-response gives better latency at light load.",
            "grade": "moderate",
            "boundary": "Lab load tests of microservice prototypes. The comparison is at one service boundary, not whole-system architecture, which system_design owns.",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Impact of Inter Process Communication in Microservice Architectures.",
                    "url": "https://consensus.app/papers/details/w:dd07ff96-f7c2-4ae1-a417-9fa17f943183/?utm_source=claude_desktop",
                    "authors": "Benyamin Shafabakhsh et al.",
                    "year": 2020
                },
                {
                    "n": 168,
                    "title": "Evaluation of Microservice Communication While Decomposing Monoliths",
                    "url": "https://consensus.app/papers/details/w:f0bac0cb-296d-4c8b-a786-8a0fda53529b/?utm_source=claude_desktop",
                    "authors": "Justas Kazanavičius et al.",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Evaluation of Synchronous vs Asynchronous Microservice Architectures for Enterprise Messaging Platforms",
                    "url": "https://consensus.app/papers/details/w:6f33577c-73e6-4a9a-972e-ae8f0bb6b3d7/?utm_source=claude_desktop",
                    "authors": "Prajwal Hegde N et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What scope does the smell assessment cover?": [
        {
            "area": "api_design",
            "claimId": "api_design-77",
            "claim": "Production OpenAPI documentation that is structurally valid can still be deficient everywhere: an assessment of 16 production APIs with about 600 endpoints found 2,450 documentation and REST smells, with deficiencies in every analyzed operation.",
            "grade": "moderate",
            "boundary": "One organization's microservice ecosystem, assessed with an LLM-based detector that practitioners validated. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Making OpenAPI Documentation Agent-Ready: Detecting Documentation and REST Smells with a Multi-Agent LLM System",
                    "url": "https://consensus.app/papers/details/w:5af36dd3-c79c-496b-9726-ea8c8412adb9/?utm_source=claude_desktop",
                    "authors": "Rayfran Rocha Lima et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What sets the update delay that polling clients see?": [
        {
            "area": "api_design",
            "claimId": "api_design-125",
            "claim": "Polling latency is bounded by the polling interval: median update latency tracked a 100 ms poll interval and rose with longer intervals, while push delivered updates sooner.",
            "grade": "moderate",
            "boundary": "A preprint benchmark of database sync with up to 50 writers (Dhanda) and the open data benchmark (Van de Vyvere).",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarking Real-Time Database Synchronisation Architectures: REST Polling, WebSocket Push, and CockroachDB CDC",
                    "url": "https://consensus.app/papers/details/w:cdd0f148-ae30-40af-85bb-b29173a8b315/?utm_source=claude_desktop",
                    "authors": "Kunal Dhanda",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What share did studies estimate configuration could fix?": [
        {
            "area": "api_design",
            "claimId": "api_design-52",
            "claim": "Missing or inaccurate cache directives leave reusable responses uncached: over 33 percent of unchanged HTML resources carried no Last-Modified time or other directive, 15 to 40 percent of web objects could not be cached, and proper server configuration could make more than 30 percent of uncachable objects cachable",
            "grade": "strong",
            "boundary": "Studies of web resources and web objects from 1999 to 2015, mostly page resources such as HTML. Web pages, not API responses. The 30 percent gain is an estimate, not a measured change.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Towards a better understanding of Web resources and server responses for improved caching",
                    "url": "https://consensus.app/papers/details/w:4aa8def7-cfb0-4491-ab96-04c0068096c7/?utm_source=claude_desktop",
                    "authors": "Craig E. Wills and Mikhail Mikhailov",
                    "year": 1999
                },
                {
                    "n": 54,
                    "title": "Examining the Cacheability of User-Requested Web Resources",
                    "url": "https://consensus.app/papers/details/w:33c08536-4bdd-4536-a054-da10330bcd90/?utm_source=claude_desktop",
                    "authors": "Craig Wills and Mikhail Mikhailov",
                    "year": 1999
                },
                {
                    "n": 55,
                    "title": "Web Caching Performance: How Much Is Lost Unwarily?",
                    "url": "https://consensus.app/papers/details/w:ed5674ec-ead5-447e-a233-39f60c1b7e03/?utm_source=claude_desktop",
                    "authors": "Junli Yuan and Chi‐Hung Chi",
                    "year": 2003
                },
                {
                    "n": 56,
                    "title": "Cachability of Web Objects",
                    "url": "https://consensus.app/papers/details/w:f621bd00-2736-48ce-94c9-6b164b918532/?utm_source=claude_desktop",
                    "authors": "Xiaohui Zhang",
                    "year": 2000
                },
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of 268 APIs combined rates and quotas?": [
        {
            "area": "api_design",
            "claimId": "api_design-153",
            "claim": "Almost every commercial API sets usage limits: of 268 real-world APIs, 95.9 percent had limitations, 78.7 percent had rates, 59.7 percent had quotas and 42.5 percent had both, and these limits were usually simple, such as monthly requests or requests per second.",
            "grade": "moderate",
            "boundary": "268 public APIs with published plans, analyzed to build the Pricing4APIs model.",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of 3,001 MCP errors gave a next step?": [
        {
            "area": "api_design",
            "claimId": "api_design-79",
            "claim": "Error messages written for human developers misdirect agent clients: in 150 MCP servers, 949 of 3,001 error messages gave a next step, and naming a server tool in that step raised recovery to 84 percent on expired credentials and 88 percent on a rate limit, against 45 percent for a terminal command and 6 percent for a bare instruction to wait.",
            "grade": "moderate",
            "boundary": "150 widely used MCP servers and five OpenAI models on function-calling tasks. Preprint. Agent clients only.",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "MCP Error Messages Written for Developers Hurt the Most Capable Agents Most",
                    "url": "https://consensus.app/papers/details/w:0a73f77f-bb66-4d78-9a9b-cdd94dbe9d42/?utm_source=claude_desktop",
                    "authors": "Xiaonan Xu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of 3,916 documents had no violation?": [
        {
            "area": "api_design",
            "claimId": "api_design-44",
            "claim": "Almost no deployed HTTP system or published API description conforms fully to the HTTP specifications: most of 9,990 live hosts broke at least one of 106 rules, only about 1 percent of 3,916 OpenAPI documents had no violation of 390 rules, and few popular websites implement HTTP completely",
            "grade": "strong",
            "boundary": "9,990 live hosts tested against 106 rules, 3,916 OpenAPI documents checked against 390 rules, and popular websites studied in 2008. The sources do not show that each violation breaks a client.",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Who's Breaking the Rules? Studying Conformance to the HTTP Specifications and its Security Impact",
                    "url": "https://consensus.app/papers/details/w:3e5887c5-c7a3-405a-8666-25eee79c20b1/?utm_source=claude_desktop",
                    "authors": "Jannis Rautenstrauch and Ben Stock",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Broken Contracts? Towards Automated Conformance Testing for HTTP Semantics",
                    "url": "https://consensus.app/papers/details/w:67ced665-2b72-45c6-963a-0212327ea491/?utm_source=claude_desktop",
                    "authors": "Matthias Keckl",
                    "year": 2026
                },
                {
                    "n": 49,
                    "title": "Non-compliant and Proud: A Case Study of HTTP Compliance",
                    "url": "https://consensus.app/papers/details/w:c8dd1e41-2693-4f81-95a7-af2a908cb951/?utm_source=claude_desktop",
                    "authors": "Paul Adamczyk",
                    "year": 2008
                }
            ]
        }
    ],
    "What share of 500 REST APIs exposed that choice?": [
        {
            "area": "api_design",
            "claimId": "api_design-66",
            "claim": "About two thirds of 500 public REST APIs let a client select the major version in the request",
            "grade": "moderate",
            "boundary": "500 websites from the Alexa top 4,000 that claim a REST API, analyzed in 2018. 65.4 percent exposed the major version in the request.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of API usability metrics target web APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-70",
            "claim": "Research on web API usability metrics is thin: a mapping study found 96 usability metrics, 40 percent of them about learnability, and only 14 percent explicitly about web APIs.",
            "grade": "moderate",
            "boundary": "Published literature on API usability metrics up to 2024.",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Web API Usability: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:5be90a7e-9bea-43d2-9b38-7ce2a510526c/?utm_source=claude_desktop",
                    "authors": "Ariel Machini et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of changes in that dataset were breaking?": [
        {
            "area": "api_design",
            "claimId": "api_design-22",
            "claim": "In one provider's collection of public REST APIs, the number of breaking changes per release tended to fall as new versions were released",
            "grade": "moderate",
            "boundary": "Azure APIs in the APIs.guru collection only. The same study found that most changes in the dataset were non-breaking, and it does not claim the trend for other providers.",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Exploratory Analysis of the Structural Evolution of public REST APIs",
                    "url": "https://consensus.app/papers/details/w:cd058f9a-0a86-4e02-b409-a8d17c9037eb/?utm_source=claude_desktop",
                    "authors": "Nicolás Robles et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of cloud API terms were provider unique?": [
        {
            "area": "api_design",
            "claimId": "api_design-35",
            "claim": "Providers in one domain do not share a vocabulary: across 16 cloud computing REST APIs, 90 percent of the terms (3,561 of 3,947) were used by only one provider",
            "grade": "moderate",
            "boundary": "16 cloud computing REST APIs and 3,947 terms. One domain only. It measures shared words, not whether clients find the APIs harder to use.",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                }
            ]
        }
    ],
    "What share of cloud terms appeared at only one provider?": [
        {
            "area": "api_design",
            "claimId": "api_design-35",
            "claim": "Providers in one domain do not share a vocabulary: across 16 cloud computing REST APIs, 90 percent of the terms (3,561 of 3,947) were used by only one provider",
            "grade": "moderate",
            "boundary": "16 cloud computing REST APIs and 3,947 terms. One domain only. It measures shared words, not whether clients find the APIs harder to use.",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                }
            ]
        }
    ],
    "What share of CORS sites had an origin validation flaw?": [
        {
            "area": "api_design",
            "claimId": "api_design-30",
            "claim": "Many CORS policies are misconfigured: of 6,862 sites in the top 50,000 that use CORS, 2,014 (29.4 percent) had at least one flaw in origin validation",
            "grade": "moderate",
            "boundary": "The Tranco top 50,000 websites, measured once in 2023, with 6,862 sites that use CORS. Flaws in origin validation only. A flaw is a weak validation rule, not a confirmed attack on each site.",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Mind the CORS",
                    "url": "https://consensus.app/papers/details/w:9cca90a9-267d-43c4-aa4a-8b568abf1794/?utm_source=claude_desktop",
                    "authors": "Matteo Golinelli et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of CORS sites validated origins badly?": [
        {
            "area": "api_design",
            "claimId": "api_design-30",
            "claim": "Many CORS policies are misconfigured: of 6,862 sites in the top 50,000 that use CORS, 2,014 (29.4 percent) had at least one flaw in origin validation",
            "grade": "moderate",
            "boundary": "The Tranco top 50,000 websites, measured once in 2023, with 6,862 sites that use CORS. Flaws in origin validation only. A flaw is a weak validation rule, not a confirmed attack on each site.",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Mind the CORS",
                    "url": "https://consensus.app/papers/details/w:9cca90a9-267d-43c4-aa4a-8b568abf1794/?utm_source=claude_desktop",
                    "authors": "Matteo Golinelli et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of custom 404 pages did this?": [
        {
            "area": "api_design",
            "claimId": "api_design-91",
            "claim": "Soft 404s are common on the web: of about 62,000 custom 404 pages found by following 11 million redirecting URIs, 47 percent returned a success code for missing content.",
            "grade": "moderate",
            "boundary": "Web pages reached through redirects in a web archive crawl, not API endpoints.",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Not Here, Go There: Analyzing Redirection Patterns on the Web",
                    "url": "https://consensus.app/papers/details/w:0cd849fb-18a4-431d-809b-f9dbaec4b4c8/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Web Redirection Patterns Unraveled: From Lost Links to Unexpected Detours",
                    "url": "https://consensus.app/papers/details/w:c0f39c61-cbcd-4094-bd8b-6d7efbe9cd27/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of custom 404 pages returned a success code?": [
        {
            "area": "api_design",
            "claimId": "api_design-91",
            "claim": "Soft 404s are common on the web: of about 62,000 custom 404 pages found by following 11 million redirecting URIs, 47 percent returned a success code for missing content.",
            "grade": "moderate",
            "boundary": "Web pages reached through redirects in a web archive crawl, not API endpoints.",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Not Here, Go There: Analyzing Redirection Patterns on the Web",
                    "url": "https://consensus.app/papers/details/w:0cd849fb-18a4-431d-809b-f9dbaec4b4c8/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Web Redirection Patterns Unraveled: From Lost Links to Unexpected Detours",
                    "url": "https://consensus.app/papers/details/w:c0f39c61-cbcd-4094-bd8b-6d7efbe9cd27/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of custom 404 pages were soft?": [
        {
            "area": "api_design",
            "claimId": "api_design-91",
            "claim": "Soft 404s are common on the web: of about 62,000 custom 404 pages found by following 11 million redirecting URIs, 47 percent returned a success code for missing content.",
            "grade": "moderate",
            "boundary": "Web pages reached through redirects in a web archive crawl, not API endpoints.",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Not Here, Go There: Analyzing Redirection Patterns on the Web",
                    "url": "https://consensus.app/papers/details/w:0cd849fb-18a4-431d-809b-f9dbaec4b4c8/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                },
                {
                    "n": 108,
                    "title": "Web Redirection Patterns Unraveled: From Lost Links to Unexpected Detours",
                    "url": "https://consensus.app/papers/details/w:c0f39c61-cbcd-4094-bd8b-6d7efbe9cd27/?utm_source=claude_desktop",
                    "authors": "Kritika Garg et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of documents had a prose-only constraint?": [
        {
            "area": "api_design",
            "claimId": "api_design-75",
            "claim": "Most published OpenAPI descriptions leave parameter constraints out of the machine-readable schema: of 721,320 parameters in 2,501 documents, 15.2 percent declared any machine-checkable constraint and 7.5 percent an enumeration, while 40.1 percent of documents stated at least one constraint only in prose.",
            "grade": "moderate",
            "boundary": "2,501 independently published OpenAPI documents. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of live URIs advertise PUT, PATCH or DELETE?": [
        {
            "area": "api_design",
            "claimId": "api_design-46",
            "claim": "Few web resources advertise PUT, PATCH or DELETE: of 40,870 live URIs, about 55 percent claimed GET and POST in the Allow header and less than 2 percent claimed PUT, PATCH or DELETE",
            "grade": "moderate",
            "boundary": "Live web URIs sampled from the DMOZ directory in 2014, read from the Allow header. It does not describe APIs that publish an OpenAPI description. In 6,619 OpenAPI descriptions, the full CRUD method set (GET, PUT, POST, DELETE) was the most common method combination (Serbout et al., 2021).",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Support for Various HTTP Methods on the Web",
                    "url": "https://consensus.app/papers/details/w:1a8ba00b-7636-49e7-a080-40518ed26965/?utm_source=claude_desktop",
                    "authors": "Sawood Alam",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of live URIs claimed those methods?": [
        {
            "area": "api_design",
            "claimId": "api_design-46",
            "claim": "Few web resources advertise PUT, PATCH or DELETE: of 40,870 live URIs, about 55 percent claimed GET and POST in the Allow header and less than 2 percent claimed PUT, PATCH or DELETE",
            "grade": "moderate",
            "boundary": "Live web URIs sampled from the DMOZ directory in 2014, read from the Allow header. It does not describe APIs that publish an OpenAPI description. In 6,619 OpenAPI descriptions, the full CRUD method set (GET, PUT, POST, DELETE) was the most common method combination (Serbout et al., 2021).",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Support for Various HTTP Methods on the Web",
                    "url": "https://consensus.app/papers/details/w:1a8ba00b-7636-49e7-a080-40518ed26965/?utm_source=claude_desktop",
                    "authors": "Sawood Alam",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of networks edited a preset Cache-Control?": [
        {
            "area": "api_design",
            "claimId": "api_design-53",
            "claim": "The cache headers that a server sets do not always reach the client unchanged: 25 percent of measured networks modified HTTP headers, and 5 percent edited a preset Cache-Control header",
            "grade": "moderate",
            "boundary": "One measurement of HTTP header manipulation across networks, published in 2017. It measures networks that modify headers, not servers. It does not measure how often API clients are affected.",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Exploring HTTP Header Manipulation In-The-Wild",
                    "url": "https://consensus.app/papers/details/w:9c13932e-8971-49ae-b378-0127e5b8af6f/?utm_source=claude_desktop",
                    "authors": "Gareth Tyson",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of networks modified HTTP headers?": [
        {
            "area": "api_design",
            "claimId": "api_design-53",
            "claim": "The cache headers that a server sets do not always reach the client unchanged: 25 percent of measured networks modified HTTP headers, and 5 percent edited a preset Cache-Control header",
            "grade": "moderate",
            "boundary": "One measurement of HTTP header manipulation across networks, published in 2017. It measures networks that modify headers, not servers. It does not measure how often API clients are affected.",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Exploring HTTP Header Manipulation In-The-Wild",
                    "url": "https://consensus.app/papers/details/w:9c13932e-8971-49ae-b378-0127e5b8af6f/?utm_source=claude_desktop",
                    "authors": "Gareth Tyson",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of OpenAPI parameters declare a checkable constraint?": [
        {
            "area": "api_design",
            "claimId": "api_design-75",
            "claim": "Most published OpenAPI descriptions leave parameter constraints out of the machine-readable schema: of 721,320 parameters in 2,501 documents, 15.2 percent declared any machine-checkable constraint and 7.5 percent an enumeration, while 40.1 percent of documents stated at least one constraint only in prose.",
            "grade": "moderate",
            "boundary": "2,501 independently published OpenAPI documents. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of published parameters declare checkable constraints?": [
        {
            "area": "api_design",
            "claimId": "api_design-75",
            "claim": "Most published OpenAPI descriptions leave parameter constraints out of the machine-readable schema: of 721,320 parameters in 2,501 documents, 15.2 percent declared any machine-checkable constraint and 7.5 percent an enumeration, while 40.1 percent of documents stated at least one constraint only in prose.",
            "grade": "moderate",
            "boundary": "2,501 independently published OpenAPI documents. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-88",
            "claim": "An OpenAPI description that validates is complete enough for automated and agent clients.",
            "grade": "folklore",
            "boundary": "The assumption is described and contradicted in the Hermes case, where stable, widely used APIs failed agent tasks and every operation had deficiencies. SilentProbe contradicts it at scale, with constraints in prose that the schema does not encode",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Making OpenAPI Documentation Agent-Ready: Detecting Documentation and REST Smells with a Multi-Agent LLM System",
                    "url": "https://consensus.app/papers/details/w:5af36dd3-c79c-496b-9726-ea8c8412adb9/?utm_source=claude_desktop",
                    "authors": "Rayfran Rocha Lima et al.",
                    "year": 2026
                },
                {
                    "n": 94,
                    "title": "SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools",
                    "url": "https://consensus.app/papers/details/w:78fb08c0-76e1-4c37-b119-46a055aff516/?utm_source=claude_desktop",
                    "authors": "Zongrong Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the 82 rules did experts rate high?": [
        {
            "area": "api_design",
            "claimId": "api_design-05",
            "claim": "Industry API experts rate the design rules for Richardson level 2 as critical and the rules for level 3 as less important: of 82 rules, they rated 28 high, 17 medium and 37 low in importance",
            "grade": "moderate",
            "boundary": "A Delphi study with eight web API experts from industry who rated a catalog of 82 rules. It measures perceived importance, not a measured effect on quality.",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of those schemas limited query cost?": [
        {
            "area": "api_design",
            "claimId": "api_design-17",
            "claim": "A majority of GraphQL APIs are open to denial of service through complex queries, because their schemas do not limit query cost",
            "grade": "moderate",
            "boundary": "16 commercial GraphQL schemas and 8,399 schemas mined from GitHub, analyzed in 2019. Open to denial of service means that the schema permits queries with very large responses. The study did not attack live services.",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "An Empirical Study of GraphQL Schemas",
                    "url": "https://consensus.app/papers/details/w:3a2178bf-a612-4eb3-80cc-d1fe480217ba/?utm_source=claude_desktop",
                    "authors": "Erik Wittern et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What share of top websites used HTTP compression?": [
        {
            "area": "api_design",
            "claimId": "api_design-99",
            "claim": "HTTP compression is near universal and saves much of the traffic: over 95 percent of top websites used it, saving about 75 percent of page traffic, and gzip cut JSON and XML payloads by 60 to 80 percent.",
            "grade": "moderate",
            "boundary": "The top 500 websites in 2014, and mobile apps on iOS and Android in 2025.",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Automatic and dynamic configuration of data compression for web servers",
                    "url": "https://consensus.app/papers/details/w:401d12e4-7f85-4050-ae0f-abb55cf7e4d8/?utm_source=claude_desktop",
                    "authors": "Eyal Zohar and Yuval Cassuto",
                    "year": 2014
                },
                {
                    "n": 125,
                    "title": "EVALUATING THE PERFORMANCE OF GZIP ALGORITHMS FOR HTTP TRAFFIC COMPRESSION IN MOBILE APPLICATIONS: A COMPARATIVE STUDY ON IOS AND ANDROID",
                    "url": "https://consensus.app/papers/details/w:704b123c-eb07-4fa2-8ecf-fd8d21164508/?utm_source=claude_desktop",
                    "authors": "Асоян А. А.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of types served 75 percent of clients?": [
        {
            "area": "api_design",
            "claimId": "api_design-146",
            "claim": "With enough clients, almost every public element of a published API gets used by someone: in the 94 most popular Maven libraries, for more than half of them fewer than 2 percent of types had no client, while 12 percent of types served 75 percent of clients.",
            "grade": "moderate",
            "boundary": "Java library APIs on Maven Central, 829,410 client artifacts and 2.2 million dependencies. Not HTTP APIs. Type use, not behavior.",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "API beauty is in the eye of the clients: 2.2 million Maven dependencies reveal the spectrum of client, API usages",
                    "url": "https://consensus.app/papers/details/w:f1a99ad9-cf65-4df1-926d-c9531843176d/?utm_source=claude_desktop",
                    "authors": "Nicolas Harrand et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of unchanged HTML lacked any directive?": [
        {
            "area": "api_design",
            "claimId": "api_design-52",
            "claim": "Missing or inaccurate cache directives leave reusable responses uncached: over 33 percent of unchanged HTML resources carried no Last-Modified time or other directive, 15 to 40 percent of web objects could not be cached, and proper server configuration could make more than 30 percent of uncachable objects cachable",
            "grade": "strong",
            "boundary": "Studies of web resources and web objects from 1999 to 2015, mostly page resources such as HTML. Web pages, not API responses. The 30 percent gain is an estimate, not a measured change.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Towards a better understanding of Web resources and server responses for improved caching",
                    "url": "https://consensus.app/papers/details/w:4aa8def7-cfb0-4491-ab96-04c0068096c7/?utm_source=claude_desktop",
                    "authors": "Craig E. Wills and Mikhail Mikhailov",
                    "year": 1999
                },
                {
                    "n": 54,
                    "title": "Examining the Cacheability of User-Requested Web Resources",
                    "url": "https://consensus.app/papers/details/w:33c08536-4bdd-4536-a054-da10330bcd90/?utm_source=claude_desktop",
                    "authors": "Craig Wills and Mikhail Mikhailov",
                    "year": 1999
                },
                {
                    "n": 55,
                    "title": "Web Caching Performance: How Much Is Lost Unwarily?",
                    "url": "https://consensus.app/papers/details/w:ed5674ec-ead5-447e-a233-39f60c1b7e03/?utm_source=claude_desktop",
                    "authors": "Junli Yuan and Chi‐Hung Chi",
                    "year": 2003
                },
                {
                    "n": 56,
                    "title": "Cachability of Web Objects",
                    "url": "https://consensus.app/papers/details/w:f621bd00-2736-48ce-94c9-6b164b918532/?utm_source=claude_desktop",
                    "authors": "Xiaohui Zhang",
                    "year": 2000
                },
                {
                    "n": 57,
                    "title": "Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing",
                    "url": "https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop",
                    "authors": "Xuanzhe Liu",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of version changes broke clients?": [
        {
            "area": "api_design",
            "claimId": "api_design-161",
            "claim": "A large share of the changes between web API versions break clients, and not all of them can be migrated automatically: in 13 version increments with 3,896 changes, 1,132 were breaking and 424 of those needed manual migration guidance from the service developers.",
            "grade": "moderate",
            "boundary": "13 version increments of web services described in OpenAPI or built with the Apodini framework, with generated Swift client libraries.",
            "role": "key",
            "sources": [
                {
                    "n": 199,
                    "title": "Reducing the Impact of Breaking Changes to Web Service Clients During Web API Evolution",
                    "url": "https://consensus.app/papers/details/w:3af3572d-99d8-4e95-9c0b-7b3505ff4752/?utm_source=claude_desktop",
                    "authors": "Paul Schmiedmayer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of web API version changes broke clients?": [
        {
            "area": "api_design",
            "claimId": "api_design-161",
            "claim": "A large share of the changes between web API versions break clients, and not all of them can be migrated automatically: in 13 version increments with 3,896 changes, 1,132 were breaking and 424 of those needed manual migration guidance from the service developers.",
            "grade": "moderate",
            "boundary": "13 version increments of web services described in OpenAPI or built with the Apodini framework, with generated Swift client libraries.",
            "role": "key",
            "sources": [
                {
                    "n": 199,
                    "title": "Reducing the Impact of Breaking Changes to Web Service Clients During Web API Evolution",
                    "url": "https://consensus.app/papers/details/w:3af3572d-99d8-4e95-9c0b-7b3505ff4752/?utm_source=claude_desktop",
                    "authors": "Paul Schmiedmayer et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share preferred the rule-aligned designs?": [
        {
            "area": "api_design",
            "claimId": "api_design-72",
            "claim": "Published design rules plus an API linter improved API design work: in a controlled experiment with 34 developers, requirement fulfillment was about 10 percent higher than with no protocol, and 73 percent of 33 surveyed API consumers preferred the rule-aligned designs.",
            "grade": "moderate",
            "boundary": "One controlled experiment (n=34) and one consumer survey (n=33) on the API Improvement Proposals and linter of one large provider.",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "AI-Enhanced API Design: A New Paradigm in Usability and Efficiency",
                    "url": "https://consensus.app/papers/details/w:c9c3e789-e663-49c5-99eb-3e8a3794588f/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What sped up their relevance judgments on reference topics?": [
        {
            "area": "api_design",
            "claimId": "api_design-81",
            "claim": "In API reference topics, the information content changed how fast developers judged a topic's relevance, while visual design changed only how credible and professional the topic looked, not the time to judge relevance.",
            "grade": "moderate",
            "boundary": "698 information-seeking tasks by 201 developers in 30 countries, in a remote experiment. A doctoral thesis.",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "The Effect of Visual Design and Information Content on Readers’ Assessments of API Reference Topics",
                    "url": "https://consensus.app/papers/details/w:5515f2ec-53c2-427c-bc31-460e772279cc/?utm_source=claude_desktop",
                    "authors": "Robert B. Watson",
                    "year": 2015
                }
            ]
        }
    ],
    "What stops a retried order from being created twice?": [
        {
            "area": "api_design",
            "claimId": "api_design-68",
            "claim": "Transactional idempotency keys prevent duplicate effects from retried requests: in fault-injection runs, naive order designs created one order per retried submission, while a design with idempotency keys showed no invariant violation at about 2.7 times the median latency",
            "grade": "moderate",
            "boundary": "One reference design on a single PostgreSQL database, in seven fault-injection experiments with ten runs each. Preprint. The zero violations belong to the whole design, which combines idempotency keys with other patterns, not to the keys alone.",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Order Systems That Do Not Lose Money: A Reference Design and Fault-Injection Evaluation of Consistency Patterns on a Single Relational Database",
                    "url": "https://consensus.app/papers/details/w:d420c783-b035-4194-b695-171b302b8ccc/?utm_source=claude_desktop",
                    "authors": "Nitesh Das",
                    "year": 2026
                }
            ]
        }
    ],
    "What throughput did socket.io reach versus plain WebSocket?": [
        {
            "area": "api_design",
            "claimId": "api_design-133",
            "claim": "A higher-level layer over WebSocket costs throughput and CPU: GraphQL Subscriptions delivered messages at about half the speed with 4.3 times the CPU, and socket.io reached about 60 percent of plain WebSocket throughput at 1,000 clients.",
            "grade": "moderate",
            "boundary": "Cloud testbed with up to 10,000 virtual users (Kondaurov) and Node.js and Go servers with up to 1,000 clients (Fernando). In broadcast tests under high load the library difference disappeared.",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Quantitative Assessment of Overhead in GraphQL Subscriptions Compared to WebSocket Protocol under Load",
                    "url": "https://consensus.app/papers/details/w:7fe6e646-f4f5-4a7e-88df-d6f4e3130bd8/?utm_source=claude_desktop",
                    "authors": "S. N. Kondaurov et al.",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Comparative Performance Benchmarking of WebSocket Libraries on Node.js and Golang",
                    "url": "https://consensus.app/papers/details/w:877ad2fb-5459-4a40-94c0-108d4d2ad827/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What was that 99 percent cut measured against?": [
        {
            "area": "api_design",
            "claimId": "api_design-56",
            "claim": "Moving clients from REST to GraphQL cuts response size: in seven migrated systems the JSON returned fell by 94 percent in fields and 99 percent in bytes (median), and field selection made responses up to 94 percent smaller",
            "grade": "moderate",
            "boundary": "Seven systems migrated from REST to GraphQL in one study, plus one NestJS benchmark. Response size only. It compares with standard REST endpoints, not with REST endpoints tuned for the client.",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Migrating to GraphQL: A Practical Assessment",
                    "url": "https://consensus.app/papers/details/w:acb147b0-1f79-4bbc-8e17-68268f3de055/?utm_source=claude_desktop",
                    "authors": "Gleison Brito",
                    "year": 2019
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-60",
            "claim": "GraphQL always sends less data over the network than REST",
            "grade": "folklore",
            "boundary": "Asserted in [71]. Contradicted by [70], where GraphQL consistently transferred more data than REST because nested queries returned full objects",
            "role": "distractor",
            "sources": []
        }
    ],
    "What was the largest latency cut measured?": [
        {
            "area": "api_design",
            "claimId": "api_design-97",
            "claim": "HTTP/3 gives a clear gain over HTTP/2 mainly on high-latency, lossy or low-bandwidth networks: on thousands of websites the benefit was sizable only in those conditions, and for REST API calls HTTP/3 cut latency by up to 31.2 percent only under severe degradation.",
            "grade": "strong",
            "boundary": "Thousands of HTTP/3 websites in 2020 and 2021, controlled REST API and MCP benchmarks in 2026, and two million mobile page visits in 2019.",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Measuring HTTP/3: Adoption and Performance",
                    "url": "https://consensus.app/papers/details/w:a5b3cada-9eee-4220-9d74-906570d13f28/?utm_source=claude_desktop",
                    "authors": "Martino Trevisan et al.",
                    "year": 2021
                },
                {
                    "n": 118,
                    "title": "A first look at HTTP/3 adoption and performance",
                    "url": "https://consensus.app/papers/details/w:e2892223-c657-4b82-a900-9d60f9a16023/?utm_source=claude_desktop",
                    "authors": "Gianluca Perna et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Performance Comparison of MCP Streamable HTTP over HTTP/2 and HTTP/3",
                    "url": "https://consensus.app/papers/details/w:c7d00815-5f5d-4fc7-9636-005d0dc6627e/?utm_source=claude_desktop",
                    "authors": "Su Kim et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What was the largest saving from that choice?": [
        {
            "area": "api_design",
            "claimId": "api_design-132",
            "claim": "Neither push nor pull notification is the more energy-efficient choice in every case: picking by payload size and interval saved up to 19 percent energy.",
            "grade": "moderate",
            "boundary": "Smartphone notification experiments from one group (Burgstahler, two studies) and Android browser tests (Ayala).",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Push vs. Pull: An Energy Perspective (Short Paper)",
                    "url": "https://consensus.app/papers/details/w:041f940f-4fdb-4f9e-937f-cc46478a44fb/?utm_source=claude_desktop",
                    "authors": "Daniel Burgstahler et al.",
                    "year": 2013
                },
                {
                    "n": 176,
                    "title": "Switching Push and Pull: An Energy Efficient Notification Approach",
                    "url": "https://consensus.app/papers/details/w:32e81ad5-302c-4944-ad6f-c601dae8863d/?utm_source=claude_desktop",
                    "authors": "Daniel Burgstahler et al.",
                    "year": 2014
                },
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What was the linter's lowest recall for one rule?": [
        {
            "area": "api_design",
            "claimId": "api_design-80",
            "claim": "A static linter for REST design rules in OpenAPI descriptions catches most but not all violations: against 111 expert-built violations it reached 91 percent precision and 68 percent recall, with recall from 46 to 100 percent per rule.",
            "grade": "moderate",
            "boundary": "One research prototype with 14 rules, evaluated on violations that seven API experts constructed.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "What was the median GraphQL time per query?": [
        {
            "area": "api_design",
            "claimId": "api_design-11",
            "claim": "In a controlled experiment, developers needed less time to implement queries in GraphQL than in REST (6 against 9 minutes, median), and the gap grew for REST endpoints with many parameters",
            "grade": "moderate",
            "boundary": "22 students (10 undergraduate, 12 graduate) who wrote eight queries against one web service. The gain held for the graduate students and for participants who knew REST but not GraphQL. No professional developers were tested.",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "REST vs GraphQL: A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:5f069c01-bd32-4e5c-b74f-877775fad0e2/?utm_source=claude_desktop",
                    "authors": "Gleison Brito and Marco Túlio Valente",
                    "year": 2020
                }
            ]
        }
    ],
    "What was the median path count across published specs?": [
        {
            "area": "api_design",
            "claimId": "api_design-83",
            "claim": "Most published OpenAPI descriptions describe small APIs: across four sources with 1,275,568 valid specifications, the median path count was 3 to 8, with a long tail up to 2,882 paths.",
            "grade": "moderate",
            "boundary": "Specifications mined from GitHub, SwaggerHub, BigQuery and APIs.guru. Many are student projects or templates.",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "APIstic: A Large Collection of OpenAPI Metrics",
                    "url": "https://consensus.app/papers/details/w:b3a05330-cb6f-4b6c-ad7d-8fbe5a3ffc54/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What were those cost analyses evaluated against?": [
        {
            "area": "api_design",
            "claimId": "api_design-58",
            "claim": "A GraphQL response can be much larger than its query suggests, and static query cost analyses that ignore common GraphQL conventions both over-estimate and under-estimate the cost",
            "grade": "moderate",
            "boundary": "A formal analysis of GraphQL with experiments on its implementations, and one cost analysis tested on two commercial GraphQL APIs. The cost result compares static analyses with each other, not with a real attack.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Semantics and Complexity of GraphQL",
                    "url": "https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop",
                    "authors": "Olaf Hartig and Jorge Eduardo Pérez Pérez",
                    "year": 2018
                },
                {
                    "n": 67,
                    "title": "A principled approach to GraphQL query cost analysis",
                    "url": "https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop",
                    "authors": "Alan Cha",
                    "year": 2020
                }
            ]
        }
    ],
    "When did HTTP/3 cut REST latency by 31.2%?": [
        {
            "area": "api_design",
            "claimId": "api_design-97",
            "claim": "HTTP/3 gives a clear gain over HTTP/2 mainly on high-latency, lossy or low-bandwidth networks: on thousands of websites the benefit was sizable only in those conditions, and for REST API calls HTTP/3 cut latency by up to 31.2 percent only under severe degradation.",
            "grade": "strong",
            "boundary": "Thousands of HTTP/3 websites in 2020 and 2021, controlled REST API and MCP benchmarks in 2026, and two million mobile page visits in 2019.",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Measuring HTTP/3: Adoption and Performance",
                    "url": "https://consensus.app/papers/details/w:a5b3cada-9eee-4220-9d74-906570d13f28/?utm_source=claude_desktop",
                    "authors": "Martino Trevisan et al.",
                    "year": 2021
                },
                {
                    "n": 118,
                    "title": "A first look at HTTP/3 adoption and performance",
                    "url": "https://consensus.app/papers/details/w:e2892223-c657-4b82-a900-9d60f9a16023/?utm_source=claude_desktop",
                    "authors": "Gianluca Perna et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Performance Comparison of MCP Streamable HTTP over HTTP/2 and HTTP/3",
                    "url": "https://consensus.app/papers/details/w:c7d00815-5f5d-4fc7-9636-005d0dc6627e/?utm_source=claude_desktop",
                    "authors": "Su Kim et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-112",
            "claim": "HTTP/3 is always faster than HTTP/2.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 142,
                    "title": "Last-mile queueing and HTTP/3 performance: A large-scale empirical evaluation on real access networks",
                    "url": "https://consensus.app/papers/details/w:57ea8336-32ee-49cd-9a9c-91413412b938/?utm_source=claude_desktop",
                    "authors": "Astrit Krasniqi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did push deliver updates compared with polling?": [
        {
            "area": "api_design",
            "claimId": "api_design-125",
            "claim": "Polling latency is bounded by the polling interval: median update latency tracked a 100 ms poll interval and rose with longer intervals, while push delivered updates sooner.",
            "grade": "moderate",
            "boundary": "A preprint benchmark of database sync with up to 50 writers (Dhanda) and the open data benchmark (Van de Vyvere).",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Benchmarking Real-Time Database Synchronisation Architectures: REST Polling, WebSocket Push, and CockroachDB CDC",
                    "url": "https://consensus.app/papers/details/w:cdd0f148-ae30-40af-85bb-b29173a8b315/?utm_source=claude_desktop",
                    "authors": "Kunal Dhanda",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "When does HTTP/3 give REST calls a clear gain?": [
        {
            "area": "api_design",
            "claimId": "api_design-97",
            "claim": "HTTP/3 gives a clear gain over HTTP/2 mainly on high-latency, lossy or low-bandwidth networks: on thousands of websites the benefit was sizable only in those conditions, and for REST API calls HTTP/3 cut latency by up to 31.2 percent only under severe degradation.",
            "grade": "strong",
            "boundary": "Thousands of HTTP/3 websites in 2020 and 2021, controlled REST API and MCP benchmarks in 2026, and two million mobile page visits in 2019.",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Measuring HTTP/3: Adoption and Performance",
                    "url": "https://consensus.app/papers/details/w:a5b3cada-9eee-4220-9d74-906570d13f28/?utm_source=claude_desktop",
                    "authors": "Martino Trevisan et al.",
                    "year": 2021
                },
                {
                    "n": 118,
                    "title": "A first look at HTTP/3 adoption and performance",
                    "url": "https://consensus.app/papers/details/w:e2892223-c657-4b82-a900-9d60f9a16023/?utm_source=claude_desktop",
                    "authors": "Gianluca Perna et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Performance Comparison of MCP Streamable HTTP over HTTP/2 and HTTP/3",
                    "url": "https://consensus.app/papers/details/w:c7d00815-5f5d-4fc7-9636-005d0dc6627e/?utm_source=claude_desktop",
                    "authors": "Su Kim et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-112",
            "claim": "HTTP/3 is always faster than HTTP/2.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 142,
                    "title": "Last-mile queueing and HTTP/3 performance: A large-scale empirical evaluation on real access networks",
                    "url": "https://consensus.app/papers/details/w:57ea8336-32ee-49cd-9a9c-91413412b938/?utm_source=claude_desktop",
                    "authors": "Astrit Krasniqi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did HTTP/3 give a clear gain?": [
        {
            "area": "api_design",
            "claimId": "api_design-97",
            "claim": "HTTP/3 gives a clear gain over HTTP/2 mainly on high-latency, lossy or low-bandwidth networks: on thousands of websites the benefit was sizable only in those conditions, and for REST API calls HTTP/3 cut latency by up to 31.2 percent only under severe degradation.",
            "grade": "strong",
            "boundary": "Thousands of HTTP/3 websites in 2020 and 2021, controlled REST API and MCP benchmarks in 2026, and two million mobile page visits in 2019.",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Measuring HTTP/3: Adoption and Performance",
                    "url": "https://consensus.app/papers/details/w:a5b3cada-9eee-4220-9d74-906570d13f28/?utm_source=claude_desktop",
                    "authors": "Martino Trevisan et al.",
                    "year": 2021
                },
                {
                    "n": 118,
                    "title": "A first look at HTTP/3 adoption and performance",
                    "url": "https://consensus.app/papers/details/w:e2892223-c657-4b82-a900-9d60f9a16023/?utm_source=claude_desktop",
                    "authors": "Gianluca Perna et al.",
                    "year": 2022
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Performance Comparison of MCP Streamable HTTP over HTTP/2 and HTTP/3",
                    "url": "https://consensus.app/papers/details/w:c7d00815-5f5d-4fc7-9636-005d0dc6627e/?utm_source=claude_desktop",
                    "authors": "Su Kim et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-112",
            "claim": "HTTP/3 is always faster than HTTP/2.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "QUIC is not Quick Enough over Fast Internet",
                    "url": "https://consensus.app/papers/details/w:1047f993-140d-4d2c-8433-c202aa618485/?utm_source=claude_desktop",
                    "authors": "Xumiao Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "HTTP/3 vs HTTP/2: A Comparative Analysis of Latency and Throughput in RESTful API Transactions Under Varying Concurrency, Payload, and Degraded Network Conditions",
                    "url": "https://consensus.app/papers/details/w:6f00d558-3bf8-41cf-abc1-9682a6068dfb/?utm_source=claude_desktop",
                    "authors": "Vidya Az Zahra and Rizka Ardiansyah",
                    "year": 2026
                },
                {
                    "n": 142,
                    "title": "Last-mile queueing and HTTP/3 performance: A large-scale empirical evaluation on real access networks",
                    "url": "https://consensus.app/papers/details/w:57ea8336-32ee-49cd-9a9c-91413412b938/?utm_source=claude_desktop",
                    "authors": "Astrit Krasniqi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did POST-only APIs rank among method sets?": [
        {
            "area": "api_design",
            "claimId": "api_design-107",
            "claim": "In OpenAPI descriptions, the most common method set is full CRUD (GET, PUT, POST, DELETE), followed by read-only GET APIs and then GET-and-POST-only APIs, with POST-only RPC APIs a smaller group.",
            "grade": "moderate",
            "boundary": "6,619 OpenAPI descriptions mined from open source repositories, 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "From OpenAPI Fragments to API Pattern Primitives and Design Smells",
                    "url": "https://consensus.app/papers/details/w:43b7a6ce-c3d0-4904-93b0-c02baec08f63/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Where did removing redundant headers save most?": [
        {
            "area": "api_design",
            "claimId": "api_design-102",
            "claim": "Repeated HTTP/1.1 headers weigh on requests much more than on responses: removing redundant headers cut requests to 55 to 60 percent of their size but saved only 1 to 5 percent on replies.",
            "grade": "moderate",
            "boundary": "One departmental web server log with HTTP/1.1, before HTTP/2 header compression.",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Analysis of the effects of removing redundant header information in persistent HTTP connections",
                    "url": "https://consensus.app/papers/details/w:576a6ac7-d1df-4581-a4bc-e2b74fa0a1ba/?utm_source=claude_desktop",
                    "authors": "Timothy Bower et al."
                },
                {
                    "n": 130,
                    "title": "Exploring HTTP/2 Header Compression",
                    "url": "https://consensus.app/papers/details/w:0ceb6291-119c-41e3-a930-9af158aa0299/?utm_source=claude_desktop",
                    "authors": "Kazuhiko Yamamoto et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where did studies place the main cause?": [
        {
            "area": "api_design",
            "claimId": "api_design-95",
            "claim": "Where HTTP/2 underperforms, the cause is mainly the implementation and not the protocol: browsers prioritize HTTP/2 streams in widely different ways, and naive schemes gave over 25 percent slower median visual load times.",
            "grade": "moderate",
            "boundary": "Browser and server implementations from 2017 and 2018, tested on emulated networks with 40 realistic web pages.",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "HTTP/2 Prioritization and its Impact on Web Performance",
                    "url": "https://consensus.app/papers/details/w:23043392-55ca-46ab-aee7-9d79968d5591/?utm_source=claude_desktop",
                    "authors": "Maarten Wijnants et al.",
                    "year": 2018
                },
                {
                    "n": 113,
                    "title": "Concatenation, Embedding and Sharding: Do HTTP/1 Performance Best Practices Make Sense in HTTP/2?",
                    "url": "https://consensus.app/papers/details/w:a2decbfe-8daf-4c5a-b028-abbeaedd10d9/?utm_source=claude_desktop",
                    "authors": "Robin Marx et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where did that 2008 study place the cause?": [
        {
            "area": "api_design",
            "claimId": "api_design-50",
            "claim": "Websites that break HTTP do so because of their configuration, not because their servers cannot implement HTTP correctly",
            "grade": "moderate",
            "boundary": "Popular websites measured in 2008. Later work found that the server and proxy software itself breaks the rules: popular web servers violated core HTTP rules in default configurations (Rautenstrauch and Stock, 2024), and none of 12 popular and 3 cloud HTTP/2 proxies was fully compliant (Attia et al., 2025). The row holds for the 2008 sites and not for current server software.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Non-compliant and Proud: A Case Study of HTTP Compliance",
                    "url": "https://consensus.app/papers/details/w:c8dd1e41-2693-4f81-95a7-af2a908cb951/?utm_source=claude_desktop",
                    "authors": "Paul Adamczyk",
                    "year": 2008
                }
            ]
        }
    ],
    "Where did that scheduler lose to DataLoader?": [
        {
            "area": "api_design",
            "claimId": "api_design-59",
            "claim": "How a GraphQL server resolves nested fields, the N+1 problem, has a significant effect on its performance, and tools that solve it differ in how much they help",
            "grade": "moderate",
            "boundary": "Benchmarks and student theses on one server. Which strategy wins depends on query shape: a dependency-aware scheduler beat DataLoader batching on high fan-out queries and lost on deep linear chains (Reuterswärd 2026, Dependency-Aware Execution Scheduling in GraphQL Servers, https://consensus.app/papers/details/w:e778d196-ffbe-4128-9e1b-9abe23a66e4d/?utm_source=claude_desktop). In a federated gateway the same strategies helped some workloads and hurt others (Queirós 2023, Explorar performance com Apollo Federation, https://consensus.app/papers/details/w:6955d2bb-55e8-433e-a57b-cfeb7930a533/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Evaluating execution strategies of GraphQL queries",
                    "url": "https://consensus.app/papers/details/w:2f55bb94-f7b3-46a8-a5ec-862754dae5b9/?utm_source=claude_desktop",
                    "authors": "Piotr Roksela",
                    "year": 2020
                },
                {
                    "n": 69,
                    "title": "Prestanda i ett GraphQL-API : Ett experiment med databaser och verktyg för hantering av N+1-problemet",
                    "url": "https://consensus.app/papers/details/w:8b629604-6aba-4f28-b92f-d7fa7c0d35a9/?utm_source=claude_desktop",
                    "authors": "Martin Fooladi and Pontus Åkerberg",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did the GraphQL time saving grow most?": [
        {
            "area": "api_design",
            "claimId": "api_design-11",
            "claim": "In a controlled experiment, developers needed less time to implement queries in GraphQL than in REST (6 against 9 minutes, median), and the gap grew for REST endpoints with many parameters",
            "grade": "moderate",
            "boundary": "22 students (10 undergraduate, 12 graduate) who wrote eight queries against one web service. The gain held for the graduate students and for participants who knew REST but not GraphQL. No professional developers were tested.",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "REST vs GraphQL: A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:5f069c01-bd32-4e5c-b74f-877775fad0e2/?utm_source=claude_desktop",
                    "authors": "Gleison Brito and Marco Túlio Valente",
                    "year": 2020
                }
            ]
        }
    ],
    "Where do the few declared rate limits live?": [
        {
            "area": "api_design",
            "claimId": "api_design-67",
            "claim": "Rate limits are rarely machine readable in an API description: OpenAPI has no construct for them, only 316 of 168,402 OpenAPI descriptions declared limit information through response headers, and API limitations are neither structured nor standardized",
            "grade": "moderate",
            "boundary": "168,402 OpenAPI descriptions and 268 commercial APIs in the Pricing4APIs dataset. Public descriptions only. Limits that the prose documentation states are not machine readable and are not counted.",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "API Rate Limit Adoption -- A pattern collection",
                    "url": "https://consensus.app/papers/details/w:4e49c2e0-ea2f-47d2-8c99-6067fd8e5da8/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2023
                },
                {
                    "n": 80,
                    "title": "Pricing4APIs: A rigorous model for RESTful API pricings",
                    "url": "https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop",
                    "authors": "Rafael Fresno–Aranda",
                    "year": 2024
                }
            ]
        }
    ],
    "Where does the RESTfulness and naming finding clearly hold?": [
        {
            "area": "api_design",
            "claimId": "api_design-36",
            "claim": "How RESTful an API is and how well it is named are largely unrelated: in Google APIs, most pairs of REST patterns and linguistic patterns showed no or a negligible relationship",
            "grade": "moderate",
            "boundary": "Holds for Google APIs only. A thesis on 326 endpoints of ten public APIs (Studying the Relation between Linguistic and Design Quality in RESTful APIs, Larsson et al., 2020) found a significant overall relation with eight weak and two moderate pairwise relations, but its linguistic detector proved inaccurate, so it neither confirms nor refutes the row outside Google.",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Are Developers Equally Concerned About Making Their APIs RESTful and the Linguistic Quality? A Study on Google APIs",
                    "url": "https://consensus.app/papers/details/w:05a5fcc0-3380-4386-8381-b8e248b004dc/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2021
                },
                {
                    "n": 44,
                    "title": "Are APIs with Poor Design Subject to Poor Lexicon? : A Google Perspective",
                    "url": "https://consensus.app/papers/details/w:87d040a6-217a-41cf-8ce5-fbbb436c88f1/?utm_source=claude_desktop",
                    "authors": "Ahmad Sadia and Osama Zarraa",
                    "year": 2020
                }
            ]
        }
    ],
    "Where was the learned cost estimator tested?": [
        {
            "area": "api_design",
            "claimId": "api_design-116",
            "claim": "Static GraphQL cost analysis predicts real load worst for nested queries, and a learned estimator predicted query cost far more accurately than worst-case static analysis.",
            "grade": "moderate",
            "boundary": "Query-response data from public commercial APIs (Mavroudeas) and a Node.js testbed with several static tools (Schwertfeger thesis).",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Learning GraphQL Query Cost",
                    "url": "https://consensus.app/papers/details/w:ac6a4a2d-8768-46e9-83bc-5b5360a8f2e2/?utm_source=claude_desktop",
                    "authors": "Georgios Mavroudeas et al.",
                    "year": 2021
                },
                {
                    "n": 144,
                    "title": "En empirisk utvärdering av ett nytt adaptivt verktyg för statisk kostnadsanalys av frågor i GraphQL-API:er",
                    "url": "https://consensus.app/papers/details/w:51790f90-76f5-4f57-87de-80a8b37a8e63/?utm_source=claude_desktop",
                    "authors": "Alina Schwertfeger et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where were most regressions in one cloud API?": [
        {
            "area": "api_design",
            "claimId": "api_design-23",
            "claim": "A new version of a provider's REST API can break requests that worked before, in the service as well as in its specification: 17 versions of one cloud API held 14 regressions, 5 in the specifications and 9 in the services",
            "grade": "moderate",
            "boundary": "17 versions of the Azure networking APIs deployed between 2016 and 2019, tested with a stateful fuzzer. One provider and one API family. The count shows that regressions occur, not how often they occur elsewhere.",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Differential regression testing for REST APIs",
                    "url": "https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which API showed more antipatterns in a 12-API study?": [
        {
            "area": "api_design",
            "claimId": "api_design-82",
            "claim": "Widely used REST APIs differ sharply in design quality: detection of eight REST antipatterns and five patterns in 12 APIs found more antipatterns in Twitter and DropBox and more patterns in Facebook and BestBuy.",
            "grade": "moderate",
            "boundary": "12 public REST APIs, analyzed with a heuristic detector around 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Detection of REST Patterns and Antipatterns: A Heuristics-Based Approach",
                    "url": "https://consensus.app/papers/details/w:4677d786-9773-4048-b24a-26cf3ce656c8/?utm_source=claude_desktop",
                    "authors": "Francis Palma et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which API type had the poorest linguistic design?": [
        {
            "area": "api_design",
            "claimId": "api_design-34",
            "claim": "Private REST APIs have the poorest linguistic design: of 37 public, partner and private APIs with more than 2,500 endpoints, private APIs lacked linguistic design quality the most",
            "grade": "moderate",
            "boundary": "37 public, partner and private REST APIs with more than 2,500 endpoints, judged by an automated detector from one research group. Linguistic quality only, not usability.",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Investigating the Linguistic Design Quality of Public, Partner, and Private REST APIs",
                    "url": "https://consensus.app/papers/details/w:5102f8a3-21b3-44cb-be8b-3b4329d67f0b/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2022
                }
            ]
        }
    ],
    "Which approach can serve more clients at that delay?": [
        {
            "area": "api_design",
            "claimId": "api_design-124",
            "claim": "Whether server push or polling serves more clients depends on the delay clients accept: Server-Sent Events served more than twice as many clients as polling for immediate updates, but polling can serve more once a set delay is acceptable.",
            "grade": "moderate",
            "boundary": "An open data benchmark with up to 25,000 clients (Van de Vyvere) and a Node.js test with up to 1,000 clients (Effendi).",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which approach used less server CPU in benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-121",
            "claim": "At high message rates or many clients, WebSocket delivers lower latency and uses less server CPU and memory than HTTP polling.",
            "grade": "strong",
            "boundary": "Lab benchmarks with up to 1,000 clients. A CPU-saturated server reversed the order in one thesis, where long polling did best (Tangen 2015).",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Comparison of WebSocket and HTTP protocol performance",
                    "url": "https://consensus.app/papers/details/w:c0d470ed-4e18-4bc0-9a56-6fd1a8a3b180/?utm_source=claude_desktop",
                    "authors": "Wojciech Łasocha et al.",
                    "year": 2021
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                },
                {
                    "n": 156,
                    "title": "WEBSOCKETS VS. HTTP POLLING: IMPLICATIONS FOR HIGH-FREQUENCY DATA STREAMING APPLICATIONS",
                    "url": "https://consensus.app/papers/details/w:3b70f3ae-a214-423f-8e1b-a123a31ff506/?utm_source=claude_desktop",
                    "authors": "Ubon Asuquo Obonguko",
                    "year": 2025
                },
                {
                    "n": 157,
                    "title": "Real-Time Transmission of GNSS Data in Web Applications Using Socket.IO",
                    "url": "https://consensus.app/papers/details/w:93d77e70-3392-4727-b329-83fdf79a59da/?utm_source=claude_desktop",
                    "authors": "Basil Andy Lease et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which caveat limits the uncacheable JSON figure?": [
        {
            "area": "api_design",
            "claimId": "api_design-103",
            "claim": "Much API traffic is not cacheable: on a major CDN, JSON responses formed a growing majority of HTTP requests, and more than 55 percent of JSON traffic was uncacheable.",
            "grade": "moderate",
            "boundary": "One major CDN (Akamai) in 2019, where mobile apps made at least 52 percent of JSON traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Characterizing JSON Traffic Patterns on a CDN",
                    "url": "https://consensus.app/papers/details/w:dfb015cd-626c-4e24-927e-b34a4ab9b9a1/?utm_source=claude_desktop",
                    "authors": "Santiago Vargas et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which change did developers classify more slowly?": [
        {
            "area": "api_design",
            "claimId": "api_design-152",
            "claim": "Developers find a behavioral change harder and slower to classify against semantic versioning than a binary change, and redundant functionality in an API makes more endpoints and consumers break.",
            "grade": "moderate",
            "boundary": "One master's thesis with interviews and controlled experiments. The abstract does not give the number of participants.",
            "role": "key",
            "sources": [
                {
                    "n": 194,
                    "title": "An empirical investigation into problems caused by breaking changes in API evolution",
                    "url": "https://consensus.app/papers/details/w:444701c2-68b4-4aaf-b946-034991e376af/?utm_source=claude_desktop",
                    "authors": "Erik Dackebro",
                    "year": 2019
                }
            ]
        }
    ],
    "Which changes did nearly all teams treat as breaking?": [
        {
            "area": "api_design",
            "claimId": "api_design-158",
            "claim": "Microservice practitioners treat only structural changes as breaking: all 17 interviewees counted deletions and renames, but only 5 treated behavioral changes, such as a changed timezone, as breaking, and some made behavioral changes on purpose to avoid structural ones.",
            "grade": "moderate",
            "boundary": "17 practitioners in 11 companies with REST and event-driven microservice APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Microservice API Evolution in Practice: A Study on Strategies and Challenges",
                    "url": "https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which changes does the standard diff tool detect?": [
        {
            "area": "api_design",
            "claimId": "api_design-64",
            "claim": "A diff of two API specifications sees structural changes and misses behavioral ones: the standard OpenAPI diff tool detects no behavioral change, and in one cloud API, 9 of 14 regressions were in the service and not in its specification",
            "grade": "moderate",
            "boundary": "The OpenAPI diff tool evaluation and 17 versions of one cloud API. A 2026 study of 624 version pairs from six providers adds that syntactic diffs also flag changes as breaking that are not, so a diff errs in both directions.",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Managing API Evolution in Microservice Architecture",
                    "url": "https://consensus.app/papers/details/w:b9c6e234-869a-4c6e-8d96-0f0559b991a1/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher",
                    "year": 2024
                },
                {
                    "n": 26,
                    "title": "Differential regression testing for REST APIs",
                    "url": "https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which constraint do public APIs implement least?": [
        {
            "area": "api_design",
            "claimId": "api_design-04",
            "claim": "Hypermedia controls (HATEOAS, Richardson level 3) are the least implemented REST constraint, and the lack of an agreed hypermedia format is a reported reason",
            "grade": "moderate",
            "boundary": "Public web APIs judged from documentation, from published API lists and from one day of mobile traffic in Italy in 2016. It counts what APIs implement. The reason is an explanation that authors report, not a measured cause.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                },
                {
                    "n": 6,
                    "title": "Evaluating the RESTfulness of “APIs from the Rough”",
                    "url": "https://consensus.app/papers/details/w:db1ab8c8-2e78-4f60-88cc-64701ab2f6d7/?utm_source=claude_desktop",
                    "authors": "Arne Koschel et al.",
                    "year": 2019
                },
                {
                    "n": 7,
                    "title": "Navigational Support for Non HATEOAS-Compliant Web-Based APIs",
                    "url": "https://consensus.app/papers/details/w:aa84b7d8-ea9b-4973-bf5e-f85be17290b3/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Christian Decker",
                    "year": 2020
                }
            ]
        }
    ],
    "Which delivery gave lower latency at high rates?": [
        {
            "area": "api_design",
            "claimId": "api_design-121",
            "claim": "At high message rates or many clients, WebSocket delivers lower latency and uses less server CPU and memory than HTTP polling.",
            "grade": "strong",
            "boundary": "Lab benchmarks with up to 1,000 clients. A CPU-saturated server reversed the order in one thesis, where long polling did best (Tangen 2015).",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Comparison of WebSocket and HTTP protocol performance",
                    "url": "https://consensus.app/papers/details/w:c0d470ed-4e18-4bc0-9a56-6fd1a8a3b180/?utm_source=claude_desktop",
                    "authors": "Wojciech Łasocha et al.",
                    "year": 2021
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                },
                {
                    "n": 156,
                    "title": "WEBSOCKETS VS. HTTP POLLING: IMPLICATIONS FOR HIGH-FREQUENCY DATA STREAMING APPLICATIONS",
                    "url": "https://consensus.app/papers/details/w:3b70f3ae-a214-423f-8e1b-a123a31ff506/?utm_source=claude_desktop",
                    "authors": "Ubon Asuquo Obonguko",
                    "year": 2025
                },
                {
                    "n": 157,
                    "title": "Real-Time Transmission of GNSS Data in Web Applications Using Socket.IO",
                    "url": "https://consensus.app/papers/details/w:93d77e70-3392-4727-b329-83fdf79a59da/?utm_source=claude_desktop",
                    "authors": "Basil Andy Lease et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which design used fewer provider resources in studies?": [
        {
            "area": "api_design",
            "claimId": "api_design-127",
            "claim": "A provider that pushes events by webhook uses fewer resources and responds faster than one that clients poll, and the gap grows with traffic.",
            "grade": "moderate",
            "boundary": "A thesis test of CPU, memory and response time (Dunér), a callback case study (Sayyed) and a Telegram bot comparison where webhooks won above about 1,000 incoming requests (Kavats). Small studies. Webhook delivery failures belong to systems_integration.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Scalability of push and pull based event notification : A comparison between webhooks and polling",
                    "url": "https://consensus.app/papers/details/w:fe84271c-cf4b-415c-9913-c92bd462acf1/?utm_source=claude_desktop",
                    "authors": "Daniel Dunér et al.",
                    "year": 2020
                },
                {
                    "n": 163,
                    "title": "Optimizing Callback Service Architecture for High-Throughput Applications",
                    "url": "https://consensus.app/papers/details/w:965bea3a-f788-40cc-ae63-f4157ffe245e/?utm_source=claude_desktop",
                    "authors": "Zahir Sayyed",
                    "year": 2025
                },
                {
                    "n": 164,
                    "title": "ANALYSIS OF CONNECTION METHODS OF TELEGRAM ROBOTS WITH SERVER PART",
                    "url": "https://consensus.app/papers/details/w:d332fa56-545a-4bc2-878c-2eee5d7dc9b6/?utm_source=claude_desktop",
                    "authors": "Elena Aleksandrovna Kavats et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which error codes led in 2015 mobile REST traffic?": [
        {
            "area": "api_design",
            "claimId": "api_design-90",
            "claim": "Real REST API traffic now uses a rich set of HTTP status codes: in one day of 2015 mobile traffic, responses were mostly 2xx and 3xx with errors mainly 404 and 403, against a 2005 dataset with only 5 codes where 200 made up 88 percent.",
            "grade": "moderate",
            "boundary": "78 GB of HTTP traffic from one Italian mobile provider over one day in October 2015. The 2005 figure is a secondary report inside the same paper.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which errors does a syntactic spec diff make?": [
        {
            "area": "api_design",
            "claimId": "api_design-64",
            "claim": "A diff of two API specifications sees structural changes and misses behavioral ones: the standard OpenAPI diff tool detects no behavioral change, and in one cloud API, 9 of 14 regressions were in the service and not in its specification",
            "grade": "moderate",
            "boundary": "The OpenAPI diff tool evaluation and 17 versions of one cloud API. A 2026 study of 624 version pairs from six providers adds that syntactic diffs also flag changes as breaking that are not, so a diff errs in both directions.",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Managing API Evolution in Microservice Architecture",
                    "url": "https://consensus.app/papers/details/w:b9c6e234-869a-4c6e-8d96-0f0559b991a1/?utm_source=claude_desktop",
                    "authors": "Alexander Lercher",
                    "year": 2024
                },
                {
                    "n": 26,
                    "title": "Differential regression testing for REST APIs",
                    "url": "https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which factor did API users rate most influential?": [
        {
            "area": "api_design",
            "claimId": "api_design-71",
            "claim": "Web API consumers and developers rate documentation as the factor with the most influence on usability and the number of consecutive parameters of the same type as the least, and experts do not rate the factors significantly differently from non-experts.",
            "grade": "moderate",
            "boundary": "An exploratory survey of web API consumers and developers. It measures perception, not usability.",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "An empirical study on web API usability: The consumer-developer perspective",
                    "url": "https://consensus.app/papers/details/w:3f7b3afe-deaa-42cf-a109-437170a7ab95/?utm_source=claude_desktop",
                    "authors": "Ariel Machini et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which factor did REST experts rank first for usability?": [
        {
            "area": "api_design",
            "claimId": "api_design-02",
            "claim": "REST API practitioners name adherence to conventions as the most important factor in API usability, but they resist strict guidelines and follow some guidelines while they reject others",
            "grade": "moderate",
            "boundary": "Interviews with 16 REST API experts from industry. It reports what practitioners say, not a measured effect of conventions.",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Developer Perspectives on REST API Usability: A Study of REST API Guidelines",
                    "url": "https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop",
                    "authors": "Sven Matthias Peldszus et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "A Qualitative Study of REST API Design and Specification Practices",
                    "url": "https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop",
                    "authors": "Michael J. Coblenz et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which group did the implementation-time study test?": [
        {
            "area": "api_design",
            "claimId": "api_design-11",
            "claim": "In a controlled experiment, developers needed less time to implement queries in GraphQL than in REST (6 against 9 minutes, median), and the gap grew for REST endpoints with many parameters",
            "grade": "moderate",
            "boundary": "22 students (10 undergraduate, 12 graduate) who wrote eight queries against one web service. The gain held for the graduate students and for participants who knew REST but not GraphQL. No professional developers were tested.",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "REST vs GraphQL: A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:5f069c01-bd32-4e5c-b74f-877775fad0e2/?utm_source=claude_desktop",
                    "authors": "Gleison Brito and Marco Túlio Valente",
                    "year": 2020
                }
            ]
        }
    ],
    "Which interface gave better latency at light load?": [
        {
            "area": "api_design",
            "claimId": "api_design-129",
            "claim": "An asynchronous queue-based interface stays stable under load where synchronous request-response degrades, but request-response gives better latency at light load.",
            "grade": "moderate",
            "boundary": "Lab load tests of microservice prototypes. The comparison is at one service boundary, not whole-system architecture, which system_design owns.",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Impact of Inter Process Communication in Microservice Architectures.",
                    "url": "https://consensus.app/papers/details/w:dd07ff96-f7c2-4ae1-a417-9fa17f943183/?utm_source=claude_desktop",
                    "authors": "Benyamin Shafabakhsh et al.",
                    "year": 2020
                },
                {
                    "n": 168,
                    "title": "Evaluation of Microservice Communication While Decomposing Monoliths",
                    "url": "https://consensus.app/papers/details/w:f0bac0cb-296d-4c8b-a786-8a0fda53529b/?utm_source=claude_desktop",
                    "authors": "Justas Kazanavičius et al.",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Evaluation of Synchronous vs Asynchronous Microservice Architectures for Enterprise Messaging Platforms",
                    "url": "https://consensus.app/papers/details/w:6f33577c-73e6-4a9a-972e-ae8f0bb6b3d7/?utm_source=claude_desktop",
                    "authors": "Prajwal Hegde N et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which interface held steady as load climbed?": [
        {
            "area": "api_design",
            "claimId": "api_design-129",
            "claim": "An asynchronous queue-based interface stays stable under load where synchronous request-response degrades, but request-response gives better latency at light load.",
            "grade": "moderate",
            "boundary": "Lab load tests of microservice prototypes. The comparison is at one service boundary, not whole-system architecture, which system_design owns.",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Impact of Inter Process Communication in Microservice Architectures.",
                    "url": "https://consensus.app/papers/details/w:dd07ff96-f7c2-4ae1-a417-9fa17f943183/?utm_source=claude_desktop",
                    "authors": "Benyamin Shafabakhsh et al.",
                    "year": 2020
                },
                {
                    "n": 168,
                    "title": "Evaluation of Microservice Communication While Decomposing Monoliths",
                    "url": "https://consensus.app/papers/details/w:f0bac0cb-296d-4c8b-a786-8a0fda53529b/?utm_source=claude_desktop",
                    "authors": "Justas Kazanavičius et al.",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Evaluation of Synchronous vs Asynchronous Microservice Architectures for Enterprise Messaging Platforms",
                    "url": "https://consensus.app/papers/details/w:6f33577c-73e6-4a9a-972e-ae8f0bb6b3d7/?utm_source=claude_desktop",
                    "authors": "Prajwal Hegde N et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which interface stayed stable under heavy load?": [
        {
            "area": "api_design",
            "claimId": "api_design-129",
            "claim": "An asynchronous queue-based interface stays stable under load where synchronous request-response degrades, but request-response gives better latency at light load.",
            "grade": "moderate",
            "boundary": "Lab load tests of microservice prototypes. The comparison is at one service boundary, not whole-system architecture, which system_design owns.",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Evaluating the Impact of Inter Process Communication in Microservice Architectures.",
                    "url": "https://consensus.app/papers/details/w:dd07ff96-f7c2-4ae1-a417-9fa17f943183/?utm_source=claude_desktop",
                    "authors": "Benyamin Shafabakhsh et al.",
                    "year": 2020
                },
                {
                    "n": 168,
                    "title": "Evaluation of Microservice Communication While Decomposing Monoliths",
                    "url": "https://consensus.app/papers/details/w:f0bac0cb-296d-4c8b-a786-8a0fda53529b/?utm_source=claude_desktop",
                    "authors": "Justas Kazanavičius et al.",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Evaluation of Synchronous vs Asynchronous Microservice Architectures for Enterprise Messaging Platforms",
                    "url": "https://consensus.app/papers/details/w:6f33577c-73e6-4a9a-972e-ae8f0bb6b3d7/?utm_source=claude_desktop",
                    "authors": "Prajwal Hegde N et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which level did industry experts rate as critical?": [
        {
            "area": "api_design",
            "claimId": "api_design-05",
            "claim": "Industry API experts rate the design rules for Richardson level 2 as critical and the rules for level 3 as less important: of 82 rules, they rated 28 high, 17 medium and 37 low in importance",
            "grade": "moderate",
            "boundary": "A Delphi study with eight web API experts from industry who rated a catalog of 82 rules. It measures perceived importance, not a measured effect on quality.",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts",
                    "url": "https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Justus Bogner",
                    "year": 2021
                }
            ]
        }
    ],
    "Which limiter enforces the limit exactly at boundaries?": [
        {
            "area": "api_design",
            "claimId": "api_design-141",
            "claim": "A fixed window or token bucket limiter set to L requests per window can admit about twice L within one window at a window boundary, and only a sliding window log enforces the limit exactly.",
            "grade": "moderate",
            "boundary": "Synthetic traces and Redis-based implementations. A limit of 100 requests per minute in one review, 3,853 trials in one preprint. No production traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Overshoot, Retries and Clocks: An Empirical Study of Redis-Based Rate Limiting Under Concurrency",
                    "url": "https://consensus.app/papers/details/w:91407c45-7f9a-4451-9b7d-b1358be2972a/?utm_source=claude_desktop",
                    "authors": "Yash Suthar",
                    "year": 2026
                },
                {
                    "n": 181,
                    "title": "A Comparative Review of Rate Limiting Algorithms for Protecting Web APIs",
                    "url": "https://consensus.app/papers/details/w:b0a4f73d-6cab-409f-90ee-bfb10378efa3/?utm_source=claude_desktop",
                    "authors": "Aryan Minocha",
                    "year": 2026
                },
                {
                    "n": 182,
                    "title": "A Comparative Survey of API Rate-Limiting Algorithms: Token Bucket, Leaky Bucket, and Sliding Window",
                    "url": "https://consensus.app/papers/details/w:4867f501-63c3-4f1c-89d3-a8283687bbf3/?utm_source=claude_desktop",
                    "authors": "Umair Saleem",
                    "year": 2026
                },
                {
                    "n": 183,
                    "title": "Designing Scalable Rate Limiting Systems: Algorithms, Architecture, and Distributed Solutions",
                    "url": "https://consensus.app/papers/details/w:23aed104-71e8-43f5-854c-bfe6ccd2a596/?utm_source=claude_desktop",
                    "authors": "Bo Guan",
                    "year": 2026
                },
                {
                    "n": 184,
                    "title": "Load Balancer Filter-Based Approach To Enable Distributed API Rate Limiting",
                    "url": "https://consensus.app/papers/details/w:bb727a12-b6dd-4fb7-afc2-136a70bdf021/?utm_source=claude_desktop",
                    "authors": "Thivaharan Kalyanasundaram et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which linguistic antipattern was the most common?": [
        {
            "area": "api_design",
            "claimId": "api_design-33",
            "claim": "Linguistic antipatterns, poor naming and documentation of URIs, occur in major public REST APIs: detection studies found them in 15 and 18 widely used APIs such as Facebook and Twitter, in 19 IoT APIs and in microservice APIs, with non-pertinent documentation the most common",
            "grade": "moderate",
            "boundary": "Detection tools run on 15 to 19 APIs per study: named public APIs, IoT APIs and microservice APIs. Results depend on the accuracy of each detector. It shows that the antipatterns occur, not their effect on users.",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Semantic Analysis of RESTful APIs for the Detection of Linguistic Patterns and Antipatterns",
                    "url": "https://consensus.app/papers/details/w:0bd17a0b-ac22-4f31-8f46-1f7fff6b9f7d/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2017
                },
                {
                    "n": 38,
                    "title": "Are RESTful APIs Well-Designed? Detection of their Linguistic (Anti)Patterns",
                    "url": "https://consensus.app/papers/details/w:81c6a396-1205-400e-b2f6-28bbe511020f/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2015
                },
                {
                    "n": 40,
                    "title": "Assessing the linguistic quality of REST APIs for IoT applications",
                    "url": "https://consensus.app/papers/details/w:b2ae65cc-dd7f-49de-ab87-0449a0b053f9/?utm_source=claude_desktop",
                    "authors": "Francis Palma",
                    "year": 2022
                },
                {
                    "n": 41,
                    "title": "A Lexical and Semantical Analysis on REST Cloud Computing APIs",
                    "url": "https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2018
                },
                {
                    "n": 42,
                    "title": "Assessing the Linguistic Design Quality of APIs of Distributed Systems and Microservices",
                    "url": "https://consensus.app/papers/details/w:1532085a-4fc1-40ba-89dd-5a2776395c75/?utm_source=claude_desktop",
                    "authors": "Krishno Dey",
                    "year": 2024
                }
            ]
        }
    ],
    "Which method set came right after full CRUD?": [
        {
            "area": "api_design",
            "claimId": "api_design-107",
            "claim": "In OpenAPI descriptions, the most common method set is full CRUD (GET, PUT, POST, DELETE), followed by read-only GET APIs and then GET-and-POST-only APIs, with POST-only RPC APIs a smaller group.",
            "grade": "moderate",
            "boundary": "6,619 OpenAPI descriptions mined from open source repositories, 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "From OpenAPI Fragments to API Pattern Primitives and Design Smells",
                    "url": "https://consensus.app/papers/details/w:43b7a6ce-c3d0-4904-93b0-c02baec08f63/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which method set is most common in OpenAPI descriptions?": [
        {
            "area": "api_design",
            "claimId": "api_design-107",
            "claim": "In OpenAPI descriptions, the most common method set is full CRUD (GET, PUT, POST, DELETE), followed by read-only GET APIs and then GET-and-POST-only APIs, with POST-only RPC APIs a smaller group.",
            "grade": "moderate",
            "boundary": "6,619 OpenAPI descriptions mined from open source repositories, 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "From OpenAPI Fragments to API Pattern Primitives and Design Smells",
                    "url": "https://consensus.app/papers/details/w:43b7a6ce-c3d0-4904-93b0-c02baec08f63/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which methods did most live URIs advertise?": [
        {
            "area": "api_design",
            "claimId": "api_design-46",
            "claim": "Few web resources advertise PUT, PATCH or DELETE: of 40,870 live URIs, about 55 percent claimed GET and POST in the Allow header and less than 2 percent claimed PUT, PATCH or DELETE",
            "grade": "moderate",
            "boundary": "Live web URIs sampled from the DMOZ directory in 2014, read from the Allow header. It does not describe APIs that publish an OpenAPI description. In 6,619 OpenAPI descriptions, the full CRUD method set (GET, PUT, POST, DELETE) was the most common method combination (Serbout et al., 2021).",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Support for Various HTTP Methods on the Web",
                    "url": "https://consensus.app/papers/details/w:1a8ba00b-7636-49e7-a080-40518ed26965/?utm_source=claude_desktop",
                    "authors": "Sawood Alam",
                    "year": 2014
                }
            ]
        }
    ],
    "Which notification style won on energy in every case?": [
        {
            "area": "api_design",
            "claimId": "api_design-132",
            "claim": "Neither push nor pull notification is the more energy-efficient choice in every case: picking by payload size and interval saved up to 19 percent energy.",
            "grade": "moderate",
            "boundary": "Smartphone notification experiments from one group (Burgstahler, two studies) and Android browser tests (Ayala).",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "Push vs. Pull: An Energy Perspective (Short Paper)",
                    "url": "https://consensus.app/papers/details/w:041f940f-4fdb-4f9e-937f-cc46478a44fb/?utm_source=claude_desktop",
                    "authors": "Daniel Burgstahler et al.",
                    "year": 2013
                },
                {
                    "n": 176,
                    "title": "Switching Push and Pull: An Energy Efficient Notification Approach",
                    "url": "https://consensus.app/papers/details/w:32e81ad5-302c-4944-ad6f-c601dae8863d/?utm_source=claude_desktop",
                    "authors": "Daniel Burgstahler et al.",
                    "year": 2014
                },
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which objects did the revalidation traces measure?": [
        {
            "area": "api_design",
            "claimId": "api_design-106",
            "claim": "Most cache revalidations find the cached copy unchanged, so a conditional request saves the transfer but still costs a round trip.",
            "grade": "moderate",
            "boundary": "Web traces and proxy traces from 1997 and 2010. Web objects, not API responses.",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Speculative Validation of Web Objects for Further Reducing the User-Perceived Latency",
                    "url": "https://consensus.app/papers/details/w:46519b70-09bd-456a-a314-cdeb7a247962/?utm_source=claude_desktop",
                    "authors": "Josep Domènech et al.",
                    "year": 2010
                },
                {
                    "n": 135,
                    "title": "The Measured Access Characteristics of World-Wide-Web Client Proxy Caches",
                    "url": "https://consensus.app/papers/details/w:7fe5c04f-17a6-4638-b082-f681066d6028/?utm_source=claude_desktop",
                    "authors": "Bradley M. Duska et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "Which of the three cloud APIs followed fewest practices?": [
        {
            "area": "api_design",
            "claimId": "api_design-49",
            "claim": "Even the REST APIs of major cloud providers follow only part of the published best practices: Google Cloud followed 66 percent, OpenStack 62 percent and OCCI 56 percent of 73 practices",
            "grade": "moderate",
            "boundary": "The REST APIs of three cloud computing providers, checked against 73 practices in 2016. Three APIs in one domain. The result describes those APIs in 2016.",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Are REST APIs for Cloud Computing Well-Designed? An Exploratory Study",
                    "url": "https://consensus.app/papers/details/w:557d601c-1b9c-43c7-b0d8-94742aad600e/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo",
                    "year": 2016
                }
            ]
        }
    ],
    "Which oracles found 166 faults across 36 APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-47",
            "claim": "Real REST APIs break HTTP method semantics in ways that only a sequence of calls shows: fuzzing with HTTP semantic oracles, such as a check that PUT is idempotent, found 166 faults in 36 real-world APIs",
            "grade": "moderate",
            "boundary": "36 real-world APIs from one research corpus, tested with nine oracles added to one fuzzer. Preprint. It counts faults that the oracles found, not their effect on clients.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Validating HTTP Semantics in REST APIs With Constructed Call Sequence Scenarios",
                    "url": "https://consensus.app/papers/details/w:4bf40a3d-b907-49c0-bf30-1862e782fb10/?utm_source=claude_desktop",
                    "authors": "Ömür Şahin and Andrea Arcuri",
                    "year": 2026
                }
            ]
        }
    ],
    "Which outcome did the visual redesign leave unchanged?": [
        {
            "area": "api_design",
            "claimId": "api_design-81",
            "claim": "In API reference topics, the information content changed how fast developers judged a topic's relevance, while visual design changed only how credible and professional the topic looked, not the time to judge relevance.",
            "grade": "moderate",
            "boundary": "698 information-seeking tasks by 201 developers in 30 countries, in a remote experiment. A doctoral thesis.",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "The Effect of Visual Design and Information Content on Readers’ Assessments of API Reference Topics",
                    "url": "https://consensus.app/papers/details/w:5515f2ec-53c2-427c-bc31-460e772279cc/?utm_source=claude_desktop",
                    "authors": "Robert B. Watson",
                    "year": 2015
                }
            ]
        }
    ],
    "Which pattern did practitioners rank among their most used?": [
        {
            "area": "api_design",
            "claimId": "api_design-147",
            "claim": "Microservice practitioners name the API gateway and Backend for Frontend as the microservice patterns that they use most.",
            "grade": "moderate",
            "boundary": "106 survey responses and 6 interviews with microservice practitioners.",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Design, monitoring, and testing of microservices systems: The practitioners’ perspective",
                    "url": "https://consensus.app/papers/details/w:c399cba5-04ea-4fcd-b686-a1fcc0be4175/?utm_source=claude_desktop",
                    "authors": "Muhammad Waseem et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which pattern did practitioners report using most?": [
        {
            "area": "api_design",
            "claimId": "api_design-147",
            "claim": "Microservice practitioners name the API gateway and Backend for Frontend as the microservice patterns that they use most.",
            "grade": "moderate",
            "boundary": "106 survey responses and 6 interviews with microservice practitioners.",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Design, monitoring, and testing of microservices systems: The practitioners’ perspective",
                    "url": "https://consensus.app/papers/details/w:c399cba5-04ea-4fcd-b686-a1fcc0be4175/?utm_source=claude_desktop",
                    "authors": "Muhammad Waseem et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which period do those HTTP/2 adoption figures describe?": [
        {
            "area": "api_design",
            "claimId": "api_design-92",
            "claim": "Many sites that announce HTTP/2 do not serve content with it: in October 2015, 68,000 of the Alexa top 1 million announced support and about 10,000 served content over HTTP/2, and a few infrastructures drove most adoption.",
            "grade": "moderate",
            "boundary": "Alexa top 1 million sites from 2014 to 2015, and the IPv4 space with .com, .net and .org domains in 2017. Early adoption only.",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Is the Web HTTP/2 Yet?",
                    "url": "https://consensus.app/papers/details/w:8494d4b3-9c0b-4e0f-a41e-87c004b844e6/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2016
                },
                {
                    "n": 110,
                    "title": "To HTTP/2, or Not To HTTP/2, That Is The Question",
                    "url": "https://consensus.app/papers/details/w:e0329a29-fa7a-49c8-a405-20dce76f8ac1/?utm_source=claude_desktop",
                    "authors": "Matteo Varvello et al.",
                    "year": 2015
                },
                {
                    "n": 111,
                    "title": "How HTTP/2 pushes the web: An empirical study of HTTP/2 server push",
                    "url": "https://consensus.app/papers/details/w:00aa32f6-4253-465a-a2ed-737693d4a4d7/?utm_source=claude_desktop",
                    "authors": "Torsten Zimmermann et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which quality did the largest share of metrics address?": [
        {
            "area": "api_design",
            "claimId": "api_design-70",
            "claim": "Research on web API usability metrics is thin: a mapping study found 96 usability metrics, 40 percent of them about learnability, and only 14 percent explicitly about web APIs.",
            "grade": "moderate",
            "boundary": "Published literature on API usability metrics up to 2024.",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Web API Usability: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:5be90a7e-9bea-43d2-9b38-7ce2a510526c/?utm_source=claude_desktop",
                    "authors": "Ariel Machini et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which response do public API descriptions most often omit?": [
        {
            "area": "api_design",
            "claimId": "api_design-45",
            "claim": "Static analysis of more than 2,300 public OpenAPI descriptions found a median of 20 REST design rule violations per API: a missing Content-Type and a missing 401 response were the most frequent, and tunneling other methods through GET or POST was rare (0.26 percent)",
            "grade": "moderate",
            "boundary": "More than 2,300 public OpenAPI descriptions, checked by a research tool with 14 rules, 91 percent precision and 68 percent recall. Descriptions only, not running services. The low recall means that the median can understate the real count.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "Which response type formed most requests on one CDN?": [
        {
            "area": "api_design",
            "claimId": "api_design-103",
            "claim": "Much API traffic is not cacheable: on a major CDN, JSON responses formed a growing majority of HTTP requests, and more than 55 percent of JSON traffic was uncacheable.",
            "grade": "moderate",
            "boundary": "One major CDN (Akamai) in 2019, where mobile apps made at least 52 percent of JSON traffic.",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Characterizing JSON Traffic Patterns on a CDN",
                    "url": "https://consensus.app/papers/details/w:dfb015cd-626c-4e24-927e-b34a4ab9b9a1/?utm_source=claude_desktop",
                    "authors": "Santiago Vargas et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which served more clients for immediate updates?": [
        {
            "area": "api_design",
            "claimId": "api_design-124",
            "claim": "Whether server push or polling serves more clients depends on the delay clients accept: Server-Sent Events served more than twice as many clients as polling for immediate updates, but polling can serve more once a set delay is acceptable.",
            "grade": "moderate",
            "boundary": "An open data benchmark with up to 25,000 clients (Van de Vyvere) and a Node.js test with up to 1,000 clients (Effendi).",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces",
                    "url": "https://consensus.app/papers/details/w:5c0e2b91-86f4-4b4b-b372-4cf46d1632b4/?utm_source=claude_desktop",
                    "authors": "Brecht Van de Vyvere et al.",
                    "year": 2020
                },
                {
                    "n": 155,
                    "title": "Comparing the Performance of Polling and Websocket Approaches for Small-Scale Real-Time Web Applications",
                    "url": "https://consensus.app/papers/details/w:d0a26905-6913-46c8-92ea-65da642a93f4/?utm_source=claude_desktop",
                    "authors": "Jessee Ryan Jacob Rompas Effendi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which style did benchmarks favor for nested data?": [
        {
            "area": "api_design",
            "claimId": "api_design-12",
            "claim": "Whether REST or GraphQL performs better depends on the query: REST was faster for flat queries and large result sets, and GraphQL was faster for nested queries and returned smaller responses when the client selected fields",
            "grade": "moderate",
            "boundary": "Single-application benchmarks. The REST side is a standard endpoint per resource. In one thesis a REST endpoint written for the nested query beat both standard REST and GraphQL on every metric (Östlund 2026, REST VS GRAPHQL: A PERFORMANCE COMPARISON UNDER VARYING LOAD AND QUERY COMPLEXITY, https://consensus.app/papers/details/w:0fb90ea7-f751-4e40-a1f8-747be4cf83c9/?utm_source=claude_desktop). The claim compares GraphQL with naive REST, not with REST tuned for the query.",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Comparison of REST and GraphQL web technology performance",
                    "url": "https://consensus.app/papers/details/w:c3350a72-dced-42b0-a03d-0ff76a5fe61f/?utm_source=claude_desktop",
                    "authors": "Mateusz Mikuła and Mariusz Dzieńkowski",
                    "year": 2020
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "REST and GraphQL comparative analysis",
                    "url": "https://consensus.app/papers/details/w:8488e415-3349-49e4-824e-4ca8fc247039/?utm_source=claude_desktop",
                    "authors": "Piotr Margański and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 34,
                    "title": "Evaluating GraphQL and REST API Services Performance in a Massive and Intensive Accessible Information System",
                    "url": "https://consensus.app/papers/details/w:570ce123-b931-458f-a009-ab0a8ba4302c/?utm_source=claude_desktop",
                    "authors": "Armin Lawi et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which style did REST-only students finish queries faster in?": [
        {
            "area": "api_design",
            "claimId": "api_design-11",
            "claim": "In a controlled experiment, developers needed less time to implement queries in GraphQL than in REST (6 against 9 minutes, median), and the gap grew for REST endpoints with many parameters",
            "grade": "moderate",
            "boundary": "22 students (10 undergraduate, 12 graduate) who wrote eight queries against one web service. The gain held for the graduate students and for participants who knew REST but not GraphQL. No professional developers were tested.",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "REST vs GraphQL: A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:5f069c01-bd32-4e5c-b74f-877775fad0e2/?utm_source=claude_desktop",
                    "authors": "Gleison Brito and Marco Túlio Valente",
                    "year": 2020
                }
            ]
        }
    ],
    "Which style kept tail latency more stable?": [
        {
            "area": "api_design",
            "claimId": "api_design-128",
            "claim": "As concurrency rises, gRPC keeps tail latency and success rate more stable than REST over HTTP/1.1.",
            "grade": "moderate",
            "boundary": "Bench tests of one service each, 100 to 500 clients (Bazhenov) and 10 to 500 workers under TLS 1.3 (Ramadan). REST ran on HTTP/1.1 in both, so the protocol version is confounded with the style.",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Comparing gRPC and REST API in search of a faster and more compatible architecture",
                    "url": "https://consensus.app/papers/details/w:c9b2ea47-42f6-41fd-b9ba-91b892d004b1/?utm_source=claude_desktop",
                    "authors": "Artem Eduardovich Bazhenov et al.",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "gRPC (HTTP/2) vs REST (HTTP/1.1) in Distributed Systems: Performance, Scalability, and the Cryptographic Cost of TLS 1.3",
                    "url": "https://consensus.app/papers/details/w:6042a24c-0bf2-49bb-ad45-e1583df1f82a/?utm_source=claude_desktop",
                    "authors": "Silwan Ismaiel Ramadan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which style was faster for flat queries in benchmarks?": [
        {
            "area": "api_design",
            "claimId": "api_design-12",
            "claim": "Whether REST or GraphQL performs better depends on the query: REST was faster for flat queries and large result sets, and GraphQL was faster for nested queries and returned smaller responses when the client selected fields",
            "grade": "moderate",
            "boundary": "Single-application benchmarks. The REST side is a standard endpoint per resource. In one thesis a REST endpoint written for the nested query beat both standard REST and GraphQL on every metric (Östlund 2026, REST VS GRAPHQL: A PERFORMANCE COMPARISON UNDER VARYING LOAD AND QUERY COMPLEXITY, https://consensus.app/papers/details/w:0fb90ea7-f751-4e40-a1f8-747be4cf83c9/?utm_source=claude_desktop). The claim compares GraphQL with naive REST, not with REST tuned for the query.",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Comparison of REST and GraphQL web technology performance",
                    "url": "https://consensus.app/papers/details/w:c3350a72-dced-42b0-a03d-0ff76a5fe61f/?utm_source=claude_desktop",
                    "authors": "Mateusz Mikuła and Mariusz Dzieńkowski",
                    "year": 2020
                },
                {
                    "n": 14,
                    "title": "Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS",
                    "url": "https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop",
                    "authors": "Kacper Stępień and Maria Skublewska‐Paszkowska",
                    "year": 2025
                },
                {
                    "n": 16,
                    "title": "REST and GraphQL comparative analysis",
                    "url": "https://consensus.app/papers/details/w:8488e415-3349-49e4-824e-4ca8fc247039/?utm_source=claude_desktop",
                    "authors": "Piotr Margański and Beata Pańczyk",
                    "year": 2021
                },
                {
                    "n": 34,
                    "title": "Evaluating GraphQL and REST API Services Performance in a Massive and Intensive Accessible Information System",
                    "url": "https://consensus.app/papers/details/w:570ce123-b931-458f-a009-ab0a8ba4302c/?utm_source=claude_desktop",
                    "authors": "Armin Lawi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "api_design",
            "claimId": "api_design-14",
            "claim": "GraphQL is faster than REST, so a move to GraphQL improves API performance",
            "grade": "folklore",
            "boundary": "The belief is documented in [34]. Searched for and contradicted by [13], [15] and [17], where REST was faster for flat queries and large results",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which tests exposed such faults in real APIs?": [
        {
            "area": "api_design",
            "claimId": "api_design-47",
            "claim": "Real REST APIs break HTTP method semantics in ways that only a sequence of calls shows: fuzzing with HTTP semantic oracles, such as a check that PUT is idempotent, found 166 faults in 36 real-world APIs",
            "grade": "moderate",
            "boundary": "36 real-world APIs from one research corpus, tested with nine oracles added to one fuzzer. Preprint. It counts faults that the oracles found, not their effect on clients.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Validating HTTP Semantics in REST APIs With Constructed Call Sequence Scenarios",
                    "url": "https://consensus.app/papers/details/w:4bf40a3d-b907-49c0-bf30-1862e782fb10/?utm_source=claude_desktop",
                    "authors": "Ömür Şahin and Andrea Arcuri",
                    "year": 2026
                }
            ]
        }
    ],
    "Which topics dominated those GraphQL Stack Overflow posts?": [
        {
            "area": "api_design",
            "claimId": "api_design-130",
            "claim": "In 45,000 Stack Overflow posts on GraphQL, most discussion concerned the client and server layers, and security was a difficult, low-interest topic.",
            "grade": "moderate",
            "boundary": "Stack Overflow questions and answers, analysed with topic modelling. A preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "GraphQL Adoption and Challenges: Community-Driven Insights from StackOverflow Discussions",
                    "url": "https://consensus.app/papers/details/w:aa7e04d0-05cb-4d13-81e9-e8fb0d5481bc/?utm_source=claude_desktop",
                    "authors": "Saleh Amareen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which update method used the most phone energy?": [
        {
            "area": "api_design",
            "claimId": "api_design-131",
            "claim": "On mobile devices, simple polling uses the most energy, while long polling and WebSocket use about the same.",
            "grade": "moderate",
            "boundary": "Android phones and browsers (Ayala, two studies), an iOS and Android app (van Mansvelt thesis) and a REST against WebSocket test (Herwig). On iOS WebSocket was more efficient.",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "An Energy Efficiency Study of Web-Based Communication in Android Phones",
                    "url": "https://consensus.app/papers/details/w:b47b7417-9169-4436-8b6d-770f7c04b4ed/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "An Empirical Study of Power Consumption of Web-Based Communications in Mobile Phones",
                    "url": "https://consensus.app/papers/details/w:8f2ab29c-225d-4794-8476-86d7eaf67a84/?utm_source=claude_desktop",
                    "authors": "Inmaculada Ayala et al.",
                    "year": 2017
                },
                {
                    "n": 173,
                    "title": "A Comparision Between HTTP Long Polling and Websocket from a Battery Perspective",
                    "url": "https://consensus.app/papers/details/w:719018c2-11e2-4562-b64a-4a2268222568/?utm_source=claude_desktop",
                    "authors": "Julius van Mansvelt et al.",
                    "year": 2018
                },
                {
                    "n": 174,
                    "title": "Assessment of REST and WebSocket in regards to their energy consumption for mobile applications",
                    "url": "https://consensus.app/papers/details/w:90c525c1-733b-46be-aad2-162ed7ffb7f3/?utm_source=claude_desktop",
                    "authors": "Volker Herwig et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which use did that top-million crawl undercount?": [
        {
            "area": "api_design",
            "claimId": "api_design-126",
            "claim": "HTTP polling remains much more common than WebSocket on popular websites, and WebSocket adoption stalled in the two to three years before 2021.",
            "grade": "moderate",
            "boundary": "Front pages of the Tranco top one million sites, unauthenticated crawls. Authenticated and deep WebSocket use is undercounted.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which violation topped public API descriptions?": [
        {
            "area": "api_design",
            "claimId": "api_design-45",
            "claim": "Static analysis of more than 2,300 public OpenAPI descriptions found a median of 20 REST design rule violations per API: a missing Content-Type and a missing 401 response were the most frequent, and tunneling other methods through GET or POST was rare (0.26 percent)",
            "grade": "moderate",
            "boundary": "More than 2,300 public OpenAPI descriptions, checked by a research tool with 14 rules, 91 percent precision and 68 percent recall. Descriptions only, not running services. The low recall means that the median can understate the real count.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs",
                    "url": "https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop",
                    "authors": "Justus Bogner",
                    "year": 2024
                }
            ]
        }
    ],
    "Which web servers showed RFC violations?": [
        {
            "area": "api_design",
            "claimId": "api_design-108",
            "claim": "Popular HTTP server and proxy software itself deviates from the RFCs: none of 12 popular and 3 cloud HTTP/2 proxies was fully compliant across 156 tests, and a model-based tester found RFC violations in current Apache and Nginx.",
            "grade": "moderate",
            "boundary": "HTTP/2 proxies tested in 2025, and HTTP/1.1 servers tested in 2021.",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "The Developer, the RFC, and the Middlebox: An HTTP/2 Compliance Story",
                    "url": "https://consensus.app/papers/details/w:f0c40b11-3a33-486a-93eb-393292b94daf/?utm_source=claude_desktop",
                    "authors": "Mahmoud Attia et al.",
                    "year": 2025
                },
                {
                    "n": 138,
                    "title": "Model-based testing of networked applications",
                    "url": "https://consensus.app/papers/details/w:fe104891-fabe-4a0f-b68a-4ed5945a4f11/?utm_source=claude_desktop",
                    "authors": "Yishuai Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Whose rules did the linter experiment test?": [
        {
            "area": "api_design",
            "claimId": "api_design-72",
            "claim": "Published design rules plus an API linter improved API design work: in a controlled experiment with 34 developers, requirement fulfillment was about 10 percent higher than with no protocol, and 73 percent of 33 surveyed API consumers preferred the rule-aligned designs.",
            "grade": "moderate",
            "boundary": "One controlled experiment (n=34) and one consumer survey (n=33) on the API Improvement Proposals and linter of one large provider.",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "AI-Enhanced API Design: A New Paradigm in Usability and Efficiency",
                    "url": "https://consensus.app/papers/details/w:c9c3e789-e663-49c5-99eb-3e8a3794588f/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Whose views does the program rating cover?": [
        {
            "area": "api_design",
            "claimId": "api_design-43",
            "claim": "API producers at a large API provider rated its published design rules, its API linter and its readability program positively",
            "grade": "moderate",
            "boundary": "API producers at one large provider rated the program in a survey and interviews. A separate controlled experiment with 34 developers (Ahmad et al., 2024, CHI EA) found about 10 percent more requirement fulfillment with the design rules and linter than with no protocol.",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "API Governance at Scale",
                    "url": "https://consensus.app/papers/details/w:f63bdf6c-0864-49e2-a485-eeec80eeaa41/?utm_source=claude_desktop",
                    "authors": "Mak Ahmad",
                    "year": 2024
                }
            ]
        }
    ],
    "Why did maintainers confirm their breaking changes?": [
        {
            "area": "api_design",
            "claimId": "api_design-157",
            "claim": "Library maintainers break their APIs on purpose: in a field study of 400 Java libraries, the 59 breaking changes that developers confirmed were mostly made to add features, to make the API simpler with fewer elements, or to improve maintainability.",
            "grade": "moderate",
            "boundary": "400 popular Java libraries watched for about four months, with answers from the developers of 19 projects. Not web APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 198,
                    "title": "Why and how Java developers break APIs",
                    "url": "https://consensus.app/papers/details/w:9cb84fec-fb41-4012-95cb-e8653ead11ca/?utm_source=claude_desktop",
                    "authors": "Aline Brito et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Why did polled updates cost more bandwidth than WebSocket?": [
        {
            "area": "api_design",
            "claimId": "api_design-122",
            "claim": "Polling costs more bandwidth per update than WebSocket because each polled message carries full HTTP headers: one measured update cost about 82 bytes over WebSocket against an estimated 499 bytes with long polling.",
            "grade": "moderate",
            "boundary": "A crawl of the Tranco top one million sites (Murley) and a small packet-level test (Liu). The byte figures come from one site and are estimates.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "WebSocket Adoption and the Landscape of the Real-Time Web",
                    "url": "https://consensus.app/papers/details/w:a1f586cc-9d8b-4ed8-8cd4-6f66f59828dd/?utm_source=claude_desktop",
                    "authors": "Paul Murley et al.",
                    "year": 2021
                },
                {
                    "n": 159,
                    "title": "Research of Web Real-Time Communication Based on Web Socket",
                    "url": "https://consensus.app/papers/details/w:7e70e1ea-2c33-496a-901b-617bf8873a92/?utm_source=claude_desktop",
                    "authors": "Qigang Liu et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Why do authors say hypermedia stays rare?": [
        {
            "area": "api_design",
            "claimId": "api_design-04",
            "claim": "Hypermedia controls (HATEOAS, Richardson level 3) are the least implemented REST constraint, and the lack of an agreed hypermedia format is a reported reason",
            "grade": "moderate",
            "boundary": "Public web APIs judged from documentation, from published API lists and from one day of mobile traffic in Italy in 2016. It counts what APIs implement. The reason is an explanation that authors report, not a measured cause.",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices",
                    "url": "https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop",
                    "authors": "Carlos Rodríguez et al.",
                    "year": 2016
                },
                {
                    "n": 6,
                    "title": "Evaluating the RESTfulness of “APIs from the Rough”",
                    "url": "https://consensus.app/papers/details/w:db1ab8c8-2e78-4f60-88cc-64701ab2f6d7/?utm_source=claude_desktop",
                    "authors": "Arne Koschel et al.",
                    "year": 2019
                },
                {
                    "n": 7,
                    "title": "Navigational Support for Non HATEOAS-Compliant Web-Based APIs",
                    "url": "https://consensus.app/papers/details/w:aa84b7d8-ea9b-4973-bf5e-f85be17290b3/?utm_source=claude_desktop",
                    "authors": "Sebastian Kotstein and Christian Decker",
                    "year": 2020
                }
            ]
        }
    ],
    "Why is that validator evidence weak for your API?": [
        {
            "area": "api_design",
            "claimId": "api_design-51",
            "claim": "The HTTP change validators Last-Modified and ETag are often missing or wrong, and a significant fraction of responses carry detectable errors in timestamp header fields",
            "grade": "moderate",
            "boundary": "Web crawl studies of HTTP response headers, published in 2004 and 2007. The data comes before current server software and current APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Concerning Etags and Datestamps",
                    "url": "https://consensus.app/papers/details/w:4a23a6cf-6b58-4970-92fd-95b92d1a3148/?utm_source=claude_desktop",
                    "authors": "Lars Clausen"
                },
                {
                    "n": 59,
                    "title": "Errors in timestamp-based HTTP header values",
                    "url": "https://consensus.app/papers/details/w:c798541c-b74c-427a-8fa8-3d6e65a27398/?utm_source=claude_desktop",
                    "authors": "Jeffrey C. Mogul"
                }
            ]
        }
    ],
    "Why is the 12-API ranking weak evidence today?": [
        {
            "area": "api_design",
            "claimId": "api_design-82",
            "claim": "Widely used REST APIs differ sharply in design quality: detection of eight REST antipatterns and five patterns in 12 APIs found more antipatterns in Twitter and DropBox and more patterns in Facebook and BestBuy.",
            "grade": "moderate",
            "boundary": "12 public REST APIs, analyzed with a heuristic detector around 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Detection of REST Patterns and Antipatterns: A Heuristics-Based Approach",
                    "url": "https://consensus.app/papers/details/w:4677d786-9773-4048-b24a-26cf3ce656c8/?utm_source=claude_desktop",
                    "authors": "Francis Palma et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Why might most mined specs mislead you?": [
        {
            "area": "api_design",
            "claimId": "api_design-83",
            "claim": "Most published OpenAPI descriptions describe small APIs: across four sources with 1,275,568 valid specifications, the median path count was 3 to 8, with a long tail up to 2,882 paths.",
            "grade": "moderate",
            "boundary": "Specifications mined from GitHub, SwaggerHub, BigQuery and APIs.guru. Many are student projects or templates.",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "APIstic: A Large Collection of OpenAPI Metrics",
                    "url": "https://consensus.app/papers/details/w:b3a05330-cb6f-4b6c-ad7d-8fbe5a3ffc54/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout et al.",
                    "year": 2024
                }
            ]
        }
    ],
};
