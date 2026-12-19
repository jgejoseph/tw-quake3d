# Phase 1 驗收

此分支和主線一樣，根目錄即為靜態成品。從分支根目錄執行以下指令，然後開啟 PR 所列的本機網址。

```sh
root=$(mktemp -d)
ln -s "$PWD" "$root/tw-quake3d"
python3 -m http.server 4173 --bind 127.0.0.1 --directory "$root"
```

重建時依 [v0.5.21 說明](../ui-v0.5.21/PR.md) 從 930a775 還原原始碼，再套用本目錄的 source.patch。以 Node 24 執行 `npm ci` 與 `npm run build -- --base ./`。比對 dist/index.html、dist/assets/index-*.js。資料檔由既有建置流程核對 SHA-256。

## 分享範圍

- yearFrom、yearTo 為 1935–2026 的整年，起年晚於迄年時兩者回到基線。單年模式以相同的起迄年分享當下篩選。播放、單年模式開關、自由視角與選取項目不儲存。
- minMag 從 0 到 7，每 0.5 一級。opacity 從 0 到 1，每 0.05 一級，沿用現有滑桿。color 支援 depth、depth-cb、year。terrain 支援 exaggerated、original。
- fault、plate、countyBorder、countyName、grid、seafloor 以 1 和 0 表示開關，也接受 true 和 false。未指定 grid 時沿用本站既有格線偏好。分享網址帶入的格線設定不覆蓋本機偏好。
- 複製連結需要瀏覽器允許剪貼簿寫入。可在 localhost 或 HTTPS 測試。非本站管理的網址參數與片段也會分享。
