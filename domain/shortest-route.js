import { RouteQueue } from './route-queue.js';

export function shortestRoute(network, from, to) {
  const costs = new Map([[from, 0]]);
  const labels = new Map();
  const queue = new RouteQueue();
  queue.push({ pixel: from, distance: 0 });
  for (let current = queue.pop(); current; current = queue.pop()) {
    if (current.distance !== costs.get(current.pixel)) continue;
    if (current.pixel === to) {
      const pieces = [];
      for (let step = to; step !== from;) {
        const piece = labels.get(step);
        pieces.push(piece);
        step = piece.from;
      }
      pieces.reverse();
      return { pixels: [from, ...pieces.flatMap(piece => piece.section.slice(1))], distance: current.distance,
        edges: pieces.map(({ edge }) => edge) };
    }
    for (const link of network.get(current.pixel)) {
      const distance = current.distance + link.length;
      if (distance >= (costs.get(link.to) ?? Infinity)) continue;
      costs.set(link.to, distance);
      labels.set(link.to, link);
      queue.push({ pixel: link.to, distance });
    }
  }
  return null;
}
