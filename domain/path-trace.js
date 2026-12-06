const key = (a,b) => a < b ? `${a}:${b}` : `${b}:${a}`;
export function pathTracer(graph) {
  const visited = new Set();
  return function trace(start, direction, nodes) {
    if (visited.has(key(start, direction))) return null;
    const path = [start];
    let previous = start, position = direction;
    for (;;) {
      visited.add(key(previous, position));
      path.push(position);
      if (nodes.has(position)) return path;
      const next = graph.get(position).find(candidate => candidate !== previous);
      previous = position; position = next;
    }
  };
}
