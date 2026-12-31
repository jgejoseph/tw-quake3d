# v0.6.0 抽乾海水：手機觸控熱區小修

2026/12/31；基於 PR #34 HEAD c0e36683ec45669624a80ac7ad379bcc90823d46。

## 修改
- 手機所有可點控制項至少 44×44 CSS px：按鈕、兩支 range、快捷深度、勾選與其標籤、FAQ／來源 disclosure 及連結。地圖把手與標籤仍可直接操作。
- 水位滑桿使用 44px 原生 range 熱區與細軌，調整上下 margin 保持原本抽屜流動高度，掃描控制項採一列排版以減少圖表壓縮。抽屜高度、展開/收合行為、水位、掃描和拖曳邏輯未改。
- 地圖標籤文字與 aria-label 統一為「拖曳兩端換剖面 · 點我開合圖表」，窄螢幕可自然換行。
- 360px 南端掃描線既有取景符合間距要求，不改相機和 1:1 比例。

## 已驗證
- 390×844、360×800 Windows Chrome CDP 觸控：初始 11、展開及來源開啟 34、掃描 11 個呈現控制項，最小 offset 寬高皆 ≥44px。兩支滑桿距上下邊緣約3.5px 的觸控點均成功改變數值，標籤開合、勾選框及停止掃描正常。
- 抽屜原本與修正後收合高度均 169px。360px 南端線中心至抽屜 17.24px；扣除 3km 紅帶投影半寬及 1px 保守餘量後 15.31px（≥12px）。390px 對應保守間距 25.95px。
- 兩個尺寸均 0 console/page/HTTP errors。Node 24/24 PASS；JS 語法與 diff check 通過。
- [390px 初始畫面](touch-390-initial.png) · [360px 南端掃描](touch-360-south.png)。
- 控制項清單： [390px JSON](touch-390-audit.json) · [360px JSON](touch-360-audit.json)。數值為瀏覽器 CSS px，旋轉剖面線同時驗證其未旋轉尺寸。

- 12 個瀏覽器腳本全數通過：新 drain_touch_browser.py、既有 drain_drag_browser.py、drain_scan_browser.py、drain_ocean_browser.py、drain_faq_browser.py、browser.py、classroom.py、classroom_load.py、frequency_browser.py、home_ia.py、intro_browser.py、profile_ux.py。Windows 執行時只適配瀏覽器與本機路徑。

## 未驗證
- 實體 iPhone Safari／Android Chrome、其他裝置和安全區高度；未合併、未部署。
