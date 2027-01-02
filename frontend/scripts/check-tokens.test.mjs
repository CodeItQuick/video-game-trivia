import { describe, expect, it } from 'vitest';
import { compareToBaseline, findHardCodedValues } from './check-tokens.mjs';

const baseline = { hexColors: 0, paletteClasses: 0, arbitrarySizes: 0, focusVisibleGaps: 0 };

describe('check-tokens', () => {
    it('fails a new hex color in a .vue file, with the file and line', () => {
        const found = findHardCodedValues([{ path: 'src/A.vue', text: '<style>\n.x { color: #1E2328; }\n</style>' }]);

        expect(compareToBaseline(found, baseline).problems).toEqual(['hexColors rose from 0 to 1:', '  src/A.vue:2 #1E2328']);
    });

    it('does not count an HTML entity as a hex color', () => {
        const found = findHardCodedValues([{ path: 'src/A.vue', text: '<span>&#8776;</span>' }]);

        expect(found.hexColors).toEqual([]);
    });

    it('counts palette classes and arbitrary sizes, but not token classes', () => {
        const found = findHardCodedValues([{ path: 'src/a.ts', text: "'text-red-700 hover:bg-gray-800 text-[0.8rem] text-[var(--color-ink)]'" }]);

        expect(found.paletteClasses).toEqual(['src/a.ts:1 text-red-700', 'src/a.ts:1 bg-gray-800']);
        expect(found.arbitrarySizes).toEqual(['src/a.ts:1 text-[0.8rem]']);
    });

    // QUIZ-1579.
    it('counts each button that hides its outline, in a file that styles the focus of another one', () => {
        const found = findHardCodedValues([{
            path: 'src/Mixed.vue',
            text: '<button class="focus-visible:outline-2">Go</button>\n<button @click="() => go()" class="outline-none">A</button>\n<a class="outline-none">B</a>',
        }]);

        expect(found.focusVisibleGaps).toEqual(['src/Mixed.vue:2 <button>', 'src/Mixed.vue:3 <a>']);
    });

    it('does not count a button that keeps the ring of the browser', () => {
        const found = findHardCodedValues([{ path: 'src/Plain.vue', text: '<button class="big">Go</button>' }]);

        expect(found.focusVisibleGaps).toEqual([]);
    });

    it('does not count an input that has a ring in place of its outline', () => {
        const found = findHardCodedValues([{ path: 'src/Field.vue', text: '<input class="focus:outline-none focus:ring-2">' }]);

        expect(found.focusVisibleGaps).toEqual([]);
    });

    it('does not count a headline that hides its outline, because it is no control', () => {
        const found = findHardCodedValues([{ path: 'src/Head.vue', text: '<h1 tabindex="-1" class="outline-none">Done</h1>' }]);

        expect(found.focusVisibleGaps).toEqual([]);
    });

    it('counts a button whose outline a CSS rule takes away', () => {
        const found = findHardCodedValues([{
            path: 'src/Css.vue',
            text: '<button class="go">Go</button>\n<button class="stop">Stop</button>\n<style scoped>\n.go, .stop { outline: none; }\n.stop:focus-visible { outline: 2px solid; }\n</style>',
        }]);

        expect(found.focusVisibleGaps).toEqual(['src/Css.vue:1 <button>']);
    });

    it('covers a button whose class has a focus-visible rule in the global CSS', () => {
        const found = findHardCodedValues(
            [{ path: 'src/Covered.vue', text: '<button class="error-dismiss outline-none">Dismiss</button>' }],
            '.error-dismiss:focus-visible { outline: 2px solid; }');

        expect(found.focusVisibleGaps).toEqual([]);
    });

    it('lowers the stored baseline when a count falls', () => {
        const found = findHardCodedValues([{ path: 'src/A.vue', text: '#fff' }]);

        expect(compareToBaseline(found, { ...baseline, hexColors: 3 })).toEqual({ problems: [], next: { ...baseline, hexColors: 1 } });
    });
});
