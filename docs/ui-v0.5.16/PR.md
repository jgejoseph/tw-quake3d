# v0.5.16｜開場、玉山標籤與小知識卡片微調

起點為 `main` 的 `4df428e7`。

- 開場大標在 0–0.8 秒淡入，停留至 2.2 秒，於 3.0 秒淡出完畢。標語從 3.0 秒淡入，之後停在同一位置。每次淡入淡出採 0.8 秒 `ease`，只改透明度。底部站名為 13 px，輔助技術仍由開場原本的 `h1` 取得站名。波紋持續擴散，減少動態效果模式使用靜態標語、站名和波紋。
- 開場在載入時顯示進度，「開始」按鈕停用隱藏。載入完成且標語淡入結束後，米白色文字按鈕淡入、取得焦點。游標移入或鍵盤焦點使底線轉實、文字略亮。按鈕至少 44×44 px，可用 Enter 或空白鍵進入，進入後維持暫停。
- 「聲音」開關預設關閉，並記住使用者的選擇。啟用後，只有使用者按下「開始」才透過 Web Audio 播放 58 Hz 正弦波，gain 峰值 0.15、起音 25 ms、衰減約 0.9 秒。一般動態模式按下「開始」時也會擴出一圈波紋。開場聲使用預設音訊通道，iOS 實機靜音開關尚未驗證。
- 芫荽套用於開場標題、標語及重複顯示的底部站名。以 `pyftsubset` 從 v1.020 的 `Iansui-Regular.ttf` 重新擷取三處文字，涵蓋相同的 17 個字元，產物仍為 6,936 bytes。本站提供 WOFF2 子集，CSS 使用 `font-display: swap` 與系統字體後備。授權為 SIL Open Font License 1.1。[芫荽 Iansui v1.020](https://github.com/ButTaiwan/iansui/tree/v1.020) · [授權全文](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.16-ui-polish/assets/fonts/OFL-Iansui.txt)
- 玉山以地形山頂座標上的三角記號定位。名稱和海拔緊貼記號，「高度 ×15」縮成較淡的第二行。兩側空間不足時只顯示固定記號，台北、台中、花蓮優先排位。玉山的小知識說明可從設定面板的卡片開啟，台北在手機上的避讓細線保留。
- 兩組地震小知識卡片在游標移入或鍵盤聚焦時顯示暖琥珀色細框與淡底色，卡片位置固定。
- 更新版本為 v0.5.16，並修訂 v0.5.15 關於開場即載入畫面及縣市標籤優先順序的紀錄。

## 驗收

兩種尺寸都以 Chromium 驗證。時序截圖將文字動畫定位在指定時間，背景波紋仍持續繪製。以延後地震資料回應與暫停文字動畫分別驗證兩個就緒條件。390×844 可用空白鍵開始，1280×800 可用 Enter 開始。瀏覽器測試確認靜音狀態下沒有啟動振盪器，啟用聲音時也要等到操作「開始」才播放一次。

兩種尺寸的預設鳥瞰均顯示台北、台中、花蓮、玉山。測試另限制三角記號兩側的空間，確認玉山文字會收起，記號仍留在原地。也確認展開手機設定後台北仍可見，以及開場減少動態效果、時間軸和地震點觸控開卡可用。

開場時序與聲音、UI polish、開場與時間軸、觸控開卡及 WebGL 錯誤處理的個別測試均通過。

## 開場時序截圖

| 時間 | 390×844 | 1280×800 |
| --- | --- | --- |
| 0 秒 | [手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/iphone-0s.png) | [桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/desktop-0s.png) |
| 1.5 秒 | [手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/iphone-1.5s.png) | [桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/desktop-1.5s.png) |
| 3.5 秒 | [手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/iphone-3.5s.png) | [桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/desktop-3.5s.png) |
| 按鈕出現後 | [手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/iphone-start.png) | [桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/desktop-start.png) |

[減少動態效果的靜態版 390×844](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/intro/iphone-reduced-motion.png)

## 玉山與小知識截圖

| 狀態 | 390×844 | 1280×800 |
| --- | --- | --- |
| 預設鳥瞰 | ![手機鳥瞰](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/iphone-birdseye.png) | ![桌面鳥瞰](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/desktop-birdseye.png) |
| 小知識卡片 hover | ![手機卡片](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/iphone-knowledge-hover.png) | ![桌面卡片](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.16-ui-polish/docs/ui-v0.5.16/desktop-knowledge-hover.png) |

## 開場點點與水波修復

以 `db5d6877` 為起點，從 `c9fc64f` 恢復標語後兩個交錯 0.25 秒、每 1.5 秒明滅的省略號。省略號使用系統字體，跟著標語從第 3 秒淡入。水波以 `4df428e7` 為基準，恢復 2.4 秒間隔、7.2 秒壽命、0.32 透明度係數、1.6 px 最內圈與中心光暈，從開場第 0 秒起擴散。按「開始」時仍會擴出加強的一圈。依系統的減少動態效果設定顯示靜態點點與水波。

在 Chromium 與 WebKitGTK 以 390×844、1280×800 驗證。比對兩版相同時間的水波線寬、透明度及中心光暈，並確認第一幀以「脈動」為中心、半徑 8 px。以下各張截圖定位在相同時間，方便比對兩個點的明暗與水波半徑。四組瀏覽器測試都未出現 console 錯誤。WebKit 驗收使用 Linux 的 WebKitGTK。

| 瀏覽器 | 尺寸 | 4.0 秒 | 4.6 秒 |
| --- | --- | --- | --- |
| Chromium | 390×844 | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/chromium-390-4.0s.png) | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/chromium-390-4.6s.png) |
| Chromium | 1280×800 | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/chromium-1280-4.0s.png) | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/chromium-1280-4.6s.png) |
| WebKitGTK | 390×844 | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/webkit-390-4.0s.png) | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/webkit-390-4.6s.png) |
| WebKitGTK | 1280×800 | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/webkit-1280-4.0s.png) | [截圖](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/webkit-1280-4.6s.png) |

[減少動態效果，Chromium 390×844](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/fix/intro-ripple-restore/docs/ui-v0.5.16/intro-ripples/chromium-390-reduced-motion.png)

## 建置

從交接原始碼 `930a775` 依序套用 v0.5.15 與 v0.5.16 的原始碼差異，將發佈檔的 `assets/favicon.png` 和 `assets/fonts/` 放入原始碼的 `public/assets/`。執行 `npm ci` 與 `npm run build -- --base ./`，在本機從 `/tw-quake3d/` 驗證。已確認重建的首頁、JS 和字型逐位元組一致。[v0.5.15 原始碼差異](https://github.com/jgejoseph/tw-quake3d/blob/4df428e7/docs/ui-v0.5.15/source.patch) · [v0.5.16 原始碼差異](https://github.com/jgejoseph/tw-quake3d/blob/fix/intro-ripple-restore/docs/ui-v0.5.16/source.patch)

```text
1e65e0047d1da39d8909c8ee52fbc8698da7f5806b80d4432501729d33cf2837  index.html
05459624c9907c0175b9aadcfd734761cf7a1630e95af020346a9976b5f0cff2  assets/index-F1CInVqA.js
d67d214d7f160101d6d78db24a73024833c5ed53afa856e8c649fa3949edf79c  assets/fonts/iansui-intro.woff2
```
