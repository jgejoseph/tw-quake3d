const byId = id => document.getElementById(id);

function restore(setCamera, clearPreset) {
  const raw = new URLSearchParams(location.search).get('pose');
  if (!raw || !/^-?\d+(?:\.\d+)?(?:,-?\d+(?:\.\d+)?){5}$/.test(raw)) return;
  const values = raw.split(',').map(Number);
  if (values.some(n => Math.abs(n) > 20000)) return;
  const [x,y,z,a,b,c] = values;
  if (Math.hypot(x-a,y-b,z-c) < 1) return;
  setCamera([x,y,z], [a,b,c]);
  clearPreset();
}

function png(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG')), 'image/png');
  });
}

export function installExport(filterURL, render, setCamera, clearPreset) {
  restore(setCamera, clearPreset);
  function link() {
    const url = new URL(filterURL());
    const {position, target} = window.__cam();
    url.searchParams.set('view', 'map');
    url.searchParams.set('pose', [...position,...target].map(n => +n.toFixed(5)).join(','));
    return url.href.replaceAll('%2C', ',');
  }

  const status = byId('exportStatus');
  byId('copyLink').onclick = async () => {
    const url = link();
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = '已複製驗證連結';
    } catch {
      window.prompt('請手動複製驗證連結', url);
    }
  };

  async function output(copy) {
    status.textContent = '';
    try {
      const format = byId('imageFormat').value;
      const frame = render();
      if (frame.getContext('webgl2').isContextLost()) throw new Error('WebGL');
      const data = png(format === 'clean' ? frame : card(frame, format, link()));
      if (copy && navigator.clipboard?.write && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({'image/png': data})]);
        status.textContent = '已複製圖片';
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(await data);
        a.download = 'tw-quake3d-' + format + '.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        status.textContent = copy ? '不支援複製，已改用下載' : '已啟動 PNG 下載';
      }
    } catch {
      status.textContent = copy ? '複製失敗，請改用下載 PNG' : '匯出失敗，請重新載入地圖';
    }
  }
  byId('savePNG').onclick = () => output(false);
  byId('copyPNG').onclick = () => output(true);
}

// Keep the full viewport, including the edges of portrait captures.
function card(frame, format, url) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = format === 'square' ? 1080 : 1440;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0b0f17';
  ctx.fillRect(0, 0, width, 1080);
  const scale = Math.min(width / frame.width, 720 / frame.height);
  const w = frame.width * scale, h = frame.height * scale;
  ctx.drawImage(frame, (width-w)/2, (720-h)/2, w, h);
  ctx.fillStyle = '#152339';
  ctx.fillRect(0, 720, width, 360);
  function line(text, y, size = 24, color = '#d6e4fa') {
    ctx.fillStyle = color;
    ctx.font = size + 'px sans-serif';
    ctx.fillText(text, 36, y, width - 72);
  }
  line('台灣地震  /  ' + byId('sample').textContent, 770, 35, '#80e6dd');
  line(byId('relief').textContent + ' · 震源深度未放大 · ' + byId('colorMode').selectedOptions[0].text, 811);
  const footer = byId('evidence');
  line(footer.children[3].textContent + '　' + footer.children[4].textContent, 849);
  line('地震點為觀測 · 板塊模型為推論 · 活動斷層位置為示意', 887);
  if (+new URL(url).searchParams.get('yearFrom') < 1990) {
    line(byId('earlyWarning').firstChild.textContent, 925, 23, '#ffcd85');
  }
  line('驗證連結', 959, 20, '#80e6dd');
  const length = Math.max(Math.floor((width-72)/12), Math.ceil(url.length/4));
  ctx.font = '19px monospace';
  for (let i = 0; i < url.length; i += length) {
    ctx.fillText(url.slice(i,i+length), 36, 985 + 24*i/length, width-72);
  }
  return canvas;
}
