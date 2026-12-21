import {brand} from './brand.mjs';
const byId = id => document.getElementById(id);

function restore(setCamera, clearPreset) {
  const raw = new URLSearchParams(location.search).get('pose');
  if (!raw || !/^-?\d+(?:\.\d+)?(?:,-?\d+(?:\.\d+)?){5}$/.test(raw)) return;
  const values = raw.split(',').map(Number);
  if (!values.every(Number.isFinite)) return;
  const [x,y,z,a,b,c] = values;
  // Match the map's pan box (118.5–123.5°E, 20.5–26.5°N), allowing rounding.
  const distance = Math.hypot(x-a, y-b, z-c);
  if (Math.abs(a) > 256 || b < -320 || b > 20 || Math.abs(c) > 334) return;
  if (distance < 80 || distance > 4000 || y < 0 || y < b) return;
  setCamera([x,y,z], [a,b,c]);
  clearPreset();
}

function png(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG')), 'image/png');
  });
}

export function installExport(filterURL, render, setCamera, clearPreset, cloneCamera) {
  restore(setCamera, clearPreset);
  function link() {
    const url = new URL(filterURL());
    const {position, target} = window.__cam();
    url.searchParams.set('view', 'map');
    url.searchParams.set('pose', [...position,...target].map(n => +n.toFixed(5)).join(','));
    return url.href.replaceAll('%2C', ',');
  }

  const tools = byId('exportTools');
  const status = byId('exportStatus');
  const dialog = byId('exportDialog');
  const anchor = document.createComment('export controls');
  tools.before(anchor);
  const shortcut = byId('quickExport');
  shortcut.onclick = () => {
    dialog.append(tools);
    dialog.showModal();
    byId('imageFormat').focus({preventScroll:true});
  };
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclose = () => {
    anchor.after(tools);
    shortcut.focus({preventScroll:true});
  };

  let timer, visibility, generation = 0, busy = false;
  function message(text, pending = false) {
    clearTimeout(timer);
    visibility?.cancel();
    status.textContent = text;
    if (pending) return;
    // Let the compositor hide the result even if WebGL delays DOM cleanup.
    const duration = 2000;
    visibility = status.animate?.([{opacity: 1}, {opacity: 0}], {
      duration, easing: 'step-end', fill: 'forwards'
    });
    timer = setTimeout(() => { status.textContent = ''; }, duration);
  }

  byId('copyLink').onclick = async () => {
    if (busy) return;
    const id = ++generation;
    message('', true);
    const url = link();
    try {
      await navigator.clipboard.writeText(url);
      if (id === generation) message('已複製驗證連結');
    } catch {
      if (id !== generation) return;
      window.prompt('請手動複製驗證連結', url);
      message('請手動複製驗證連結');
    }
  };

  function lock(value) {
    busy = value;
    for (const control of tools.querySelectorAll('button,select')) control.disabled = value;
  }

  async function output(copy) {
    if (busy) return;
    ++generation;
    lock(true);
    message('產生中…', true);
    try {
      const format = byId('imageFormat').value;
      const frame = format === 'clean' ? render() : captureMap(render, cloneCamera);
      if (format === 'clean' && frame.getContext('webgl2').isContextLost()) throw new Error('WebGL');
      let image;
      if (format === 'clean') {
        image = document.createElement('canvas');
        image.width = frame.width;
        image.height = frame.height;
        image.getContext('2d').drawImage(frame,0,0);
        brand(image, Math.max(13,Math.round(Math.min(frame.width,frame.height)/45)), 8);
      } else image = card(frame, format, link());
      const data = png(image);
      if (copy && navigator.clipboard?.write && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({'image/png': data})]);
        message('已複製圖片');
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(await data);
        a.download = 'tw-quake3d-' + format + '.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        message(copy ? '不支援複製，已改用下載' : '已啟動 PNG 下載');
      }
    } catch {
      message(copy ? '複製失敗，請改用下載 PNG' : '匯出失敗，請重新載入地圖');
    } finally {
      // Absorb a second tap even when PNG encoding finishes immediately.
      setTimeout(() => lock(false), 400);
    }
  }
  byId('savePNG').onclick = () => output(false);
  byId('copyPNG').onclick = () => output(true);
}

// Extend a portrait viewport by one contiguous tile on each side. The
// original camera and canvas dimensions stay untouched. Render center last.
function captureMap(render, cloneCamera) {
  const camera = cloneCamera();
  const map = document.createElement('canvas');
  const ctx = map.getContext('2d');
  const source = byId('app').querySelector('canvas');
  const {width, height} = source;
  if (source.getContext('webgl2').isContextLost()) throw new Error('WebGL');
  const portrait = width < height;
  map.width = width * (portrait ? 3 : 1);
  map.height = height;
  if (portrait) {
    try {
      for (const side of [-1, 1]) {
        camera.setViewOffset(width, height, side * width, 0, width, height);
        ctx.drawImage(render(camera), (side + 1) * width, 0);
      }
    } finally {
      ctx.drawImage(render(), width, 0);
    }
  } else {
    ctx.drawImage(render(), 0, 0);
  }
  if (!byId("sectionTools").hidden) ctx.drawImage(byId("transect"), portrait ? width : 0, 0, width, height);
  return map;
}

// Trim only the solid scene background and keep a small visual margin.
function mapBounds(map) {
  const {width, height} = map;
  const pixels = map.getContext('2d').getImageData(0, 0, width, height).data;
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      if (pixels[i] === 11 && pixels[i+1] === 15 && pixels[i+2] === 23) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = y;
    }
  }
  if (right < left) throw new Error('Empty map');
  return [left, top, right-left+1, bottom-top+1];
}

function urlLines(ctx, url, limit) {
  const rows = [];
  let row = '';
  for (const part of url.split(/(?=[?&])/)) {
    if (row && ctx.measureText(row + part).width > limit) {
      rows.push(row);
      row = '';
    }
    row += part;
  }
  return [...rows, row];
}

export function card(frame, format, url, lesson) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = format === 'square' ? 1080 : 1440;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0b0f17';
  ctx.fillRect(0, 0, width, 1080);
  const [x, y, sw, sh] = mapBounds(frame);
  const active = !lesson && !byId("sectionTools").hidden;
  const mapWidth = active ? width*.55 : width;
  const scale = Math.min((mapWidth - 64) / sw, 664 / sh);
  const w = sw * scale, h = sh * scale;
  ctx.drawImage(frame, x, y, sw, sh, (mapWidth-w)/2, (720-h)/2, w, h);
  if (active) {
    const w = Math.min(width-mapWidth-30,540);
    ctx.drawImage(byId("section"),mapWidth,64,w,w*640/660);
    ctx.fillStyle="#ceefee"; ctx.font="20px sans-serif";
    ctx.fillText(byId("endpoints").textContent,mapWidth,46,w);
    ctx.fillText(byId("sectionInfo").textContent,mapWidth,622,w);
    ctx.fillText("地表實線 · Slab2 模型虛線 · ▼ 斷層示意 · 淡線縣市界",mapWidth,661,w);
  }
  ctx.fillStyle = '#152339';
  ctx.fillRect(0, 720, width, 360);
  function line(text, y, size = 24, color = '#d6e4fa') {
    ctx.fillStyle = color;
    ctx.font = size + 'px sans-serif';
    ctx.fillText(text, 36, y, width - 72);
  }
  if (lesson) {
    line(lesson.title, 770, 35, '#80e6dd');
    line(lesson.filter, 818);
    line(lesson.source, 866);
    line(lesson.note, 914);
  } else {
    line('台灣地震  /  ' + byId('sample').textContent, 770, 35, '#80e6dd');
    line(byId('relief').textContent + ' · 震源深度未放大 · ' + byId('colorMode').selectedOptions[0].text, 811);
    const footer = byId('evidence');
    line(footer.children[3].textContent + '　' + footer.children[4].textContent, 849);
    line('地震點為觀測 · 板塊模型為推論 · 活動斷層位置為示意', 887);
    if (+new URL(url).searchParams.get('yearFrom') < 1990) {
      line(byId('earlyWarning').firstChild.textContent, 925, 23, '#ffcd85');
    }
  }
  brand(canvas,18,6);
  ctx.font = '19px monospace';
  let limit = width - 72;
  let rows = urlLines(ctx, url, limit);
  while (rows.length > 4) {
    limit *= 1.15;
    rows = urlLines(ctx, url, limit);
  }
  rows.forEach((row, i) => ctx.fillText(row, 36, 950 + 23*i, width-72));
  return canvas;
}
