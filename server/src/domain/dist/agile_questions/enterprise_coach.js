"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const enterpriseCoachQuestions = [
    {
        question: 'Forty teams keep colliding on releases and nobody owns the dependencies. What does SAFe offer?',
        a: 'A replacement for Scrum, since Scrum has stopped working at this size',
        b: 'A certification path that qualifies the programme managers to coordinate',
        c: 'Structures for coordinating many teams at programme and portfolio level',
        d: 'A way to align dozens of teams that must deliver together',
        e: 'A waterfall model with sprint ceremonies bolted onto its existing phases',
        f: 'A procurement framework mandated for large public sector contracts',
        mmr: 400,
        tags: ['Scaling', 'Fundamentals']
    },
    {
        question: 'A leader asks why ten teams should lose two days to plan together. Your justification?',
        a: 'It doubles as the quarterly performance review for the train\'s engineers',
        b: 'It maps each team\'s sprint plan onto the portfolio-level objectives',
        c: 'Dependencies surface face to face rather than through weeks of messages',
        d: 'Teams commit to each other directly, which no document achieves',
        e: 'It replaces the Scrum of Scrums that would otherwise run weekly',
        f: 'It allocates the available story points across the value streams',
        mmr: 400,
        tags: ['Scaling', 'Facilitation']
    },
    {
        question: 'You want a modular architecture but the org is three siloed functional departments. Prediction?',
        a: 'Team size will cap effectiveness once any team passes nine people',
        b: 'Complexity will grow in proportion to the number of people involved',
        c: 'Conway\'s Law: the architecture will come out mirroring those three silos',
        d: 'The system will reproduce the communication structure that built it',
        e: 'The teams must be co-located or the architecture will fragment',
        f: 'Being distributed guarantees a more tightly coupled result than co-location',
        mmr: 400,
        tags: ['Scaling', 'Agile Principles']
    },
    {
        question: 'Every customer feature needs three teams and takes a quarter. What structural change helps?',
        a: 'Split by layer, so one team owns interface and another owns services',
        b: 'Abolish the component teams outright, since they are always an anti-pattern',
        c: 'Feature teams that can deliver a whole slice of value end to end',
        d: 'Reorganise the teams around vertical slices rather than horizontal layers',
        e: 'Adopt SAFe, since feature teams exist only within that framework',
        f: 'Keep component teams, whose technical output is the higher quality',
        mmr: 400,
        tags: ['Scaling', 'Flow']
    },
    {
        question: 'Teams ship everything asked of them but nobody can say whether it helped. What is missing?',
        a: 'Operational Key Results, the portfolio management variant of KPIs',
        b: 'A review framework replacing appraisals with quarterly goal-setting',
        c: 'Objectives giving direction, with key results that make success measurable',
        d: 'A statement of intent and measure that stops short of the solution',
        e: 'A financial tool tracking the return delivered by each agile programme',
        f: 'A ceremony that would remove the need for a separate sprint goal',
        mmr: 400,
        tags: ['Scaling', 'Agile Principles']
    },
    {
        question: 'An org wants to scale but resists adding roles and layers. LeSS or SAFe?',
        a: 'Either — LeSS suits software while SAFe suits hardware and embedded work',
        b: 'Either, since the two are the same framework under different names',
        c: 'LeSS: it scales Scrum with minimal added structure, where SAFe adds much',
        d: 'LeSS extends Scrum outward instead of layering new roles on top',
        e: 'SAFe, because LeSS requires teams to be physically co-located',
        f: 'SAFe, because LeSS is licensed commercially and SAFe is open',
        mmr: 400,
        tags: ['Scaling', 'Fundamentals']
    },
    {
        question: 'Standups happen, boards exist, and managers use both to track individuals. What is this?',
        a: 'A failed adoption, meaning the team needs another round of training',
        b: 'A departure from the Scrum Guide, to be corrected at the next retrospective',
        c: 'Dark Scrum — the ceremonies retained, the intent behind them inverted',
        d: 'An anti-pattern where agile vocabulary covers unchanged management habits',
        e: 'A technical anti-pattern where testing is dropped to raise velocity',
        f: 'Continuous deployment adopted before the training had been completed',
        mmr: 400,
        tags: ['Agile Principles', 'Facilitation']
    },
    {
        question: 'A director proposes ranking every team by velocity each month. What do you tell them?',
        a: 'It works, provided any team whose figure drops is flagged for review',
        b: 'Use estimate accuracy instead, since precise teams are healthier ones',
        c: 'Velocity is not comparable between teams, and inflates once targeted',
        d: 'It measures output, not outcome, and teams will simply resize',
        e: 'Only 360-degree peer review gives an accurate reading of team health',
        f: 'Compare their commitment accuracy against published industry benchmarks',
        mmr: 400,
        tags: ['Team Health', 'DORA']
    },
    {
        question: 'A programme demands the full year planned upfront because "the process must be predictable."',
        a: 'Forecast the sprints statistically from the historical delivery data',
        b: 'Agree — a defined process is what produces a predictable outcome',
        c: 'Complex work resists that; empiricism means inspecting and adapting instead',
        d: 'Make the work visible, inspect often, and adapt on the evidence',
        e: 'Require every decision within a sprint to be formally documented',
        f: 'Insist that each decision be backed by a controlled experiment first',
        mmr: 400,
        tags: ['Agile Principles', 'Scrum']
    },
    {
        question: 'A transformation improved ceremonies but delivery got slower over two years. Likeliest cause?',
        a: 'Technical concerns sit with engineers and are separate from the transformation',
        b: 'Process was improved, which is sufficient regardless of engineering practice',
        c: 'The technical foundation was never addressed, so debt has been compounding',
        d: 'Short-term speed was traded away for exactly this long-term slowdown',
        e: 'Technical work conflicts with delivery and needed quarterly rebalancing',
        f: 'The debt is sustainable, so the slowdown must have another cause',
        mmr: 400,
        tags: ['Agile Principles', 'Team Health']
    }
];
exports.default = enterpriseCoachQuestions;
