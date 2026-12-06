import { adjacency } from './adjacency.js';
import { pathTracer } from './path-trace.js';
import { lengthOf } from './measure.js';
import { xy } from './grid.js';
export function network(image, mask) {
  const neighbors = adjacency(image, mask);
  const nodes = new Map();
  const edges = [];
  const trace = pathTracer(neighbors);
  function node(index, kind, degree) { nodes.set(index, { id: index, kind, degree, point: xy(index, image) }); }
  function connect(index) {
    for (const neighbor of neighbors.get(index)) {
      const path = trace(index, neighbor, nodes);
      if (path) edges.push({ id: edges.length + 1, from: index, to: path.at(-1), length: lengthOf(path, image), path });
    }
  }
  for (const [index, choices] of neighbors) {
    if (choices.length !== 2) node(index, choices.length > 2 ? 'fork' : choices.length ? 'tip' : 'spot', choices.length);
  }
  for (const index of nodes.keys()) connect(index);
  const covered = new Set(edges.flatMap(edge => edge.path));
  for (const [index, choices] of neighbors) {
    if (nodes.has(index) || covered.has(index)) continue;
    node(index, 'loop', choices.length); connect(index);
    for (const pixel of edges.at(-1).path) covered.add(pixel);
  }
  return { nodes: [...nodes.values()], edges };
}
