export const ring = [[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
export const at = (x, y, image) => x < 0 || y < 0 || x >= image.width || y >= image.height ? -1 : y * image.width + x;
export const xy = (index, image) => [index % image.width, Math.floor(index / image.width)];
export function stencil(index, image) {
  const [x,y] = xy(index, image);
  return ring.map(([dx,dy]) => at(x+dx,y+dy,image));
}
