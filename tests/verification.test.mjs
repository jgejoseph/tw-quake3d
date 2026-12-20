import test from 'node:test'
import assert from 'node:assert/strict'
import {frame,parse,routes,sample} from '../assets/geometry.mjs'
test('east to west endpoints, perpendicular offsets and finite intersections',()=>{
  for(const line of Object.values(routes)){
    const f=frame(line)
    assert.ok(f.project(...line)[0]===0)
    assert.ok(Math.abs(f.project(...line.slice(2))[0]-f.length)<1e-8)
  }
  const f=frame([122,24,120,24])
  assert.ok(Math.abs(f.project(121,25)[1]+111.32)<1e-8)
  assert.deepEqual(f.crossings([[119,23],[119,25]]),[])
  assert.ok(Math.abs(f.crossings([[121,23],[121,25]])[0]-f.length/2)<1e-8)
})
test('reject invalid coordinates and preserve missing model data',()=>{
  for(const s of ['foo','120,23,120,23','118,28,120,23','120,24,121']) assert.equal(parse(s),undefined)
  const grid={lon0:120,lat0:22,dlon:1,dlat:1,cols:2,rows:2,depth:[10,20,null,40]}
  assert.equal(sample(grid,120,23),null)
  assert.equal(sample(grid,121,23),40)
  assert.equal(sample(grid,122,22),undefined)
})
import {ratio} from '../assets/energy.mjs'
test('energy relative to magnitude five',()=>{
  assert.deepEqual([3,5,6,7,8].map(m=>+ratio(m).toFixed(3)),[.001,1,31.623,1000,31622.777])
})
import {cumulative} from '../assets/frequency.mjs'
test('cumulative counts at inclusive magnitude, longitude and decade edges',()=>{
  const data={lonA:[120,121,122],yearA:[1999.9,2000,2010],magA:[3.4,4,8.1]}
  const counts=(region,decade)=>cumulative([0,1,2],data,region,decade)
  assert.deepEqual(counts('all').slice(6,10),[3,2,2,1])
  assert.equal(counts('east')[0],2)
  assert.equal(counts('west')[0],1)
  assert.equal(counts('east','2000')[8],1)
  assert.equal(counts('west','2000')[0],0)
})
import {countyEdges} from '../assets/geometry.mjs'
test('county boundaries omit coastlines',()=>{
  const polygon=(code,ring)=>({geometry:{type:'Polygon',coordinates:[ring]},properties:{code}})
  const edges=countyEdges([polygon('a',[[1,0],[2,0],[1,1],[1,0]]),polygon('b',[[1,1],[2,0],[2,1],[1,1]])])
  assert.deepEqual(edges,[[[1,1],[2,0]]])
})
