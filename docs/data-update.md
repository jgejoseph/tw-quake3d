# 地震目錄資料更新標準流程

本文件規定 tw-quake3d 地震目錄的更新方式。之後任何人（包括 Codex）更新地震資料，都照這份文件做。

## 0. 資料檔分層

| 層級 | 位置 | 格式與大小（2027-01-02） | 是否進 repo | 誰在用 |
|---|---|---|---|---|
| 原始下載檔 | `data/raw/`（`cwa/cwa_YYYY.csv`、`cwa_opendata/E-A0073-001_*.json`、`CWA-EQ-Catalog-*.xml` 等） | 氣象署原始 CSV（Big5）、JSON、XML、ZIP，約 67 MB | 否。只存在本機工作副本，`handoff/full-source-v0510` 的 `.gitignore` 排除 `data/raw/` | 只供產生 CSV |
| 整理後的目錄（來源檔） | `data/earthquakes.csv` | UTF-8 CSV，5 欄，以本次實測大小為準 | 是 | 偵探教室 `assets/class.mjs` 直接讀；主圖在 bin 讀取失敗時改讀它 |
| 完整版 | `data/earthquakes.bin` | TWQB v1，每筆 20 bytes | 是 | 驗證及相容既有讀取端 |
| 主圖分檔 | `data/earthquakes.default.bin`、`data/earthquakes.rest.bin` | 同上 | 是 | 預設為 1990 年起且 M≥3，另一檔為其餘全部事件 |

- 沒有按年份拆檔，也沒有其他壓縮版本。
- `earthquakes.bin` 必須由 `earthquakes.csv` 產生，**不可以手動修改 bin**。
- 三份 bin 與 `assets/catalog-meta.mjs` 一起產生並提交。中繼資料記錄末筆日期、筆數、SHA-256 與同秒跨檔的原始順序。

## 1. 固定資料來源

- 固定來源：中央氣象署氣象資料開放平臺「地震目錄-本年度地震目錄」**E-A0073-001**。
  - 資料集說明頁：https://opendata.cwa.gov.tw/dataset/earthquake/E-A0073-001
  - 下載網址：`https://opendata.cwa.gov.tw/fileapi/v1/opendataapi/E-A0073-001?downloadType=WEB&format=JSON`
- 內容：當年 1 月 1 日到前一個月月底，只收規模 3 以上，範圍東經 118–124 度、北緯 20–27 度。每月更新一次。
- 需要授權碼。授權碼只從環境變數 `CWA_API_KEY` 讀取，放在 `Authorization` 標頭或網址參數 `Authorization=`。沒帶授權碼會回 401。**不可以把授權碼寫進任何檔案、腳本、commit、PR 說明或 log。**
- 下載範例（`data/raw/` 不提交）：

```bash
mkdir -p data/raw/cwa_opendata
curl -sL -H "Authorization: $CWA_API_KEY" \
  "https://opendata.cwa.gov.tw/fileapi/v1/opendataapi/E-A0073-001?downloadType=WEB&format=JSON" \
  -o data/raw/cwa_opendata/E-A0073-001_$(date +%Y-%m-%d).json
```

- 跨年注意：每年 1 月，E-A0073-001 會換成新年度；前一年 12 月要等前一年的年度目錄收進「地震目錄-歷史地震目錄」**E-A0073-002**（每年 1 個 XML，ZIP 壓縮）。
  - 下載網址：`https://opendata.cwa.gov.tw/fileapi/v1/opendataapi/E-A0073-002?downloadType=WEB&format=ZIP`
  - 2027-01-02 檢查時，E-A0073-002 只到 2025 年；E-A0073-001 仍是 2026 年，只到 2026-11-30。前一年 12 月何時能取得，**尚未驗證**。
- 不要用的來源：
  - 地震活動彙整網頁（https://scweb.cwa.gov.tw/zh-tw/history）：2027-01-02 查詢 2025-04 以後都沒有資料。它只作為 1935 至 2025-03-01 06:36 既有資料的出處。
  - 有感地震報告（E-A0015、E-A0016）：只有發布地震報告的事件，不是完整的規模 3 以上目錄。
  - GDMS 下載需要登入，不使用。

## 2. 步驟一：更新整理後的目錄 `data/earthquakes.csv`

E-A0073-001 JSON 路徑：`cwaopendata.Dataset.Catalog.EarthquakeInfo[]`。把 `cwaopendata.sent`、`CatalogInfo.StartTime`、`EndTime`、`RecordNumber` 記下來，寫進 PR 說明。

| 來源欄位 | 輸出欄位 | 規則 |
|---|---|---|
| `OriginTime` | `datetime` | 取前 19 字元，`T` 換成空格，例如 `2026-11-30 20:18:35`（台灣時間） |
| `EpicenterLongitude` | `lon` | 數字 |
| `EpicenterLatitude` | `lat` | 數字 |
| `LocalMagnitude` | `magnitude` | 數字 |
| `FocalDepth` | `depth_km` | 數字 |

- 輸出格式和現有 CSV 相同：UTF-8、第一行 `datetime,lon,lat,magnitude,depth_km`、數字用最短表示（例如 `6` 不寫 `6.0`）、依 `datetime` 由舊到新排序。
- 篩選：只保留規模 3 以上、東經 118–124 度、北緯 20–27 度。
- 合併方式：
  1. 保留現有 CSV 中 `datetime <= 2025-03-01 06:36:10` 的所有列，這之前的資料一律不改。
  2. 截止點後，只在已核對的完整官方目錄涵蓋期間內，以最新官方資料為準。補登就新增、撤銷就刪除、修正就替換。確認資料集、起訖時間、筆數、篩選與事件對應後才判定撤銷，下載不完整不得推論撤銷。
  3. 期間外的列原樣保留，包含較早年度與尚未收錄的月份。PR 逐筆列出新增、刪除及修正前後值（可連到完整差異）。
  4. 以整列（時間、經緯度、規模、深度）判斷重複。1935–2025 年初有不同地震同一秒發生，**不可以只看時間去重**。
- 參考腳本：`handoff/full-source-v0510` 的 `scripts/build_csv.py` 有相同的欄位對應與合併規則，但它的路徑寫死 `/workspace/tw-quake3d/`，而且需要本機的 `data/raw/`。

## 3. 步驟二：從同一份 CSV 產生完整檔與兩份分檔

```bash

node scripts/csv2bin.mjs
```

- 格式（little-endian）：
  - 檔頭 32 bytes：`TWQB`、版本 1、筆數 n、lon 倍率 1000、lat 倍率 1000、mag 倍率 100、dep 倍率 100、保留 0。
  - 之後依欄位排列：ymd Int32[n]（YYYYMMDD）、hms Int32[n]（HHMMSS）、lon Int32[n]、lat Int32[n]、mag Uint16[n]、dep Uint16[n]。數值＝整數 ÷ 倍率。
- 腳本會逐筆確認還原值與 CSV 完全相同，不同就中止。
- 使用本分支內的腳本，無參數執行。自訂輸入、輸出路徑只供單檔比對。
- 不可以手動修改 bin，也不可以用其他格式取代。

## 4. 驗證

- `node --test tests/catalog.test.mjs` 驗證 TWQB 版本、筆數、時間排序及每筆還原值（含首尾各 100 筆）。預設與其餘兩組互斥、筆數相加等於 CSV 筆數，合併結果與完整 bin 逐位元組相同，不重複加入同一列。
- 回報：更新前後的總筆數、預設顯示筆數（1990 年以後、規模 3 以上）、新增筆數、被修正或不再列出的筆數、最後一筆的時間。
- 排序與重複：時間排序正確；2025-03-01 06:36:10 之後沒有重複列；之前的列和更新前逐位元組相同。
- 數值：規模、深度、經緯度都是合理數值，沒有空白。
- 大小與載入：
  - 用 `wc -c` 及 `gzip -nc 檔名 | wc -c` 記錄 CSV、完整 bin、預設 bin、其餘 bin 大小。
  - 本機 8080 埠執行 `python tests/catalog_browser.py`。主圖預設只抓 default，全部年份或分享連結超過預設範圍才補抓 rest。確認下載失敗會改讀 CSV，來回切換不重抓。
- 執行 `node --test tests/*.test.mjs`。更新 tests/intro_browser.py、tests/home_ia.py、tests/catalog_browser.py 的預設與總筆數。
- 如果分支中有 `scripts/data-sha256.json`，更新資料屬於資料變更，要在 PR 說明列出新的 SHA-256，並註明需要擁有者同意。

## 5. 要一起更新的文字

- `index.html` 第 611、631、654 行附近的「中央氣象署地震目錄 · 取得 2026-11-10、11」：保留原本取得日期，加上這次的取得日期。
- `assets/section-output.mjs` 第 10 行（剖面匯出圖）的同一句。
- 首頁頁尾、資料來源表和來源說明的截止日均來自上述中繼資料。確認與 CSV 最後一列相同，另更新取得日期。
- `README.md` 的資料來源、資料範圍與限制，以及總筆數。
- `depth-compare.html` 第 50 行的資料期間；如果新資料出現更深的地震，內容要重新核對。
- 年份滑桿（`index.html` 第 1026 行）目前是 `max="2026"`，跨到新年度時才需要改。
- 偵探教室（`classroom.html`、`assets/class.mjs`）標示使用 2024 年資料，通常不用改，但要確認。

## 6. 不可違反的規則

- 保留資料來源聲明：「本站資料可能與氣象署公布內容有差異，正式資料以中央氣象署公布者為準；本站內容未經中央氣象署審閱……」，以及「非即時、非預警、非預測」。
- 極端值（最大、最深等）只寫「本站資料中」，不寫「史上」。
- 資料只更新到官方目錄實際提供的最後時間，不推估、不補值。 未涵蓋的年份與月份一律保留。

## 7. PR 規則

- 從最新的 `main` 開新分支。
- 只開 draft PR，不合併、不部署。合併與上線由專案擁有者決定。
- PR 說明附上：來源資料集、`sent`、目錄涵蓋期間、取得日期、更新前後筆數、最後一筆時間、修正或不再列出的事件清單、CSV 與 bin 的大小、載入確認、測試結果、桌機與手機截圖。
