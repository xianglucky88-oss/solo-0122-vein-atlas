import { mountAnalysis } from './analysis-panel.js';
import { fetchDemo, submit } from './api.js';
import { byId } from './dom.js';
import { exclusive } from './busy.js';
import { report } from './status.js';
import { download, downloadJson } from './download.js';
import { readJsonFile } from './import-json.js';
import { readPgm } from './pgm.js';
import { canvasPoint } from './canvas.js';
import { showVein } from './vein-view.js';
import { review } from './vein-review.js';
const canvas = byId('preview');
const keys = ['lower','upper','spur','mm'];
const call = exclusive(byId('workspace'));
let result, visual;
const preferences = () => Object.fromEntries(keys.map(key => [key, byId(key).valueAsNumber]));
function render() {
  if (!result) return;
  visual = showVein(canvas,result,byId('view').value);
  byId('inspect').textContent = '点击图像读取像素证据。';
}
async function update(input) {
  const next = await submit(input);
  result = next;
  for (const key of keys) byId(key).value = next.settings[key];
  render(); review(next);
  report(`脉线已更新 · ${result.graph.edges.length} 条保留路径`);
}
const reset = () => call(async () => update(await fetchDemo()));
byId('demo').onclick = reset;
byId('load').onchange = event => call(async () => {
  try { await update(await readJsonFile(event.target.files[0])); } finally { event.target.value = ''; }
});
byId('pgm').onchange = event => call(async () => {
  try { await update({image: await readPgm(event.target.files[0]), settings: preferences()}); } finally { event.target.value = ''; }
});
byId('apply').onclick = () => result && call(() => update({ image: result.image, settings: preferences() }));
byId('view').onchange = render;
byId('svg').onclick = () => result && download('叶脉中心线.svg',result.svg,'image/svg+xml');
byId('json').onclick = () => result && downloadJson('叶脉路径.json',result.graph);
canvas.onclick = event => {
  if (!result) return;
  const [x,y] = canvasPoint(canvas,event);
  const u = Math.floor((x-visual.left)/visual.scale), v = Math.floor((y-visual.top)/visual.scale);
  if (u < 0 || v < 0 || u >= result.image.width || v >= result.image.height) return;
  const i = u + v * result.image.width;
  const node = result.graph.nodes.find(it => it.id === i);
  byId('inspect').textContent = `像素 (${u}, ${v}) · 灰度 ${result.image.pixels[i]} · ${result.thin[i] ? '中心线' : '中心线外'}${node ? ` · 节点 ${node.id} · 度数 ${node.degree}` : ''}`;
};
reset();

mountAnalysis({ hidden: ['image'], fromCurrent: () => result && ({ image: result.image, settings: preferences() }) });
