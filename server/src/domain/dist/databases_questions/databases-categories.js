"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATABASES_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a Databases & SQL sitting from.
 * QUIZ-267.
 *
 * The bank used to carry eighteen free first tags across forty questions,
 * ten of them on a single question. Every databases question now carries
 * exactly two tags: one of these categories, which drives the topic picker,
 * and one free descriptive tag, which keeps the mastery map and the topic
 * chips informative.
 *
 * The lines are cut by what a database does for an application: it answers
 * a query, finds the row, holds the shape, keeps the writes honest, changes
 * shape without an outage, and survives a crash. Each one passes all three
 * tests in CONTEXT.md, and the ledger decided the count: after two passes
 * its 71 keyable claims fall into these six clusters, nine to sixteen each,
 * and no two share a subject.
 *
 * **Distributed Data & Consistency was rejected.** System design owns every
 * graded claim on consistency across replicas, CAP, and whether an engine
 * honours its advertised isolation level (system_design-14 to -20, -43, -78
 * to -83), under ADR 0003. This bank keeps the mechanism inside one engine:
 * what a lock, a snapshot, a version chain and a deadlock detector do to a
 * workload. The four questions that asked about the other side are rewritten
 * in place by QUIZ-272.
 *
 * **Database Selection, NoSQL against Relational, and PostgreSQL were
 * rejected.** The first two are product choice, which system_design-19
 * grades, and all three name a product or a tool rather than a subject.
 *
 * **Performance was rejected.** It is a difficulty band and not a subject:
 * every line here has a performance question at its top rung.
 *
 * **Operations & Reliability was rejected.** E20 drew it for DevOps, filed
 * it and withdrew it, and observability holds the ground at 400-question
 * depth.
 *
 * **Schema Design & Constraints and Schema Change & Migrations stay two
 * lines.** One asks what shape to give the data and the other asks how to
 * change that shape under load without an outage. Merging them puts a
 * normalisation question beside a lock-timeout question.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.DATABASES_CATEGORIES = [
    'Queries & SQL',
    'Indexes & Query Plans',
    'Schema Design & Constraints',
    'Transactions & Concurrency Control',
    'Schema Change & Migrations',
    'Storage & Durability',
];
