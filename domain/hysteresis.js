import { stencil } from './grid.js';
export function hysteresis(image, threshold) {
  const mask = new Uint8Array(image.pixels.length);
  const queue = [];
  for (const [i, sample] of image.pixels.entries()) {
    if (sample <= threshold.lower) { mask[i] = 1; queue.push(i); }
  }
  for (let head = 0; head < queue.length; head++) {
    for (const candidate of stencil(queue[head], image)) {
      if (candidate < 0 || mask[candidate] || image.pixels[candidate] > threshold.upper) continue;
      mask[candidate] = 1; queue.push(candidate);
    }
  }
  return mask;
}
