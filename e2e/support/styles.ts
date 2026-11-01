import type { Page } from '@playwright/test';

/**
 * What the browser painted, read off the rendered page. Contrast and motion are
 * both measured here rather than on declared tokens, because the cascade can
 * paint what the token math never predicted.
 */

const channels = (color: string) => color.match(/\d+/g)!.slice(0, 3).map(Number);

const linear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const luminance = (color: string) => {
    const [r, g, b] = channels(color).map(linear);
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

/** The WCAG contrast ratio of two computed `rgb(...)` colors. */
export function contrastRatio(foreground: string, background: string): number {
    const [a, b] = [luminance(foreground), luminance(background)];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/**
 * The authored CSS rules whose text names `selector`. A cross-origin sheet
 * refuses to list its rules, so it reads as empty.
 */
export function authoredRules(page: Page, selector: string): Promise<string[]> {
    return page.evaluate(name =>
        [...document.styleSheets]
            .flatMap(sheet => { try { return [...sheet.cssRules]; } catch { return []; } })
            .map(rule => rule.cssText)
            .filter(text => text.includes(name)), selector);
}

/**
 * Starts watching for the question block to leave, and returns a read of its
 * `pointer-events` at that moment. The leave lasts 80ms, too short to poll, so
 * a MutationObserver reads it as soon as Vue adds the class. Call it before the
 * click that starts the leave.
 */
export async function watchLeavingQuestion(page: Page): Promise<() => Promise<string>> {
    await page.evaluate(() => {
        const watched = window as unknown as { leavingPointerEvents: Promise<string> };
        watched.leavingPointerEvents = new Promise(resolve => {
            new MutationObserver((_, observer) => {
                const leaving = document.querySelector('.question-leave-active');
                if (!leaving) return;
                observer.disconnect();
                resolve(getComputedStyle(leaving).pointerEvents);
            }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
        });
    });
    return () => page.evaluate(() =>
        (window as unknown as { leavingPointerEvents: Promise<string> }).leavingPointerEvents);
}
