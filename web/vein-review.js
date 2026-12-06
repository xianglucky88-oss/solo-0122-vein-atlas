import { byId } from './dom.js';
import { showMetrics } from './metrics.js';
import { showTable } from './table.js';
export function review(result) {
  const graph = result.graph;
  showMetrics(byId('metrics'), [['连通分量',graph.components],['独立闭环',graph.cycles],['保留长度',`${graph.lengthMm.toFixed(2)} mm`],['剔除短刺',graph.removed.length]]);
  const row = (edge, state) => [edge.id, edge.from, edge.to, edge.mm.toFixed(2), state];
  showTable(byId('evidence'),['路径','起点 ID','终点 ID','长度（mm）','状态'],[...graph.edges.slice(0,250).map(edge => row(edge,'保留')),...graph.removed.slice(0,100).map(edge => row(edge,'短刺'))]);
}
