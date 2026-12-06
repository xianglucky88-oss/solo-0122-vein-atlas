import { stencil } from './grid.js';
import { thinPass } from './thin-pass.js';
export function skeleton(image, region) {
  const mask = region.slice();
  const pending = [new Set(), new Set()];
  for (const [i, bit] of mask.entries()) if (bit) { pending[0].add(i); pending[1].add(i); }
  let changed;
  do {
    changed = 0;
    for (const phase of [0, 1]) {
      const removed = thinPass(image, mask, phase, pending[phase]);
      pending[phase].clear();
      changed += removed.length;
      for (const i of removed) for (const next of stencil(i, image)) {
        if (mask[next]) { pending[0].add(next); pending[1].add(next); }
      }
    }
  } while (changed);
  return mask;
}
