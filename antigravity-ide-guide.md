# Google Antigravity IDE 實戰導覽與自然語言 Prompt 手冊

> 非官方繁體中文教學・最後對照官方文件驗證：2026-12-09（實測環境：獨立版 Antigravity IDE；功能與版本條件可能隨官方更新調整）

這份手冊採用 **「5 頁精簡主線＋雙層抽屜」設計**，專注於 **Antigravity IDE 內建功能、免外部套件即可快速上手**：

- **預設入門層**：白話一句話說明、生活化情境與直接複製就能用的短 Prompt。
- **折疊進階層（`<details>`）**：點開可查看工程／研究實戰 Prompt、踩坑避雷與對比。

> **參考資料與倉庫**
> - 本教學開源倉庫（GitHub Repo）：[gemini960114/antigravity-ide-guide](https://github.com/gemini960114/antigravity-ide-guide)（線上互動網頁：[https://gemini960114.github.io/antigravity-ide-guide/](https://gemini960114.github.io/antigravity-ide-guide/)）
> - 官方文件：[Google Antigravity Docs](https://antigravity.google/docs/)（[Settings](https://antigravity.google/docs/settings)｜[Permissions](https://antigravity.google/docs/permissions)）
> - 延伸閱讀（實作工作坊）：[AI 研究工作坊（AI Research Workshop）](https://gemini960114.github.io/ai-workshop-research/)

---

## 目錄（5 頁精簡架構）

1. [起步與安裝設定](#1-起步與安裝設定)（情境速查、安裝 3 步、四區版面、權限預設與 IDE vs App、環境健檢、名詞與排錯）
2. [10 分鐘第一個作品與實戰心法](#2-10-分鐘第一個作品與實戰心法)（保底觀念、單一 HTML 記憶翻牌、CSV 四步提問心法、`samples/` 練習包）
3. [日常核心：三大符號、編輯器與 5 大常用指令](#3-日常核心三大符號編輯器與-5-大常用指令)（`+` / `@` / `/`、Tab / `Ctrl+I` / Code Lenses、5 大常用斜線指令）
4. [多代理進階（`/boost`、`/swarm` 與實戰 Demo）](#4-多代理選擇指南與進階指令boostswarm-與實戰-demo)（5 選 1、`/swarm`、`/run-workflow`、Sky Glider Demo、三階段接力）
5. [完整參考字典、附錄與延伸工作坊](#5-完整參考字典附錄與延伸工作坊)（其餘 6 + 1 指令、實測 8 項 Skills、三種介面比較、Prompt 速查表、VitePress 範本、工作坊 01–04 與授權）

---

## 1. 起步與安裝設定

### 1.1 情境選指令地圖（我想做什麼 → 用哪個？）


不用一次背完所有功能，先找到你眼前想做的事：

| 你的目標情境 | 推薦使用的功能 | 為什麼選它 |
| :--- | :--- | :--- |
| 剛下載或第一次打開 Antigravity，想先把版本、版面與安全權限調好 | 安裝與初始設定（[第 1 章](#12-下載安裝與首次登入避開選錯版本與權限受限)） | 先分清 Standalone IDE / App / CLI、用個人 Gmail 登入、切好四區版面並確認 `Request Review` 權限預設 |
| 怕 AI 一上來就亂改檔案，想先看方案 | `/plan` | 先唯讀檢查程式庫並列出修改清單，等你點頭才動手 |
| 想法還很模糊，想讓 AI 一次一題問清楚規格 | `/plan /grill-me` | AI 先逐題訪談對齊細節（附建議選項），再產出完整計畫 |
| 要同時核對多份檔案，或接續昨天討論繼續做 | `+` / `@` / `/` 三大符號 | `+` 鎖定最新檔案、`@` 引用舊對話或程式碼、`/` 指定工作模式 |
| 目標與驗收標準很明確，想讓 AI 一口氣做到完 | `/goal` | 不中途反覆停下來問你，直到自行驗證全部條件通過為止 |
| 改完前端頁面，想讓 AI 實地開瀏覽器截圖驗收 | `/browser` | 派瀏覽器子代理真正點按鈕、測排版、抓 console error（需本機 Chrome v144+ 與 `npx`） |
| 主線任務跑一半，想順手問一個參數或檔案位置 | `/btw` | 開旁支分支快速回答，不會打斷主線也不寫入主對話紀錄 |
| 重複提醒過的專案規範，想讓 AI 以後永久記住 | `/learn` | 把剛才教過的慣例整理成提案，核准後存為 Rule 或 Skill |
| 想把 CSV、筆記或報告直接做成正式 Excel / Word / 簡報 | `document_deliverables` | 自動產出 Office 或 PDF 檔案，試算表會用公式並檢查排版截斷 |
| 等長時任務跑完，想設定倒數或固定時間自動檢查回報 | `/schedule` | 支援 `"in 10 minutes"` 倒數或 cron 排程，時間到自動喚醒這段對話 |
| 只想快速重構眼前框選起來的這一個函式 | `Ctrl+I` / `Cmd+I` | 原地就地改寫選取區或游標位置，不必跑到側邊聊天室繞一圈 |
| 想把任何筆記或手冊一鍵變成「VitePress 三欄式文件導覽網站」 | 萬用網頁導覽 Prompt 範本（[附錄 B](#附錄-bvitepress-風格的三欄式文件導覽網站通用-prompt-範本)） | 直接套用純靜態離線 VitePress 結構範本，雙擊就能打開預覽 |
| 不知道該派子代理、`/boost`、`/swarm`、`/teamwork` 還是 `/run-workflow` | 多代理 5 選 1 指南（[第 4.1 節](#41-多代理這幾個怎麼選5-選-1-速查與指標對比)） | 依任務範圍、時間尺度與是否固定腳本流程，快速選出最省額度的協作模式 |

### 1.2 下載安裝與首次登入（避開選錯版本與權限受限）

## 2. 安裝與初始設定 Antigravity IDE（上手必看）
> **畫面與官方截圖對照說明**
> 本章以 **ASCII 版面架構圖與對照表**（網頁版另有互動式四區塊版面圖與權限卡片）協助你快速定位每個按鈕與面板；若需要對照最新官方介面畫面與細項說明，可搭配官方文件檢視：[Antigravity Settings](https://antigravity.google/docs/settings) 與 [Antigravity Permissions](https://antigravity.google/docs/permissions)（新手安裝動線另可參考 [AI 研究工作坊：01 Antigravity 安裝與設定](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/01_antigravity.html)）。



1. **下載獨立版「Antigravity IDE (Standalone)」— 別抓成上方的 App 或 CLI**：
   - 前往 [https://antigravity.google](https://antigravity.google) 下載頁面時，畫面上方常優先列出 **Antigravity App**（多任務桌面指揮中心）或 **Antigravity CLI (`agy`)**。
   - 本手冊實戰的主角是獨立編輯器 **Antigravity IDE (Standalone)**，請確認下載品項為 **Antigravity IDE**（若你已經習慣 VS Code / JetBrains / Xcode 等，也可在該頁面選擇對應擴充套件，但獨立版 IDE 內建最完整的 Tab 與行內體驗）。
2. **依電腦處理器架構選對安裝檔**：
   - **Windows**：先到「設定 → 系統 → 系統資訊（About）」確認「系統類型」是 **`x64`**（大多數 Intel / AMD 筆電桌機）還是 **`ARM64`**（如 Snapdragon X 系列筆電），再下載對應版本。
   - **Mac（macOS）**：點左上角「蘋果選單 → 關於這台 Mac」，確認晶片是 **Apple Silicon（M1 / M2 / M3 / M4 系列）** 還是 **Intel**，兩者安裝檔不可混裝。
3. **用「個人 Gmail 帳號」登入（無需另外申請 API Key）**：
   - 首次啟動後直接以 **個人 Gmail（`@gmail.com`）** 登入即可開始使用，**不需要自己申請或填寫 API Key**。
   - **避雷提醒**：盡量不要使用學校（`.edu`）或公司企業 Google Workspace 帳號登入：受管組織網域常預設限制部分 AI 功能，且依官方權限文件，**`Auto` 權限預設目前不開放給企業／商業帳號（含 Gemini Enterprise）**。
4. **建立乾淨空白資料夾（或下載本教學倉庫），再用 `File → Open Folder` 開啟**：
   - 初次測環境請先在桌面建立全新的空白資料夾（例如 **`my-first-ai-project`**），再於 IDE 點 **`File → Open Folder`** 開啟它——**不要直接打開整個家目錄或 `Downloads/`**。
   - **跟著本手冊練 `samples/` 實作包時**：前往 GitHub 頁面（`gemini960114/antigravity-ide-guide`）點選 **`Code → Download ZIP`** → 解壓縮取得 **`antigravity-ide-guide/`** 資料夾 → 在 IDE 點 **`File → Open Folder`** 開啟整個 `antigravity-ide-guide/`，這樣第 2 章的 `@samples/...` 與 `/swarm` 才找得到檔案。
5. **進階選配：雙模型交叉審查（IDE 擴充套件小技巧）**：
   - 獨立版 IDE 支援安裝其他 AI 編程擴充套件（例如 **`Claude Code`** 或 **`Codex`**）。實戰中你可以先用 Antigravity 規劃與實作，再請另一個模型擴充套件幫忙做跨模型 Code Review，雙重把關品質。

### 1.3 四區工作版面與面板擺放技巧（ASCII 示意圖）

第一次打開 Antigravity IDE 時，建議把畫面整理成「左檔案、中程式、右對話、最右功能列」的**四區配置**，視覺動線最順手：

```text
+--------------------+----------------------------------+-------------------------------+--------+
|  1. 左側邊欄       |  2. 中央編輯區                   |  3. 右側 AI 對話與 Agent 面板 | 4. 最右|
|  檔案總管          |  編輯器（Editor）                |                               | Agent  |
|  (Files Explorer)  |                                  |  [模型選擇]  [Thinking:       | 圖示列 |
|                    |  - 開啟與修改目前工作區檔案       |   Low / Medium(預設) /        |        |
|  my-first-ai-      |  - 紅綠 Diff 審閱（Accept/Reject）|   High（部分模型含 Extra）]     |        |
|  project/          |  - Ctrl+I / Cmd+I 行內改寫       |  ---------------------------  |  聊天  |
|  ├─ README.md      |  - Antigravity Tab 灰字補全       |  [ + ] [ @ ] [ / ] 輸入框     |  外掛  |
|  └─ ...            |                                  |  (底部可放 Terminal 終端機)    |        |
+--------------------+----------------------------------+-------------------------------+--------+
```

- **為什麼建議把 AI 面板與終端機放右側？**
  如果把 AI 聊天室跟檔案總管擠在左邊，看檔案結構時常常要切來切去。透過 **`View → Appearance → Secondary Side Bar`**（或直接把面板圖示拖曳到右側輔助欄），就能把 **AI 對話面板** 與 **Terminal 終端機** 固定在右側，中央留出最大空間專心看文件與程式碼差異。

### 1.4 設定與權限指南（IDE + App 共用 vs App 專屬）

很多新手會照著網路教學找「Interface Layout」或「Prevent Sleep」，結果在獨立版 Antigravity IDE 翻遍選單都找不到。**原因是 Antigravity 將設定分成「IDE 與 App 共用」和「App 專屬」兩類**：

#### A. IDE + App 共用設定（獨立版 IDE 找得到）

1. **權限預設模式（`Permission Preset`）**：決定 AI 動手前要不要先問你，是新手最該先確認的安全開關：
   - **`Request Review`（預設，最推薦新手）**：每當 AI 要修改／寫入檔案、執行終端機指令或抓取外部網址前，都會停下來請你點選確認。
   - **`Auto`（平衡模式）**：安全的讀取與低風險操作自動通過，只有高風險變更才跳出詢問（注意：依官方權限文件，`Auto` 預設目前不開放給企業／商業帳號，含 Gemini Enterprise）。
   - **`Turbo`（高自主模式）**：大幅減少確認提示、讓代理一路自動跑完，**僅建議在隔離測試環境或沙盒資料夾內使用**。
2. **細粒度規則（`Allow / Ask / Deny` Rules）**：
   - 可針對七類工具／操作分別指定 **`Allow`（直接允許）**、**`Ask`（每次詢問）** 或 **`Deny`（一律禁止）**：
     - `read_file`（讀取本機檔案）
     - `write_file`（寫入或修改檔案）
     - `command(...)`（執行終端機指令，可細分到特定指令前綴或 `regex:`）
     - `read_url`（讀取外部網頁內容）
     - `execute_url`（瀏覽器子代理開啟或導向指定網域）
     - `download_url`（瀏覽器代理自指定網域下載檔案）
     - `mcp(...)`（呼叫外部 MCP 工具）
3. **模型與思考深度（Model & Thinking Level）＋雙模型角色分工**：
   - 輸入框旁可切換模型與 **Thinking Level（`Low` / `Medium`〔預設〕 / `High`；部分進階模型另提供 `Extra`）**：簡單改字用 `Low` / `Medium` 更快更省；複雜除錯與架構規劃切換到 `High`（或支援模型上的 `Extra`）。
   - **Orchestrator / Executor 雙模型分工（Pro / Ultra 方案）**：可設定由高推理模型擔任 **Orchestrator（規劃總管）**、由高效率模型擔任 **Executor（執行工人）**，兼顧品質與速度。
4. **終端機沙盒（`Terminal Sandbox`）與非工作區檔案邊界**：
   - **Antigravity IDE**：依官方設定文件，IDE 的 Terminal Sandbox **目前預設關閉**且支援 **macOS（`sandbox-exec`）與 Linux（kernel namespaces）**，可在設定手動開啟 `Enable Terminal Sandbox`（開啟 Strict Mode 時則會自動啟用並封鎖網路）。
   - **Antigravity App**：在 `Request Review` / `Auto` 下支援自動啟用沙盒（涵蓋 macOS、Linux 與 Windows 11 24H2+ 2026 年 8 月更新後）。
5. **訊息排隊（`Queued Messages`）**：
   - 當 AI 正在跑長任務或讀檔時，你可以直接繼續打下一句並送出，系統會自動把訊息放進佇列（Queue）依序處理，不會粗暴打斷正在執行的步驟。

#### B. App 專屬設定（獨立版 IDE 沒有，不要白找！）

以下兩個設定屬於 **Antigravity App** 的桌面指揮中心介面專屬選項，在 **Antigravity IDE (Standalone)** 裡不會出現：

- **`Interface Layout`（`Knowledge Work` vs `Software Engineering`）**：**僅限 Antigravity App**，IDE 沒有此切換開關（IDE 可改用 `View → Appearance` 調整面板配置）。
- **`Prevent Sleep`（執行任務時防止電腦休眠）**：**僅限 Antigravity App**，IDE 沒有此開關；若用 IDE 跑長任務，請由作業系統電源設定避免電腦睡眠。

#### C. IDE 與 App 設定總覽對照表

| 設定項目 | 適用平台 | 說明與注意事項 |
| :--- | :--- | :--- |
| **`Permission Preset`（`Request Review` / `Auto` / `Turbo`）** | IDE + App 共用 | 建議新手維持預設 `Request Review`；`Auto` 不開放企業／商業帳號 |
| **`Allow / Ask / Deny` 細粒度規則** | IDE + App 共用 | 支援 `read_file`、`write_file`、`command(...)`、`read_url`、`execute_url`、`download_url`、`mcp(...)` 7 類目標 |
| **Model & Thinking Level（`Low`/`Medium`[預設]/`High`/`Extra`）與 `Orchestrator / Executor`** | IDE + App 共用 | 依任務難度調整思考深度；Pro / Ultra 方案支援規劃與執行雙模型分工 |
| **`Terminal Sandbox` 與工作區邊界** | IDE + App（預設不同） | **IDE 目前預設關閉**（支援 macOS / Linux，可手動或隨 Strict Mode 開啟）；App 在 `Request Review` / `Auto` 下預設啟用 |
| **`Queued Messages`（訊息排隊）** | IDE + App 共用 | AI 執行期間送出的補充指示會自動排隊，不中斷當前動作 |
| **`Interface Layout`（`Knowledge Work` vs `Software Engineering`）** | **僅限 Antigravity App** | **IDE 沒有此切換開關**（IDE 改用 `View → Appearance` 調整面板） |
| **`Prevent Sleep`（防休眠）** | **僅限 Antigravity App** | **IDE 沒有此選項**；若用 IDE 跑長任務，請由作業系統電源設定避免電腦睡眠 |

### 1.5 首次操作、環境檢查與選用 GitHub CLI（`gh`）登入

#### 第一次讓 AI 動手前，看懂兩個關鍵操作習慣
1. **看懂 `Accept` 與 `Run` 確認按鈕**：
   - 當 AI 修改檔案時，編輯器會顯示紅綠差異並出現 **`Accept`**（接受修改）與 `Reject`（退回）；當 AI 準備執行終端機指令時，對話框會出現 **`Run`** 按鈕。養成**先看一眼改了什麼、指令要做什麼，再點 `Accept` / `Run`** 的習慣。
2. **macOS 終端機輸入密碼「完全不會顯示任何符號」是正常的**：
   - 如果你在安裝套件或執行 `sudo` 指令時，終端機出現 `Password:` 提示，**你打字時畫面上不會出現任何點點（`•••`）、星號（`***`）或游標移動**——這是 macOS 終端機刻意隱藏密碼長度的安全機制，不是當機或鍵盤沒反應！請直接盲打完你的 Mac 登入密碼後按下 `Enter`（`Return`）即可。

#### 新手開工必備：2 個可直接複製的環境檢查 Prompt

剛建好 `my-first-ai-project` 並打開 IDE 後，直接把這兩句貼進右側對話框，請 AI 幫你健檢本機工具並安全完成初始設定：

- **Prompt 1：檢查本機開發環境工具（只讀檢查，先不動手）**
  ```text
  請幫我檢查這台電腦目前已經安裝的基礎開發與 AI 工作流工具（例如 Python、Node.js、git、gh（GitHub CLI）、uv 等），列出各自的版本號與安裝路徑；如果發現缺少或版本過舊，請先整理成清楚的檢查報告給我看，並詢問我是否要安裝，先不要直接改動系統設定。
  ```
- **Prompt 2：協助補齊基礎工具並在這個新資料夾設定環境（步步說明、遇到不確定先問）**
  ```text
  請依照剛才的環境檢查結果，協助我補齊缺少的必要基礎工具（例如 gh GitHub CLI，Windows 用 winget、macOS 用 brew），並在目前開啟的新工作區資料夾裡設定練習所需的執行環境。請只安裝真正必要的元件、在執行前用白話說明每一步指令的用途；只要遇到需要系統管理員權限、覆寫現有設定或不確定的選擇，都請先停下來問我確認再執行。
  ```

<details>
<summary><strong>選用：用 <code>gh</code>（GitHub CLI）一次登入 GitHub（免 PAT，瀏覽器裝置碼驗證＋git 身分設定）</strong></summary>

記住一句分工：**「登入 GitHub、建 Repo、開 GitHub Pages 用 `gh`；檔案版本紀錄（`commit`、`push`）用 `git`。」** 透過瀏覽器裝置碼登入一次後，這台電腦以後推程式碼都不必手動申請與複製貼上 PAT 權杖。

```text
請幫我完成一次性的 GitHub CLI（gh）登入與 git 身分設定（不要使用 Personal Access Token / PAT）：

1. 先確認 gh 與 git 都已安裝；若尚未安裝 gh，先告訴我安裝指令並等我確認。
2. 在背景執行 `gh auth login --hostname github.com --git-protocol https --web`，把一次性裝置驗證碼與驗證網址顯示給我，等我在瀏覽器完成登入後再繼續。
3. 我完成登入後，執行 `gh auth status` 確認登入成功，並執行 `gh auth setup-git` 讓後續 `git push` 直接共用 gh 憑證。
4. 用 `gh api user` 查詢我的真實 GitHub ID 與帳號名稱，將本機 git 的 `user.name` 與 `user.email` 設為真實的 `<id>+<login>@users.noreply.github.com`（不可自行猜測），最後回報設定結果。
```

> **提醒**：個人電腦登入過一次即可長期共用；若使用**教室或公用電腦**，離開前務必執行 `gh auth logout` 登出帳號。如果想從零練習建私有 Repo 與兩次推送的完整 Git 入門流程，請看第 5 章工作坊《[03 Hello GitHub](https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html)》。

</details>

### 1.6 名詞小辭典與常見排錯表（對齊本手冊用語）

| 名詞 | 白話意思（本手冊用法） |
| :--- | :--- |
| **Prompt（提示詞）** | 你貼進右側 AI 對話框或 `Ctrl+I` 行內輸入框的中文需求文字 |
| **工作區（Open Folder）** | 透過 `File → Open Folder` 開啟的專屬專案資料夾；AI 讀寫與 `@` 搜尋都會聚焦於此 |
| **Accept / Reject / Run** | `Request Review` 保護下的確認按鈕：改檔出現紅綠差異按 `Accept`／`Reject`；執行指令按 `Run` |
| **Diff（紅綠修改差異）** | 編輯器標出「紅色刪除線（舊文字）vs 綠色新增行（新文字）」的對比檢視畫面 |
| **終端機（Terminal）** | 執行系統檢查或測試指令的文字視窗；終端機輸出可用 **Quote** 動作帶給 AI |
| **Skill（`SKILL.md`）** | 寫給 AI 的任務工作說明書；只要自然語言對得上用途，代理就會自動讀取對應 `SKILL.md` 執行 |
| **Permission Preset** | 安全權限預設（`Request Review` 預設詢問、`Auto` 平衡放行〔企業帳號除外〕、`Turbo` 高度自主） |
| **`gh`（GitHub CLI）** | GitHub 官方命令列工具：用來免 PAT 瀏覽器登入、建立 Repo 與開啟 GitHub Pages；檔案版本提交與推送則交給 `git` |

| 常見卡關狀況 | 處理方式 |
| :--- | :--- |
| **終端機提示找不到 `python` / `node` / `git` / `gh` / `uv`** | 剛安裝完系統工具時 PATH 尚未更新：完全關閉 Antigravity IDE 後重新開啟再貼環境健檢 Prompt |
| **Windows PowerShell 出現「已停用指令碼執行」** | 將整段紅字錯誤訊息貼給右側 AI，請它協助設定目前使用者的執行原則或改用標準命令列 |
| **macOS 終端機要求 `Password:` 但打字沒畫面** | 正常安全隱藏機制，不會顯示 `*` 或圓點；盲打你的 Mac 開機密碼並按 Enter 即可 |
| **無法登入或找不到 `Auto` 權限預設** | 企業／商業帳號（含 Gemini Enterprise）與學校網域常受限且不開放 `Auto` 預設，請改用個人 Gmail（`@gmail.com`） |
| **AI 一直詢問 `Accept` / `Run` 確認按鈕** | 預設 `Request Review` 的安全保護；先掃一眼差異或即將執行的指令再按確認即可 |
| **在 IDE 找不到 `Interface Layout` 或 `Prevent Sleep`** | 這兩項屬 Antigravity App 專屬；IDE 請用 `View → Appearance` 調整面板、用系統電源設定避免休眠 |
| **打 `@` 找不到剛下載在 `Downloads` 的練習檔** | `@` 只搜尋目前 `Open Folder` 開啟的工作區內檔案；請用 `+ → Files` 挑選，或開啟解壓後的 `antigravity-ide-guide/` |

---

## 2. 10 分鐘第一個作品與實戰心法

### 2.1 開始前的 4 個新手保底觀念

1. **用 `File → Open Folder` 開啟整個資料夾（而非只丟進 `Downloads`）**：若要練習 `@samples/...` 與 `/swarm`，請到 GitHub 點 `Code → Download ZIP` 解壓取得 `antigravity-ide-guide/` 後在 IDE 開啟整個資料夾；若只單獨下載檔案到 `Downloads/`，請使用輸入框的 **`+` → `Files`**（`@` 僅搜尋目前開啟的工作區）。
2. **學會審閱修改（Accept / Reject）與終端機授權確認**：代理改檔時編輯器會顯示紅綠差異並提供 Accept / Reject；要執行終端指令或工具時會請你點選確認，且可隨時回溯 Checkpoint。
3. **切換新任務時另開新對話＋用 `@Conversation` 接續**：一個對話聊太長容易塞滿上下文，換新任務就開新對話，再用 `@conversation:` 把昨天的結論接進來。
4. **兩條學習分流建議**：非程式／辦公使用者可專注「第 1–3 章」搭配第 5 章的 `document_deliverables`；開發者則可全開進階抽屜，延伸練習編輯器操作、第 4 章多代理進階與全部 `11 + 1` 斜線指令。

### 2.2 第一個作品：單一 HTML 檔「記憶翻牌」（零依賴、雙擊即玩）

剛打開一個空白資料夾，不用急著裝 Node.js、Vite 或跑任何 `npm install`。在空白資料夾（例如桌面的 `my-first-ai-project/`）貼上這句中文 Prompt，就能做出單一檔案 `memory-game.html`，雙擊直接用瀏覽器開玩：

```text
請在這個空白資料夾幫我做一個「記憶翻牌」小遊戲，存成單一檔案 memory-game.html。

要求：
1. 把 HTML、CSS、JavaScript 寫在同一支檔案裡，不要使用 Vite、React、npm 或任何外部 CDN，讓我從檔案總管雙擊就能直接在瀏覽器打開玩。
2. 總共 16 張牌隨機排列，翻到相同的兩張就消除，上方顯示目前步數與計時。
3. 全部配對消除後顯示「恭喜完成」提示與「重新開始」按鈕。
4. 整個遊戲介面使用繁體中文，手機與電腦版面都能正常點擊。
```

- **自己玩一輪：檢查 AI 說的「完成」是不是真的沒 Bug**（雙擊打開 `memory-game.html` 後親自實測這 5 件事，哪條沒過就直接把現象貼給 AI 修）：
  - [ ] 翻到相同圖案的兩張牌會配對消除（或維持翻開並鎖定），不能再被誤點。
  - [ ] 翻到不同圖案的兩張牌會在短暫停頓後自動蓋回去。
  - [ ] 全部 8 組配對完成後，步數統計與計時器會立刻停止，並顯示「恭喜完成」。
  - [ ] 點「重新開始」會把步數歸零、時間歸零，且 16 張牌會重新隨機洗牌。
  - [ ] 快速連續點擊 3 張以上卡片時，不會同時翻開超過 2 張牌（防連點鎖定正常）。
- **玩完想接著改？直接再補一句白話就行**：例如「把牌面改成水果圖案 Emoji」「加上最佳步數紀錄（存在瀏覽器裡）」「改成 20 張牌（5×4 排列）」。
- **Vite 專案版留在工作坊**：想練習 Vite + 本機開發伺服器架構或比較外部 `frontend-design` Skill 的視覺升級，請看第 5 章 [延伸實作工作坊（單元 01 / 02）](#54-延伸實作工作坊ai-research-workshop-與課程實作單元導覽)。

<details>
<summary><strong>選做：把 <code>memory-game.html</code> 一句話發布到 GitHub Pages（免 Vite、直接產生分享網址）</strong></summary>

因為是**單一 HTML 檔**，**不需要**改 `vite.config.js` 的 `base` 路徑，也不用跑 `npm run build`！只要先完成第 [1.5 節](#15-首次操作環境檢查與選用-github-cli-gh登入) 的 `gh` 一次登入，在放有 `memory-game.html` 的資料夾貼入下方 Prompt：

```text
請幫我把這個資料夾裡的 memory-game.html 發布成公開的 GitHub Pages 網站，讓我能用網址分享給朋友玩：

1. 先執行 `gh auth status` 確認已登入；若尚未登入請先停下來提醒我完成登入。
2. 把 memory-game.html 複製（或另存）一份為根目錄的 index.html（GitHub Pages 預設首頁，不需要引入 Vite 或任何建置步驟）。
3. 初始化 git、建立第一次 commit，並用 `gh repo create my-memory-game --public --source . --push` 建立公開儲存庫並推送（免費 GitHub 帳號開 Pages 必須選公開儲存庫，執行前先讓我確認 Repo 名稱）。
4. 透過 `gh api` 幫我啟用 main 分支根目錄的 GitHub Pages，完成後給我正式網址（https://<帳號>.github.io/my-memory-game/），並提醒等待約 1–2 分鐘生效。
```

> **提醒**：免費 GitHub 帳號必須將 Repo 設為 **Public（公開）** 才能開啟 GitHub Pages，切勿將任何私密資料或金鑰放進該資料夾；之後改完遊戲只要請 AI `git commit` 並 `git push`，網址就會自動更新。

</details>

### 2.3 四步提問心法：不讓 AI 亂猜的標準流程（用現有 CSV 報價單演練）

不要一次把整包檔案丟給 AI 就要求生出最終結果。照以下 4 步走（直接拿現有 `samples/` CSV 報價包演練，「待確認」就是最關鍵的例外標示規則）：

1. **步驟 1｜先讓 AI 看懂現況**：先用 `+ → Files` 掛入價目表與客戶需求，或用 `@samples/...` 請它先列出欄位與品項。
2. **步驟 2｜先約定例外標示規則**：動手前明確約定——**價目表找不到的品項標註「待確認（未列於價目表）」、低於 MOQ 標出風險，嚴禁 AI 自行猜價格**。
3. **步驟 3｜先試做 1 筆確認格式**：先拿第 1 項（例如 `SKU-101`）示範輸出格式與計算邏輯，確認對齊再放行全部。
4. **步驟 4｜批量核對＋`/learn` 存規則**：確認後處理全部品項，最後用 `/learn` 把這套核對標準存成專案 Rule／Skill 下次一鍵重用。

```text
請先看完我附上的 2026_Q4_price_list.csv、client_request_draft.md 與 @samples/pricing_rules.md。

規則約定（動手前必守）：
1. 凡在價目表找不到的品項，一律標註為「待確認（未列於價目表）」，不可自行猜測單價。
2. 數量低於最低訂購量（MOQ）或日期少於 14 天急件時，必須明列風險。

請先拿第一筆品項「SKU-101」做範例列出核對結果與表格欄位給我看；等我確認格式沒問題後，再幫我處理其餘全部品項。
```

### 2.4 實作練習檔案包（[`samples/`](./samples/README.md)）

不用自己造假資料！我們已準備好 6 個真實 CSV 與 Markdown 練習檔（含刻意埋入的陷阱與參考解答）：

| 練習檔 | 格式 | 對應單元 | 內容說明 |
| :--- | :--- | :--- | :--- |
| [meeting_notes.md](./samples/meeting_notes.md) | Markdown | 5 分鐘快速上手（第 1 分鐘） | 產品週會紀錄，遺漏 1 筆負責人與 1 筆截止日 |
| [2026_Q4_price_list.csv](./samples/2026_Q4_price_list.csv) | CSV | `+` 加掛檔案 / 跨檔報價核對 | Q4 標準價目表（含品項編號、單價與 MOQ） |
| [client_request_draft.md](./samples/client_request_draft.md) | Markdown | `+` 加掛檔案 / 跨檔報價核對 | 客戶 ABC 需求草稿（基準日 2026-12-09，埋入舊價、未達 MOQ、缺漏品項、急件） |
| [pricing_rules.md](./samples/pricing_rules.md) | Markdown | 跨檔報價核對（`@` 引用規則） | 公司折扣級距、急件處理費與未列品項處理原則 |
| [monthly_expenses.csv](./samples/monthly_expenses.csv) | CSV | `document_deliverables` / 情境三 | 10 筆團隊月度開銷明細，練習產出含 Excel 公式的 `.xlsx` 或營運摘要 |
| [report_style_rules.md](./samples/report_style_rules.md) | Markdown | 情境三（週會與開銷轉報表） | 營運週報格式規範（`NT$` 貨幣格式、必要章節與缺漏標記規則） |

### 2.5 三分鐘零壓力基礎熱身（單步練習）

#### 第 1 分鐘：不讓 AI 瞎猜——用 `+` 夾帶真實檔案再發問
打開聊天室別急著乾打字，先把真實檔案掛進輸入框再貼上指令：
- **① 先做這個操作**：點輸入框左下角 **`+` → `Files`**，選擇 [`samples/meeting_notes.md`](./samples/meeting_notes.md)（確認輸入框出現該檔案標籤）。
- **② 實際貼進對話框的 Prompt**：
```text
請幫我把附上的會議紀錄整理成待辦事項清單。如果某項待辦沒寫到負責人或截止日，請直接標註「未註明」，不要自己猜測。
```
- **執行後會看到什麼**：AI 會只依據夾帶檔案列出 4 項待辦，並正確抓出「確認手機 375px 破版」缺截止日、「API 錯誤文案」缺負責人。
- **為什麼比乾打字更準**：先點 `+` 把真實檔案掛進來，Prompt 只要直接說「根據附上的檔案做什麼」就夠了，不會把點擊動作寫成文字造成 AI 困惑。

#### 第 2 分鐘：動手前先看計畫——在句子最前面加上 `/plan`
怕 AI 一上來就把檔案改得面目全非？在請求前面加上 `/plan`，讓它先當「唯讀顧問」給方案，等你同意才改檔：
- **① 先做這個操作**：確認工作區已打開本練習資料夾（或先用 `+ → Files` 附上 `samples/meeting_notes.md`）。
- **② 實際貼進對話框的 Prompt**：
```text
/plan 我想把目前附上的 samples/meeting_notes.md 整理得更清楚好讀，請先檢查內容結構，提出改寫計畫與預計改動的區塊給我審閱，先不要直接修改檔案。
```
- **執行後會看到什麼**：AI 只會閱讀檔案並回傳步驟計畫與影響範圍，工作區不會有任何檔案被更動。
- **為什麼比乾打字更準**：養成「有猶豫就加 `/plan`」的習慣，就再也不怕 AI 好心做壞事。

#### 第 3 分鐘：就地微調程式碼或文字——框選後按 `Ctrl+I` / `Cmd+I`
不需要什麼小修改都開一串長對話。直接在編輯器裡開一個練習檔（例如 `test_calc.py`）貼上這段測試函式：
```python
def calc(a, b, t):
    if t == 'add':
        return a + b
    else:
        return a - b
```
用滑鼠**框選整個函式**後按 `Ctrl+I`（macOS 為 `⌘+I`），輸入以下指令（注意：**不要貼進右側聊天室**）：
```text
把這段函式加上清楚的繁體中文註解與參數型別標註，但不要改變原本的回傳結果。
```
- **執行後會看到什麼**：編輯器會在原位顯示紅綠 Diff 對比，確認無誤按 Accept（或 `Alt+Enter`）即可。
- **為什麼比乾打字更準**：小範圍修改用行內指令最快、最乾淨，不會讓右側主對話充滿瑣碎的修改紀錄。

---

## 3. 日常核心：三大符號、編輯器與 5 大常用指令

在 Antigravity 輸入框善用 **`+`**、**`@`**、**`/`** 三個符號，可以一次把原料、脈絡與行為模式精準鎖定。

### 3.1 `+`（加掛原料：檔案與媒體）
- **白話功用**：點擊輸入框的 **`+` → `Files`**，把圖片、截圖、PDF、CSV 或本機檔案掛進這回合，讓 AI 看見最新原始資料。
- **什麼時候用**：比對價目表、整理會議紀錄、看報表或把畫面錯誤截圖貼給 AI 診斷時（即使檔案不在目前專案資料夾也能選）。
- **① 先做這個操作**：點 **`+` → `Files`**，選擇 [`samples/2026_Q4_price_list.csv`](./samples/2026_Q4_price_list.csv) 與 [`samples/client_request_draft.md`](./samples/client_request_draft.md)。
- **② 實際貼進對話框的 Prompt**：
  ```text
  請比對我附上的這兩份檔案（2026_Q4_price_list.csv 與 client_request_draft.md），逐筆檢查客戶要的品項、數量與標準單價，列出有誤用舊價、未達最低訂購量或找不到品項的衝突；沒寫到的價格先標註「待確認」，不要自己猜。
  ```
- **新手重點**：`+` 是實際用滑鼠選檔的動作，不是文字咒語！選好檔讓標籤出現在輸入框後，再貼上 Prompt 即可。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **① 先做這個操作**：點 **`+` → `Files`** 夾帶 `2026_Q4_price_list.csv` 與 `client_request_draft.md`（若檔案已在工作區內，也可改用 `@samples/...`）。
- **② 工程／研究實戰 Prompt**：
  ```text
  請只根據我附上的 2026_Q4_price_list.csv（標準價目表）與 client_request_draft.md（客戶需求），輸出欄位為「品項｜客戶需求｜標準單價｜MOQ 狀態｜差異說明」的核對表，凡價目表找不到的品項標記為「待確認（未列於價目表）」。
  ```
- **常見踩坑與避雷**：1) 別只複製範例文字卻忘了先點 `+` 選檔；2) 附多份檔案時要在句中寫明誰是標準基準、誰是待核對資料；3) 切勿夾帶含密碼或私鑰的檔案。
- **相近功能怎麼選**：`+ → Files` 適合「不在工作區內的檔案、PDF、Excel 或截圖」；若純文字檔就在目前專案裡，句子裡直接用 `@file` 更省 Context（只傳路徑按需讀取）。

</details>

### 3.2 `@`（句中點名：檔案、資料夾、舊對話與 Rules）
- **白話功用**：直接在句子裡輸入 `@` 挑選目前工作區的檔案、資料夾、`@conversation` 或 `@rules:`（終端機輸出可由終端機 **Quote** 動作帶入〔上限 8 KB＋終端機名稱〕，部分環境實測亦支援 `@terminal`；編輯器反白可按 `Ctrl+L` / `⌘+L` 引用）。
- **什麼時候用**：想指定只參考或修改某兩個檔案、搭配終端機輸出除錯、或接續過去對話討論過的結論時。
- **① 先做這個操作**：用 `File → Open Folder` 開啟本練習資料夾後，在輸入框打字並用 `@` 選單挑選這兩支實戰檔案：
- **② 實際貼進對話框的 Prompt**：
  ```text
  請依照 @samples/pricing_rules.md 的折扣與 MOQ 規則，先幫我檢查 @samples/client_request_draft.md 裡有哪些不符合公司規定的地方，條列出來先不要改原檔。
  ```
- **新手重點**：只要資料夾開在工作區內，句中打 `@` 就能自動補出檔案路徑，不需手動複製貼上整份文章。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請將 @ 對象換成你自己的對話與程式檔案] 延續 @conversation:昨天討論的認證架構調整 共識，同步更新 @src/auth/session.py 與 @tests/test_session.py，參考終端機 Quote 帶入的最近一次測試失敗輸出（或實測支援時用 @terminal），並遵守 @rules:testing 規則跑完驗證。
  ```
- **常見踩坑與避雷**：`@` 只搜尋「目前開啟的工作區」內的檔案（且單純只打 `@` 只會先列出 Rules 與 Conversation 分類，繼續打檔名關鍵字才會出現檔案）；官方 `@-mentions` 文件未列出 `@terminal`，終端機輸出建議使用 **Quote** 動作帶入（部分環境實測支援 `@terminal`）。
- **相近功能怎麼選**：`@file` 只傳完整路徑（行號選取 `Ctrl+L` 只傳路徑與行號）、`@conversation:` 傳標題與 ID、終端機 **Quote** 傳終端機名稱與最多 8 KB 輸出、`@rules:` 才傳全文。

</details>

### 3.3 `/`（切換模式：呼叫工作流與內建指南）
- **白話功用**：在輸入框開頭輸入 `/`，決定 AI 這回合要扮演「先規劃顧問（`/plan`）」、「訪談者（`/grill-me`）」還是「自主執行員（`/goal`）」。
- **什麼時候用**：不想讓 AI 沒問過你就直接亂改程式，或想啟動特定內建工作流時。
- **入門自然語言 Prompt**：
  ```text
  /plan 我想幫這份導覽網頁加上一個「回到頂部」的浮動按鈕，請先告訴我會改到哪幾個檔案、怎麼設計樣式，我確認後你再動手。
  ```
- **新手重點**：把 `/` 指令放在第一句最前面當開關，後面正常打白話就好。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你自己的設定檔] /plan /grill-me 我想把目前的單一設定檔拆成 dev / staging / prod 三套環境設定，請先透過訪談確認密鑰管理與 fallback 規則，再輸出含回滾步驟的實作計畫。
  ```
- **常見踩坑與避雷**：部分斜線指令可疊加（如 `/plan /grill-me`），但互斥模式不要同時混用（例如同時叫它 `/plan` 又要求直接一口氣寫完不詢問）。
- **相近功能怎麼選**：`/` 決定「怎麼做（流程與模式）」；`+` 與 `@` 則決定「拿什麼做（資料與目標範圍）」。三者搭配起來威力最大。

</details>

### 3.4 弄懂「`+`（Add Context）」選單與 `@file` 的實際差異

點選輸入框的 **`+`（Add Context）** 可見以下 6 個項目（整理自 2026-12-09 獨立版 Antigravity IDE 實測選單；官方文件未逐項條列），只有部分會把資料送給模型看，**不會**擅自改動原檔或推上 GitHub：

| `+` 選單項目 | 會不會上傳？ | 實際行為說明 |
| :--- | :--- | :--- |
| `Files` | 附加並隨這回合訊息送給模型 | 挑本機任意位置的 PDF、CSV、Markdown 或圖片（也可拖曳或 `Ctrl+V` 貼上），不複製進專案也不會推上 GitHub |
| `Folder` | 把本機資料夾加入上下文路徑 | 讓代理知道該資料夾路徑，按需讀檔 |
| `@ Mentions` | 滑鼠捷徑（同打字 `@`） | 只是叫出 `@` 選單，無額外上傳 |
| `/ Actions` | 滑鼠捷徑（同打字 `/`） | 只是叫出 `/` 斜線指令選單 |
| `Browser` | 附加目前瀏覽器分頁內容 | 將當前網頁畫面或內容掛成參考來源 |
| `Drive（Set up）` | 連結 Google Drive 雲端文件 | 綁定後可拉取雲端 Docs / Sheets / Slides |

| 比較項目 | `+ → Files`（Add Context） | `@file`（Mentions） |
| :--- | :--- | :--- |
| **主要定位** | 像寄信「夾帶附件」，適合把截圖、PDF 或專案資料夾以外的檔案掛進這回合 | 嵌在句子裡的「精準點名」，直接指代專案內檔案（例：照 `@a.py` 改 `@b.py`） |
| **支援來源** | 電腦任意位置的檔案（CSV / PDF / MD）與圖片／影音媒體（或 Drive／Browser） | 目前工作區內檔案／資料夾、`@rules:` 與 `@conversation:`（終端機輸出改由終端機 **Quote** 動作帶入；部分環境實測另支援 `@terminal`；另支援框選按 `Ctrl+L` 引用選取片段） |
| **AI 實際收到什麼** | 圖片與文件附件內容隨該回合訊息傳給模型處理；不改動本機原檔也不會推上 GitHub | **檔案／行號範圍只傳完整路徑與行號（不硬塞全文）**；`@conversation:` 傳標題與 ID；`@rules:` 傳全文；終端機 **Quote** 動作帶入終端機名稱與最多 8 KB 輸出 |
| **什麼時候該用** | 要 AI 看畫面截圖、非專案內部的 PDF／Excel，或不想記路徑只想點選檔案時 | 打字不離鍵盤、要明確指定修改哪個程式檔、搭配終端機 **Quote** 附入錯誤輸出，或延續昨天討論時 |

### 3.5 三大符號綜合實戰（一次打通真實情境）

#### 情境一：模擬影片實戰——一次鎖定最新價目表、客戶需求與折扣規則（`+` ＋ `@` ＋ `/`）
- **① 先做這個操作**：點輸入框 **`+` → `Files`** 選擇 [`samples/2026_Q4_price_list.csv`](./samples/2026_Q4_price_list.csv) 與 [`samples/client_request_draft.md`](./samples/client_request_draft.md)。
- **② 實際貼進對話框的 Prompt**（`@samples/pricing_rules.md` 從 `@` 選單挑選）：
```text
/plan 請根據我附上的最新價目表與客戶需求草稿，並套用 @samples/pricing_rules.md 的折扣與 MOQ 規範。
幫我逐筆核對單價、最低訂購量與急件風險，先整理出一份風險檢查清單給我確認（未列於價目表的品項標記「待確認」），確認沒問題後再生成正式報價摘要。
```

#### 情境二：接續舊對話改寫網頁（`@` ＋ `/`）
```text
/grill-me [示意範本，請替換 @ 對象] 延續 @conversation:昨天討論的導覽功能，我想幫網站加上「學習進度打勾」功能。請參考 @app.js 目前的互動寫法，在動工前先用問答幫我確認儲存方式與 UI 呈現。
```

#### 情境三：週會紀錄與開銷轉報表（`+` ＋ `@` ＋ `/`）
- **① 先做這個操作**：點 **`+` → `Files`** 夾帶 [`samples/monthly_expenses.csv`](./samples/monthly_expenses.csv) 與 [`samples/meeting_notes.md`](./samples/meeting_notes.md)。
- **② 實際貼進對話框的 Prompt**（`@samples/report_style_rules.md` 從 `@` 選單挑選）：
```text
/goal 請根據我附上的月度開銷明細與週會紀錄，嚴格遵守 @samples/report_style_rules.md 的格式與缺漏標記原則，幫我彙整並產出一份「月度營運摘要.docx」，產出後請視覺檢查表格欄位沒有文字截斷。
```

---

### 3.6 IDE 編輯器 3 大獨有操作（Tab / `Ctrl+I` / Code Lenses）

#### 1. Antigravity Tab（獨立版 IDE 專屬：Autocomplete / Supercomplete / Tab to Jump / Tab to Import）
- **白話功用**：打程式時在游標處主動浮現灰字建議，按一下 `Tab` 就幫你補完下一行、補上 import，甚至跳到下一個要改的地方。
- **什麼時候用**：在編輯器實際寫程式時，先打一行註解再換行停頓半秒，讓它自動接續寫出實作（注意：**不要把這段貼進右側聊天室**）。
- **① 先做這個操作**：打開一支 `.py` 編輯器檔案，直接在檔案裡輸入下方這行註解（勿貼進聊天框），換行停頓半秒即可按 `Tab` 接受建議：
```python
# 在 .py 編輯器裡輸入（勿貼聊天室）：
# 寫一個小函式：把使用者的英文名字去掉前後空白，並把每個單字第一個字改成大寫
```
- **新手重點**：常用按鍵：`Tab` 整段接受、`Esc` 取消、`Ctrl+→`（macOS 為 `⌘+→`）只接受下一個字。審閱整段 Diff 時可用 `Alt+Enter` 接受／`Alt+Shift+Enter` 退回。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰註解**（在 `.py` 編輯器裡輸入，勿貼聊天室）：
  ```python
  # 撰寫一個函式：解析 ISO-8601 時間字串，若無時區資訊則預設為 Asia/Taipei，並處理空字串與格式錯誤時回傳 None（附型別標註）
  ```
- **常見踩坑與避雷**：Antigravity Tab 與 `Ctrl+I` 主要是獨立版 Antigravity IDE 的體驗（VS Code 擴充套件改用 `Ctrl+L` 開側邊欄、Visual Studio 使用 `Ctrl+\` 組合鍵）；此外別在跨多檔的大架構重構時苦等 Tab 補全。
- **相近功能怎麼選**：完全不打斷寫碼節奏的「被動式」輔助；想主動下文字指令改寫特定區塊時，改按 `Ctrl+I` / `Cmd+I`。

</details>

#### 2. Inline Command（`Ctrl+I` / `Cmd+I` 獨立版 IDE 游標處行內指令）
- **白話功用**：在編輯器框選一段程式按 `Ctrl+I`（macOS 為 `⌘+I`），用一句自然語言就能原地改寫、解釋或補註解；沒框選就是在游標處生新碼。
- **什麼時候用**：只針對眼前這一個函式或這幾行排版做快速調整，不想在右側聊天室拉出一長串紀錄時。
- **① 先做這個操作**：先在編輯器開一個練習檔貼上以下函式，滑鼠框選整段後按 `Ctrl+I`（macOS 為 `⌘+I`）：
  ```python
  def normalize(items):
      res = []
      for x in items:
          if x:
              res.append(x.strip())
      return res
  ```
- **② 實際輸入的 Prompt**：
  ```text
  幫這段程式碼加上清楚好懂的繁體中文註解，並把變數名稱改得更有意義。
  ```
- **新手重點**：修改完會在原位出現紅綠 Diff（可按 `Alt+Enter` 接受、`Alt+Shift+Enter` 退回，或按 `Ctrl+Alt+M` / `⌘+Option+M` 留下行內審閱註解）。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  把這段多層巢狀 if/else 改寫成提前 return（early return）的結構，補齊 Python type hints 與 Google-style docstring，並保持完全相同的邊界回傳值。
  ```
- **常見踩坑與避雷**：`Ctrl+I` 專注在「單一檔案的選取區」，不要用它要求修改其他檔案或執行終端測試；跨檔任務請回到右側 Agent 面板。
- **相近功能怎麼選**：Tab 是 AI 猜你要寫什麼；`Ctrl+I` 是你明確下達局部改寫指令；右側欄則是多步驟協作與跑指令。

</details>

#### 3. Code Lenses & Diagnostic Auto-Fix（函式快捷動作與錯誤一鍵修復）
- **白話功用**：在函式上方直接點選 Refactor / Write Tests / Explain Code，或看到紅線報錯時點燈泡一鍵請 AI 診斷並修好。
- **什麼時候用**：寫完一支函式想馬上補測試、看不懂某個類別在幹嘛，或編輯器底下出現紅色波浪底線報錯時。
- **① 先做這個操作**：當編輯器出現紅色錯誤底線（如下例）、或開啟 Problems 面板點選 Fix with Antigravity 後，可在接續對話補上這句限制：
  ```python
  def add_tax(price: int) -> float:
      return pric * 1.05  # 拼錯變數名稱 pric，編輯器會立刻出現紅線未定義錯誤
  ```
- **② 實際貼進對話框的 Prompt**：
  ```text
  請幫我修好這處紅色錯誤，但請從原本的變數或型別定義修正，不要只用註解或 ignore 遮掉警告。
  ```
- **新手重點**：紅線報錯時把「不要敷衍繞過」講清楚，AI 就會從源頭修乾淨。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  請診斷 Problems 面板中的這處型別不相容錯誤，從上游資料結構或介面定義補齊正確型別，禁止使用 Any、as any 或 # type: ignore 繞過，修完後重新確認診斷面板歸零。
  ```
- **常見踩坑與避雷**：有些自動修復會圖方便加上 `any` 或忽略註解把紅線藏起來；點選自動修復後若不滿意，可在接續對話明確禁止偷懶寫法。
- **相近功能怎麼選**：Code Lenses 把常見動作（重構／補測試／解釋）變成一鍵按鈕；Diagnostic Auto-Fix 則是把編譯器／Linter 錯誤訊息自動打包餵給代理。

</details>

---

### 3.7 日常 5 大常用斜線指令（`/plan`、`/grill-me`、`/goal`、`/browser`、`/learn`）

> **找不到 `/swarm` 或其餘進階指令？**
> 官方斜線指令總覽表將 `/swarm` 與 `/run-workflow` 列於 Antigravity App 與 CLI（2026-12-09 實測獨立版 IDE 亦可直接執行），完整說明見 [第 4 章](#4-多代理選擇指南與進階指令boostswarm-與實戰-demo)。其餘 `6 + 1` 項官方 IDE 斜線指令（`/boost`、`/teamwork`、`/schedule`、`/btw`、`/agy-customizations`、`/plugin`、`/usage`）與實測 8 項內建 Skills 完整收錄於 [第 5 章](#5-完整參考字典附錄與延伸工作坊)。

#### `/plan [task]`
- **白話功用**：先只讀不改，幫你看完相關檔案後列出「打算怎麼做」的計畫書，等你點頭才開始改（全系列 IDE 皆支援）。
- **什麼時候用**：準備一次改動好幾個檔案、做較大功能，或想先確認 AI 沒理解錯需求時。
- **入門自然語言 Prompt**：
  ```text
  /plan 我想幫這份導覽網頁加上「字體大小切換（標準／放大）」並記住使用者選擇，請先檢查目前的 CSS 與 JS 寫法，提出修改計畫給我審閱，先不要改檔案。
  ```
- **新手重點**：只要覺得這件事「改錯會很麻煩」，開頭加上 `/plan` 就對了。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你自己的專案需求] /plan 我想幫目前的登入流程加上「連續失敗五次暫時鎖定 10 分鐘」的保護機制。請先找出相關的驗證、IP 紀錄與前端錯誤提示程式，規劃要改哪些檔案、鎖定狀態存放在記憶體或資料庫的取捨，以及對應的單元測試設計，先給我審閱計畫。
  ```
- **常見踩坑與避雷**：不要在同一個 `/plan` Prompt 裡寫出矛盾指令（例如「先規劃計畫，並順便直接幫我把檔案改完」），讓規劃階段保持純唯讀最能確保品質。
- **相近功能怎麼選**：`/plan` 適合「你心裡已經有明確目標，只想看架構與修改範圍」；如果連需求細節都還沒想清楚，改用 `/plan /grill-me` 先被訪談。

</details>


#### `/grill-me [task]`
- **白話功用**：AI 變成親切的專案顧問，一次只問你一題（附帶建議答案），把你的模糊想法問成清楚規格。
- **什麼時候用**：腦中有個點子，但版面、命名、例外處理怎麼做還沒拿定主意時。
- **① 先做這個操作**：可使用 [`samples/monthly_expenses.csv`](./samples/monthly_expenses.csv)（點 **`+` → `Files`** 附上）。
- **② 實際貼進對話框的 Prompt**：
  ```text
  /grill-me 我想把附上的這份 monthly_expenses.csv 整理成一個方便同事查詢的網頁或彙整表，但我還沒想好呈現方式和篩選欄位，請一次問我一個問題幫我釐清需求。
  ```
- **新手重點**：它每題都會附推薦選項，就算選不出來也能直接選建議項快速推進。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你自己的專案] /plan /grill-me 我想把目前的匯出報告按鈕改為支援 PDF 和 Excel 兩種格式，但我還沒決定版面樣式、分頁拆分方式與檔案命名規則，請一次一題透過訪談幫我把設計決策問清楚，對齊後再產生完整實作計畫。
  ```
- **常見踩坑與避雷**：避免在目標還沒講清楚前就把問題丟進去，至少先講清楚「大方向與使用情境」，否則前幾題會花在問最基本的背景。
- **相近功能怎麼選**：單用 `/grill-me` 訪談完就會直接開始做；疊加成 `/plan /grill-me` 則會在訪談完再多一道「產出正式實作計畫書」的保險。

</details>

---


#### `/goal <objective>`
- **白話功用**：讓 AI 一口氣做到完成並自己驗收，中間不會每做一小步就停下來問你要不要繼續。
- **什麼時候用**：事情的「完成標準」非常明確（例如把表格改好、把全部測試修到綠燈），想放心交給它收尾。
- **入門自然語言 Prompt**：
  ```text
  /goal 請幫我檢查目前資料夾裡所有 Markdown 檔案的相對連結與檔名拼寫，把所有失效或路徑寫錯的連結找出來並修好，最後列出一份檢查結果清單確認全部連結都正常。
  ```
- **新手重點**：用 `/goal` 最關鍵的就是在句尾寫清楚「做到什麼程度才算完成」。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你自己的測試目錄] /goal 請幫我把 tests/ 目錄下所有目前失敗的單元測試找出來並逐一修復，每修完一個模組就重跑 pytest -q 驗證，同時執行 ruff check 確保沒有 lint 錯誤，直到全部測試綠燈且無新增警告為止。
  ```
- **常見踩坑與避雷**：如果沒有寫出「可驗證的結束條件」（例如執行哪條測試指令、檢查哪項指標），代理可能會過早宣布完成，或在細節上一直兜圈消耗額度。
- **相近功能怎麼選**：`/goal` 是單一主線代理長跑到底；如果任務屬於極難除錯的邏輯瓶頸用 `/boost`，拆給多個具名角色平行分工用 `/swarm`，跨日大型專案則用 `/teamwork`（完整 5 選 1 指南見第 7.1 節）。

</details>


#### `/browser <task>`
- **白話功用**：讓 AI 真的打開本機 Chrome 瀏覽器幫你點按鈕、看網頁畫面、檢查有沒有破版並截圖回報。
- **什麼時候用**：剛做完一個網頁、表單或報表頁，想確認在電腦與手機上實際打開正不正常。
- **① 先做這個操作（IDE 前置條件）**：
  1. 僅限本機工作區（不支援 Remote-SSH / Dev Containers）。
  2. 本機已安裝 **Google Chrome v144+** 並於 `chrome://inspect/#remote-debugging` 開啟遠端除錯，且 `PATH` 有 **Node.js（`npx`）**。
  3. 啟動本機伺服器（例：`python3 -m http.server 8080`），執行時於 60 秒內點擊 Chrome 的 **Allow** 授權。
- **② 實際貼進對話框的 Prompt**：
  ```text
  /browser 請幫我打開 http://127.0.0.1:8080/ ，點看看「深色模式切換」跟「搜尋框」，確認畫面都能正常切換、沒有破版或錯誤訊息。
  ```
- **新手重點**：Antigravity IDE / VS Code 沒有 App 內建瀏覽器，必須明確打出 `/browser` 才會喚起本機 Chrome 連線檢查。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  /browser 請打開 http://127.0.0.1:8080/ ，依序驗證：(1) 切換到手機寬度 375px 檢查是否有橫向卷軸；(2) 開啟 Ctrl+K 搜尋並輸入「/plan」確認能跳轉定位；(3) 檢查 Console 與 Network 有無錯誤，若有異常請截圖並指出發生步驟。
  ```
- **常見踩坑與避雷**：1) 沒先啟動 `http.server` 會撞到 `ERR_CONNECTION_REFUSED`；2) 沒在 60 秒內點 Allow 或沒裝 `npx` 會連線逾時；3) 遇到登入驗證碼或人機驗證會暫停交由你手動處理。
- **相近功能怎麼選**：純靜態看 HTML/CSS 程式常常漏掉執行期 JS 報錯或真實排版重疊；`/browser` 能做真正的黑箱互動驗收。

</details>


#### `/learn [instruction]`
- **白話功用**：把你剛才糾正過 AI 的習慣或專案規矩，整理成一份長期備忘（Rule 或 Skill），以後開新對話都會自動記得。
- **什麼時候用**：受夠了每次開新對話都要重複交代「回覆請用繁體中文」、「不要動到哪個資料夾」的時候。
- **入門自然語言 Prompt**：
  ```text
  /learn 請把我剛才提醒你的「這份專案的教學文件都要同時維持 Markdown 版與網頁版內容一致」記下來，整理成一條專案規則讓我確認後存檔。
  ```
- **新手重點**：它會先給你審閱提案內容，確認沒寫錯才真正存成檔案。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你自己的專案規則] /learn 請把「修改 src/web/ 前端後必須執行 python3 scripts/build_extension.py 同步到瀏覽器擴充目錄，絕不可直接手改 dist/extension/ 產物」濃縮成簡潔的專案 Rule（50 字內摘要觸發條件與強制步驟），給我確認後寫入 .agents/rules/。
  ```
- **常見踩坑與避雷**：Rules（所有規則共享 20,000 tokens）與 Customization（Skills／Subagents／Workflows／MCP 共享另外 20,000 tokens）各有容量上限；寫得太囉唆容易擠掉其他重要規則。
- **相近功能怎麼選**：單純一句「永遠記住某件事」用 `/learn` 存成 Rule 最快；若包含多步驟標準流程與附帶腳本，則應該存成 Skill。

</details>


---

## 4. 多代理選擇指南與進階指令（`/boost`、`/swarm` 與實戰 Demo）

<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  請透過本機對話管理 API 列出最近 20 筆對話的 ID、標題、工作區路徑與最後狀態，依照所屬專案分組整理給我看；針對超過兩週且標題含 test 或 scratch 的對話先標記為「建議封存候選」，經我明確核准後再批次呼叫封存。
  ```
- **常見踩坑與避雷**：刪除對話是不可逆動作，絕對不要沒確認就讓腳本直接批次 delete；平時優先用 archive（封存）或 tag 分類更安全。
- **相近功能怎麼選**：若要在對話中「引用」舊對話內容，句中直接用 `@conversation:` 即可；若要「管理／整理／封存」一整批對話清單，才會用到 `conversations` skill。

</details>

---

## 7. 多代理選擇指南與進階指令（`/swarm`、`/run-workflow`）

> **官方支援範圍 vs 獨立版 Antigravity IDE 實測紀錄（2026-12-09）**：
> - **官方文件標示**：Google Antigravity 官方文件目前將 `/swarm` 與 `/run-workflow` 正式列為 **Antigravity App 與 Antigravity CLI** 支援（App 具備側邊 Swarm 看板，CLI 具備 `/swarm board` 與 `Alt+S` 快捷鍵）。
> - **獨立版 Antigravity IDE 實測**：於 **2026-12-09 實測獨立版 Antigravity IDE** 時，聊天輸入框已可直接執行 `/swarm` 與 `/run-workflow` 並流暢啟動多代理協作（第三方 IDE 擴充套件如 VS Code / JetBrains 若無法觸發或缺少看板，請於終端機執行 `agy` 或連接 `agy acp`）。
> - **影音實戰教學**：想看這組多代理模式與全功能／額度雙開實測，可參考 YouTube 影片《[Gemini App 跟 Antigravity 額度分開算？雙開協作＋全功能教學](https://www.youtube.com/watch?v=c2TS9O43mx4)》。

### 4.1 多代理這幾個，怎麼選？（5 選 1 速查與指標對比）

面對複雜任務時，先看你的需求長什麼樣子，一秒選出最省時間與額度的模式：

| 你的工作形狀 | 推薦模式 | 時間尺度（1～5） | 協作／編排規模（1～5） | 一句話原因 |
| :--- | :--- | :--- | :--- | :--- |
| **一件小事丟到背景做** | **子代理（Subagents）**（全方案） | `●○○○○` 秒～分鐘 | `●○○○○` 背景單線 | 程式碼搜尋、瀏覽器檢查或單一測試交給背景處理，不塞滿主對話上下文 |
| **問題很難但範圍不大** | **`/boost`**（付費方案） | `●●○○○` 秒～小時 | `●●●●●` 多輪挑戰驗證 | 難解 Bug、併發 Race condition 或演算法瓶頸，集中火力反覆驗證 |
| **工作量大但切得開** | **`/swarm`**（全方案 · Preview） | `●●●○○` 分鐘～小時 | `●●●●○` 訊息板互審 | 拆成多個互不干擾檔案／模組平行施工，由 `@verifier` 統一驗收 |
| **幾小時到幾天的大工程** | **`/teamwork`**（付費方案） | `●●●●●` 小時～數天 | `●●●●●` 里程碑審核 | 先訪談鎖定規格、進獨立專案區，靠多道審核閘門穩步推進 |
| **同一件事對很多檔案各做一次** | **`/run-workflow`**（全方案） | `●●●○○` 依批次數量 | `●●●●●` Python 扇出 | 用 Python 腳本精準控制 `parallel()`／`pipeline()` 與結構化 JSON 彙整 |

<details>
<summary>展開五種多代理模式詳細規格對比（協作方式、驗證機制、時間尺度、適用方案）</summary>

| 比較維度 | 子代理（Subagents） | `/boost` | `/swarm` | `/teamwork` | `/run-workflow` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **最適合情境** | 單一聚焦的旁支任務（查程式、`/browser` 驗收、跑單一測試） | 難解 Bug、Race condition、演算法與棘手局部重構 | 可乾淨拆成獨立檔案、套件或審查軌道的平行任務 | 多里程碑專案、全倉架構遷移、系統模擬與深度研究 | 大量同質檔案平行處理、固定步驟階段管線與重複自動化 |
| **協作方式（Coordination）** | 在背景獨立上下文執行，完成後回報給主代理（自動派發或 `@subagent`） | 編排器驅動「實作 → 挑戰找碴 → 修復 → 再驗證」多輪管線 | 協調者拆派具名 Worker（如 `@parser`）於共享訊息板同步協作 | 先做範圍訪談，由 `Sentinel` 與 `Project Orchestrator` 依里程碑分工（於 `~/teamwork_projects/`） | 主代理撰寫 Python 腳本（`parallel()` / `pipeline()`），各子代理回傳 JSON Schema 結果 |
| **驗證機制（Verification）** | 由主代理檢查子代理回覆內容 | 獨立改進代理試圖攻破先前方案並跑真實測試，再由編排器抽檢 | 專屬 `@verifier` Worker 審查 Diff 並跑完整測試後簽核 | 每個里程碑皆設獨立 `Critic`、`Challenger`、`Auditor`、`Success Auditor` 閘門 | 由腳本控制固定「審查者 → 修復者」迴圈與第二階段交叉驗證彙總 |
| **時間尺度（Horizon）** | 秒～分鐘 | 秒～小時 | 分鐘～小時 | 小時～數天 | 分鐘～數小時（依批次數量而定） |
| **適用方案（Plan tier）** | 全方案 | 付費方案 | 全方案（Preview，配額消耗較快） | 付費方案 | 全方案 |
| **支援介面與 IDE 備註** | App、CLI、IDE 擴充套件、獨立版 IDE | App、CLI、IDE 擴充套件、獨立版 IDE | 官方列 App / CLI（獨立版 IDE 可實測啟動；擴充走 `agy`） | App、CLI、IDE 擴充套件、獨立版 IDE | 官方列 App / CLI（獨立版 IDE 可直接呼叫；擴充走 `agy`） |

</details>

### 4.2 `/swarm` 與 `/run-workflow` 實戰指令

#### `/swarm <task>`（官方列 App / CLI · Preview）
- **白話功用**：派出一組各自獨立工作的 AI 小幫手（例如一位寫程式、一位寫測試、一位當審查員），在共享訊息板上分頭並進。
- **什麼時候用**：處理可乾淨拆成 2～4 個互不干擾檔案的平行任務時（支援範圍詳見上方 2026-12-09 實測紀錄）。
- **入門自然語言 Prompt**：
  ```text
  /swarm 我想同時幫這三個互相獨立的網頁區塊（頁首導覽、搜尋視窗、速查表過濾）加上檢查並補上說明文字，請各派一位小幫手負責一塊，再派一位檢查員統一驗收，完成後再一起回報給我。
  ```
- **新手重點**：全方案免費可用（Preview 階段，配額消耗較快）；官方具側邊 Swarm 看板與 CLI `/swarm board`（`Alt+S`）。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你的模組清單] /swarm 請幫我同時重構 src/api/ 下三個互不衝突的模組（users.py、orders.py、billing.py）：各派一位 worker 負責修改與補測試（明確切分檔案所有權），再派一位 @verifier 在修改後跑完整 pytest 套件驗證相容性，過程中每個階段彙整進度回報給我。
  ```
- **常見踩坑與避雷**：1) 兩位 worker 不可編輯同一支檔案（除非啟用隔離工作複本）；2) 第三方 IDE 擴充套件（VS Code / JetBrains 等）不在官方清單內且缺少專用 Swarm 看板，改用終端機 `agy` 或 `agy acp` 才會有完整看板體驗。
- **相近功能怎麼選**：單次可平行拆檔任務用全方案可用的 `/swarm`；需要跨日、先鎖定規格與專屬工作區的多里程碑工程用 `/teamwork`（付費方案）；固定步驟大量扇出腳本則用 `/run-workflow`。

</details>

#### `/run-workflow`（官方列 App / CLI）
- **白話功用**：讓 AI 寫一支 Python 小腳本，用程式精準控制幾十個子任務「平行處理 → 分階段過濾 → 最後彙總」。
- **什麼時候用**：要對數十個檔案做「一模一樣的平行檢查」，或執行固定步驟的 `parallel()` / `pipeline()` 並回傳結構化結果時。
- **入門自然語言 Prompt**：
  ```text
  /run-workflow 請幫我寫一個工作流腳本，平行檢查目前資料夾裡每一個文件檔案的標題、連結與錯字，最後彙總成一張檢查報告給我看。
  ```
- **新手重點**：全方案可用且可將好用的 Python 工作流腳本存檔重用；一般 1～3 個簡單委託不需用到它，超過五六個高度重複的平行檢查才划算。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你的掃描目錄] /run-workflow 請先讀取 run-workflow skill 規範，撰寫一支 Python workflow 腳本平行掃描 src/ 底下的所有模組，分別檢查未關閉的檔案句柄與潛在 race condition，並在第二階段交叉驗證後彙總成依嚴重度排序的報告。
  ```
- **常見踩坑與避雷**：第三方 IDE 擴充套件不在官方支援介面之列（可改於終端機執行 `agy` 或透過 `agy acp`）；若需要各代理在過程中動態討論互審，請改用 `/swarm` 而非寫死在腳本裡；另別拿它取代單一 subagent 就能解決的簡單任務。
- **相近功能怎麼選**：工作步驟有固定程式碼管線、需要大量 fan-out 與 JSON 結構化彙整時用 `/run-workflow`；需要各角色在訊息板上靈活對話討論與互審時用 `/swarm`。

</details>

### 4.3 壓軸實戰 Demo：用 `/swarm` 拆 4 個角色打造天際滑翔小遊戲（Sky Glider）

想親自看懂 `/swarm` 為什麼比單一長對話更穩、更不容易互改壞掉嗎？我們把這套多代理分工模式做成一個**零套件依賴（免 `npm install`、無外部 CDN）**的可玩範例：[`samples/swarm-sky-glider/`](./samples/swarm-sky-glider/README.md)。

- **線上直接試玩**：[Sky Glider 互動試玩版](https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/)
- **本機試玩與測試**：於 `antigravity-ide-guide/` 執行 `python3 -m http.server 8080` 後開啟 `http://127.0.0.1:8080/samples/swarm-sky-glider/`（因採用原生 ES Modules，須透過 HTTP 伺服器開啟），並可用 Node 執行 `cd samples/swarm-sky-glider && node --test tests/world_math.test.mjs`。

#### 協調者原則與 4 角色公開任務卡分工表

在 `/swarm` 中，**`@coordinator` 只負責拆工作、寫清楚公開任務卡（brief）與最後整合驗收，絕不自己下場寫遊戲程式**；當四位角色正在各自寫模組時，`@coordinator` 會進入休眠等待（waiting），**沒事做的待機期間不花 token**，直到有成員在訊息板完成回報或提出跨檔介面問題才被喚醒。

| 角色 | 擁有檔案（唯一可修改） | 禁止觸碰範圍 | 完成標準（Done Criteria） |
| :--- | :--- | :--- | :--- |
| **`@world`**<br>世界地形與天空繪製 | `src/terrain_math.js`<br>`src/world.js` | `src/player.js`、`src/gameplay.js`、`src/main.js`、`index.html`、`tests/world_math.test.mjs` | `terrain_math.js` 為純 ES 模組（無 DOM 依賴），提供確定性的地形高度／斜率計算、8 顆水晶地形上方座標、3 種天空主題（晨曦／正午／黃昏）；`world.js` 繪製 Canvas 2D 天空、雲層、地形與降落平台，支援按 `T` 鍵切換天空主題 |
| **`@physics`**<br>滑翔機物理與鏡頭追蹤 | `src/player.js` | `src/terrain_math.js`、`src/world.js`、`src/gameplay.js`、`src/main.js`、`index.html`、`tests/world_math.test.mjs` | 實作滑翔升力、WASD／方向鍵俯仰與加速煞車、平滑鏡頭跟隨，以及降落平台的安全著陸與墜毀判定（僅呼叫公開地形數學介面） |
| **`@gameplay`**<br>水晶收集、HUD 與主入口 | `src/gameplay.js`<br>`src/main.js`<br>`index.html` | `src/terrain_math.js`、`src/world.js`、`src/player.js`、`tests/world_math.test.mjs` | 實作 8 顆水晶收集、可安全降級的 Web Audio API 音效（被阻擋時靜默不報錯）、HUD（高度、速度、水晶 `X/8`、天空主題、降落狀態、`R` 重開）、鍵盤／觸控與返回導覽連結，全程零 console error |
| **`@verifier`**<br>唯讀驗收與單元測試 | `tests/world_math.test.mjs`<br>（其餘檔案僅唯讀審查） | 禁止修改任何 `src/` 或 `index.html` 遊戲實作檔 | 用 `node:test` + `node:assert/strict` 驗證地形數學確定性、3 種天空主題循環、8 顆水晶皆位於地形上方安全高度；執行 `node --test tests/world_math.test.mjs` 全數通過，有介面問題則於訊息板 `@mention` 對應作者修復後再重測 |

#### 實戰可直接複製的三組 Prompt

**① 從零打造版 `/swarm` Prompt（開一個新空資料夾即可從頭生成整套遊戲）**

```text
/swarm 請在目前資料夾從零打造一個零套件依賴（無 npm install、無外部 CDN、使用原生瀏覽器 ES Modules）的 HTML5 Canvas「天際滑翔（Sky Glider）」小遊戲。

請由 @coordinator 嚴格分工並遵守以下規則：
- @coordinator 只負責拆工作、定義各模組公開介面與最後驗收整合，不要自己寫遊戲程式碼，派工後即休眠等待回報。
- 拆出 4 位互不踩檔的具名角色：
  1. @world：只可修改 src/terrain_math.js（純數學無 DOM 依賴：地形高度/斜率、8 顆水晶生成點、晨曦/正午/黃昏 3 種天空主題）與 src/world.js（Canvas 2D 天空、雲朵、地形、降落平台與 T 鍵切換天空）。
  2. @physics：只可修改 src/player.js（滑翔升力物理、WASD/方向鍵控制、加速煞車、平滑鏡頭跟隨、安全著陸/墜毀判定）。
  3. @gameplay：只可修改 src/gameplay.js、src/main.js、index.html（8 顆水晶收集、安全降級 Web Audio 音效、HUD 顯示高度/速度/水晶 X/8/天空主題/狀態、R 鍵重開與觸控按鈕）。
  4. @verifier：只可修改 tests/world_math.test.mjs（唯讀審查 src/ 與 index.html，不可改動任何遊戲實作檔），用 node:test + node:assert/strict 測試地形確定性、3 種主題循環與 8 顆水晶安全高度。

驗收標準：執行 node --test tests/world_math.test.mjs 必須全數通過；所有模組介面一致且無任何 console error。完成後由 @verifier 簽核並回報測試結果與檔案清單。
```

**② 基於 `samples/swarm-sky-glider/` 擴充新功能版 `/swarm` Prompt（在現成範例上接力升級）**

```text
/swarm 請基於 @samples/swarm-sky-glider/ 目前的架構，在不引入任何外部套件的前提下為天際滑翔小遊戲加入 3 項新功能，並嚴格維持 4 角色檔案所有權邊界（@coordinator 只拆工與驗收，不直接改實作檔）：
1. @world（只改 src/terrain_math.js 與 src/world.js）：新增第 4 種「極光（Aurora）」夜間天空主題（含星星與極光光帶漸層），並提供高空上升氣流區域座標與視覺粒子指示。
2. @physics（只改 src/player.js）：實作高空「風切與上升氣流」物理效果，飛入氣流區時獲得額外垂直升力與微幅水平側風擾動。
3. @gameplay（只改 src/gameplay.js、src/main.js、index.html）：加入單局「計時挑戰與 localStorage 最佳通關時間排行榜（前 3 名）」，收集滿 8 顆水晶並安全著陸即記錄成績。
4. @verifier（只改 tests/world_math.test.mjs，唯讀審查其餘檔案）：擴充單元測試驗證 4 種天空主題循環、上升氣流區域界定與地形/水晶安全高度不退化，執行 node --test tests/world_math.test.mjs 全數通過後再回報。
```

**③ `/browser` 實地開瀏覽器驗收 Prompt（確認畫面、互動與零錯誤）**

```text
/browser 請先確認本機已啟動 HTTP 伺服器（python3 -m http.server 8080），打開 http://127.0.0.1:8080/samples/swarm-sky-glider/ 進行實地驗收：
1. 確認 Canvas 畫布正常渲染且寬高大於 0，HUD 顯示水晶「0/8」與目前天空主題名稱。
2. 按下鍵盤「T」鍵測試切換天空主題，確認畫面色調與 HUD 主題文字同步更新；按下「R」鍵確認可重置遊戲。
3. 切換到手機寬度 375px 檢查是否有橫向卷軸破版，並確認 Console 與 Network 全程零錯誤（0 errors）。
```

### 4.4 三階段接力流程：`/plan /grill-me` → `/swarm` → `/boost`

規劃期可以同一句疊加，執行期則改採分回合接力——先定藍圖、再平行開發、最後局部精修，既省額度又能維持穩定品質。

> **避雷提醒：不要在同一句同時輸入 `/boost /swarm`**
> 同一句可以疊加 `/plan /grill-me`（官方推薦的規劃組合）；但 `/boost` 與 `/swarm` 都是頂層多代理編排模式，寫在同一句容易互相搶奪主導權或重複消耗配額，正確做法是分回合接力。

1. **第 1 回合（規劃期）— `/plan /grill-me`：訪談定規格、切好模組邊界**
   - **什麼時候用**：動手寫程式前，先把需求模糊點與檔案所有權邊界對齊，確保後續 `/swarm` 不會互相踩檔（這個回合幾乎不耗多代理配額）。
   ```text
   /plan /grill-me 我想做出一個 [你的目標，例如：互動式任務看板網頁]，請先一次一題訪談我確認核心功能、檔案模組切分與驗收標準，對齊後再產出實作計畫書給我審閱。
   ```

2. **第 2 回合（平行開發）— `/swarm`：照計畫多檔平行開工＋`@verifier` 驗收**
   - **什麼時候用**：模組已經切乾淨，想一次平行完成多支檔案與對應測試時。
   ```text
   /swarm 請依照剛剛確認好的計畫分工實作：每個獨立模組各派一位具名 worker 負責（嚴禁改動其他模組檔案），再派一位 @verifier 唯讀審查差異並執行測試驗證全部通過後才回報。
   ```

3. **第 3 回合（局部精修）— `/boost`：針對單一難解 Bug 或細節做深度兩輪打磨**
   - **什麼時候用**：多數模組已經到位，只剩 1 個棘手問題或最後細節需要深度打磨時。
   ```text
   /boost 剛剛做出來的 [某個模組／特定功能] 還有瑕疵（例如：[具體描述問題或邊界條件]），請幫我深入排查根本原因，反覆挑戰修正並驗證至全部通過。
   ```

---

---

## 5. 完整參考字典、附錄與延伸工作坊

### 5.1 其餘 6 + 1 項官方 IDE 斜線指令（完整參考）

與第 3.7 節的 5 項日常核心指令合計，正好構成官方 IDE 支援的 `11 + 1` 斜線指令完整清單：

#### `/boost <task>`（付費方案）
- **白話功用**：啟動多代理深度思考模式，專門用來啃平常 AI 容易看走眼的複雜難題或偶發 Bug。
- **什麼時候用**：遇到那種「偶爾才發生一次」的怪問題、效能卡頓，或複雜的商業／演算法邏輯設計。
- **① 先做這個操作**：先用 `@` 點名出問題的程式檔（或用 `+ → Files` 附上報錯紀錄與程式碼片段）。
- **② 實際貼進對話框的 Prompt**：
  ```text
  /boost [請先用 @ 指定出錯的程式檔] 我這支程式在資料量小都正常，但匯入超過一千筆資料時偶爾會算錯總額或卡住，請幫我深入找出可能出錯的原因並提出修正。
  ```
- **新手重點**：因為會動用多角度深度推理，配額消耗較多，建議留給真正棘手的問題。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你的併發問題] /boost 我們的 WebSocket 音訊串流在同時有兩位講者斷線重連時，偶爾會發生順序錯亂或連線鎖死。請從連線生命週期、asyncio.Lock 取得順序與狀態清理路徑深入排查根本原因，提出最小改動修正並補上可重現的併發測試。
  ```
- **常見踩坑與避雷**：別拿 `/boost` 來做改字體顏色、補註解這種簡單事（殺雞用牛刀、既慢又耗額度）；同時務必附上重現條件或錯誤線索。
- **相近功能怎麼選**：`/boost` 專注在「單一難題的深度推理與驗證」；內部會走「初版工人（Layer 0）先實作 → 挑毛病改進工人（Improvement）審查修補並重驗」兩輪自修迴圈。若任務可切分為獨立檔案平行分工用 `/swarm`，跨日大型工程用 `/teamwork`（完整 5 選 1 對比與接力組合技請見第 7 章）。

</details>


#### `/teamwork <task>`（付費方案）
- **白話功用**：派出一支可跨任務協作的專業 AI 團隊，分頭處理大型開發、系統搬遷或深度研究（啟動時會先進行第一階段需求釐清，並建立專屬專案工作區）。
- **什麼時候用**：要一口氣完成「改程式＋補測試＋更新說明文件」這種跨日或跨面向的大型專案任務。
- **入門自然語言 Prompt**：
  ```text
  /teamwork 請幫我把這份專案的使用手冊整理成結構清楚的文件網站，同時補上常見問題集與可執行的範例腳本，最後幫我檢查所有連結與排版都正常。
  ```
- **新手重點**：在 Prompt 裡條列好需要哪些交付成果，團隊分工會最順暢。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你的遷移目標] /teamwork 請幫我們把整套後端 API 從舊版同步請求改寫為非同步架構，同時更新對應的型別檢查、整合測試與部署文件中的環境變數說明，並確保既有 API 回傳格式完全相容，完成後輸出變更摘要與測試報告。
  ```
- **常見踩坑與避雷**：付費方案限定；啟動後會先走過第一階段範圍訪談並在 `~/teamwork_projects/{PROJECT_NAME}` 建立專屬專案，啟動成本較高，改一兩個檔案的小需求用一般對話或 `/plan` 更快更省。
- **相近功能怎麼選**：`/teamwork` 適合多里程碑、跨日大工程（內含範圍訪談與審核閘門）；若任務切得開且想單次平行完成並互審，改用 `/swarm`（完整 5 選 1 對比請見第 7.1 節）。

</details>

---


#### `/schedule <when> <task>`
- **白話功用**：設定一個倒數計時或固定時間鬧鐘，時間到了自動在這段對話裡喚醒 AI 幫你做事。
- **什麼時候用**：跑了一個需要 10 分鐘的下載或測試，想讓 AI 時間到自動去看結果並整理給你。
- **入門自然語言 Prompt**：
  ```text
  /schedule "in 10 minutes" 請幫我確認剛才背景跑的測試腳本是不是已經結束了，如果完成了就摘要結果給我；還在跑就告訴我目前的進度。
  ```
- **新手重點**：支援像 `"in 10 minutes"` 這種官方寫法，也支援標準的 cron 定時語法。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你的日誌路徑] /schedule "in 15 minutes" 請檢查 logs/build_latest.log 是否已出現完成標記或最終退出狀態；若失敗請抓出最後 40 行關鍵錯誤並提出修復建議，若仍在執行請回報目前階段。
  ```
- **常見踩坑與避雷**：`/schedule` 綁定在「目前這段對話」內喚醒；如果關掉對話或離開工作階段，且沒設為獨立自動化，便不會繼續在背景執行。
- **相近功能怎麼選**：若需要每天固定背景巡檢且獨立於單一對話之外（例如每日摘要），App 版專屬的 `/automation` 更合適；臨時倒數或對話內定時則用 `/schedule`。

</details>


#### `/btw <query>`
- **白話功用**：在主任務進行到一半時「順手插話問個小問題」，不會打斷原本的工作，也不會寫入主對話紀錄。
- **什麼時候用**：AI 正在專心幫你重構檔案，你突然想查某個設定檔路徑或函式叫什麼名字。
- **入門自然語言 Prompt**：
  ```text
  /btw 順便問一下，我們這個資料夾裡負責控制深淺色配色的 CSS 檔案是哪一支？
  ```
- **新手重點**：不會佔用主線對話脈絡，最適合臨時想到的小問題（僅查詢，勿在裡面下改檔指令）。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，請替換為你的設定檔] /btw 幫我快速確認 config.example.env 裡的 MAX_SESSIONS 預設上限是多少，以及對應的 Python 參數名稱寫在 server 哪一支檔案（僅查詢，勿修改任何檔案或中斷主任務）。
  ```
- **常見踩坑與避雷**：`/btw` 的「唯讀」是靠對模型的提示約束而非獨立沙盒限制；如果你在 `/btw` 裡明確要求修改檔案仍有可能發生寫入，因此請堅持只用來問事實查詢。
- **相近功能怎麼選**：不用另外新開一個視窗重頭解釋背景（因為 `/btw` 會繼承當前對話視角），又比直接插話打斷主線安全得多。

</details>

---


#### `/agy-customizations [request]`
- **白話功用**：讓 AI 先翻閱 Antigravity 官方的客製化說明書，再幫你建立或檢查 Rules、Skills、Hooks 或 MCP 設定。
- **什麼時候用**：想設定「每次改完程式自動檢查格式（Hook）」，或寫了自己的 Skill 卻發現沒生效時。
- **入門自然語言 Prompt**：
  ```text
  /agy-customizations 我想幫這個專案設定一個規則或小工具，讓 AI 每次改完 Python 檔案後自動幫我檢查語法格式，請先告訴我該放哪裡、怎麼設定。
  ```
- **新手重點**：先載入官方規範再動手，才不會把路徑或設定檔欄位猜錯。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  /agy-customizations 請先檢查目前專案與全域目錄（~/.gemini/config/）的 Rules、Skills、hooks.json 與 mcp_config.json 載入優先序，我想新增一個 post-edit hook 自動執行 ruff check，請提供符合最新規範（含 Agent Plugins 1.1.0 可攜式 hooks.json 寫法）的設定方案並於確認後建立。
  ```
- **常見踩坑與避雷**：不要憑舊版記憶把設定寫進已棄用的 `.agents/workflows/`；透過 `/agy-customizations` 會讀取最新探索路徑與優先權規則。
- **相近功能怎麼選**：想把剛聊到的心得存起來用 `/learn`；要從頭設計複雜的 Hook、MCP 或跨層級 Rule 架構則用 `/agy-customizations`。

</details>


#### `/plugin`（別名 `/plugins`）
- **白話功用**：查看、開關或尋找外部擴充插件（例如串接 Google Docs、Google Sheets、Figma 或 Cloudflare）。
- **什麼時候用**：想知道目前裝了哪些插件，或想問有沒有工具可以直接連上雲端文件與設計稿。
- **入門自然語言 Prompt**：
  ```text
  /plugin 請幫我看看現在已經裝了哪些插件，另外如果我想讓 AI 直接讀取 Google Sheets 試算表，有推薦的官方插件嗎？
  ```
- **新手重點**：基於安全設計，AI 只會推薦官方卡片讓你自己點加入，不會擅自幫你安裝。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  /plugin 請列出目前本機已安裝且啟用中的 plugins，檢查是否有重複功能或衝突的 MCP 工具；若我想把專案內的自訂 Skills 與規則打包成團隊可分享的內部 plugin，請說明目錄結構與 manifest 寫法。
  ```
- **常見踩坑與避雷**：不要嘗試請 AI 用指令幫你繞過 Marketplace 卡片自己偷裝插件；官方規範由使用者自行從卡片啟用與登入授權。
- **相近功能怎麼選**：`/plugin` 偏向「整包功能的安裝與 Marketplace 查找」；單一專案內部規則或腳本通常放在 `.agents/` 下即可。

</details>

---


#### `/usage`（別名 `/quota`）
- **白話功用**：快速看目前模型額度還剩多少（正式支援於 JetBrains、Android Studio、Zed、Xcode；Antigravity IDE 與 VS Code 請直接看介面面板）。
- **什麼時候用**：使用 JetBrains 等編輯器準備開始大工程前，先看一下模型額度會不會做到一半不夠用。
- **入門自然語言 Prompt**：
  ```text
  /usage 請幫我查一下目前的模型使用額度還剩多少，如果高階模型快滿了，建議我這回合先換哪個比較省？
  ```
- **新手重點**：如果你用的是 Antigravity IDE 獨立版或 VS Code 擴充套件，輸入 `/usage` 可能不會出現指令，直接看介面狀態列即可。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  /usage 檢視目前帳號各等級模型的剩餘配額百分比與重置時間；若高階推理模型額度低於 20%，請評估目前任務複雜度是否可降階改用較輕量模型處理例行測試修復。
  ```
- **常見踩坑與避雷**：在 Antigravity IDE 獨立版與 VS Code 擴充套件中不提供這個斜線指令（介面已有專屬額度面板）；請勿誤以為功能壞掉。
- **相近功能怎麼選**：CLI 也有同名 `/usage` 與終端機子指令 `agy usage`，功能完全一致。

</details>

---

### 5.2 IDE 實測可用內建 Skills（8 項）

Skill 不必刻意背指令——只要用自然語言描述你想做的事，代理就會根據任務語意自動讀取對應的 `SKILL.md`；若想確保一定套用，也可以在句子中直接點名該 Skill。

#### 5.2.1 開發、GitHub 與系統設定

#### `permissioned-github`
- **白話功用**：安全地用 Git 和 GitHub（例如檢查修改差異、準備 Pull Request 草稿），遇到沒權限的地方會老實請你授權。
- **什麼時候用**：準備把改好的程式碼推上 GitHub 或請 AI 幫你寫 PR 說明時，不需特別喊名稱就會自動啟用。
- **入門自然語言 Prompt**：
  ```text
  [限位於 Git 專案且有 feature 分支時] 請幫我看看我這個分支跟主線 main 差了哪些修改，並幫我擬一份清楚的 Pull Request 標題和說明草稿給我確認。
  ```
- **新手重點**：在送出 PR 前多加一句「草稿先給我看」，就能先檢查內容再正式發布。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  請先確認 git status 與 git log main..HEAD 的實際提交差異，確認沒有敏感檔案或測試遺漏後，使用 gh pr create 幫我建立到 origin 的 Draft PR（標題與說明先讓我審閱，且絕對不可 force-push 或推送到上游 repo）。
  ```
- **常見踩坑與避雷**：在沙盒環境執行 `gh` 遇到認證或網路限制時，Skill 會規範代理誠實回報並申請權限，不會（也不應）嘗試繞過權限檢查。
- **相近功能怎麼選**：一般看本機檔案差異不需要它；只要涉及與 GitHub 遠端互動（PR、Issue、`gh` CLI）就會觸發此規範。

</details>

#### `agy-customizations`
- **白話功用**：當你想幫自己或團隊訂製「專屬 AI 技能（Skill）」或專案規則時，提供最標準的寫法與結構。
- **什麼時候用**：每次都要做同一套固定流程（像寫週報、審查文件），想教 AI 學會這套標準作業程序時。
- **入門自然語言 Prompt**：
  ```text
  我想幫團隊做一個「自動整理會議週報」的專屬 Skill，請先教我檔案要建在哪裡、內容結構怎麼寫，並幫我建一個範本。
  ```
- **新手重點**：用白話描述你想教會 AI 的流程，它就會幫你套進標準 Skill 結構。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  我想在 .agents/skills/weekly-report/ 建立一個可攜式的 Skill。請依循 Agent Skills 開放標準（name <= 64 字元、description <= 1024 字元並加上 negative triggers、主體控制在 500 行內並把長範本拆到 references/）幫我建構完整目錄。
  ```
- **常見踩坑與避雷**：預先載入／內嵌的 `SKILL.md` 主文（YAML frontmatter 之後）超過 **24,000 bytes（24 KB）** 會從尾端截斷；按需讀取檔案的單次上限為 **800 行或 46,080 bytes（45 KiB）**；開放標準建議主文控制在 **500 行**內。另 Customization（Skills／Subagents／Workflows／MCP）與 Rules 各自有獨立的 20,000-token 預算，`description` 過長會優先被精簡。
- **相近功能怎麼選**：跟斜線指令 `/agy-customizations` 是同一套知識來源；當你在自然語言裡討論建立 Skill/Rule 時會自動載入。

</details>

#### `plugin`
- **白話功用**：把你做好的一堆 Skills、Rules 和小工具打包成「一鍵開關」的套件，方便分享給同事或管理開關。
- **什麼時候用**：自己累積了兩三個好用的專案 Skill，想整包帶去別的專案或分享給團隊時。
- **入門自然語言 Prompt**：
  ```text
  [示意範本，請先確定專案下已有想打包的 Skill 或先請 AI 幫你建一個] 我想把目前專案的客製化設定打包成一個可隨時開關的 Antigravity Plugin 分享給同事，請先告訴我會需要哪些檔案與標準結構。
  ```
- **新手重點**：打包成 Plugin 的最大好處是可逆性高：一鍵停用就能全部關掉，不留殘骸。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  [示意範本，需先有 .agents/skills/ 與 rules/] 請檢查我專案下的 .agents/skills/ 與 .agents/rules/，幫我封裝成符合最新規範的 Plugin 目錄結構（包含 plugin.json、命名空間前綴檢查、README 與負面觸發確認），並說明如何在本機測試啟用與停用。
  ```
- **常見踩坑與避雷**：Plugin 內的名稱與指令會帶入命名空間；建立前要確認沒有與既有全域或內建 Skill 衝突，且不要把本機密碼寫進套件內。
- **相近功能怎麼選**：單一專案自己用直接放 `.agents/` 即可；需要跨專案複用、版本管理或整組開關時再打包成 Plugin。

</details>

#### `antigravity-guide`
- **白話功用**：內建的 Antigravity 官方使用百科，任何關於介面功能、設定檔在哪或怎麼操作都可以問它。
- **什麼時候用**：忘記某個快捷鍵、不清楚設定寫在專案還是個人目錄比較優先，或想看最新功能變化時。
- **入門自然語言 Prompt**：
  ```text
  請幫我查一下 Antigravity 官方說明裡，IDE 版、App 版跟 CLI 版分別支援哪些不同的功能，設定檔各自放在哪裡？
  ```
- **新手重點**：不用出去 Google 找過時部落格，直接在對話問就能查離線與官方即時文件。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  請查閱 Antigravity 官方文件（包含官方 sitemap .md 文件與 customization-discovery），說明專案層級 .agents/rules 與個人全域 ~/.gemini/config/rules 的載入優先順序、覆蓋規則以及最近 changelog 中的 IDE 相關更新。
  ```
- **常見踩坑與避雷**：App 與 CLI 更新很快，遇到極新的設定鍵值時記得提醒代理連網讀取官方對應 `.md` 文件（例如 `docs/cli/reference.md` 或 `docs/changelog.md`），不要只靠舊印象回答。
- **相近功能怎麼選**：官方表格將 `/antigravity-guide` 斜線指令列於 App 與 CLI；在 IDE 則可透過自然語言提問 Antigravity 使用方式自動觸發此 Skill。

</details>

---

#### 5.2.2 設定遷移與文件產出

#### `migrate-agent-settings`
- **白話功用**：把你在 Cursor、Claude Code、Codex 或 Gemini CLI 用習慣的規則、指令與工具設定，一次搬來 Antigravity。
- **什麼時候用**：以前在別的 AI 編輯器調教過一整套順手的工作流，不想從零重寫的時候。
- **入門自然語言 Prompt**：
  ```text
  我之前在 Cursor 和 Claude Code 有整理一套寫程式規範跟常用設定，想整個搬過來 Antigravity 用，請幫我掃描並匯入打包成一個可開關的 Plugin。
  ```
- **新手重點**：匯入後會變成單一獨立 Plugin，萬一不習慣隨時一鍵關閉即可。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  請掃描我電腦上的 Claude Code（~/.claude/、CLAUDE.md）與 Cursor（.cursor/rules）設定，把裡面的 MCP 伺服器、自訂指令與規範檔匯入成一個名為 my-migrated-setup 的 Antigravity Plugin（位於 ~/.gemini/config/plugins/my-migrated-setup/），匯入前先列清單讓我確認有哪些項目可對應轉寫。
  ```
- **常見踩坑與避雷**：這支 Skill 專門做「從其他代理工具遷移過來」；如果是要從零建立新 Plugin 或是從 Marketplace 裝現成插件，應該改用 `plugin` skill。
- **相近功能怎麼選**：搬家外部工具設定用 `migrate-agent-settings`；把 Antigravity 自己舊版的 `workflows/*.md` 升級成 Skill 則用 `migrate-workflows`。

</details>

#### `migrate-workflows`
- **白話功用**：幫忙檢查有沒有舊版的 workflow 設定檔，自動幫你轉換成新版標準 `SKILL.md`，並把原檔就地備份成 `.md.bak`。
- **什麼時候用**：打開以前建的專案時，發現裡面還留著舊版 `.agents/workflows/`（或 `~/.gemini/config/global_workflows/`）資料夾。
- **入門自然語言 Prompt**：
  ```text
  請幫我檢查目前專案與全域設定裡有沒有舊版的 workflows 設定檔，有的話幫我轉換成新版 Skills，並把原檔備份成 .md.bak。
  ```
- **新手重點**：原檔會就地加上 `.bak` 副檔名保留，不用擔心轉換後找不到原始內容。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **工程／研究實戰 Prompt**：
  ```text
  請掃描全域（~/.gemini/config/global_workflows/*.md、~/.gemini/config/workflows/*.md、workflows.json）與目前專案下（.agents/workflows/*.md、.agent/workflows/*.md、_agents/workflows/*.md、_agent/workflows/*.md）的舊 workflow，將每支轉換為獨立的 SKILL.md、原檔就地更名為 <name>.md.bak，並列出前後對照表。
  ```
- **常見踩坑與避雷**：舊檔是就地更名為 `.md.bak`（不會移去別的封存資料夾），執行前請先確認該目錄沒有未提交的重要異動；另外 `/migrate-workflows` 斜線指令是 App 2.12.0+ 專屬，在 IDE 請用自然語言描述觸發此 Skill。
- **相近功能怎麼選**：只針對 Antigravity 舊版 `workflows/*.md` 升級；若是動態 Python 多代理腳本（`run_workflow`）則是完全不同的 `/run-workflow` 指令。

</details>

#### `document_deliverables`
- **白話功用**：幫你直接做出 Word（`.docx`）、Excel（`.xlsx`）、簡報（`.pptx`）或 PDF，而且會自己檢查排版有沒有切到字。
- **什麼時候用**：要把會議筆記、開銷明細 CSV 或專案報告變成可以直接寄給主管／客戶的正式 Office 檔時。
- **① 先做這個操作**：點 **`+` → `Files`** 選擇 [`samples/monthly_expenses.csv`](./samples/monthly_expenses.csv)。
- **② 實際貼進對話框的 Prompt**：
  ```text
  請根據我附上的這份 monthly_expenses.csv，幫我做成一份乾淨好讀的「本月報表.xlsx」，要有「明細」與「各類別加總統計」兩個分頁（統計欄請用 Excel SUMIF 公式計算），產出後幫我檢查排版正不正常。
  ```
- **新手重點**：它會盡量用真正的試算表公式算加總，而不是寫死一個數字進去。

<details>
<summary>展開進階實戰、踩坑提醒與對比</summary>

- **① 先做這個操作**：點 **`+` → `Files`** 夾帶 `samples/monthly_expenses.csv`（若有公司公版 `.xlsx` 範本也請一併夾帶）。
- **② 工程／研究實戰 Prompt**：
  ```text
  請根據我附上的 monthly_expenses.csv（若有附上範本則就地編輯該範本），生成「月度費用驗收報告.xlsx」，所有統計欄位必須使用 Excel 公式（SUM / AVERAGE / SUMIF）而非寫死數值；同時轉出一份「月度費用驗收報告.pdf」並以工具視覺檢查每一頁渲染畫面確認無文字重疊或表格截斷。
  ```
- **常見踩坑與避雷**：單純的 Markdown、JSON、CSV 或互動式 HTML 網頁不需要這支 Skill；若希望依公司公版產出，務必把範本檔也一起夾帶並要求就地編輯。
- **相近功能怎麼選**：想做出正式列印或寄給客戶的 Office / PDF 用 `document_deliverables`；想在瀏覽器互動操作、搜尋與複製則做成純靜態 HTML（如本導覽站）。

</details>

---

#### 5.2.3 本機對話管理

#### `conversations`
- **白話功用**：幫你查看、整理、重新命名、釘選、封存或刪除本機累積的 Antigravity 對話紀錄。
- **什麼時候用**：對話越開越多找不到以前那串，想把練習用的舊對話批次整理封存起來時。
- **入門自然語言 Prompt**：
  ```text
  請幫我列出最近 10 個 Antigravity 對話的標題，並把標題寫著「測試」的舊對話找出來列清單給我看，等我確認後再幫我封存。

### 5.3 三種介面定位比較（App / CLI / IDE）

### 1.3 三種介面定位比較（App / CLI / IDE）

Antigravity 三個介面共用同一套本機個人設定根目錄（`~/.gemini/config/` 與專案 `.agents/`），但各自有最擅長的操作場景：

| 平台 | 定位與強項 | 專屬或最完整的功能 |
| :--- | :--- | :--- |
| **Antigravity IDE / 擴充套件** | 邊寫程式邊協作，專注專案開發與局部編輯（涵蓋獨立版 Antigravity IDE 與 VS Code、Visual Studio、Eclipse、JetBrains、Android Studio、Zed、Xcode 擴充套件） | Antigravity Tab 補全、`Ctrl+I` / `Cmd+I` 行內指令、Code Lenses、錯誤一鍵修復，以及 11 + 1 個官方列記斜線指令與實測可用內建 Skills（第三方擴充套件多代理可改走終端機 `agy` 或連接 `agy acp`） |
| **Antigravity App (2.0)** | 桌面多任務指揮中心，管理多個並行對話與工具面板 | `/automation` 背景自動化分頁、`/generative_ui` 互動 HTML 卡片、`/mcp-app-development`，以及官方正式列記的 `/swarm` 側邊監控看板與 `/run-workflow` |

### 附錄 A：自然語言 Prompt 速查表（依分類排列，一鍵複製）

為方便在 GitHub 直接複製貼上而不必橫向捲動表格，以下將全手冊入門 Prompt 依使用分類整理成獨立程式碼區塊：

#### 安裝與設定
- **檢查本機開發環境工具（Python、Node.js、git、gh、uv）**：
```text
請幫我檢查這台電腦目前已經安裝的基礎開發與 AI 工作流工具（例如 Python、Node.js、git、gh（GitHub CLI）、uv 等），列出各自的版本號與安裝路徑；如果發現缺少或版本過舊，請先整理成清楚的檢查報告給我看，並詢問我是否要安裝，先不要直接改動系統設定。
```
- **在新資料夾協助補齊基礎工具並設定環境**：
```text
請依照剛才的環境檢查結果，協助我補齊缺少的必要基礎工具（例如 gh GitHub CLI，Windows 用 winget、macOS 用 brew），並在目前開啟的新工作區資料夾裡設定練習所需的執行環境。請只安裝真正必要的元件、在執行前用白話說明每一步指令的用途；只要遇到需要系統管理員權限、覆寫現有設定或不確定的選擇，都請先停下來問我確認再執行。
```
- **用 `gh`（GitHub CLI）一次登入 GitHub（免 PAT，瀏覽器裝置碼驗證＋git 身分設定）**：
```text
請幫我完成一次性的 GitHub CLI（gh）登入與 git 身分設定（不要使用 Personal Access Token / PAT）：

1. 先確認 gh 與 git 都已安裝；若尚未安裝 gh，先告訴我安裝指令並等我確認。
2. 在背景執行 `gh auth login --hostname github.com --git-protocol https --web`，把一次性裝置驗證碼與驗證網址顯示給我，等我在瀏覽器完成登入後再繼續。
3. 我完成登入後，執行 `gh auth status` 確認登入成功，並執行 `gh auth setup-git` 讓後續 `git push` 直接共用 gh 憑證。
4. 用 `gh api user` 查詢我的真實 GitHub ID 與帳號名稱，將本機 git 的 `user.name` 與 `user.email` 設為真實的 `<id>+<login>@users.noreply.github.com`（不可自行猜測），最後回報設定結果。
```

#### 10 分鐘第一個作品與實戰心法
- **作品 ①：單一 HTML 記憶翻牌小遊戲（`memory-game.html`，免 Vite / npm）**：
```text
請在這個空白資料夾幫我做一個「記憶翻牌」小遊戲，存成單一檔案 memory-game.html。

要求：
1. 把 HTML、CSS、JavaScript 寫在同一支檔案裡，不要使用 Vite、React、npm 或任何外部 CDN，讓我從檔案總管雙擊就能直接在瀏覽器打開玩。
2. 總共 16 張牌隨機排列，翻到相同的兩張就消除，上方顯示目前步數與計時。
3. 全部配對消除後顯示「恭喜完成」提示與「重新開始」按鈕。
4. 整個遊戲介面使用繁體中文，手機與電腦版面都能正常點擊。
```
- **選做：把單一 HTML `memory-game.html` 發布到 GitHub Pages（免 Vite、免建置）**：
```text
請幫我把這個資料夾裡的 memory-game.html 發布成公開的 GitHub Pages 網站，讓我能用網址分享給朋友玩：

1. 先執行 `gh auth status` 確認已登入；若尚未登入請先停下來提醒我完成登入。
2. 把 memory-game.html 複製（或另存）一份為根目錄的 index.html（GitHub Pages 預設首頁，不需要引入 Vite 或任何建置步驟）。
3. 初始化 git、建立第一次 commit，並用 `gh repo create my-memory-game --public --source . --push` 建立公開儲存庫並推送（免費 GitHub 帳號開 Pages 必須選公開儲存庫，執行前先讓我確認 Repo 名稱）。
4. 透過 `gh api` 幫我啟用 main 分支根目錄的 GitHub Pages，完成後給我正式網址（https://<帳號>.github.io/my-memory-game/），並提醒等待約 1–2 分鐘生效。
```
- **四步提問心法：CSV 報價單例外規則核對**（先用 `+ → Files` 選 `2026_Q4_price_list.csv` 與 `client_request_draft.md`）：
```text
請先看完我附上的 2026_Q4_price_list.csv、client_request_draft.md 與 @samples/pricing_rules.md。

規則約定（動手前必守）：
1. 凡在價目表找不到的品項，一律標註為「待確認（未列於價目表）」，不可自行猜測單價。
2. 數量低於最低訂購量（MOQ）或日期少於 14 天急件時，必須明列風險。

請先拿第一筆品項「SKU-101」做範例列出核對結果與表格欄位給我看；等我確認格式沒問題後，再幫我處理其餘全部品項。
```

#### 基礎熱身（單步練習）
- **第 1 分鐘 `+` 夾檔**（先點 `+ → Files` 選 `samples/meeting_notes.md`）：
```text
請幫我把附上的會議紀錄整理成待辦事項清單。如果某項待辦沒寫到負責人或截止日，請直接標註「未註明」，不要自己猜測。
```
- **第 2 分鐘 `/plan`**（工作區打開資料夾或附上 `samples/meeting_notes.md`）：
```text
/plan 我想把目前附上的 samples/meeting_notes.md 整理得更清楚好讀，請先檢查內容結構，提出改寫計畫與預計改動的區塊給我審閱，先不要直接修改檔案。
```
- **第 3 分鐘 `Ctrl+I`**（框選練習函式後按 `Ctrl+I` / `Cmd+I`）：
```text
把這段函式加上清楚好懂的繁體中文註解與參數型別標註，但不要改變原本的回傳結果。
```

#### 三大常用符號
- **`+` 加掛檔案**（先點 `+ → Files` 選 `2026_Q4_price_list.csv` 與 `client_request_draft.md`）：
```text
請比對我附上的這兩份檔案（2026_Q4_price_list.csv 與 client_request_draft.md），逐筆檢查客戶要的品項、數量與標準單價，列出有誤用舊價、未達最低訂購量或找不到品項的衝突；沒寫到的價格先標註「待確認」，不要自己猜。
```
- **`@` 句中點名**（開啟本資料夾後用 `@` 選單挑選）：
```text
請依照 @samples/pricing_rules.md 的折扣與 MOQ 規則，先幫我檢查 @samples/client_request_draft.md 裡有哪些不符合公司規定的地方，條列出來先不要改原檔。
```
- **`/` 切換模式**：
```text
/plan 我想幫這份導覽網頁加上一個「回到頂部」的浮動按鈕，請先告訴我會改到哪幾個檔案、怎麼設計樣式，我確認後你再動手。
```
- **情境一：跨檔核對報價**（先點 `+ → Files` 選價目表與需求草稿）：
```text
/plan 請根據我附上的最新價目表與客戶需求草稿，並套用 @samples/pricing_rules.md 的折扣與 MOQ 規範。幫我逐筆核對單價、最低訂購量與急件風險，先整理出一份風險檢查清單給我確認（未列於價目表的品項標記「待確認」），確認沒問題後再生成正式報價摘要。
```
- **情境二：接續舊對話改寫網頁**（請替換 `@` 對象）：
```text
/grill-me [示意範本，請替換 @ 對象] 延續 @conversation:昨天討論的導覽功能，我想幫網站加上「學習進度打勾」功能。請參考 @app.js 目前的互動寫法，在動工前先用問答幫我確認儲存方式與 UI 呈現。
```
- **情境三：週會與開銷轉報表**（先點 `+ → Files` 選 `monthly_expenses.csv` 與 `meeting_notes.md`）：
```text
/goal 請根據我附上的月度開銷明細與週會紀錄，嚴格遵守 @samples/report_style_rules.md 的格式與缺漏標記原則，幫我彙整並產出一份「月度營運摘要.docx」，產出後請視覺檢查表格欄位沒有文字截斷。
```

#### 斜線指令（IDE 官方支援 11 + 1）
- **`/plan`**：
```text
/plan 我想幫這份導覽網頁加上「字體大小切換（標準／放大）」並記住使用者選擇，請先檢查目前的 CSS 與 JS 寫法，提出修改計畫給我審閱，先不要改檔案。
```
- **`/grill-me`**（先點 `+ → Files` 選 `samples/monthly_expenses.csv`）：
```text
/grill-me 我想把附上的這份 monthly_expenses.csv 整理成一個方便同事查詢的網頁或彙整表，但我還沒想好呈現方式和篩選欄位，請一次問我一個問題幫我釐清需求。
```
- **`/goal`**：
```text
/goal 請幫我檢查目前資料夾裡所有 Markdown 檔案的相對連結與檔名拼寫，把所有失效或路徑寫錯的連結找出來並修好，最後列出一份檢查結果清單確認全部連結都正常。
```
- **`/boost`**（先用 `@` 指定出錯的程式檔）：
```text
/boost [請先用 @ 指定出錯的程式檔] 我這支程式在資料量小都正常，但匯入超過一千筆資料時偶爾會算錯總額或卡住，請幫我深入找出可能出錯的原因並提出修正。
```
- **`/teamwork`**：
```text
/teamwork 請幫我把這份專案的使用手冊整理成結構清楚的文件網站，同時補上常見問題集與可執行的範例腳本，最後幫我檢查所有連結與排版都正常。
```
- **`/browser`**（先開本機 server + Chrome v144+ 遠端除錯 + `npx`）：
```text
/browser 請幫我打開 http://127.0.0.1:8080/ ，點看看「深色模式切換」跟「搜尋框」，確認畫面都能正常切換、沒有破版或錯誤訊息。
```
- **`/schedule`**：
```text
/schedule "in 10 minutes" 請幫我確認剛才背景跑的測試腳本是不是已經結束了，如果完成了就摘要結果給我；還在跑就告訴我目前的進度。
```
- **`/btw`**：
```text
/btw 順便問一下，我們這個資料夾裡負責控制深淺色配色的 CSS 檔案是哪一支？
```
- **`/learn`**：
```text
/learn 請把我剛才提醒你的「這份專案的教學文件都要同時維持 Markdown 版與網頁版內容一致」記下來，整理成一條專案規則讓我確認後存檔。
```
- **`/agy-customizations`**：
```text
/agy-customizations 我想幫這個專案設定一個規則或小工具，讓 AI 每次改完 Python 檔案後自動幫我檢查語法格式，請先告訴我該放哪裡、怎麼設定。
```
- **`/plugin`**：
```text
/plugin 請幫我看看現在已經裝了哪些插件，另外如果我想讓 AI 直接讀取 Google Sheets 試算表，有推薦的官方插件嗎？
```
- **`/usage`**（限 JetBrains / Android Studio / Zed / Xcode）：
```text
/usage 請幫我查一下目前的模型使用額度還剩多少，如果高階模型快滿了，建議我這回合先換哪個比較省？
```

#### IDE 實測可用內建 Skills（2026-12-09 觀察）
- **`permissioned-github`**（限位於 Git 專案且有 feature 分支）：
```text
[限位於 Git 專案且有 feature 分支時] 請幫我看看我這個分支跟主線 main 差了哪些修改，並幫我擬一份清楚的 Pull Request 標題和說明草稿給我確認。
```
- **`agy-customizations`**：
```text
我想幫團隊做一個「自動整理會議週報」的專屬 Skill，請先教我檔案要建在哪裡、內容結構怎麼寫，並幫我建一個範本。
```
- **`plugin`**：
```text
[示意範本，請先確定專案下已有想打包的 Skill 或先請 AI 幫你建一個] 我想把目前專案的客製化設定打包成一個可隨時開關的 Antigravity Plugin 分享給同事，請先告訴我會需要哪些檔案與標準結構。
```
- **`antigravity-guide`**：
```text
請幫我查一下 Antigravity 官方說明裡，IDE 版、App 版跟 CLI 版分別支援哪些不同的功能，設定檔各自放在哪裡？
```
- **`migrate-agent-settings`**：
```text
我之前在 Cursor 和 Claude Code 有整理一套寫程式規範跟常用設定，想整個搬過來 Antigravity 用，請幫我掃描並匯入打包成一個可開關的 Plugin。
```
- **`migrate-workflows`**：
```text
請幫我檢查目前專案與全域設定裡有沒有舊版的 workflows 設定檔，有的話幫我轉換成新版 Skills，並把原檔備份成 .md.bak。
```
- **`document_deliverables`**（先點 `+ → Files` 選 `samples/monthly_expenses.csv`）：
```text
請根據我附上的這份 monthly_expenses.csv，幫我做成一份乾淨好讀的「本月報表.xlsx」，要有「明細」與「各類別加總統計」兩個分頁（統計欄請用 Excel SUMIF 公式計算），產出後幫我檢查排版正不正常。
```
- **`conversations`**：
```text
請幫我列出最近 10 個 Antigravity 對話的標題，並把標題寫著「測試」的舊對話找出來列清單給我看，等我確認後再幫我封存。
```

#### 多代理進階指令與三階段接力（官方列 App / CLI · 獨立版 IDE 2026-12-09 實測可用）
- **`/swarm`**（基礎多區塊檢查與驗收）：
```text
/swarm 我想同時幫這三個互相獨立的網頁區塊（頁首導覽、搜尋視窗、速查表過濾）加上檢查並補上說明文字，請各派一位小幫手負責一塊，再派一位檢查員統一驗收，完成後再一起回報給我。
```
- **`/swarm` Demo ①**：從零打造 Sky Glider（4 角色不踩檔分工）：
```text
/swarm 請在目前資料夾從零打造一個零套件依賴（無 npm install、無外部 CDN、使用原生瀏覽器 ES Modules）的 HTML5 Canvas「天際滑翔（Sky Glider）」小遊戲。請由 @coordinator 只拆工作與驗收（不自己寫程式），分派 @world（只改 src/terrain_math.js、src/world.js）、@physics（只改 src/player.js）、@gameplay（只改 src/gameplay.js、src/main.js、index.html）與 @verifier（只改 tests/world_math.test.mjs 並執行 node --test tests/world_math.test.mjs 驗證通過）。
```
- **`/swarm` Demo ②**：基於 `samples/swarm-sky-glider/` 擴充新功能：
```text
/swarm 請基於 @samples/swarm-sky-glider/ 目前的架構擴充 3 項功能並維持 4 角色檔案邊界：@world 新增第 4 種「極光」天空主題與上升氣流區域；@physics 加入風切與上升氣流升力物理；@gameplay 新增計時與 localStorage 最佳通關排行榜；@verifier 擴充 tests/world_math.test.mjs 並執行 node --test tests/world_math.test.mjs 全數通過後回報。
```
- **`/browser` Demo 實機驗收**：
```text
/browser 請打開 http://127.0.0.1:8080/samples/swarm-sky-glider/ ，確認 Canvas 正常繪製且 HUD 顯示 0/8 水晶，按 T 鍵切換天空主題、按 R 鍵重開、檢查 375px 手機版無橫向破版且全程零 console error。
```
- **`/run-workflow`**：
```text
/run-workflow 請幫我寫一個工作流腳本，平行檢查目前資料夾裡每一個文件檔案的標題、連結與錯字，最後彙總成一張檢查報告給我看。
```
- **三階段接力第 1 回合**（`/plan /grill-me` 規劃切模組）：
```text
/plan /grill-me 我想做出一個 [你的目標，例如：互動式任務看板網頁]，請先一次一題訪談我確認核心功能、檔案模組切分與驗收標準，對齊後再產出實作計畫書給我審閱。
```
- **三階段接力第 2 回合**（`/swarm` 平行開發＋驗收）：
```text
/swarm 請依照剛剛確認好的計畫分工實作：每個獨立模組各派一位具名 worker 負責（嚴禁改動其他模組檔案），再派一位 @verifier 唯讀審查差異並執行測試驗證全部通過後才回報。
```
- **三階段接力第 3 回合**（`/boost` 局部深度精修）：
```text
/boost 剛剛做出來的 [某個模組／特定功能] 還有瑕疵（例如：[具體描述問題或邊界條件]），請幫我深入排查根本原因，反覆挑戰修正並驗證至全部通過。
```

#### IDE 編輯器操作
- **`Antigravity Tab`**（打在 `.py` 編輯器裡，勿貼聊天室）：
```text
# 寫一個小函式：把使用者的英文名字去掉前後空白，並把每個單字第一個字改成大寫
```
- **`Ctrl+I` / `Cmd+I`**（框選函式後按 `Ctrl+I`）：
```text
幫這段程式碼加上清楚好懂的繁體中文註解，並把變數名稱改得更有意義。
```
- **Diagnostic Auto-Fix**：
```text
請幫我修好這處紅色錯誤，但請從原本的變數或型別定義修正，不要只用註解或 ignore 遮掉警告。
```

---

### 附錄 B：「VitePress 風格的三欄式文件導覽網站」通用 Prompt 範本

如果你想把任何文件、研究筆記或工作坊教材也做成跟本網頁導覽（以及 [AI 研究工作坊](https://gemini960114.github.io/ai-workshop-research/)）一樣的介面，在跟 AI 溝通時只要點出 **「VitePress 風格的三欄式文件導覽網站」**，AI 就能精準理解結構。

#### 1. 一句話精簡版（趕時間直接用）
```text
請幫我把 @[你的檔案] 做成「VitePress 風格的三欄式文件導覽網站」，用純靜態 HTML/CSS/JS（免建置、雙擊即可離線開啟），並加上 Ctrl+K 搜尋、深淺色切換與範例一鍵複製。
```

#### 2. 通用標準完整版（推薦收藏）
```text
請根據我提供的資料（@[你的檔案]），幫我製作一個「VitePress 風格的三欄式文件導覽網站」，主題為「[你的網站標題]」，目標讀者是「[例如：初學者／團隊成員]」。

版面與互動需求：
1. 頂部固定導覽列：顯示標題、站內即時搜尋（支援 Ctrl+K / Cmd+K）、深淺色模式切換（記住偏好），以及「新手精簡 / 進階全開」閱讀模式切換。
2. 左側分群組章節側邊欄：清楚呈現各章節結構與目前頁面，手機版自動收合為抽屜選單。
3. 中央閱讀主欄：首頁附簡介與情境速查表；內文採舒適行寬，搭配重點提示框、可折疊進階區塊（<details>）與附帶「一鍵複製」按鈕的範例區；文末提供「上一章 / 下一章」。
4. 右側頁內目錄（On this page）：隨捲動高亮目前小節，窄螢幕自動隱藏。
5. 獨立「附錄：速查表」頁面：彙整全站常用範例，支援分類篩選與關鍵字過濾。

技術要求：
- 使用純靜態 HTML + CSS + JS（不需 npm build，不用 fetch 讀本地 JSON），確保在瀏覽器直接以 file:// 離線雙擊就能完整運作。
- 介面為繁體中文，支援桌面與 375px 手機排版，完成後請驗證沒有任何 console error 或破版。
```

> **兩個隨時可替換的開關**：
> - 若未來要推送到 **GitHub Pages** 長期維護，把「使用純靜態 HTML + CSS + JS（不需 npm build）」換成 `使用 VitePress 建置，方便部署到 GitHub Pages`。
> - 特別強調「不用 `fetch` 讀本地 JSON」，是為了避免直接雙擊 `index.html` 時被瀏覽器 `file://` CORS 政策阻擋導致畫面空白。

---

### 5.4 延伸實作工作坊（AI Research Workshop & 課程實作單元導覽）

本精簡手冊專注「Antigravity IDE 內建功能、零外部依賴即可上手」。已熟練基礎操作後，可依需求前往工作坊與課程單元挑戰進階專案：

| 工作坊單元 | 主題 | 重點內容與和本手冊的分工 | 前往連結 |
| :--- | :--- | :--- | :--- |
| **單元 01（Step 6 Vite 版）** | 記憶翻牌 Vite 專案架構 | 從本手冊的單一 HTML 進階到 `Vite` + `localhost` 開發伺服器 | [單元 01 Step 6](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/01_antigravity.html#step-6%E9%81%8A%E6%88%B2%E7%AF%84%E4%BE%8B%E8%A8%98%E6%86%B6%E7%BF%BB%E7%89%8C) |
| **單元 02** | 前端設計（`frontend-design` Skill） | 示範 `npx skills add` 安裝外部 Anthropic 開源 Skill，並用記憶翻牌對比前後質感 | [單元 02 前端設計](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/02_frontend_design.html) |
| **單元 03** | Office 文件處理（4 外部 Skills） | 搭配 LibreOffice (`soffice`) 串聯 Excel／簡報／Word／PDF（日常單檔用本手冊內建 `document_deliverables` 即可） | [單元 03 Office 文件](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/03_office_skills.html) |
| **單元 04** | 核銷憑證登錄 Excel（`voucher-to-excel`） | 掃描無文字層 PDF OCR、儲存格黃／藍底標示、存成 Skill 與雙 AI 互審 | [單元 04 核銷憑證](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/04_voucher_ocr.html) |
| **課程單元 03** | Hello GitHub（`gh` 登入與版本推送） | 從零演練 `gh` 免 PAT 裝置碼登入、`uv init --bare`、建私有 Repo 與兩次推送 | [03 Hello GitHub](https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html) |
| **課程單元 04** | 網頁遊戲實戰（Vite 翻牌與 Pages） | 演練 Node.js 22 升級、Vite + React 翻牌、`ffmpeg`/`edge-tts` 音效與 GitHub Pages | [04 網頁遊戲實戰](https://gemini960114.github.io/ai-agent-course-kit/guide/04_web_game.html) |

### 5.5 延伸閱讀、參考來源與授權條款

- **本教學 GitHub Repository（原始碼與練習檔）**：[https://github.com/gemini960114/antigravity-ide-guide](https://github.com/gemini960114/antigravity-ide-guide)
- **新手安裝與環境設定參考**：[AI 研究工作坊 — 01 Antigravity 安裝與設定](https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/01_antigravity.html)
- **GitHub CLI 與 GitHub Pages 課程單元參考**：[AI Agent Course Kit — 03 Hello GitHub](https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html)｜[04 網頁遊戲實戰](https://gemini960114.github.io/ai-agent-course-kit/guide/04_web_game.html)
- **Antigravity Settings 官方文件**：[https://antigravity.google/docs/settings](https://antigravity.google/docs/settings)
- **Antigravity Permissions 官方文件**：[https://antigravity.google/docs/permissions](https://antigravity.google/docs/permissions)
- **YouTube 實戰影片（三大符號）**：[別再手動翻舊紀錄了！Google Antigravity ＋、@、/ 三大符號一次打通](https://youtu.be/zxs8r2C8QpI)
- **YouTube 實戰影片（額度雙開與全功能教學）**：[Gemini App 跟 Antigravity 額度分開算？雙開協作＋全功能教學](https://www.youtube.com/watch?v=c2TS9O43mx4)
- **導覽網頁靈感**：[AI 研究工作坊（AI Research Workshop）](https://gemini960114.github.io/ai-workshop-research/)
- **Google Antigravity 官方文件**：[https://antigravity.google/docs/](https://antigravity.google/docs/)
- **Slash Commands 總覽**：[https://antigravity.google/docs/slash-commands](https://antigravity.google/docs/slash-commands)
- **Swarm 多代理協作**：[https://antigravity.google/docs/swarm](https://antigravity.google/docs/swarm)
- **Dynamic Workflows 動態工作流**：[https://antigravity.google/docs/dynamic-workflows](https://antigravity.google/docs/dynamic-workflows)
- **Agent Skills 規範**：[https://antigravity.google/docs/skills](https://antigravity.google/docs/skills)

- **授權條款**：本專案文件採 **CC BY 4.0**、程式碼與範例採 **MIT License**（詳見 [LICENSE](./LICENSE)）。
