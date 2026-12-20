import {analyze,edges} from './lesson.mjs'
import {card} from './export.js'
const $=s=>document.querySelector(s)
const params=new URLSearchParams(location.search)
const task=['1','2','3'].indexOf(params.get('task'))
const i=Math.max(0,task)
const level=$('#level')
if(['0','1','2'].includes(params.get('level'))) level.selectedIndex=+params.get('level')
const sum=a=>a.reduce((x,y)=>x+y,0)
const titles=['東邊的震源都比較深嗎？','花蓮主震後，地震如何變少？','小地震比大地震多嗎？']
const paths=[
  '看東西向剖面，向右是東，往下更深。以東經 121° 分兩側，找深淺點。',
  '讀主震後七天的長條圖，每一格都是接下來的 24 小時。',
  '讀規模分組圖，從左到右比較各組記錄數。'
]
const asks=['圈出東側的淺點與深點，比較兩側最深處。','抄下第一天與第七天的筆數，描述變化。','比較 M3 至未滿 4 與 M5 至未滿 6 的筆數。']
const traps=['最深的一點不能代表整區。','框內事件未逐筆判定為餘震。','記錄少不代表沒有發生。']
const guides=[
  ['哪一側有更深的點？','哪一天的點最多？','哪一組記錄最多？'],
  ['板塊隱沒可能形成深震。這張剖面能直接看見板塊嗎？','斷層滑動釋放能量後，附近仍可能發生餘震。每天少的一樣多嗎？','大地震單次釋放更多能量。次數最多就代表總能量最大嗎？'],
  ['剖面把不同緯度投影到一起。討論定位誤差與目錄漏記如何影響比較。','用首末日筆數求比值，說明主震後小事件漏記和空間選框的不確定性。','計算兩組頻數比。小震較難偵測，目錄完整性如何影響比值？']
]
function explain(){
  $('#guide').textContent=guides[level.selectedIndex][i]
  $('#prompt').textContent=asks[i]+' '+$('#guide').textContent
  params.set('level',level.selectedIndex)
  history.replaceState(null,'','?'+params)
  document.querySelectorAll('nav a').forEach((a,k)=>{
    a.href='?task='+(k+1)+'&level='+level.selectedIndex
    if(k===i) a.setAttribute('aria-current','page')
  })
}
level.onchange=explain
explain()

function plot(points,counts){
  const ctx=$('canvas').getContext('2d')
  ctx.fillStyle='#101e30'
  ctx.fillRect(0,0,1080,640)
  ctx.font='32px sans-serif'
  ctx.fillStyle='#dfeafe'
  ctx.fillText(['深度（公里）　／　沿北緯 24° 投影','每日事件數（筆）','各規模區間（筆）'][i],40,54)
  ctx.textAlign='center'
  if(!i){
    // 1° longitude ≈ 101.6 km at 24° N. Use the same pixels/km on both axes.
    for(let d=0;d<=150;d+=30){
      ctx.fillStyle='#ccdeef'
      ctx.fillText(d,52,120+d*3)
      ctx.fillStyle='#32485e'
      ctx.fillRect(100,110+d*3,915,2)
    }
    for(let n=0;n<=3;n++){
      ctx.fillStyle='#ccdeef'
      ctx.fillText(120+n+'°E',100+n*305,616)
      ctx.fillRect(100+n*305,110,2,450)
    }
    ctx.fillStyle='#70eddb99'
    for(const [x,z] of points) ctx.fillRect(98+(x-120)*305,108+z*3,5,5)
  }else{
    const step=1000/counts.length
    counts.forEach((v,k)=>{
      const h=v/Math.max(...counts)*410,x=40+(k+.5)*step
      ctx.fillStyle='#74decc'
      ctx.fillRect(x-step*.32,550-h,step*.64,h)
      ctx.fillStyle='#eef6ff'
      ctx.fillText(v,x,530-h)
      ctx.fillText(i===1?'第'+(k+1)+'天':['3 ≤ M < 4','4 ≤ M < 5','5 ≤ M < 6','M ≥ 6'][k],x,606)
    })
  }
}
async function run(){
  const response=await fetch('./data/earthquakes.csv')
  if(!response.ok) throw Error('Catalog unavailable')
  const {points,days,magnitudes,phases}=analyze(await response.text())
  const counts=i===1?days:magnitudes
  const lesson={
    title:titles[i],
    filter:['2024 全年 · 120–123°E、23.5–24.5°N','2024/04/03 07:58:10 後 168 小時 · 121–122.5°E、23–25°N','2024 全年 · 目錄全域'][i]+' · M≥3 · '+(i?sum(counts):points.length)+' 筆',
    source:'中央氣象署地震活動彙整 · 臺灣時間 · '+(i?'線性筆數 ×1':'垂直 ×1'),
    note:'小心誤解　'+traps[i]
  }
  $('h1').textContent=$('h2').textContent=lesson.title
  $('#path').textContent=paths[i]
  $('#ask').textContent=asks[i]
  $('#trap').textContent=lesson.note
  $('#meta').textContent=lesson.filter+' ｜ '+lesson.source
  plot(points,counts)
  $('#attach').onclick=async()=>{
    $('img').src=card($('canvas'),'wide',location.href,lesson).toDataURL()
    await $('img').decode()
    $('#printBtn').disabled=false
    $('#state').innerHTML='已附圖，待填寫與老師核對。 <a download="證據卡.png">下載 PNG</a>'
    $('#state a').href=$('img').src
  }
  $('#printBtn').onclick=()=>window.print()
  lab(phases)
  $('main').hidden=false
  $('#loading').hidden=true
}
run().catch(e=>{
  console.error(e)
  $('#loading').textContent='資料或圖表載入失敗，請重新整理。'
})
