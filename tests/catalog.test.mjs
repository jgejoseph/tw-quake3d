import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {columns,merge,createCatalog,total} from '../assets/catalog.mjs'
import meta from '../assets/catalog-meta.mjs'

const read = name => readFileSync(new URL('../data/earthquakes.'+name,import.meta.url))
const full=read('bin'), first=read('default.bin'), rest=read('rest.bin')
const bytes = b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)

test('TWQB v1 and CSV agree on count, chronology, timestamps and all measurements',()=>{
  const lines=read('csv').toString().trimEnd().split(/\r?\n/)
  assert.equal(lines.shift(),'datetime,lon,lat,magnitude,depth_km')
  assert.equal(full.toString('ascii',0,4),'TWQB')
  assert.equal(full.readUInt32LE(4),1)
  assert.equal(full.readUInt32LE(8),lines.length)
  const [date,time,x,y,m,d]=columns(bytes(full))
  let previous=''
  for(const [i,line] of lines.entries()){
    const [stamp,lon,lat,mag,dep]=line.split(',')
    if(stamp<previous || date[i]!==Number(stamp.slice(0,10).replaceAll('-','')) ||
       time[i]!==Number(stamp.slice(11).replaceAll(':','')) ||
       x[i]/1000!==+lon || y[i]/1000!==+lat || m[i]/100!==+mag || d[i]/100!==+dep)
      assert.fail('CSV row '+(i+2))
    previous=stamp
  }
  assert.equal(meta.through,previous.slice(0,10))
})

test('partitions are disjoint and reassemble byte-for-byte including same-second events',()=>{
  assert.equal(full.readUInt32LE(8),total)
  for(const [name,buf] of [['default',first],['rest',rest]]){
    assert.equal(createHash('sha256').update(buf).digest('hex'),meta[name].sha)
    const [date,,,,mag]=columns(bytes(buf))
    assert.equal(date.length,meta[name].count)
    assert.ok(date.every((day,i)=>(day>=19900101 && mag[i]>=300)===(name==='default')))
  }
  assert.ok(full.equals(Buffer.from(merge(bytes(first),bytes(rest)))))
})

test('one in-flight upgrade, failed CSV leaves original state retryable',async()=>{
  let attempts=0
  const catalog=createCatalog(async url=>{
    if(url.includes('default'))return bytes(first)
    if(++attempts===1)return new ArrayBuffer(2)
    return bytes(rest)
  },buf=>({n:columns(buf)[0].length}),async()=>{throw Error('CSV offline')})
  assert.equal((await catalog.load(false)).n,meta.default.count)
  const upgrade=catalog.load(true)
  assert.equal(upgrade,catalog.load(true))
  await assert.rejects(upgrade,/CSV offline/)
  assert.equal(catalog.complete,false)
  assert.equal((await catalog.load(true)).n,total)
  assert.equal(attempts,2)
  assert.equal(catalog.complete,true)
})
