# v0.5.19｜點色圖例與設定面板

起點為 `main` 的 `de3eacf`。桌機圖例沿用深色實底、細邊和暖琥珀色選取態。

## 改動與驗收條件

1. **移除深度尺**。主畫面及設定中無 `#rulerHud` 或 `#ruler`，3D 尺身、虛線與刻度已移除。切換「方框格線」仍能控制方框與角落公里標。開啟時留下的 350 公里角標屬於方框，五階色票以「150 公里以上」結束。
2. **三組設定**。390 和 1280 寬的設定依序為「顯示」「圖例」「地震小知識」。標示、空間、地形在「顯示」內。每個開關至少 44 px 高。透明度按鈕座標沿用 v0.5.18，兩個滑桿雙向同步。再次點按鈕、點空白處或按 Esc 收起直式滑桿。
3. **兩種版面的圖例**。1280 寬在面板右方、工具列下方顯示圖例。390 寬在設定內使用下拉選單。切換寬度時保留同一個 `colorMode`。依深度和色弱友善模式共有五段深度區間，依年份顯示年份區間。桌機圖例可收成色帶，同一分頁重新載入保留開合。檢查鳥瞰、地底剖面、滑桿與 M7 提示的圖例避讓。
4. **回預設視角**。桌機按鈕的文字、`aria-label`、`title` 都是「回預設視角」，按下後回到鳥瞰。axe 掃描的 `label-content-name-mismatch` 不再指向 `#homeBtn`。
5. **黏性頁首**。改變頁首高度後，面板的 `scroll-padding-top` 與組名的 `scroll-margin-top` 跟著實測高度更新。用鍵盤開合組別，組名會完整顯示在頁首下方。
6. **既有互動**。檢查開場標題與標語交替、點點和靜態水波、單一「開始」、預設靜音、觸控開卡，以及兩個子頁直接回主圖譜。正常驗收路徑的瀏覽器 console 無錯誤。

## 截圖

| 畫面 | 手機 390×844 | 桌機 1280×800 |
| --- | --- | --- |
| 移除深度尺後 | [鳥瞰](evidence/390-overview.png) · [地底剖面](evidence/390-cross-section.png) | [鳥瞰](evidence/1280-overview-depth.png) · [地底剖面](evidence/1280-cross-section.png) |
| 點色圖例 | [設定中的色票](evidence/390-settings-legend.png) · [圖例接到小知識](evidence/390-settings-knowledge.png) | [依深度](evidence/1280-overview-depth.png) · [色弱友善](evidence/1280-overview-depthCB.png) · [依年份](evidence/1280-overview-year.png) · [收起](evidence/1280-legend-collapsed.png) |
| 設定與黏性頁首 | [顯示](evidence/390-settings-display.png) · [地形區塊](evidence/390-settings-terrain.png) · [圖例組名](evidence/390-sticky-heading.png) | [圖例組名](evidence/1280-sticky-heading.png) |
| 地形透明度 | [展開直式滑桿](evidence/390-opacity.png) | [展開直式滑桿](evidence/1280-opacity.png) |

## 建置

從交接原始碼 `930a775` 套用 v0.5.15 和 v0.5.16 的原始碼差異。將 `f1d28df` 的參考頁、共用樣式、圖示、字型和板塊素材放入 `public/`，再依序套用 v0.5.18 以及[本版原始碼差異](source.patch)。用 `npm run build -- --base ./` 重建，在 `/tw-quake3d/` 預覽。已比對重建的首頁和 JS 建置產物。

## 驗收結果

- Chromium 390×844、1280×800 的圖例與面板驗收通過，console 無錯誤。axe 在兩種尺寸都未報告回預設視角的名稱問題。
- 最終建置的 M7 避讓回歸共 7 項通過。768×800 開啟排行榜時，會在空間不足時暫時讓圖例退讓，M7 提示無須下移。
- 開場時序與音效、觸控開卡、操作提示，以及深度示意和板塊構造頁直接回主圖譜的回歸套件均通過。
