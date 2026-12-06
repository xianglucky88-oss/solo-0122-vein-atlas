export function reportGraph(graph, components, scale) {
  return {
    nodes: graph.nodes.map(node => ({...node, component: components.membership.get(node.id)})),
    edges: graph.edges.map(edge => ({...edge, mm: edge.length * scale, component: components.membership.get(edge.from)})),
    removed: graph.removed.map(edge => ({...edge, mm: edge.length * scale})),
    components: components.count,
    cycles: graph.edges.length - graph.nodes.length + components.count,
    lengthMm: graph.edges.reduce((total, edge) => total + edge.length * scale, 0),
  };
}
