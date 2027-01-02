import meta from './catalog-meta.mjs'

export const total = meta.default.count + meta.rest.count
export function columns(buffer) {
  const header = new Uint32Array(buffer,0,8)
  const n = header[2]
  if (header.join() !== [0x42515754,1,n,1000,1000,100,100,0].join() ||
      buffer.byteLength !== 32 + 20*n) throw Error('地震資料格式或長度不符')
  return [0,4,8,12,16,18].map(offset => offset<16
    ? new Int32Array(buffer,32+offset*n,n)
    : new Uint16Array(buffer,32+offset*n,n))
}

export function merge(defaultBin,restBin) {
  const a = columns(defaultBin), b = columns(restBin)
  const result = new ArrayBuffer(32 + 20*total)
  const header = new Uint32Array(result,0,8)
  header.set(new Uint32Array(defaultBin,0,8))
  header[2] = total
  const out = columns(result)
  const ties = new Set(meta.defaultFirst)
  for (let k=0,i=0,j=0;k<total;k++) {
    const first = j===b[0].length || (i<a[0].length &&
      (a[0][i]<b[0][j] || (a[0][i]===b[0][j] &&
        (a[1][i]<b[1][j] || (a[1][i]===b[1][j] && ties.has(k))))))
    const input = first ? a : b
    const row = first ? i++ : j++
    for (let c=0;c<6;c++) out[c][k]=input[c][row]
  }
  return result
}

export function createCatalog(fetchBin,decode,readCSV) {
  let initial, complete, pending
  async function part(name,progress) {
    const buffer = await fetchBin('./data/earthquakes.'+name+'.bin',progress)
    if (columns(buffer)[0].length!==meta[name].count) throw Error('地震筆數不符')
    if (globalThis.crypto?.subtle) {
      const hash = await crypto.subtle.digest('SHA-256',buffer)
      const hex = Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')
      if (hex!==meta[name].sha) throw Error('地震目錄版本不符')
    }
    return buffer
  }
  async function load(full,progress,painted) {
    let buffer
    try {
      initial ??= await part('default',progress)
      buffer = full ? merge(initial,await part('rest',progress)) : initial
    } catch (error) {
      console.warn('地震資料讀取失敗，改讀 CSV',error)
    }
    await painted
    if (buffer && !full) return decode(buffer)
    const data = buffer ? decode(buffer) : await readCSV(progress)
    if (data.n!==total) throw Error('完整地震資料筆數不符')
    initial=null
    complete=true
    return data
  }
  return {
    get complete(){ return !!complete },
    load(full,progress,painted) {
      return pending ??= load(full,progress,painted).finally(()=>{pending=null})
    }
  }
}
