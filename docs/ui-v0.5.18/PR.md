# v0.5.18｜設定面板與參考頁導覽

以 `main` 的 `f1d28df` 為起點。

## A. 設定面板

四組依序為「顯示」「圖例」「地圖圖層」「地震小知識」。各組使用留白分隔，開關列至少 44 px 高。視角在桌機仍由地圖工具列操作，手機在「顯示」組。最小規模與排行榜保留於「圖例」組。原始高度的說明移到同列的資訊按鈕。`FEATURE_TERRAIN_PEEL = false` 時，掀開高度固定為 0。

## B. 地形透明度

地圖右側新增 44×44 px 按鈕。直式滑桿顯示即時百分比，與設定滑桿共用同一個數值。再次點按鈕、點外部或按 Esc 都會收起。滑桿以安全區內的空位佈局，避讓玉山記號、縣市文字、深度尺與時間軸。

## C. 地震小知識

預設展開。「本站製作」先列深度示意、板塊構造和十張小卡。「站外資源」依兒童或師長分開，每次只展開一組。連結以米白文字顯示，站外列附「↗ 站外」。既有資料來源保留於本組末端。

## D. 深度示意

八筆資料以「資料出處（8 筆，核對日期 2026-11-18）」收合。展開時用簡短名稱顯示原有連結，免責說明留在頁尾。

## E. 子頁頁首

深度示意與板塊構造共用細頁首，點站名可從 `./index.html?view=map` 直接進入 3D 圖譜。同一分頁進入圖譜後，重新整理也會略過開場。主畫面的房子按鈕仍會回到預設視角。

## F. 播放速度

無障礙名稱包含當前倍率，例如「播放速度 1x」。標籤隨按鈕上的倍率同步更新。

## 截圖

| 畫面 | 手機 390×844 | 桌機 1280×800 |
| --- | --- | --- |
| 設定面板 | [顯示](panel-tidy/390-settings-display.png) · [顯示下段](panel-tidy/390-settings-display-end.png) · [圖例](panel-tidy/390-settings-legend.png) · [地圖圖層](panel-tidy/390-settings-layers.png) · [底部](panel-tidy/390-settings-end.png) | [顯示](panel-tidy/1280-settings-display.png) · [圖例](panel-tidy/1280-settings-legend.png) · [地圖圖層](panel-tidy/1280-settings-layers.png) · [底部](panel-tidy/1280-settings-end.png) |
| 主畫面地形透明度 | [收起](panel-tidy/390-opacity-closed.png) · [展開](panel-tidy/390-opacity-open.png) | [收起](panel-tidy/1280-opacity-closed.png) · [展開](panel-tidy/1280-opacity-open.png) |
| 本站製作 | [本組開頭](panel-tidy/390-knowledge-site.png) · [小卡上段](panel-tidy/390-knowledge-cards-1.png) · [小卡下段](panel-tidy/390-knowledge-cards-6.png) | [本組開頭](panel-tidy/1280-knowledge-site.png) · [小卡下段](panel-tidy/1280-knowledge-cards-5.png) |
| 站外資源 | [預設收起](panel-tidy/390-resources-closed.png) · [小朋友](panel-tidy/390-resources-kids.png) · [老師家長](panel-tidy/390-resources-adults.png) | [預設收起](panel-tidy/1280-resources-closed.png) · [小朋友](panel-tidy/1280-resources-kids.png) · [老師家長](panel-tidy/1280-resources-adults.png) |
| 深度示意出處 | [收起](panel-tidy/390-sources-closed.png) · [展開](panel-tidy/390-sources-open.png) | [收起](panel-tidy/1280-sources-closed.png) · [展開](panel-tidy/1280-sources-open.png) |
| 子頁頁首 | [深度示意](panel-tidy/390-depth-header.png) · [板塊構造](panel-tidy/390-tectonics-header.png) | [深度示意](panel-tidy/1280-depth-header.png) · [板塊構造](panel-tidy/1280-tectonics-header.png) |

## 建置與驗收

從交接原始碼 `930a775` 依序套用 v0.5.15 和 v0.5.16 的原始碼差異。將 `f1d28df` 的 `depth-compare.html`、`tectonics.html`、`reference-pages.css` 以及圖示、字型和板塊素材複製到對應的 `public/` 路徑。再套用[本版原始碼差異](source.patch)，以 `npm run build -- --base ./` 重建，從 `/tw-quake3d/` 預覽。已比對首頁與 JS 建置產物。

Chromium 的 390×844 與 1280×800 均通過滑桿同步、三種關閉方式、標籤避讓、知識分頁、八筆出處和子頁回圖譜驗收。兩種尺寸的驗收路徑均無 console 錯誤。

既有回歸首輪為 114 項通過、1 項失敗。失敗項是 `v0510_check.mjs` 的 1920 px 取樣，當時測到 1999 年提示，晚於預期的 1996 年事件，畫面元素未重疊。針對相同建置單獨重跑該套件，三種尺寸都捕捉到 1996 年事件，19 項全數通過。

以 axe 比較相同的設定展開狀態和兩個參考頁。下表計算各規則命中的元素次數，兩種尺寸都沒有新增違規規則，播放速度的標籤違規已消除。

| 頁面 | 手機 修改前 → 修改後 | 桌機 修改前 → 修改後 |
| --- | --- | --- |
| 3D 圖譜 | 46 → 40 | 47 → 41 |
| 深度示意 | 6 → 0 | 6 → 0 |
| 板塊構造 | 0 → 0 | 0 → 0 |

桌機使用桌面 Chromium，手機使用 Chromium 觸控與視窗模擬。
