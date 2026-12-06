import assert from 'node:assert/strict';
import { analyze, example } from '../domain/analysis.js';
import { run } from '../domain/run.js';
import { lengthOf } from '../domain/measure.js';

const sample = example();
const graph = run(sample).graph;
const result = analyze(sample);

export const analysisChecks = {
  'route-split-anchors'() {
    const [row] = result.rows;
    assert.equal(row.status, 'measured');
    assert.ok(!graph.nodes.some(node => node.id === row.from.pixel));
    assert.equal(row.pixels[0], row.from.pixel);
    assert.equal(row.pixels.at(-1), row.to.pixel);
    assert.ok(Math.abs(row.mm - lengthOf(row.pixels, sample.image) * result.scale) < 1e-10);
  },
  'route-around-loop'() {
    const [row] = result.rows;
    const exclude = [row.edges[3]];
    const alt = analyze({ ...sample, routes: [{ ...sample.routes[0], exclude }] }).rows[0];
    assert.equal(alt.status, 'measured');
    assert.ok(!alt.edges.includes(exclude[0]));
    assert.ok(alt.mm > row.mm);
  },
  'route-isolation'() {
    const exclude = graph.edges.filter(edge => edge.path.includes(result.rows[0].from.pixel)).map(({ id }) => id);
    const [row, second] = analyze({ ...sample, routes: [{ ...sample.routes[0], exclude }, { from: [0, 0], to: [0, 0], radius: 0 }] }).rows;
    assert.equal(row.status, 'disconnected');
    assert.equal(second.status, 'unsnapped');
  },
  'route-reversal'() {
    const original = sample.routes[0];
    const [back] = analyze({ ...sample, routes: [{ ...original, from: original.to, to: original.from }] }).rows;
    assert.ok(Math.abs(back.mm - result.rows[0].mm) < 1e-10);
    assert.deepEqual(back.pixels, result.rows[0].pixels.toReversed());
    assert.match(result.svg, /量测路线 1/);
  },
};
