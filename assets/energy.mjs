export const ratio = magnitude => 10 ** (1.5 * (magnitude - 5))
const slider = globalThis.document?.getElementById('energy')
if(slider){
  slider.oninput=()=>{
    const amount=ratio(+slider.value)
    const formatted=amount.toLocaleString('zh-TW',amount>=10?{maximumFractionDigits:0}:{maximumSignificantDigits:3})
    document.getElementById('energyRatio').textContent='M'+Number(slider.value)+' 約是 M5 的 '+formatted+' 倍能量'
  }
  slider.oninput()
}
