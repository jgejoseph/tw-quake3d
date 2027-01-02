import {installSectionOutput} from './section-output.mjs'
import {frequency} from "./frequency.mjs"
import {frame,valid,parse,sample,routes,countyEdges} from './geometry.mjs'
const $=id=>document.getElementById(id)
const widths=[10,25,50]
async function loadLayers(){
  const [plates,faults,meta,buffer]=await Promise.all(['plates.json','faults.json','terrain_meta.json','terrain_int16.bin'].map(async file=>{
    const response=await fetch('./data/'+file)
    if(!response.ok) throw Error(file)
    return file.endsWith('bin')?response.arrayBuffer():response.json()
  }))
  const terrain={...meta,lon0:meta.lon_first,lat0:meta.lat_first,dlon:1/60,dlat:1/60,depth:new Int16Array(buffer)}
  return {plates,faults,terrain}
}
function plot(axis,rows,data,map,scale,rings,layers,canvas=$('section')){
  const ctx=canvas.getContext('2d')
  ctx.setTransform(canvas.width/660,0,0,canvas.height/640,0,0)
  const {length,project,crossings,at}=axis
  const k=Math.min(510/length,485/(200*scale)), x=t=>340+(t-length/2)*k,y=d=>66+d*k*scale
  ctx.fillStyle='#0b121e';ctx.fillRect(0,0,660,640)
  ctx.font='24px sans-serif';ctx.fillStyle='#dce9fd'
  ctx.fillText('深度 km ↓',14,30);ctx.fillText('A → A′   距離 km',225,626)
  function stroke(a,b,c,d,color){
    ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.strokeStyle=color;ctx.stroke()
  }
  for(let d=0;d<=200;d+=50){
    stroke(x(0),y(d),x(length),y(d),'#485971')
    ctx.fillText(d,x(0)-53,y(d)+8)
  }
  ctx.textAlign='center'
  ctx.fillText('A · 0',Math.min(284,x(0)),588)
  if(length*k>210) ctx.fillText((length/2).toFixed(1),x(length/2),588)
  ctx.fillText("A′ · "+length.toFixed(1),Math.max(410,x(length)),588)
  for(const ring of rings) for(const t of crossings(ring)) stroke(x(t),y(0),x(t),y(200),'#405064')
  let count=0
  ctx.globalAlpha=.66
  for(const i of rows){
    const d=data.depA[i]
    if(d<0 || d>200) continue
    const [t,r]=project(data.lonA[i],data.latA[i])
    if(t<0 || t>length || Math.abs(r)>widths[$('profileWidth').value]/2) continue
    count++
    ctx.fillStyle=map.color(i);ctx.beginPath()
    ctx.arc(x(t),y(d),Math.max(1.6,1.5*(data.magA[i]-1)),0,2*Math.PI);ctx.fill()
  }
  ctx.globalAlpha=1
  if(layers){
    function trace(grid,factor,color){
      ctx.beginPath();let connected=false
      for(let j=0;j<=500;j++){
        const value=sample(grid,...at(j/500))
        if(value==null || value*factor>200){connected=false;continue}
        ctx[connected?'lineTo':'moveTo'](x(length*j/500),y(value*factor));connected=true
      }
      ctx.strokeStyle=color;ctx.stroke()
    }
    ctx.lineWidth=3
    trace(layers.terrain,-.001,'#a3ffec')
    ctx.setLineDash([10,7])
    for(const slab of layers.plates.slabs) trace(slab,1,'white')
    ctx.setLineDash([]);ctx.lineWidth=1
    const names=new Set()
    ctx.fillStyle='#ffb35d'
    for(const fault of layers.faults) for(const t of crossings(fault.coords)){
      ctx.fillText('▼',x(t),y(0)-5);names.add(fault.name)
    }
    $('layers').textContent='示意交點 · '+([...names].join('、')||'無')
  }
  ctx.textAlign='left'
  return count
}
export function mount(data,counties,map){
  const rings=countyEdges(counties.features)
  const lab=$('lab'), route=$('profile'), width=$('profileWidth'), scale=$('profileScale'), overlay=$('transect'), hint=$('pickHint')
  const profileBlock=$('profileBlock'), settings=$('profileSettings'), canvas=$('section')
  const params=new URLSearchParams(location.search)
  let key=params.get('profile'),line=parse(key),layers,loading,start,previous='',rows=[]
  width.value=widths.includes(+params.get('profileWidth'))?widths.indexOf(+params.get('profileWidth')):1
  scale.value=params.get('profileScale')==='2'?2:1
  // Fit the canvas without distorting its native plotting aspect ratio. The lab
  // itself is bounded above the timeline, so every point on the plot remains visible.
  function fitProfile(){
    if(!line || lab.hidden || !profileBlock.open)return
    const box=lab.getBoundingClientRect(), plot=canvas.getBoundingClientRect()
    const top=plot.top-box.top+lab.scrollTop
    const available=Math.max(64,lab.clientHeight-top-4)
    const px=Math.min(canvas.parentElement.clientWidth,Math.floor(available*canvas.width/canvas.height))
    if(px>0 && canvas.style.maxWidth!==px+'px')canvas.style.maxWidth=px+'px'
  }
  function show(resetSettings=false){
    if(innerWidth<=760 && !$('panel').classList.contains('collapsed')) $('collapse').click()
    lab.hidden=false
    profileBlock.open=true
    if(!line)settings.open=true
    else if(resetSettings && innerWidth<=760)settings.open=false
    lab.scrollTop=0
    fitProfile()
  }
  new ResizeObserver(fitProfile).observe(lab)
  window.addEventListener('resize',fitProfile)
  profileBlock.addEventListener('toggle',fitProfile)
  $('verify').disabled=false
  $('verify').onclick=()=>lab.hidden?show():lab.hidden=true
  $('hideLab').onclick=()=>lab.hidden=true
  installSectionOutput(canvas=>{
    refresh(true)
    plot(frame(line),rows,data,map,+scale.value,rings,layers,canvas)
  })
  function refresh(force=false){
    const state=window.__state?.()
    if(!state || (!line && !$('frequency').open)) return
    const {y0,y1,m}=state.uniforms
    const filter=[data.n,y0,y1,m,state.colorMode].join(',')
    if(!force && previous===filter) return
    if(previous!==filter){
      previous=filter;rows=[]
      for(let i=0;i<data.n;i++) if(data.yearA[i]>=y0 && data.yearA[i]<y1+1 && data.magA[i]>=m) rows.push(i)
    }
    if($("frequency").open) frequency(rows,data,state.uniforms)
    if(!line) return
    const count=plot(frame(line),rows,data,map,+scale.value,rings,layers)
    $('km').textContent=widths[width.value]
    $('sectionInfo').textContent='全寬 '+widths[width.value]+' km · '+count.toLocaleString()+' 筆 · '+y0+'–'+y1+' · M≥'+m+' · 垂直 ×'+scale.value+' · '+$('colorMode').selectedOptions[0].text
  }
  let last=''
  function paint(){
    if(!line && !start) return
    const pts=start?[map.project(start)]:[map.project(line),map.project(line.slice(2))]
    const signature=[innerWidth,innerHeight,...pts.flat()].map(Math.round).join(',')
    if(last===signature)return
    last=signature
    overlay.width=innerWidth;overlay.height=innerHeight
    const ctx=overlay.getContext('2d')
    ctx.strokeStyle='#81fff4';ctx.lineWidth=3;ctx.shadowColor='black';ctx.shadowBlur=5
    ctx.beginPath();ctx.moveTo(...pts[0]);if(pts[1])ctx.lineTo(...pts[1]);ctx.stroke()
    ctx.font='bold 16px sans-serif';ctx.textAlign='center'
    pts.forEach(([x,y],i)=>{
      ctx.fillStyle='#81fff4';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill()
      ctx.fillText(i?'A′':'A',x,y-10)
    })
  }
  function sync(save=true){
    route.value=line?(Object.hasOwn(routes,key)?key:'custom'):''
    for(const btn of $('routes').children) btn.setAttribute('aria-pressed',String(btn.dataset.route===route.value))
    $('sectionStatus').textContent=''
    overlay.hidden=$('sectionTools').hidden=!line
    $('profileResult').hidden=!line
    $('sectionEmpty').hidden=!!line
    if(line){
      $('endpoints').textContent='A '+line.slice(0,2).join(', ')+' → A′ '+line.slice(2).join(', ')
      if(!loading){
        $('layers').textContent='載入參考圖層…'
        loading=loadLayers().then(result=>{layers=result;refresh(true)}).catch(()=>{$('layers').textContent='地形、板塊與斷層載入失敗'})
      }
      paint()
    }
    if(save){
      const url=new URL(location.href)
      for(const [name,value] of Object.entries({profile:key,profileWidth:widths[width.value],profileScale:scale.value}))
        if(line) url.searchParams.set(name,value);else url.searchParams.delete(name)
      if(line) url.searchParams.set('view','map')
      history.replaceState(history.state,'',url)
    }
    refresh(true)
    fitProfile()
  }
  const aim=$('aim')
  let cursor
  function draw(){
    lab.hidden=true;hint.hidden=false;overlay.hidden=true
    hint.textContent='自訂剖面位置 · 點地圖選 A，再選 A′ · 按此取消'
    hint.title='方向鍵移動，Enter 選點，Esc 取消'
    cursor=[innerWidth/2,innerHeight/2]
    hint.focus({preventScroll:true})
  }
  function finish(completed=false){
    start=null;last='';hint.hidden=aim.hidden=true;sync();show(completed)
    if(completed)$('profileHeading').focus({preventScroll:true})
    else{settings.open=true;$('drawLine').focus({preventScroll:true})}
  }
  hint.onclick=()=>finish()
  function choose(x,y){
    const point=map.pick(x,y)?.map(n=>+n.toFixed(4))
    if(!valid(point)){hint.textContent='請點台灣附近海平面 · 取消';return}
    if(!start){
      start=point;overlay.hidden=false;hint.textContent='點終點 A′（至少 1 km） · 取消';paint()
    }else{
      const next=[...start,...point].join(',')
      if(parse(next)){key=next;line=parse(key);finish(true)}
      else hint.textContent='請選距離 A 至少 1 km 的終點 A′ · 取消'
    }
  }
  hint.onkeydown=event=>{
    if(event.key==='Escape') return finish()
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key]
    if(event.key==='Enter'){
      event.preventDefault()
      if(!event.repeat) choose(...cursor)
    }else if(delta){
      event.preventDefault()
      cursor=cursor.map((n,i)=>Math.max(0,Math.min(i?innerHeight:innerWidth,n+delta[i]*12)))
      aim.hidden=false
      aim.style.left=cursor[0]+'px'
      aim.style.top=cursor[1]+'px'
    }
  }
  // The map normally opens quake cards on pointerup, before click chooses a point.
  $('app').addEventListener('pointerdown',event=>{
    if(!hint.hidden) event.stopImmediatePropagation()
  },true)
  $('app').addEventListener('click',event=>{
    if(hint.hidden)return
    event.stopImmediatePropagation()
    choose(event.clientX,event.clientY)
  },true)
  for(const btn of $('routes').children){
    btn.onclick=()=>{
      if(btn.dataset.route==='custom') return draw()
      key=btn.dataset.route;line=parse(key);sync();show(true)
      $('profileHeading').focus({preventScroll:true})
    }
  }
  function clearSection(){
    $('sectionDialog').close()
    hint.hidden=aim.hidden=true
    start=line=cursor=null
    key=last=''
    for(const id of ['endpoints','sectionInfo','layers']) $(id).textContent=''
    for(const canvas of [overlay,$('section'),$('sectionDialog').querySelector('canvas')])
      canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height)
    $('sectionNotes').replaceChildren()
    sync()
    show()
    $('routes').firstElementChild.focus()
  }
  for(const button of document.querySelectorAll('[data-clear]')) button.onclick=clearSection
  width.oninput=scale.onchange=()=>sync()
  for(let year=1930;year<=2020;year+=10) $("decade").add(new Option(year+" 年代",year))
  $("frequency").ontoggle=$("region").onchange=$("decade").onchange=()=>refresh(true)
  new MutationObserver(()=>refresh()).observe($('sample'),{childList:true})
  // Changing only the color legend does not mutate the sample-count text.
  // Refresh the existing profile when either desktop or panel color mode changes.
  new MutationObserver(()=>refresh()).observe($('legendModeName'),{childList:true,subtree:true})
  function tick(){
    if(!overlay.hidden)paint()
    requestAnimationFrame(tick)
  }
  tick()
  sync(!!line)
  if(line)show(true)
}
