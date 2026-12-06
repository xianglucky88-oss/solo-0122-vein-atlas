import assert from 'node:assert/strict';
import { demo } from '../domain/demo.js';
import { run } from '../domain/run.js';
const input = demo();
const result = run(input);
const size = result.image.width;
const raw = run({ ...input, settings: {...input.settings, spur:0} });
function count(bits) { return bits.reduce((a,b) => a+b,0); }
export const verifications = {
  input() { assert.equal(result.image.pixels.length,input.image.width*input.image.height); assert.throws(() => run({ ...input,image:{...input.image,pixels:[0]} })); },
  threshold() { assert.equal(result.mask[75*size+74],0); assert.ok(count(result.mask)>100); },
  skeleton() { assert.ok(count(result.thin)>60); assert.ok(count(result.thin)<count(result.mask)); },
  adjacency() { assert.ok(result.graph.edges.every(edge => edge.path.length >= 2)); assert.ok(result.graph.edges.every(edge => edge.path.every(i => result.thin[i]))); },
  junctions() { assert.ok(raw.graph.nodes.some(node => node.kind==='fork' && node.degree>=3)); assert.ok(raw.graph.nodes.some(node => node.kind==='tip' && node.degree===1)); },
  cycles() { assert.ok(result.graph.cycles>0); assert.equal(result.graph.cycles,raw.graph.cycles); },
  prune() { assert.ok(result.graph.removed.length>0); assert.ok(result.graph.edges.length<raw.graph.edges.length); },
  groups() { assert.equal(result.graph.components,1); assert.equal(run({...input, settings:{...input.settings,lower:0,upper:1}}).graph.components,0); },
  scale() { const value = run({...input,settings:{...input.settings,mm:input.settings.mm*2}}); assert.equal(value.graph.lengthMm,2*result.graph.lengthMm); },
  export() { assert.ok(result.svg.includes('<polyline')); assert.equal(result.svg,run(JSON.parse(JSON.stringify(input))).svg); },
};
