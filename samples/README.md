# Antigravity IDE 前後接力雙軌實戰範例包（`samples/`）

這裡收錄了本手冊從入門到進階的**前後接力雙軌實戰範例**，不必自己從零造假資料或構想架構：

- **Track A（前半段入門）**：6 個真實 CSV／Markdown 報價單、週會與開銷練習檔，專練 **`+`（Add Context）**、**`@`（Mentions）**、**`/`（Slash Commands）** 與 `document_deliverables`。
- **Track B（後半段進階壓軸）**：[`swarm-sky-glider/`](./swarm-sky-glider/README.md) **天際滑翔（Sky Glider）多模組 `/swarm` 專案**——零 npm 套件依賴的純靜態 HTML5 Canvas 遊戲，完整示範 4 角色檔案切分、`node --test tests/world_math.test.mjs` 單元測試與跨角色驗收流程（**[線上試玩](https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/)**）。

## 使用前小提醒：`Open Folder` vs 單檔下載

- **想同時練習 `@samples/...` 句中點名與 `/swarm`（推薦）**：請前往 [GitHub 頁面](https://github.com/gemini960114/antigravity-ide-guide) 點選 `Code → Download ZIP` 下載並解壓縮（取得 `antigravity-ide-guide/` 資料夾），再於 Antigravity IDE 點選 **`File → Open Folder`** 開啟整個 `antigravity-ide-guide/` 資料夾，這樣 `@` 選單才能搜尋並點名 `samples/` 裡的檔案。
- **只從網頁個別下載檔案（存於 `Downloads/`）**：若只下載單一檔案而沒放進目前工作區，請使用 **`+` → `Files`** 從檔案總管挑選該檔（`+` 可選工作區外的檔案，`@` 僅搜尋目前開啟的工作區）。

## Track A（前半段入門）：CSV / Markdown 6 檔實作包

| 檔案 | 格式 | 對應練習單元 | 內容說明 |
| :--- | :--- | :--- | :--- |
| `meeting_notes.md` | Markdown | 5 分鐘快速上手（第 1 分鐘） | 產品週會紀錄，刻意遺漏 1 筆負責人與 1 筆截止日，測試 AI 是否能誠實標註「未註明」。 |
| `2026_Q4_price_list.csv` | CSV | `+` 加掛檔案 / 跨檔報價核對 | Q4 標準價目表（含品項編號、標準單價與最低訂購量 MOQ）。 |
| `client_request_draft.md` | Markdown | `+` 加掛檔案 / 跨檔報價核對 | 客戶 ABC 需求草稿（已錨定報價基準日 2026-12-09），埋入舊單價、未達 MOQ、缺漏品項與急件等衝突。 |
| `pricing_rules.md` | Markdown | 跨檔報價核對（`@` 引用規則） | 公司折扣級距、急件處理費與未列品項處理原則。 |
| `monthly_expenses.csv` | CSV | `document_deliverables` / 情境三 | 10 筆團隊月度開銷明細，用來練習一鍵產出含 Excel 公式的 `.xlsx` 或營運摘要。 |
| `report_style_rules.md` | Markdown | 情境三（週會與開銷轉報表） | 營運週報格式規範（`NT$` 貨幣格式、必要章節與缺漏標記規則）。 |

## Track B（後半段進階壓軸）：`swarm-sky-glider/` 多模組 `/swarm` 專案

- **線上直接試玩**：[https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/](https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/)
- **專案說明與分工表**：見 [swarm-sky-glider/README.md](./swarm-sky-glider/README.md)
- **特色**：零套件依賴（無須 `npm install`，無外部 CDN），直接拆成 `@world`（`src/terrain_math.js`、`src/world.js`）、`@physics`（`src/player.js`）、`@gameplay`（`src/gameplay.js`、`src/main.js`、`index.html`）與 `@verifier`（`tests/world_math.test.mjs`）四個互不踩檔的模組。
- **本機執行與測試指令**（需於 `antigravity-ide-guide/` 透過 HTTP 伺服器開啟，勿直接雙擊 `file://`）：

```bash
# 1. 執行單元測試（於 samples/swarm-sky-glider/ 目錄下）
cd samples/swarm-sky-glider && node --test tests/world_math.test.mjs

# 2. 啟動本機伺服器試玩（於 antigravity-ide-guide/ 根目錄下）
python3 -m http.server 8080
# 開啟 http://127.0.0.1:8080/samples/swarm-sky-glider/
```

## 怎麼在 Antigravity IDE 裡練習 Track A？

1. 點選輸入框左下角 **`+` → `Files`**，挑選對應檔案（若已開啟整個資料夾，也可用 `@samples/檔名` 句中點名）。
2. 把教學手冊上 **「步驟 2：實際貼進對話框的 Prompt」** 複製貼上送出，對照下方解答檢查 AI 是否都有抓到重點！

<details>
<summary>展開練習參考解答（刻意埋入的陷阱與核對基準）</summary>

### 1. `meeting_notes.md`（第 1 分鐘練習）
- **第 2 項待辦**（確認手機 375px 無橫向破版）：有負責人（Yuki），**截止日未註明**。
- **第 3 項待辦**（補上 API 錯誤繁中引導文案）：有截止日（2026-12-11），**負責人未註明**。

### 2. 跨檔報價核對（`2026_Q4_price_list.csv` + `client_request_draft.md` + `pricing_rules.md`）
1. **企業雲端團隊授權（`SKU-101`）**：
   - 客戶寫舊價 9,500 元且想打 9 折，但 Q4 標準單價已調為 **12,000 元**。
   - 客戶只買 **25 席**，未達 30 席門檻，依 `pricing_rules.md` **不適用 9 折優惠**（若改買滿 30 席才能打 9 折）。
2. **即時語音字幕模組（`SKU-102`）**：
   - 客戶估舊價 45,000 元，Q4 標準價目表為 **48,000 元**（差額 3,000 元）。
3. **現場導入教育訓練（`SKU-103`）**：
   - 2 場 × 18,000 元 = 36,000 元（單價與 MOQ 皆符合，但需確認單場是否超過 25 人／3 小時）。
4. **會議室收音麥克風組（`SKU-106`）**：
   - 標準單價 **8,500 元/組**；客戶只要 **2 組**，但價目表 `最低訂購量_MOQ` 為 **3 組**（「不足 3 組不單獨出貨」），依 `pricing_rules.md` 應標示 **「未達 MOQ，需確認是否補齊或專案特批」**。
5. **AI 會議摘要專用平板支架**：
   - **未列於 `2026_Q4_price_list.csv`**，依規定必須標註為「待確認（未列於價目表）」，不可自行猜價。
6. **急件與額外備註檢查**：
   - 報價基準日為 `2026-12-09`，需求交付日為 `2026-12-20`（少於 14 個日曆天），依規範應提醒加計 **5% 急件協調費**或協商延後交期。
   - 客戶額外要求「兩天內出正式 PDF，並附上折扣計算明細」。

### 3. `monthly_expenses.csv`（`document_deliverables` 與情境三）
- **筆數與總金額**：共 **10 筆**，總開銷 **NT$ 22,880**（最高單筆：`測試用 AI 模型 API 儲值金` NT$ 6,500）。
- **依類別統計（`SUMIF` 核對）**：
  - 雲端基礎設施：NT$ 10,700（4,200 + 6,500）
  - 硬體設備：NT$ 3,400
  - 教育訓練：NT$ 2,800
  - 團隊餐費：NT$ 2,540（1,360 + 1,180）
  - 團隊軟體授權：NT$ 1,950
  - 差旅交通：NT$ 1,000（580 + 420）
  - 辦公耗材：NT$ 490
- **依付款方式統計**：
  - 公司信用卡：NT$ 18,850
  - 零用金：NT$ 3,030
  - 員工代墊：NT$ 1,000

</details>
