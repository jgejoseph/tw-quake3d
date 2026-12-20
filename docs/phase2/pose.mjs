// Run with node docs/phase2/pose.mjs. No WebGL context needed for URL parsing.
import assert from 'node:assert/strict';
import {installExport} from '../../assets/export.js';
globalThis.document = { getElementById: () => ({}) };
function restored(pose) {
  globalThis.location = {search: '?pose=' + pose};
  let result;
  installExport(null, null, (position, target) => { result = [...position, ...target]; }, () => {});
  return result;
}
for (const pose of [
  '0,1,0,0,0,0', '0,4001,0,0,0,0', '100,-100,0,0,-165,0',
  '0,100,0,999,0,0', '0,100,0,0,-321,0', '0,100,0,0,0,335',
  'NaN,100,0,0,0,0', '0,Infinity,0,0,0,0', 'bad', '100,10,0,0,20,0',
]) assert.equal(restored(pose), undefined, pose);
for (const pose of [
  '0,80,0,0,0,0', '0,4000,0,0,0,0', '850,720,350,0,-60,20',
  '1150,60,-50,0,-165,-50', '0,1700,470,0,-60,20',
]) assert.deepEqual(restored(pose), pose.split(',').map(Number));
