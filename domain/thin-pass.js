import { stencil } from './grid.js';
export function thinPass(image, mask, phase, front) {
  const remove = [];
  for (const index of front) {
    if (!mask[index]) continue;
    const cells = stencil(index, image).map(pos => mask[pos] ?? 0);
    const count = cells.reduce((sum, bit) => sum + bit, 0);
    if (count < 2 || count > 6) continue;
    let transitions = 0;
    for (let k = 0; k < cells.length; k++) if (!cells[k] && cells[(k+1)%8]) transitions++;
    if (transitions !== 1) continue;
    const [n,,e,,s,,w] = cells;
    if (phase === 0 ? (n*e*s || e*s*w) : (n*e*w || n*s*w)) continue;
    remove.push(index);
  }
  for (const i of remove) mask[i] = 0;
  return remove;
}
