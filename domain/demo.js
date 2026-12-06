export function demo() {
  const width = 110, height = 86;
  const pixels = Array.from({ length: width * height }, (_, i) => {
    const x = i % width, y = Math.floor(i / width);
    return Math.round(205 + 37 * Math.min(1, ((x-55)/65)**2 + ((y-43)/49)**2));
  });
  function ink(x,y,r=1) {
    for (let j = -r; j<=r; j++) for (let i = -r; i<=r; i++) pixels[(y+j)*width+x+i] = 53 + Math.abs(i)*17 + Math.abs(j)*11;
  }
  function line(a,b,r=1) {
    const n = Math.max(Math.abs(b[0]-a[0]), Math.abs(b[1]-a[1]));
    for (let i = 0; i <= n; i++) ink(Math.round(a[0]+(b[0]-a[0])*i/n), Math.round(a[1]+(b[1]-a[1])*i/n), r);
  }
  const pairs = [[[7,44],[99,43]],[[25,44],[39,21]],[[39,21],[70,21]],[[70,21],[82,44]],[[37,44],[27,67]],[[58,44],[50,69]],[[73,44],[85,65]],[[47,44],[47,40]],[[49,21],[54,12]],[[70,21],[78,13]]];
  for (const [a,b] of pairs) line(a,b);
  pixels[75*width+74] = 180;
  return { image: { width, height, pixels }, settings: { lower: 103, upper: 185, spur: 6, mm: 0.12 } };
}
