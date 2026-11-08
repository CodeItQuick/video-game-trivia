import type { Graphic } from '../lesson-types';

export function barChartConfig(graphic: Extract<Graphic, { kind: 'bars' }>, colors: { bar: string; text: string }) {
  return {
    data: {
      labels: graphic.bars.map(bar => bar.label),
      datasets: [{ label: graphic.unit, data: graphic.bars.map(bar => bar.value), backgroundColor: colors.bar }],
    },
    options: {
      indexAxis: 'y' as const,
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { min: 0, ticks: { color: colors.text }, title: { display: true, text: graphic.unit, color: colors.text } },
        y: { ticks: { color: colors.text } },
      },
      plugins: { legend: { display: false } },
    },
  };
}
