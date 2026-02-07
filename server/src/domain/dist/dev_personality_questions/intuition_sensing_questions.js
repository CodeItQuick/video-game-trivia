"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const intuitionSensingQuestions = [
    {
        question: 'I focus on the big picture and overall system architecture rather than implementation details.',
        tags: ['intuition', 'architecture', 'big-picture']
    },
    {
        question: 'I prefer exploring innovative, untested solutions over proven, established patterns.',
        tags: ['intuition', 'innovation', 'exploration']
    },
    {
        question: 'I think about future possibilities and potential scalability more than current requirements.',
        tags: ['intuition', 'future-focused', 'scalability']
    },
    {
        question: 'I enjoy theoretical discussions about emerging technologies and their potential impact.',
        tags: ['intuition', 'theory', 'emerging-tech']
    },
    {
        question: 'I prefer abstract design patterns over concrete implementation examples.',
        tags: ['intuition', 'abstraction', 'design-patterns']
    },
    {
        question: 'I pay close attention to syntax, formatting, and code style details.',
        tags: ['sensing', 'detail-oriented', 'code-quality']
    },
    {
        question: 'I prefer working with concrete examples and real-world data over hypothetical scenarios.',
        tags: ['sensing', 'practical', 'concrete']
    },
    {
        question: 'I focus on solving the immediate problem at hand rather than over-engineering for future needs.',
        tags: ['sensing', 'present-focused', 'pragmatic']
    },
    {
        question: 'I value step-by-step instructions and detailed documentation.',
        tags: ['sensing', 'documentation', 'structure']
    },
    {
        question: 'I trust established best practices and proven methodologies over experimental approaches.',
        tags: ['sensing', 'best-practices', 'proven-methods']
    },
    {
        question: 'I get excited about exploring "what if" scenarios and edge cases that might never happen.',
        tags: ['intuition', 'exploration', 'possibilities']
    },
    {
        question: 'I prefer learning through hands-on practice and real examples.',
        tags: ['sensing', 'practical', 'learning-style']
    },
    {
        question: 'I focus on concepts and principles rather than specific implementation details.',
        tags: ['intuition', 'concepts', 'principles']
    },
    {
        question: 'I carefully test edge cases and validate all inputs before considering a feature complete.',
        tags: ['sensing', 'testing', 'thoroughness']
    },
    {
        question: 'I enjoy brainstorming multiple creative solutions even if they seem impractical.',
        tags: ['intuition', 'creativity', 'brainstorming']
    },
    {
        question: 'I prefer detailed specifications with clear acceptance criteria.',
        tags: ['sensing', 'specifications', 'clarity']
    },
    {
        question: 'I think about how today\'s code decisions will impact the system 5 years from now.',
        tags: ['intuition', 'future-focused', 'long-term-thinking']
    },
    {
        question: 'I focus on current metrics and observable performance rather than theoretical optimizations.',
        tags: ['sensing', 'metrics', 'observable']
    },
    {
        question: 'I enjoy reading about abstract computer science theory and algorithms.',
        tags: ['intuition', 'theory', 'algorithms']
    },
    {
        question: 'I prefer seeing working prototypes over reviewing architectural diagrams.',
        tags: ['sensing', 'practical', 'tangible']
    },
    {
        question: 'I focus on patterns and connections across different parts of the codebase.',
        tags: ['intuition', 'patterns', 'connections']
    },
    {
        question: 'I meticulously review PRs for formatting, naming conventions, and style consistency.',
        tags: ['sensing', 'detail-oriented', 'code-review']
    },
    {
        question: 'I prefer discussing the vision and potential of a product over its current features.',
        tags: ['intuition', 'vision', 'potential']
    },
    {
        question: 'I trust data and empirical evidence more than gut feelings or intuition.',
        tags: ['sensing', 'data-driven', 'empirical']
    },
    {
        question: 'I enjoy imagining completely new ways to architect solutions from scratch.',
        tags: ['intuition', 'innovation', 'architecture']
    },
    {
        question: 'I prefer refining and perfecting existing solutions over starting fresh.',
        tags: ['sensing', 'refinement', 'incremental']
    },
    {
        question: 'I think about analogies and metaphors when explaining technical concepts.',
        tags: ['intuition', 'metaphors', 'communication']
    },
    {
        question: 'I focus on specific, measurable outcomes and deliverables.',
        tags: ['sensing', 'measurable', 'outcomes']
    },
    {
        question: 'I get inspired by reading about futuristic tech concepts even if they\'re years away.',
        tags: ['intuition', 'future-tech', 'inspiration']
    },
    {
        question: 'I prefer debugging with a systematic, step-by-step approach.',
        tags: ['sensing', 'systematic', 'debugging']
    },
    {
        question: 'I often jump to the "why" and underlying principles before understanding the "how".',
        tags: ['intuition', 'principles', 'understanding']
    },
    {
        question: 'I carefully read error messages and stack traces line by line.',
        tags: ['sensing', 'attention-to-detail', 'debugging']
    },
    {
        question: 'I enjoy speculating about how AI or new paradigms will change software development.',
        tags: ['intuition', 'speculation', 'future-trends']
    },
    {
        question: 'I prefer realistic project estimates based on historical data over ambitious goals.',
        tags: ['sensing', 'realistic', 'data-driven']
    },
    {
        question: 'I focus on the elegance and beauty of code architecture.',
        tags: ['intuition', 'elegance', 'architecture']
    },
    {
        question: 'I focus on whether code works correctly and meets requirements.',
        tags: ['sensing', 'functional', 'requirements']
    },
    {
        question: 'I prefer exploring multiple architectural approaches before committing to one.',
        tags: ['intuition', 'exploration', 'options']
    },
    {
        question: 'I prefer choosing the most straightforward, proven solution that works.',
        tags: ['sensing', 'straightforward', 'proven']
    },
    {
        question: 'I think about the broader implications and ripple effects of technical decisions.',
        tags: ['intuition', 'implications', 'systems-thinking']
    },
    {
        question: 'I focus on the immediate impact and direct consequences of my code changes.',
        tags: ['sensing', 'immediate-impact', 'direct']
    }
];
exports.default = intuitionSensingQuestions;
