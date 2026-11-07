import type { Graphic } from '../lesson-types';

type Flow = Extract<Graphic, { kind: 'flow' }>;

const quote = (label: string) => label.replace(/"/g, '#quot;');

export function mermaidSource(graphic: Flow): string {
  const index = new Map(graphic.nodes.map((node, position) => [node.id, `n${position}`]));
  const nodeOf = (id: string) => {
    const name = index.get(id);
    if (name === undefined) throw new Error(`Flow edge names unknown node "${id}"`);
    return name;
  };

  const nodes = graphic.nodes.map(node => `  ${nodeOf(node.id)}["${quote(node.label)}"]`);
  const edges = graphic.edges.map(edge => {
    const arrow = edge.label === undefined ? '-->' : `-->|"${quote(edge.label)}"|`;
    return `  ${nodeOf(edge.from)} ${arrow} ${nodeOf(edge.to)}`;
  });
  const highlight = graphic.highlight === undefined ? [] : [`  style ${nodeOf(graphic.highlight)} stroke-width:3px`];

  return ['flowchart LR', ...nodes, ...edges, ...highlight].join('\n');
}
