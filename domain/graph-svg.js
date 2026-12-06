import { xy } from './grid.js';
export function graphSvg(image, graph, routes = []) {
  const lines = graph.edges.map(edge => `<polyline id="vein-${edge.id}" points="${edge.path.map(index => xy(index, image).map(n => n+0.5).join(',')).join(' ')}"/>`).join('');
  const spots = graph.nodes.filter(node => node.degree === 0).map(({ point: [x,y] }) => `<circle cx="${x+0.5}" cy="${y+0.5}" r="0.4"/>`).join('');
  const palette = ['#a32c4c', '#155eaa', '#99521c', '#206632'];
  const overlay = routes.map(({ pixels }, i) => {
    if (!pixels) return '';
    const points = pixels.map(index => xy(index, image).map(value => value + 0.5));
    const color = palette[i % palette.length];
    const line = `<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="1.15"/>`;
    const anchors = [points[0], points.at(-1)].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${color}"/>`);
    return `<g><title>量测路线 ${i + 1}</title>${line}${anchors.join('')}</g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${image.width} ${image.height}"><title>叶脉中心线</title><g fill="none" stroke="#24454b" stroke-width="0.65">${lines}${spots}</g>${overlay}</svg>`;
}
