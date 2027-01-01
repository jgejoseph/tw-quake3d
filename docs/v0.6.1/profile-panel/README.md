# v0.6.1 首頁剖面、能量與統計面板驗收

基準：`main`（`b525fbeba74c7b78e53815062312e475617d3dc3`）。本變更不包含 PR #34 的抽乾海水追加，也不改 3D、剖面與 G–R 計算、地震資料或來源聲明。

## 畫面

- 手機 390 × 844：[中部預設](preset-390.png)／[自訂 A–A′](custom-390.png)／[規模與能量](energy-390.png)
- 手機 360 × 800：[中部預設](preset-360.png)／[自訂 A–A′](custom-360.png)／[規模與能量](energy-360.png)
- 桌機 1440 × 900：[中部預設](preset-1440.png)／[自訂 A–A′](custom-1440.png)

## 驗收

Windows Chrome / Playwright，手機為模擬觸控而非實機。選預設與畫兩點後，不做額外捲動，剖面區塊自動開啟；未改 canvas 的原生 660:640 繪圖比例。

| 尺寸 | 圖表顯示寬 × 高，CSS px | 面板捲動位置 | 面板底部與時間軸頂部間距 |
|---|---:|---:|---:|
| 360 × 800 | 310 × 300.59 | 0 | 4 px |
| 390 × 844 | 324 × 314.17 | 0 | 4 px |
| 1440 × 900 | 324 × 314.17 | 0 | 10.5 px |

- 預設中部與自訂兩點皆符合上述；收起再開、再畫一次，以及 390px 分享連結直接開剖面通過。
- 沒剖面顯示指定提示；有剖面時說明在圖上，圖先於設定，手機「剖面設定」預設收合以確保圖不被擠出。按鈕、選單、來源及警語保留。
- M7 約是 M5 的 1,000 倍能量，M6 約是 M5 的 32 倍能量；未改 `ratio()` 公式。G–R 預設收合、標題及白話說明正確，原圖、篩選與警示保留。
- Node 21/21 PASS、9 個瀏覽器腳本全部通過：新增 `profile_panel_browser`，原 `profile_ux`（適配可收合設定）、`browser`、`home_ia`、`drain_ocean_browser`、`frequency_browser`、`classroom`、`classroom_load`、`intro_browser`。匯出 PNG、教室 A4、分享 URL、3D 抽乾海水等既有驗收保留。
- 實體 iPhone Safari、Android Chrome、真實 GPU/不同安全區未測；未部署正式站。Windows 本機 AdGuard 注入的 `local.adguard.org` DNS 失敗獨立記錄，不計入本站 console 錯誤；沒有略過其他 console、page 或 HTTP 錯誤。
