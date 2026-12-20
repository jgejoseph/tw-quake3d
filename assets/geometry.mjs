const ky = 111.32, kx = ky*Math.cos(23.5*Math.PI/180)
export const routes = {
  north:[122.42,24.62,121.2,25],
  center:[121.75,24,120.65,24.15],
  south:[121.55,22.75,120.28,22.61]
}
export function valid(p) {
  return p?.length===2 && p[0]>=118 && p[0]<=124 && p[1]>=20 && p[1]<=27
}
export function parse(key) {
  const line=Object.hasOwn(routes,key)?routes[key]:key?.split(',').map(Number)
  if(valid(line?.slice(0,2)) && valid(line.slice(2)) && frame(line).length>=1) return line
}
export function frame([a,b,c,d]) {
  const dx=(c-a)*kx, dy=(d-b)*ky, length=Math.hypot(dx,dy)
  function project(lon,lat) {
    const x=(lon-a)*kx,y=(lat-b)*ky
    return [(dx*x+dy*y)/length,(dx*y-dy*x)/length]
  }
  function crossings(path) {
    let [x,y]=project(...path[0])
    const hits=[]
    for(const point of path.slice(1)){
      const [u,v]=project(...point)
      if((y>0)!==(v>0)){
        const t=x+(u-x)*y/(y-v)
        if(t>=0 && t<=length) hits.push(t)
      }
      x=u;y=v
    }
    return hits
  }
  return {length,project,crossings,at:t=>[a+t*(c-a),b+t*(d-b)]}
}
export function sample(grid,lon,lat){
  const x=Math.round((lon-grid.lon0)/grid.dlon),y=Math.round((lat-grid.lat0)/grid.dlat)
  if(x>=0 && x<grid.cols && y>=0 && y<grid.rows) return grid.depth[y*grid.cols+x]
}
