import { stencil } from './grid.js';
export function adjacency(image, mask) {
  const graph = new Map();
  for (const [index, bit] of mask.entries()) {
    if (!bit) continue;
    const neighbors = stencil(index, image);
    graph.set(index, neighbors.filter((next, k) => {
      if (!mask[next]) return false;
      return k % 2 === 0 || (!mask[neighbors[(k+7)%8]] && !mask[neighbors[(k+1)%8]]);
    }));
  }
  return graph;
}
