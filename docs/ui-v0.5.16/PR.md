# v0.5.16｜開場、玉山標籤與小知識卡片微調

起點為 `main` 的 `4df428e7`。

- 開場只有一顆按鈕。下載時顯示「載入中…」並停用，資料與開場動畫就緒後顯示「開始」，焦點移到按鈕。按鈕使用暖琥珀色細框和淺色文字，Enter 與空白鍵都可以進入。進入後維持暫停。
- 芫荽只套用於開場的標題和標語。以 `pyftsubset` 從 v1.020 的 `Iansui-Regular.ttf` 擷取兩行共 17 個字元，生成 6,936 bytes 的 WOFF2 子集。唯一字型請求由本站提供，CSS 使用 `font-display: swap` 與原本的系統字體作為後備。授權為 SIL Open Font License 1.1。[芫荽 Iansui v1.020](https://github.com/ButTaiwan/iansui/tree/v1.020) · [授權全文](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.16-ui-polish/assets/fonts/OFL-Iansui.txt)
- 玉山以地形山頂座標上的三角記號定位。名稱和海拔緊貼記號，「高度 ×15」縮成較淡的第二行。兩側空間不足時只顯示固定記號，台北、台中、花蓮優先排位。玉山的小知識說明可從設定面板的卡片開啟，台北在手機上的避讓細線保留。
- 兩組地震小知識卡片在游標移入或鍵盤聚焦時顯示暖琥珀色細框與淡底色，卡片位置固定。
- 更新版本為 v0.5.16，並修訂 v0.5.15 關於開場即載入畫面及縣市標籤優先順序的紀錄。

## 驗收

兩種尺寸都以 Chromium 驗證。載入截圖暫停地震資料請求，藉此檢查停用狀態。390×844 使用觸控模擬，卡片滑入截圖由 DevTools 模擬 CSS `:hover`。驗證 390×844 可用空白鍵開始，1280×800 可用 Enter 開始。

兩種尺寸的預設鳥瞰均顯示台北、台中、花蓮、玉山。測試另限制三角記號兩側的空間，確認玉山文字會收起，記號仍留在原地。也確認展開手機設定後台北仍可見，以及開場減少動態效果、時間軸和地震點觸控開卡可用。

UI polish、縣市標籤、開場與時間軸、觸控開卡、WebGL 錯誤處理及 M7 逐幀避讓的個別測試均通過。

## 截圖

| 狀態 | 390×844 | 1280×800 |
| --- | --- | --- |
| 載入中 | ![手機載入](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/iphone-loading.png) | ![桌面載入](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/desktop-loading.png) |
| 可開始 | ![手機就緒](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/iphone-ready.png) | ![桌面就緒](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/desktop-ready.png) |
| 預設鳥瞰 | ![手機鳥瞰](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/iphone-birdseye.png) | ![桌面鳥瞰](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/desktop-birdseye.png) |
| 小知識卡片 hover | ![手機卡片](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/iphone-knowledge-hover.png) | ![桌面卡片](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/desktop-knowledge-hover.png) |

## 建置

從交接原始碼 `930a775` 依序套用 v0.5.15 與 v0.5.16 的原始碼差異，將發佈檔的 `assets/favicon.png` 和 `assets/fonts/` 放入原始碼的 `public/assets/`。執行 `npm ci` 與 `npm run build -- --base ./`，在本機從 `/tw-quake3d/` 驗證。已確認重建的首頁、JS 和字型逐位元組一致。[v0.5.15 原始碼差異](https://github.com/jgejoseph/tw-quake3d/blob/4df428e7/docs/ui-v0.5.15/source.patch) · [v0.5.16 原始碼差異](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.16-ui-polish/docs/ui-v0.5.16/source.patch)

```text
500f48ed9b46433ba049f17626917c80bdd4c8f50c682f66cba00c128b30d2b0  index.html
323a713616e1b8e826d8adb5b0ffa7b75b83746b43ae1f6443d6153efa722efc  assets/index-zFWyvfsJ.js
d67d214d7f160101d6d78db24a73024833c5ed53afa856e8c649fa3949edf79c  assets/fonts/iansui-intro.woff2
```
