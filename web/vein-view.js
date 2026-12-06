import { drawRaster } from './raster-view.js';
export function showVein(canvas, result, mode) {
  const { image, mask, thin, graph } = result;
  const visual = drawRaster(canvas, image, i => {
    const g = image.pixels[i];
    if (mode === 'mask') return mask[i] ? [100,176,157] : [29,54,52];
    if (mode === 'thin') return thin[i] ? [243,210,124] : [29,54,52];
    if (mode === 'raw') return [g,g,g];
    return [Math.round(g*0.85), Math.round(g*0.91), Math.round(g*0.82)];
  }, '#223432');
  if (mode !== 'graph') return visual;
  const { ctx, scale } = visual;
  ctx.strokeStyle = '#087f79'; ctx.lineWidth = 1.6 / scale; ctx.beginPath();
  for (const { path } of graph.edges) for (const [k,index] of path.entries()) {
    const point = [index % image.width+0.5, Math.floor(index/image.width)+0.5];
    if (k === 0) ctx.moveTo(...point); else ctx.lineTo(...point);
  }
  ctx.stroke();
  for (const node of graph.nodes) {
    ctx.fillStyle = node.kind === 'fork' ? '#a3462d' : '#195a51';
    ctx.beginPath(); ctx.arc(node.point[0]+0.5,node.point[1]+0.5,3/scale,0,2*Math.PI); ctx.fill();
  }
  return visual;
}
