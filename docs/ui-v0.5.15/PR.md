# v0.5.15｜圖譜介面、手機操作與無障礙改善

目標分支為 `main`。版本與更新內容已記在 [CHANGELOG.md](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.15-ui-ux/CHANGELOG.md)。

## 1. 開場與播放

開場顯示目錄的下載進度。「進入圖譜」可立即略過開場，下載會在背景繼續，進度也會留在時間軸。資料就緒後停在最新年份。啟用「減少動態效果」時，關閉開場動畫及視角飛行動畫。

## 2. 桌面排行榜

排行榜預設收合。開啟後工具列仍顯示視角名稱，深度尺移到排行榜左側。窄版桌面把排行榜放到右下方，保留工具列及提示的空間。首次進場選中「台灣鳥瞰」，拖動地圖後取消預設視角的選取態。

## 3. iPhone 版面

時間軸與主要面板使用安全區邊距。播放、速度、循環、設定、回預設視角、資訊鍵和年份滑桿的觸控區至少 44×44。設定面板高度上限改為 40%。手機縮小縣市字體，縣市標籤避開玉山。深度刻度放到可見範圍，保留 350 公里端點。

## 4. M7 提示

未命名事件顯示短地名，例如「⚠ 1996 臺東縣外海　M7.1」。地名維持完整，提示框沿用原本的滑入動畫與地圖避讓，優先放在手機設定面板和大年份下方。沒有空位時沿用既有機制，由地圖標示保留事件訊息。

## 5. 3D 操作引導

首次載入後顯示旋轉、縮放和平移提示。關閉後以 localStorage 記住。

## 6. 無障礙

補上滑桿、指北針及回預設視角的名稱和焦點外框。年份長條可使用方向鍵、Home／End 操作，空白鍵可在地圖切換播放。地震資料卡改用原生對話框，開啟時聚焦關閉鍵，按 Escape 關閉並將焦點還給觸發控制。背景必須同時收到按下和點擊才會關卡，因此觸控開卡時補發的點擊會保留卡片。地震卡內的小知識可在同一個視窗上層開啟並逐層關閉。

## 7. 載入與效能

勾選全部資料前提醒「約有 93 萬筆，可能變慢」。手機渲染像素比上限為 1.5，WebGL 使用預設繪圖緩衝區。資料格式、載入順序與 CSV 備援維持現行流程。

長期可將預設資料和歷史全量資料拆分，讓全量資料延後下載。可以先試作依內容雜湊命名的檔案並量測快取命中率，再比較串流解析、Worker 解析與首屏可操作時間。這些工作需要獨立檢驗統計和排序結果。

## 8. 字排、網站圖示與分享

改用包含 PingFang TC 與 Microsoft JhengHei 的系統字體，恢復年份和筆數的間距，頁尾採用較亮的輔助文字色。補上站點描述、Open Graph、theme-color 和正式 favicon。

## 驗證

- 在本機 `/tw-quake3d/` 子路徑驗證。`npm ci` 和 `npm run build -- --base ./` 通過，從 `source.patch` 重建的 `index.html` 和 bundle 逐位元組相同。`npm test` 共 93 項通過、0 項失敗，年份同步診斷另行完成。
- Chromium 驗證 1280×800 與模擬 iPhone 390×844。涵蓋進場、視角、排行榜、時間軸、M7、操作提示、鍵盤、地震卡、圖層、色弱圖例、小知識與參考子頁。
- 播放回歸測試等待資料就緒後，明確點擊播放。M7 回歸比對完整的新提示文字，並逐幀檢查 1280、768、1920 和 390 像素寬度，包括 768 像素排行榜展開與 1920 像素板塊圖層開啟的情境。
- 觸控回歸點選 312 公里地震，檢查開卡後的補發點擊、在新分頁開啟「深度示意」，以及再次輕觸背景關卡與還原焦點。測試更新都收錄在 `source.patch`。iPhone Safari 實機、實際安全區和 VoiceOver 行為仍待真機驗證。

建置產物 SHA-256

```text
e7fba0c1bc9c73440344b1f04d1cf9363a435acf133492da86d5763b30eb6fd4  index.html
f828a923136ab82ca7e4821e0a49e44b55c9ea5c944a5347dfe305d31e9a4113  assets/index-B3quio-W.js
```

## 修改前後

| 尺寸 | 修改前 v0.5.14 | 修改後 v0.5.15 |
| --- | --- | --- |
| 桌面 1280×800 | ![修改前桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/before-desktop.png) | ![修改後桌面](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/after-desktop.png) |
| iPhone 390×844（Chromium 模擬） | ![修改前手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/before-iphone.png) | ![修改後手機](https://raw.githubusercontent.com/jgejoseph/tw-quake3d/refs/heads/release/v0.5.15-ui-ux/docs/ui-v0.5.15/after-iphone.png) |

`main` 存放 GitHub Pages 靜態產物。[可閱讀的原始碼差異](https://github.com/jgejoseph/tw-quake3d/blob/release/v0.5.15-ui-ux/docs/ui-v0.5.15/source.patch)以 `handoff/full-source-v0510` 的 `930a775` 為基準。重建時在該版本套用差異，將新版 `assets/favicon.png` 複製至 `public/assets/favicon.png`，再以 `npm ci` 和 `npm run build -- --base ./` 產生新版首頁與 JS。
