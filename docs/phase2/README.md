# Phase 2 匯出驗收

在儲存庫根目錄執行 `python -m http.server 8000 --bind 127.0.0.1`，另開終端機執行 `python docs/phase2/test.py`。需有 Python Playwright、Pillow 和 /usr/bin/chromium。測試在隔離的瀏覽器環境授予剪貼簿讀寫權限，會重新產生 desktop.png 和 mobile.png。從首頁進入地圖後，手機先開啟「設定」，在「顯示」的最小規模下方選擇匯出圖片。

- 乾淨圖保留 WebGL 實際像素。證據卡等比例放入整個視窗，直向手機圖兩側會留空。地圖上方的 HTML 標籤與控制項都不收錄。
- 「複製連結」和卡面使用當下的篩選、相機位置與旋轉中心。pose 依序記錄位置與中心各三軸，取小數五位。不同長寬比可見範圍會不同。連結保留 Phase 1 的其他參數及片段，分享前請檢查網址。
- 若剪貼簿 API 不存在，複製圖片會改為下載。權限被拒會提示手動下載。複製連結失敗可從提示框手動複製。圖片只在瀏覽器記憶體內合成。
- [早期資料案例](http://localhost:8000/?view=map&yearFrom=1935&yearTo=1989&minMag=5&pose=850,720,350,0,-60,20) 另以 390×844 模擬觸控下載方形卡，見 early.png。預期 1,236 筆，畫面及卡片均有早期警告。

此儲存庫發布靜態成品。若從 Phase 1 原始碼重建，保留 assets/export.js 及 index.html 的匯出選單，並在 evidence 的 sync(false) 初始化後接上 installExport。依序傳入回傳 sync(false) 網址的函式、同步 render 後回傳 renderer.domElement 的函式、既有設定相機及旋轉中心的函式，以及清除預設視角選取的函式。此掛接不改動畫迴圈。
