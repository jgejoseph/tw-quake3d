# v0.6.0 抽乾海水追加三：直接操作剖面與手機抽屜

2026/12/31，沿用 PR #34 來源 cd5cf3346dc2126b1fd00b08484a9896be302683。

## 實作
- 進頁即顯示中部剖面，A/B 把手與整條線可拖曳；命中區至少 44px，拖曳時停用 OrbitControls，更新最多每 50ms 一次，放手再精確取樣。端點夾限資料範圍、最短距離 5km；北、中、南三個預設剖面可重新顯示。
- 手機 768px 以下預設只露水位與三個按鈕，底部抽屜可上滑展開；上方卡片限高 28dvh，可收合一行。預設手機鏡頭顯示台灣主島，3D 比例、水位邏輯與原三個預設視角不變。
- 掃描時隱藏拖曳把手，停止或完成後恢復原剖面及視角；終點保留約 2 秒讓讀者看清恆春剖面。掃描固定軸不變。
- data/、主頁不變。

## 實際截圖
[手機初始](drag-mobile-initial.png) · [手機拖曳後](drag-mobile-after.png) · [手機抽屜](drag-mobile-drawer.png) · [桌機初始](drag-desktop-initial.png)

## 已驗證
- Node 24/24 PASS（包括新增夾限、距離與預設剖面測試）。
- Windows Chrome 1440×900 滑鼠與 390×844 CDP 觸控模擬；A、B 及整線移動，攝影機數值完全不變；地圖其他空白處能旋轉。初始地圖不遮擋，三預設、隱藏／還原、收合一行與上滑抽屜通過，0 console、page、HTTP errors。
- 自動掃描桌機、手機、減少動態模式均 PASS，南段連續留存與原剖面恢復通過。
- FAQ 四題與倍率、原抽乾海水瀏覽器回歸皆 PASS。

- 既有首頁、頻率圖、載入、教室三題（單頁 A4）及證據圖匯出之所有瀏覽器回歸：browser.py、classroom.py、classroom_load.py、frequency_browser.py、home_ia.py、intro_browser.py、profile_ux.py 全數通過。測試使用本機 Windows Chrome，原 Linux 測試腳本僅於執行時替換瀏覽器路徑、localhost 連接埠及暫存輸出路徑，未變更驗收內容。

## 未驗證
實體 iPhone Safari、Android Chrome 的手指操作；不同手機的真實 GPU 效能及長時間操作。尚未合併、尚未部署。
