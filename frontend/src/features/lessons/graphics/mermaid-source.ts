import type { Graphic } from '../lesson-types';

type Flow = Extract<Graphic, { kind: 'flow' }>;

const quote = (label: string) => label.replaceAll('"', '#quot;');

export function mermaidSource(graphic: Flow): string {
  const nodeNames = graphic.nodes.map((node, position) => [node.id, `n${position}`] as const);
  const index = new Map(nodeNames);
  const nodeOf = (id: string) => {
    const name = index.get(id);
    if (name === undefined) {
      const message = `Flow edge names unknown node "${id}"`;
      throw new Error(message);
    }
    return name;
  };

  const nodes = graphic.nodes.map(node => {
    const nodeLine = `  ${nodeOf(node.id)}["${quote(node.label)}"]`;
    return nodeLine;
  });
  const edges = graphic.edges.map(edge => {
    const arrow = edge.label === undefined ? '-->' : `-->|"${quote(edge.label)}"|`;
    const edgeLine = `  ${nodeOf(edge.from)} ${arrow} ${nodeOf(edge.to)}`;
    return edgeLine;
  });
  const highlight = graphic.highlight === undefined ? [] : [`  style ${nodeOf(graphic.highlight)} stroke-width:3px`];

  // Top-down, because a left-to-right flow of three columns is wider than the 343 px column at 375 px.
  const lines = ['flowchart TB', ...nodes, ...edges, ...highlight];
  const source = lines.join('\n');
  return source;
}
