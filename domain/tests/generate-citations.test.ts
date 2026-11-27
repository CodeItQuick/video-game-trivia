import { describe, expect, it } from 'vitest';

import { citationsByStem } from '../src/generated/practice-citations.js';

const frontendSource = (n: number) => Object.values(citationsByStem).flat()
    .filter(citation => citation.area === 'frontend')
    .flatMap(citation => citation.sources)
    .find(source => source.n === n);

describe('the generated citation sources', () => {
    it('carry no year key when the ledger gives no year (QUIZ-861)', () => {
        expect(frontendSource(18)).toStrictEqual({
            n: 18,
            title: 'Measuring the Effect of User-Perceived Load Metrics on Conversion Rate in the Context of TransferWise',
            url: 'https://consensus.app/papers/details/23d81f1690ef57aeb04a85fb6b401e07/?utm_source=claude_desktop',
            authors: 'Oliver Viljamaa et al.',
        });
    });
});
