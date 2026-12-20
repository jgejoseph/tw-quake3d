import test from 'node:test'
import assert from 'node:assert/strict'
import {analyze,edges} from '../assets/lesson.mjs'

test('phase boundaries use UTC+8, half-open intervals, M threshold and mainshock exclusion',()=>{
  const rows = [
    '03-25 14:59:59','03-25 15:00:00','04-02 11:15:00','04-03 07:58:10',
    '04-04 07:58:10','04-04 07:58:11','04-09 02:21:00','04-16 03:13:00','04-24 07:49:00'
  ].map(t=>'2024-'+t+',121,24,3,10')
  const r=analyze([...rows,'2024-04-03 12:00:00,121,24,2.9,10'].join('\n'))
  assert.deepEqual(r.phases,[1,4,1,1])
  assert.deepEqual(r.days,[1,1,0,0,0,1,0])
  assert.deepEqual(r.magnitudes,[9,0,0,0])
  assert.equal((edges[4]-edges[0])/60000,42769)
})

test('depth bounds include both endpoints and count excluded rows',()=>{
  const rows=[-1,0,150,151,''].map(z=>'2024-04-03 12:00:00,121,24,3,'+z)
  const r=analyze(rows.join('\n'))
  assert.deepEqual(r.points,[[121,0],[121,150]])
  assert.equal(r.excluded,3)
  assert.equal(r.magnitudes[0],5)
})
