import { object } from './input.js';
import { raster } from './raster.js';
import { options } from './options.js';
import { hysteresis } from './hysteresis.js';
import { skeleton } from './skeleton.js';
import { network } from './network.js';
import { prune } from './prune.js';
import { components } from './components.js';
import { reportGraph } from './report.js';
import { graphSvg } from './graph-svg.js';
export function run(input) {
  const config = object(input, '叶片输入');
  const image = raster(config.image), settings = options(config.settings);
  const mask = hysteresis(image, settings);
  const thin = skeleton(image, mask);
  const topology = network(image, thin);
  const pruned = prune(topology, settings.spur);
  const graph = reportGraph(pruned, components(pruned), settings.mm);
  return { image, settings, mask: [...mask], thin: [...thin], graph, svg: graphSvg(image, graph) };
}
