# v0.5.15｜圖譜介面、手機操作與無障礙改善

PR #19 已合併至 `main`，後續調整記錄在來源分支 `release/v0.5.15-ui-ux`。版本與更新內容已記在 [CHANGELOG.md](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.15-ui-ux/CHANGELOG.md)。

## 1. 開場與播放

恢復舊版脈動開場，加上「3D 台灣地震時空圖譜」大標與原有標語。下載進度直接顯示在同一個開場。資料就緒且開場動畫播完後，按「開始」進入圖譜。提前按「略過」會在資料與動畫都就緒時進入。進入後停在最新年份，維持暫停。啟用「減少動態效果」時，開場照常顯示，脈動和視角飛行動畫停用。

## 2. 桌面排行榜

排行榜預設收合。開啟後工具列仍顯示視角名稱，深度尺移到排行榜左側。窄版桌面把排行榜放到右下方，保留工具列及提示的空間。首次進場選中「台灣鳥瞰」，拖動地圖後取消預設視角的選取態。

## 3. iPhone 版面

時間軸與主要面板使用安全區邊距。播放、速度、循環、設定、回預設視角、資訊鍵和年份滑桿的觸控區至少 44×44。設定面板高度上限改為 40%。手機縮小縣市字體，縣市標籤避開玉山。深度刻度放到可見範圍，保留 350 公里端點。

## 4. M7 提示

未命名事件顯示短地名，例如「⚠ 1996 臺東縣外海　M7.1」。地名維持完整，提示框沿用原本的滑入動畫與地圖避讓，優先放在手機設定面板和大年份下方。沒有空位時沿用既有機制，由地圖標示保留事件訊息。

## 5. 3D 操作引導

首次進入圖譜顯示旋轉、縮放、點地震點及平移提示。手機與桌機使用各自的點選說明。暫停時，「點我看看」會顯示在畫面中符合篩選且可見的最大規模地震旁邊。點過地震或關掉提示後，以 localStorage 記住。

## 6. 無障礙

補上滑桿、指北針及回預設視角的名稱和焦點外框。年份長條可使用方向鍵、Home／End 操作，空白鍵可在地圖切換播放。地震資料卡改用原生對話框，開啟時聚焦關閉鍵，按 Escape 關閉並將焦點還給觸發控制。背景必須同時收到按下和點擊才會關卡，因此觸控開卡時補發的點擊會保留卡片。地震卡內的小知識可在同一個視窗上層開啟並逐層關閉。

## 7. 載入與效能

勾選全部資料前提醒「約有 93 萬筆，可能變慢」。手機渲染像素比上限為 1.5，WebGL 使用預設繪圖緩衝區。資料格式、載入順序與 CSV 備援維持現行流程。

長期可將預設資料和歷史全量資料拆分，讓全量資料延後下載。可以先試作依內容雜湊命名的檔案並量測快取命中率，再比較串流解析、Worker 解析與首屏可操作時間。這些工作需要獨立檢驗統計和排序結果。

## 8. 字排、網站圖示與分享

改用包含 PingFang TC 與 Microsoft JhengHei 的系統字體，恢復年份和筆數的間距，頁尾採用較亮的輔助文字色。補上站點描述、Open Graph、theme-color 和正式 favicon。

## 時間軸控制

時間軸標題列右側依序放置「全部年份」「聲音」「單一年份」。三個核取方塊共用字級、顏色和間距，標籤的可點範圍至少 44×44 px。全部年份與聲音沿用既有資料範圍和播放聲音狀態。主震、餘震的原文與出處保留在「地震小知識」。

## 縣市標籤與 PR #18

台北市、台中市、花蓮縣優先排位，其餘大都市先於玉山和其他縣市。玉山遇到重疊會移到鄰近空位，名稱、海拔、「高度 ×15」和指標線保留。手機展開設定時，台北市移到面板下方，細線連回原地點。`window.__cities()` 現在也回報玉山的可見狀態。

分支已 rebase 至包含 PR #18 的 `main`（`b111bd9`）。兩張「延伸閱讀」卡片沿用 PR #18 的版面與網址。「主震和餘震是什麼？」仍可從下方的小知識卡開啟，說明和來源保留。

## 驗證

- 在本機 `/tw-quake3d/` 子路徑驗證。`npm ci` 和 `npm run build -- --base ./` 通過，從 `source.patch` 重建的 `index.html` 和 bundle 逐位元組相同。執行 `npm test` 後，修正 M7 動畫取樣時序與設定面板的測試點擊座標，重新執行受影響的兩套測試。各套件最終結果合計 100 項通過，年份同步診斷另行完成。
- Chromium 驗證 1280×800 與模擬 iPhone 390×844。涵蓋進場、視角、排行榜、時間軸、M7、操作提示、鍵盤、地震卡、圖層、色弱圖例、小知識與參考子頁。
- 播放回歸測試等待資料就緒後，明確點擊播放。M7 回歸比對完整的新提示文字，並逐幀檢查 1280、768、1920 和 390 像素寬度，包括 768 像素排行榜展開與 1920 像素板塊圖層開啟的情境。
- 觸控回歸點選 312 公里地震，檢查開卡後的補發點擊、在新分頁開啟「深度示意」，以及再次輕觸背景關卡與還原焦點。測試更新都收錄在 `source.patch`。iPhone Safari 實機、實際安全區和 VoiceOver 行為仍待真機驗證。
- Chromium 以 DevTools Slow 4G 條件（延遲 150 ms、下載 1.6 Mbps、上傳 750 Kbps）驗證 390×844。整次驗證約 111 秒，按下「開始」前的 670 次取樣只觀察到同一個開場，開場未消失、淡出或換頁。另驗證「減少動態效果」的靜態開場和提前按「略過」的行為。
- 390×844 與 1280×800 的時間軸三個選項均在同一列。模擬手機觸控地圖上的最大地震點，資料卡保持開啟。關卡並重載後，地震點提示維持已關閉狀態。
- 縣市標籤測試同時比對 `window.__cities()` 和畫面座標。預設鳥瞰下台北市、台中市、花蓮縣、玉山均回報可見，四個標籤彼此分開。手機展開設定後四者仍可見，台北市的標籤已移出面板範圍。兩種尺寸也已確認 PR #18 卡片與主震、餘震說明卡可用。
- Rebase 後重新執行開場、時間軸、地震點提示、觸控開卡及 M7 的相關回歸，全部通過。

建置產物 SHA-256

```text
7a4f1a310ea5e0334d10c55a83f054ef61f6a852ecab88ef6ae7265d61adc159  index.html
bc822604b5c4d1fc1aa3314cdf84142c74d9270ec89327c7ff36dedde3945e89  assets/index-CHQkZrWh.js
```

## 預設鳥瞰標籤截圖

- [390×844 手機](./follow-up/city-labels-iphone.png)
- [1280×800 桌面](./follow-up/city-labels-desktop.png)

## 本次驗收截圖

| 尺寸 | 開場 | 時間軸 |
| --- | --- | --- |
| 桌面 1280×800 | [開場](./follow-up/intro-desktop.png) | [時間軸](./follow-up/timeline-desktop.png) |
| iPhone 390×844（Chromium 模擬） | [開場](./follow-up/intro-iphone.png) | [時間軸](./follow-up/timeline-iphone.png) |

手機 390×844 另附[操作說明](./follow-up/guide-iphone.png)與[點我看看](./follow-up/quake-hint-iphone.png)。

## 修改前後

| 尺寸 | 修改前 v0.5.14 | 修改後 v0.5.15 |
| --- | --- | --- |
| 桌面 1280×800 | ![修改前桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/before-desktop.png) | ![修改後桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/after-desktop.png) |
| iPhone 390×844（Chromium 模擬） | ![修改前手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/before-iphone.png) | ![修改後手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/after-iphone.png) |

`main` 存放 GitHub Pages 靜態產物。[可閱讀的原始碼差異](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.15-ui-ux/docs/ui-v0.5.15/source.patch)以 `handoff/full-source-v0510` 的 `930a775` 為基準。重建時在該版本套用差異，將新版 `assets/favicon.png` 複製至 `public/assets/favicon.png`，再以 `npm ci` 和 `npm run build -- --base ./` 產生新版首頁與 JS。
