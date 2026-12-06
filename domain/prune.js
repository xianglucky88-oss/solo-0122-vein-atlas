export function prune(graph, threshold) {
  const nodes = new Map(graph.nodes.map(node => [node.id, node]));
  const dropped = new Set();
  const retained = [], removed = [];
  for (const edge of graph.edges) {
    const ends = [nodes.get(edge.from), nodes.get(edge.to)];
    const tip = ends.find(node => node.kind === 'tip');
    if (edge.length < threshold && tip && ends.some(node => node.kind === 'fork')) {
      dropped.add(tip.id); removed.push(edge);
    } else retained.push(edge);
  }
  const degree = new Map();
  for (const edge of retained) for (const id of [edge.from,edge.to]) degree.set(id, (degree.get(id) ?? 0) + 1);
  return { edges: retained, removed, nodes: graph.nodes.filter(node => !dropped.has(node.id)).map(node => ({ ...node, degree: degree.get(node.id) ?? 0 })) };
}
