# 動手驗證

在專案根目錄執行 `python -m http.server 8080` 後，開啟以下本機入口。按左上角「驗證」展開工具。手機可按「收起看地圖」保留剖面線。選「關閉剖面」才會清除線與網址參數。

- [北部 25 km，1:1](http://localhost:8080/?view=map&profile=north&profileWidth=25&profileScale=1)
- [中部 25 km，1:1](http://localhost:8080/?view=map&profile=center&profileWidth=25&profileScale=1)
- [南部 25 km，1:1](http://localhost:8080/?view=map&profile=south&profileWidth=25&profileScale=1)

## 圖上怎麼算

- 地震使用主圖相同陣列、年份與規模篩選、配色，資料來源與取得日沿用首頁資料表。地圖選點對應海平面，建議鳥瞰操作。採主圖固定緯度 23.5° 的平面近似，投影落在線段內、垂距不超過全寬一半、深度 0–200 km 的震源才計入。自訂線至少 1 km。
- 地形為 ETOPO 2022，板塊為 USGS Slab2 2018，以最近格點取樣，遇空值斷開。斷層以 2021 示意線段求交。縣市界只用簡化多邊形共用邊。這些圖層原始取得日未記載。交點僅供示意，沒有將震源連成斷層。
- [USGS 規模與能量](https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity)每級約差 32 倍。滑桿採 10 的 1.5(M−5) 次方，不推估災損。
- 統計圖每 0.5 級計 N(規模 ≥ M)，零筆略過。東西用 121°E 粗分，年代與主圖取交集。早期小震缺漏，圖左側低估，未估算 b 值。統計圖的額外條件和獨立能量滑桿不寫入剖面網址。

## 重跑與結果

`node --test tests/*.mjs` 檢查投影、資料缺值、能量、累積分箱、縣市共界。開啟上述伺服器後，以安裝 Playwright 及 /usr/bin/chromium 的環境執行 `python tests/browser.py`。雲端 SwiftShader 截圖與整合測試以測試端降低動畫更新頻率，未測實機效能。

1990–2026，M≥3，主圖 75,147 筆。北部全寬 10、25、50 km 分別 1,665、4,867、8,928 筆。中部 25 km 有 5,359 筆，南部有 1,564 筆。北部線未遇斷層，中部遇車籠埔、大茅埔-雙冬、米崙，南部遇潮州。

[桌機](desktop.png) · [手機剖面](mobile.png) · [手機主圖](mobile-map.png) · [累積圖](stats.png) · [手機匯出方形證據卡](card.png)

截圖為 Chromium 1440×960 與 390×844 觸控模擬。未驗 iPhone 實機、Safari、系統剪貼簿跨應用貼圖。

整合測試另用 1990–2010 年、M≥5、年份配色、自訂線全寬 50 km、垂直 ×2。複製驗證連結後在獨立瀏覽器環境再次開啟，主圖 631 筆，剖面還原為 72 筆。統計限定西部 2000 年代為 35 筆。

## 最終複驗

所有截圖與方形證據卡重出自程式提交 `0f588d5`，包含排除海岸線的縣市共界修正。剖面列垂直倍率，統計標示倍率不適用，兩圖各附目錄來源、取得日與使用限制。

主圖滑桿與網址只接受 0.5 級增量。以 Chromium 開啟 `minMag=3.1`、`minMag=3.7`，均依原規則回到 M3。另以篩選後樣本直接測試非半級門檻，首點採實際門檻，其後按半級遞增。Node 共 9 項通過，涵蓋逐點比對、空樣本與跨年代分組加總。

執行 `python tests/frequency_browser.py` 可檢查 Chromium 的實際畫布。測試樣本跨 1999–2010 年，M3.1、M3.7、M3.7 限 2000 年代依序顯示 4、3、2 筆且皆有點。改選無交集的 1980 年代，顯示 0 筆且清空舊點。
