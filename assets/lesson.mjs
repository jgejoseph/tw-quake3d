const day = 86400000
const main = Date.parse('2024-04-03T07:58:10+08:00')
// USNO primary phases, Universal Time, minute precision.
export const edges = ['03-25T07:00','04-02T03:15','04-08T18:21','04-15T19:13','04-23T23:49']
  .map(t => Date.parse('2024-'+t+'Z'))

export function analyze(csv){
  let excluded=0
  const points=[], days=Array(7).fill(0), magnitudes=[0,0,0,0], phases=[0,0,0,0]
  for(const line of csv.match(/^2024-.*$/gm) || []){
    const [date,x,y,m,z]=line.split(',')
    const time=Date.parse(date.replace(' ','T')+'+08:00')
    if(!(m>=3 && Number.isFinite(time))) continue
    magnitudes[Math.min(3,Math.floor(m)-3)]++
    if(x>=120 && x<=123 && y>=23.5 && y<=24.5){
      if(z?.trim() && z>=0 && z<=150) points.push([+x,+z])
      else excluded++
    }
    const elapsed=time-main
    if(elapsed>0 && elapsed<=7*day && x>=121 && x<=122.5 && y>=23 && y<=25)
      days[Math.ceil(elapsed/day)-1]++
    if(time>=edges[0] && time<edges[4]) phases[edges.findIndex(t=>t>time)-1]++
  }
  if(!points.length || !phases.some(Boolean)) throw Error('Missing catalog')
  return {excluded,points,days,magnitudes,phases}
}
