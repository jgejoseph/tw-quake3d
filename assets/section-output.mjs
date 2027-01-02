import {brand} from './brand.mjs'
const $=id=>document.getElementById(id)

function notes(){
  return [
    $('endpoints').textContent, $('sectionInfo').textContent,
    '深度 0–200 km · 震源點為觀測，大小依規模',
    '青色實線為地表 · 白色虛線為 Slab2 模型推論，無資料處留白。淡線為縣市界，▼ 為斷層示意交點。',
    $('layers').textContent,
    '中央氣象署地震目錄 · 取得 2026-11-10、11、2027-01-02',
    'NOAA 地形、USGS 板塊、地礦中心斷層、國土測繪中心縣市界 · 取得日未記載',
    '早期小震紀錄不完整。非即時、非預警、非預測。'
  ]
}

function sectionImage(plot,lines){
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  const x=1390, limit=720
  ctx.font='32px sans-serif'
  const paragraphs=lines.map(text=>{
    const rows=['']
    for(const part of text.match(/垂直 ×[12]|[0-9A-Za-z.,–-]+|./gu)){
      if(ctx.measureText(rows.at(-1)+part).width>limit) rows.push('')
      rows[rows.length-1]+=part
    }
    return rows
  })
  canvas.width=2160
  canvas.height=Math.max(1440,440+paragraphs.flat().length*46+paragraphs.length*24)
  ctx.fillStyle='#101c30'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(plot,32,54)
  ctx.font='bold 48px sans-serif'
  ctx.fillStyle='#80e6dd'
  ctx.fillText('A–A′ 地震剖面',x,96)
  ctx.font='32px sans-serif'
  let y=170
  for(const [i,rows] of paragraphs.entries()){
    ctx.fillStyle=i<2?'#a9f6eb':'#e4edff'
    for(const row of rows){
      ctx.fillText(row,x,y)
      y+=46
    }
    y+=24
    if(i!==1) continue
    const swatches=[...$('legendSwatches').querySelectorAll('.sw')]
    if(swatches.length){
      ctx.font='26px sans-serif'
      swatches.forEach((item,j)=>{
        const left=x+j%3*240,top=y+Math.floor(j/3)*46
        ctx.fillStyle=item.style.background
        ctx.fillRect(left,top-23,24,24)
        ctx.fillStyle='#e4edff'
        ctx.fillText(item.parentElement.textContent,left+34,top,198)
      })
      ctx.font='32px sans-serif'
      y+=Math.ceil(swatches.length/3)*46+18
    }else{
      const colors=[...$('legendStrip').children]
      colors.forEach((item,j)=>{
        ctx.fillStyle=item.style.background
        ctx.fillRect(x+j*limit/colors.length,y-22,Math.ceil(limit/colors.length),24)
      })
      ctx.fillStyle='#e4edff'
      ctx.fillText('早期 → 晚期',x,y+46)
      y+=110
    }
  }
  return brand(canvas,30,24)
}

export function installSectionOutput(redraw){
  const dialog=$('sectionDialog'), plot=dialog.querySelector('canvas')
  const save=$('saveSection'),status=$('sectionStatus')
  dialog.querySelector('button').onclick=()=>dialog.close()
  $('zoomSection').onclick=()=>{
    redraw(plot)
    const legend=$('legendSwatches').cloneNode(true)
    legend.removeAttribute('id')
    legend.className='detailLegend'
    for(const row of legend.children) row.removeAttribute('data-panel-clipped')
    const paragraphs=notes().map(text=>{
      const p=document.createElement('p')
      p.textContent=text
      return p
    })
    $('sectionNotes').replaceChildren(...paragraphs)
    paragraphs[1].after(legend)
    dialog.showModal()
    dialog.scrollTop=0
  }
  save.onclick=async()=>{
    if(save.disabled)return
    save.disabled=true
    status.textContent='正在產生剖面 PNG…'
    try{
      redraw(plot)
      const canvas=sectionImage(plot,notes())
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
      const a=document.createElement('a')
      a.href=URL.createObjectURL(blob)
      a.download='tw-quake3d-section.png'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),60000)
      status.textContent='已啟動剖面下載 · '+canvas.width+' × '+canvas.height
    }catch{
      status.textContent='無法匯出剖面，請重試。'
    }finally{
      setTimeout(()=>save.disabled=false,450)
    }
  }
}
