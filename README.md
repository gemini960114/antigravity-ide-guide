# Google Antigravity IDE 實戰導覽與自然語言 Prompt 手冊

> 非官方繁體中文教學・最後對照官方文件驗證：2026-12-09（實測環境：獨立版 Antigravity IDE；功能與版本條件可能隨官方更新調整）

線上互動網頁導覽：**[https://gemini960114.github.io/antigravity-ide-guide/](https://gemini960114.github.io/antigravity-ide-guide/)**
GitHub Repository（原始碼與練習檔）：**[https://github.com/gemini960114/antigravity-ide-guide](https://github.com/gemini960114/antigravity-ide-guide)**

這是一份專為 **Antigravity IDE**（以及 VS Code、Visual Studio、Eclipse、JetBrains、Android Studio、Zed、Xcode 擴充套件）整理的繁體中文教學指南，採用 **「新手友善＋實戰進階」雙層設計**：

- 預設提供白話一句話說明與直接可複製的入門 Prompt
- 可展開 `<details>` 進階抽屜查看工程／研究實戰 Prompt、常見踩坑避雷與相近功能比較

## 檔案說明

- [index.html](./index.html)：仿照 VitePress 風格製作的純靜態互動式網頁導覽（搭配 `styles.css`、`data.js`、`app.js`，支援直接離線雙擊 `file://` 開啟與 GitHub Pages），包含：
  - 頂部「**新手精簡 / 進階全開**」閱讀深淺切換（預設精簡，點擊一鍵展開全站進階抽屜）
  - 首頁「**情境選指令地圖**」點擊直達對應功能卡片
  - **安裝與初始設定 Antigravity IDE（上手必看）**：版本選型（Standalone IDE vs App / CLI）、個人 Gmail 登入、四區工作版面示意圖（`Secondary Side Bar`）、IDE＋App 共用設定 vs App 專屬設定對照、`Permission Preset`（`Request Review` / `Auto` / `Turbo`）、`Accept` / `Run` 與 macOS 密碼盲打說明，以及 2 組環境檢查 Starter Prompts
  - **5 分鐘快速上手**與「VitePress 風格三欄式網頁導覽」萬用 Prompt 範本
  - **`+` / `@` / `/` 符號互動實驗室**
  - **`Ctrl+K` / `Cmd+K` 全文搜尋**（涵蓋入門與進階避雷關鍵字）、**Prompt 速查表篩選**、**深淺色切換**與**一鍵複製**
- [antigravity-ide-guide.md](./antigravity-ide-guide.md)：完整可編輯的繁體中文 Markdown 手冊，與網頁版內容同步。
- [samples/](./samples/README.md)：**前後接力雙軌實作練習包**：
  - **Track A（前半段入門）**：CSV／Markdown 報價單、週會與開銷 6 檔實作包（`2026_Q4_price_list.csv`、`client_request_draft.md`、`pricing_rules.md`、`meeting_notes.md`、`monthly_expenses.csv`、`report_style_rules.md` 與參考解答），可直接搭配 IDE 的 `+ → Files` 與 `@` 練習。
  - **Track B（後半段進階壓軸）**：[samples/swarm-sky-glider/](./samples/swarm-sky-glider/README.md) 天際滑翔（Sky Glider）多模組 `/swarm` 實戰專案——零套件依賴純靜態 ES Modules，內附 4 角色檔案所有權分工、`node --test tests/world_math.test.mjs` 單元測試，以及**[線上直接試玩連結](https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/)**。

## 章節導覽架構（5 頁精簡主線 · Markdown 與網頁版同步）

1. **起步與安裝設定**：情境速查、安裝 3 步（含 GitHub ZIP 下載與 `Open Folder`）、四區版面圖（`Secondary Side Bar`）、權限預設與 IDE vs App 對照、環境健檢雙 Prompt（含 `gh` 檢查）＋選用 `gh` 免 PAT 登入、名詞小辭典與排錯表
2. **10 分鐘第一個作品與實戰心法**：4 個保底觀念、**單一 HTML 記憶翻牌**（免 Vite / npm，含 5 項自測驗收與選做一鍵發布 GitHub Pages）、**四步提問心法（CSV 報價單「待確認」演練）** 與 `samples/` 練習包
3. **日常核心：三大符號、編輯器與 5 大常用指令**：`+` / `@` / `/` 實戰與實驗室、IDE 編輯器 3 大操作（Tab、`Ctrl+I`、Code Lenses）與日常 5 指令（`/plan`、`/grill-me`、`/goal`、`/browser`、`/learn`）
4. **多代理進階（`/boost`、`/swarm` 與實戰 Demo）**：5 選 1 指南、2026-12-09 獨立版 IDE 實測紀錄、`/swarm` & `/run-workflow`、Sky Glider 4 角色 Demo 與三階段接力流程
5. **完整參考字典、Prompt 速查表與延伸工作坊**：其餘 `6 + 1` 項指令、IDE 實測 8 項 Skills、三種介面比較、全站 Prompt 速查表、VitePress 附錄範本與 [AI 研究工作坊](https://gemini960114.github.io/ai-workshop-research/)／[AI Agent Course Kit](https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html) 延伸單元

> 註：舊版章節與深連結網址（如 `#setup`、`#quickstart`、`#slash-commands`、`#builtin-skills`、`#cheatsheet` 等）在網頁版均自動對應導向對應的新頁與區塊。

## 本機預覽方式

1. **直接離線開啟導覽網站**：用瀏覽器直接開啟 `index.html`（不需建置工具或網路）。
2. **本機 HTTP 伺服器開啟（預覽 Track B 天際滑翔小遊戲必備）**：

```bash
python3 -m http.server 8080
```

接著打開 `http://127.0.0.1:8080/`（或直接玩天際滑翔小遊戲：`http://127.0.0.1:8080/samples/swarm-sky-glider/`；因使用原生 ES Modules，遊戲頁需透過 HTTP 伺服器開啟）。
3. **執行 Track B 單元測試**（需 Node.js 18+）：

```bash
cd samples/swarm-sky-glider && node --test tests/world_math.test.mjs
```

## 參考來源

- 本教學 GitHub Repository：[gemini960114/antigravity-ide-guide](https://github.com/gemini960114/antigravity-ide-guide)
- 新手安裝與環境設定參考：[AI 研究工作坊 — 01 Antigravity 安裝與設定](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/01_antigravity.html)
- GitHub CLI 與 GitHub Pages 延伸課程：[AI Agent Course Kit — 03 Hello GitHub](https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html)｜[04 網頁遊戲實戰](https://gemini960114.github.io/ai-agent-course-kit/guide/04_web_game.html)
- 官方設定說明：[Google Antigravity Settings](https://antigravity.google/docs/settings)
- 官方權限與沙盒說明：[Google Antigravity Permissions](https://antigravity.google/docs/permissions)
- 教學影片（`+`、`@`、`/` 符號實戰）：YouTube《[別再手動翻舊紀錄了！Google Antigravity ＋、@、/ 三大符號一次打通](https://youtu.be/zxs8r2C8QpI)》
- 教學影片（額度雙開與全功能／多代理實戰）：YouTube《[Gemini App 跟 Antigravity 額度分開算？雙開協作＋全功能教學](https://www.youtube.com/watch?v=c2TS9O43mx4)》
- 導覽版型參考：[AI 研究工作坊（AI Research Workshop）](https://gemini960114.github.io/ai-workshop-research/)
- 官方文件：[Google Antigravity Docs](https://antigravity.google/docs/)

## 授權條款（License）

本專案採雙重授權（詳見 [LICENSE](./LICENSE)）：
- 教學文件與說明文字：**CC BY 4.0**
- 網頁程式碼與 `samples/` 範例程式：**MIT License**
