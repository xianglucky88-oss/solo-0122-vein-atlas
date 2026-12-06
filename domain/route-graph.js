import { xy } from './grid.js';

export function snapAnchor(graph, image, coordinate, radius) {
  const [x, y] = coordinate;
  let nearest = null;
  let best = radius ** 2;
  const visited = new Set();
  function consider(index) {
    if (visited.has(index)) return;
    visited.add(index);
    const [u, v] = xy(index, image);
    const square = (u - x) ** 2 + (v - y) ** 2;
    if (square < best || (square === best && (nearest === null || index < nearest))) {
      best = square;
      nearest = index;
    }
  }
  for (const node of graph.nodes) consider(node.id);
  for (const edge of graph.edges) for (const pixel of edge.path) consider(pixel);
  return nearest === null ? null : { pixel: nearest, point: xy(nearest, image), errorPx: Math.sqrt(best) };
}

export function splitNetwork(graph, image, anchors, exclusions) {
  const cuts = new Set(anchors);
  const vertices = new Map(graph.nodes.map(node => [node.id, []]));
  for (const pixel of cuts) if (!vertices.has(pixel)) vertices.set(pixel, []);
  for (const edge of graph.edges) {
    if (exclusions.has(edge.id)) continue;
    let start = 0;
    let length = 0;
    for (let step = 1; step < edge.path.length; step += 1) {
      const previous = xy(edge.path[step - 1], image);
      const current = xy(edge.path[step], image);
      length += Math.hypot(current[0] - previous[0], current[1] - previous[1]);
      const to = edge.path[step];
      if (step < edge.path.length - 1 && !cuts.has(to)) continue;
      const from = edge.path[start];
      const section = edge.path.slice(start, step + 1);
      vertices.get(from).push({ from, to, length, section, edge: edge.id });
      vertices.get(to).push({ from: to, to: from, length, section: section.toReversed(), edge: edge.id });
      start = step;
      length = 0;
    }
  }
  return vertices;
}
