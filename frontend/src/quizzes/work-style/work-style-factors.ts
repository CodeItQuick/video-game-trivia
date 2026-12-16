// Display labels for the nine work-style factors. The slugs match the tags
// emitted by the domain's WorkStyleQuestioner.
export const WORK_STYLE_FACTOR_LABELS: Record<string, string> = {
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

export const WORK_STYLE_FACTOR_ORDER = Object.keys(WORK_STYLE_FACTOR_LABELS);

export interface FactorScore {
  slug: string;
  label: string;
  score: number;
}

/**
Turns the raw profile payload into an ordered, labelled list. Factors absent
from the payload are skipped rather than shown as zero, so a partial response
never reads as a genuine low score.
*/
export const toFactorScores = (profile: Record<string, number> | undefined): FactorScore[] => {
  const scores = profile ?? {};
  const presentSlugs = Object.keys(scores);
  const presentFactors = WORK_STYLE_FACTOR_ORDER.filter(slug => presentSlugs.includes(slug));
  const factorScores = presentFactors.map(slug => ({
    slug,
    label: WORK_STYLE_FACTOR_LABELS[slug] ?? slug,
    score: scores[slug] ?? 0,
  }));
  return factorScores;
};

export const describeFactorBand = (score: number): string => {
  if (score >= 75) {return 'a defining strength';}
  if (score >= 55) {return 'a consistent strength';}
  if (score >= 45) {return 'balanced';}
  if (score >= 25) {return 'situational';}
  return 'a development area';
};