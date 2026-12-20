export function cumulative(rows,data,region,decade){
  const counts=Array(17).fill(0)
  for(const i of rows){
    if(region!=='all' && (data.lonA[i]>=121)!==(region==='east')) continue
    if(decade && Math.floor(data.yearA[i]/10)*10!==+decade) continue
    counts[Math.min(16,Math.floor(data.magA[i]*2))]++
  }
  for(let i=15;i>=0;i--) counts[i]+=counts[i+1]
  return counts
}
export function frequency(rows,data,{y0,y1,m}){
  const $=id=>document.getElementById(id)
  const region=$('region'), decade=$('decade')
  const counts=cumulative(rows,data,region.value,decade.value)
  $('grInfo').textContent=counts[0].toLocaleString()+' 筆 · '+y0+'–'+y1+' · M≥'+m+' · '+region.selectedOptions[0].text+' · '+decade.selectedOptions[0].text
  const ctx=$('gr').getContext('2d')
  ctx.fillStyle='#0b121e';ctx.fillRect(0,0,660,430)
  ctx.font='24px sans-serif';ctx.fillStyle='#cdd9f0'
  ctx.fillText('累積筆數 N（log₁₀ 刻度）',22,34)
  ctx.fillText('規模 M',312,416)
  const max=Math.max(1,Math.ceil(Math.log10(counts[0])))
  const y=n=>340-274*n/max
  ctx.textAlign='right'
  for(let i=0;i<=max;i++){
    ctx.fillText(10**i,114,y(i)+8)
    ctx.fillStyle='#354258';ctx.fillRect(125,y(i),495,2);ctx.fillStyle='#cdd9f0'
  }
  ctx.textAlign='center'
  for(let i=m*2;i<=16;i++){
    const x=128+490*(i-m*2)/(16-m*2)
    ctx.fillStyle='#cdd9f0'
    if(i%2===0) ctx.fillText(i/2,x,377)
    if(!counts[i]) continue
    ctx.fillStyle='#80e6dd';ctx.beginPath();ctx.arc(x,y(Math.log10(counts[i])),7,0,7);ctx.fill()
  }
  if(!counts[0])ctx.fillText('條件交集無資料',370,190)
  ctx.textAlign='left'
}
