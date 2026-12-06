import { xy } from './grid.js';
export function graphSvg(image, graph) {
  const lines = graph.edges.map(edge => `<polyline id="vein-${edge.id}" points="${edge.path.map(index => xy(index, image).map(n => n+0.5).join(',')).join(' ')}"/>`).join('');
  const spots = graph.nodes.filter(node => node.degree === 0).map(({ point: [x,y] }) => `<circle cx="${x+0.5}" cy="${y+0.5}" r="0.4"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${image.width} ${image.height}"><title>叶脉中心线</title><g fill="none" stroke="#24454b" stroke-width="0.65">${lines}${spots}</g></svg>`;
}
