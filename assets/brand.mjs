export function brand(canvas, size=20, inset=16){
  const ctx=canvas.getContext('2d')
  ctx.save()
  ctx.font='600 '+size+'px sans-serif'
  ctx.textAlign='left'
  ctx.textBaseline='middle'
  const text='3D台灣地震時空圖譜'
  const w=Math.ceil(ctx.measureText(text).width)+16
  ctx.fillStyle='#091422eb'
  ctx.fillRect(inset,canvas.height-inset-size-10,w,size+10)
  ctx.fillStyle='#e1f6ff'
  ctx.fillText(text,inset+8,canvas.height-inset-size/2-5)
  ctx.restore()
  return canvas
}
