import type { Graphic } from '../lesson-types';

const LABEL_LINE_CHARS = 15;

// Chart.js draws an array label as one line per item, so a long label wraps
// instead of clipping on the left at 375 px.
export function wrapLabel(label: string): string[] {
  return label.split(' ').reduce<string[]>((lines, word) => {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= LABEL_LINE_CHARS) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else {
      lines.push(word);
    }
    return lines;
  }, []);
}

export function barChartConfig(graphic: Extract<Graphic, { kind: 'bars' }>, colors: { bar: string; text: string }) {
  return {
    data: {
      labels: graphic.bars.map(bar => wrapLabel(bar.label)),
      datasets: [{ label: graphic.unit, data: graphic.bars.map(bar => bar.value), backgroundColor: colors.bar }],
    },
    options: {
      indexAxis: 'y' as const,
      responsive: true,
      maintainAspectRatio: false,
      // QUIZ-710. Chart.js grows the bars from zero in JavaScript, past the reduced-motion guard in style.css.
      animation: false as const,
      scales: {
        x: { min: 0, ticks: { color: colors.text }, title: { display: true, text: graphic.unit, color: colors.text } },
        y: { ticks: { color: colors.text, autoSkip: false } },
      },
      plugins: { legend: { display: false } },
    },
  };
}
