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
      const data = png(frame);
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
