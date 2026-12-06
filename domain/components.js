export function components(graph) {
  const links = new Map(graph.nodes.map(node => [node.id, []]));
  for (const edge of graph.edges) { links.get(edge.from).push(edge.to); links.get(edge.to).push(edge.from); }
  const membership = new Map();
  let count = 0;
  for (const node of graph.nodes) {
    if (membership.has(node.id)) continue;
    const queue = [node.id]; membership.set(node.id, ++count);
    for (let head = 0; head < queue.length; head++) for (const next of links.get(queue[head])) {
      if (!membership.has(next)) { membership.set(next, count); queue.push(next); }
    }
  }
  return { count, membership };
}
