import type { Graphic } from '../lesson-types';

const LABEL_LINE_CHARS = 15;

// Chart.js draws an array label as one line per item, so a long label wraps
// instead of clipping on the left at 375 px.
const canFitOnLine = (line: string | undefined, word: string): boolean =>
  line !== undefined && `${line} ${word}`.length <= LABEL_LINE_CHARS;

export function wrapLabel(label: string): string[] {
  const lines: string[] = [];
  let last: string | undefined;
  const words = label.split(' ');
  for (const word of words) {
    if (canFitOnLine(last, word)) {
      last += ` ${word}`;
    } else {
      if (last !== undefined) {lines.push(last);}
      last = word;
    }
  }
  if (last !== undefined) {lines.push(last);}
  return lines;
}

export function barChartConfig(graphic: Extract<Graphic, { kind: 'bars' }>, colors: { bar: string; text: string }) {
  const labels = graphic.bars.map(bar => {
    const labelLines = wrapLabel(bar.label);
    return labelLines;
  });
  const values = graphic.bars.map(bar => bar.value);
  const config = {
    data: {
      labels,
      datasets: [{ label: graphic.unit, data: values, backgroundColor: colors.bar }],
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
  return config;
}
