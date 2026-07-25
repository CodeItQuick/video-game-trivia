export type WorkStyleFactorTag =
    | 'patience'
    | 'communication'
    | 'cooperation'
    | 'do-it-now'
    | 'ownership'
    | 'perseverance'
    | 'attention-to-detail'
    | 'openness-to-change'
    | 'locus-of-control';

export interface WorkStyleRawQuestion {
    question: string;
    factor: WorkStyleFactorTag;
    // When true, a high agreement score counts against the factor.
    reverseScored: boolean;
}

export const WORK_STYLE_FACTORS: WorkStyleFactorTag[] = [
    'patience',
    'communication',
    'cooperation',
    'do-it-now',
    'ownership',
    'perseverance',
    'attention-to-detail',
    'openness-to-change',
    'locus-of-control',
];

export const WORK_STYLE_FACTOR_LABELS: Record<WorkStyleFactorTag, string> = {
    'patience': 'Patience',
    'communication': 'Good Communication Skills',
    'cooperation': 'Cooperation with Peers',
    'do-it-now': 'Do It Now Approach',
    'ownership': 'Responsibility and Ownership',
    'perseverance': 'Commitment and Perseverance',
    'attention-to-detail': 'Attention to Detail',
    'openness-to-change': 'Openness to Change',
    'locus-of-control': 'Locus of Control',
};

export const WORK_STYLE_BANK_SIZES: Record<WorkStyleFactorTag, number> = {
    'patience': 6,
    'communication': 15,
    'cooperation': 16,
    'do-it-now': 7,
    'ownership': 9,
    'perseverance': 14,
    'attention-to-detail': 11,
    'openness-to-change': 5,
    'locus-of-control': 12,
};

export const QUESTIONS_PER_FACTOR = 3;