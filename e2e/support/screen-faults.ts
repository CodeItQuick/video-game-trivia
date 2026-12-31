import type { Page } from '@playwright/test';

/**
 * What a reader cannot read on the page as it is drawn. E108.
 *
 * `lowContrast` lists each visible text under its WCAG ratio: 4.5:1, or 3:1 for
 * text of 24 px and more, or of 18.66 px and more in bold. The background is
 * every layer behind the text, mixed, so a tint counts as the reader sees it.
 * `sideways` is how many pixels the page is wider than its window.
 */
export const screenFaults = (page: Page) => page.evaluate(() => {
    type Color = [number, number, number, number];
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    // A canvas turns any CSS color, oklab included, into red, green, blue and alpha.
    const toColor = (css: string): Color => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = css;
        context.fillRect(0, 0, 1, 1);
        const [red = 0, green = 0, blue = 0, alpha = 0] = context.getImageData(0, 0, 1, 1).data;
        return [red, green, blue, alpha / 255];
    };
    const mix = (top: Color, under: Color): Color => {
        const channel = (index: 0 | 1 | 2) => top[index] * top[3] + under[index] * (1 - top[3]);
        return [channel(0), channel(1), channel(2), 1];
    };
    const linear = (value: number) => (value / 255 <= 0.03928 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4);
    const luminance = ([red, green, blue]: Color) => 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
    const ratioOf = (first: Color, second: Color) => {
        const [dark = 0, light = 0] = [luminance(first), luminance(second)].sort((a, b) => a - b);
        return (light + 0.05) / (dark + 0.05);
    };
    const backgroundOf = (element: Element | null): Color => (element
        ? mix(toColor(getComputedStyle(element).backgroundColor), backgroundOf(element.parentElement))
        : [255, 255, 255, 1]);
    const isRead = (element: Element) => element.checkVisibility({ opacityProperty: true, visibilityProperty: true })
        && element.getBoundingClientRect().width > 1
        && !element.closest(':disabled, script, style');
    const neededRatio = ({ fontSize, fontWeight }: CSSStyleDeclaration) => {
        const size = Number.parseFloat(fontSize);
        return size >= 24 || (size >= 18.66 && Number(fontWeight) >= 700) ? 3 : 4.5;
    };

    const texts: Text[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, node => (node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP));
    while (walker.nextNode()) texts.push(walker.currentNode as Text);

    const lowContrast = texts.flatMap(text => {
        const element = text.parentElement!;
        if (!isRead(element)) return [];
        const style = getComputedStyle(element);
        const background = backgroundOf(element);
        const ratio = ratioOf(mix(toColor(style.color), background), background);
        return ratio < neededRatio(style) ? [`${ratio.toFixed(2)}:1 ${text.textContent!.trim().slice(0, 40)}`] : [];
    });
    return { lowContrast, sideways: document.documentElement.scrollWidth - window.innerWidth };
});
