import { array, object, number, requireInput } from './input.js';
import { demo } from './demo.js';
import { run } from './run.js';
import { snapAnchor, splitNetwork } from './route-graph.js';
import { shortestRoute } from './shortest-route.js';
import { graphSvg } from './graph-svg.js';

export function example() {
  return { ...demo(), routes: [{ from: [25, 44], to: [82, 44], radius: 4 }, { from: [28, 65], to: [39, 22], radius: 4 }] };
}

function coordinate(input, image) {
  const [x, y] = array(input, 2, 2, '像素坐标');
  return [number(x, 0, image.width - 1, '像素横坐标'), number(y, 0, image.height - 1, '像素纵坐标')];
}

export function analyze(value) {
  const input = object(value, '脉线量测');
  const requests = array(input.routes, 1, 12, '路线');
  const { image, settings, graph } = run(input);
  const edgeIds = new Set(graph.edges.map(({ id }) => id));
  const rows = requests.map(request => {
    const entry = object(request, '路线');
    const radius = number(entry.radius, 0, 32, '吸附距离');
    const from = snapAnchor(graph, image, coordinate(entry.from, image), radius);
    const to = snapAnchor(graph, image, coordinate(entry.to, image), radius);
    const excluded = new Set(array(entry.exclude ?? [], 0, 32, '排除脉段').map(id => number(id, 1, image.width * image.height * 4, '脉段 ID', true)));
    for (const id of excluded) requireInput(edgeIds.has(id), `保留图中没有脉段 ${id}`);
    if (!from || !to) return { status: 'unsnapped', from, to };
    const network = splitNetwork(graph, image, [from.pixel, to.pixel], excluded);
    const route = shortestRoute(network, from.pixel, to.pixel);
    if (!route) return { status: 'disconnected', from, to };
    return { status: 'measured', from, to, mm: route.distance * settings.mm, ...route };
  });
  return { rows, scale: settings.mm, svg: graphSvg(image, graph, rows) };
}
