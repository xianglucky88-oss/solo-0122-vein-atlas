import { xy } from './grid.js';
export function lengthOf(path, image) {
  let length = 0;
  for (let i = 1; i < path.length; i++) {
    const [u,v] = xy(path[i-1], image), [x,y] = xy(path[i], image);
    length += Math.hypot(x-u, y-v);
  }
  return length;
}
