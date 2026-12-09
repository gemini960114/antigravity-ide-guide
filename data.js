window.AGY_GUIDE_DATA = {
  meta: {
    disclaimer: "非官方繁體中文教學・最後對照官方文件驗證：2026-12-09（實測環境：獨立版 Antigravity IDE；功能與版本條件可能隨官方更新調整）"
  },
  chapters: [
    {
      group: "上手主線",
      id: "start",
      title: "起步與安裝設定",
      lead: "專為 Antigravity IDE（及官方支援編輯器擴充套件）設計的精簡實戰手冊：先在這裡完成安裝、安全權限、版面調整與名詞排錯認識。"
    },
    {
      group: "上手主線",
      id: "first-project",
      title: "10 分鐘第一個作品與實戰心法",
      lead: "不用 Vite 或 npm！先用單一 HTML 檔做出雙擊就能玩的「記憶翻牌」，再拿現成 CSV 報價單演練四步提問心法與例外標示規則。"
    },
    {
      group: "核心實戰",
      id: "daily-core",
      title: "日常核心：三大符號、編輯器與 5 大常用指令",
      lead: "聚焦 80% 日常情境：學會 + / @ / / 三大常用符號、IDE 編輯器 3 大行內操作，以及最實用的 5 個核心斜線指令。"
    },
    {
      group: "進階協作",
      id: "multi-agent",
      title: "多代理進階（/boost、/swarm 與實戰 Demo）",
      lead: "一次看懂子代理、/boost、/swarm、/teamwork 與 /run-workflow 怎麼選，搭配 Sky Glider 多模組 Demo 與三階段接力流程。"
    },
    {
      group: "參考與附錄",
      id: "reference",
      title: "完整參考字典、Prompt 速查表與延伸工作坊",
      lead: "收錄其餘 6 + 1 項斜線指令、IDE 實測可用 8 項內建 Skills、三種介面比較、全站 Prompt 速查表，以及實作工作坊延伸導覽。"
    }
  ],

  decisionMap: [
    {
      tier: "beginner",
      goal: "從零剛開始：還沒裝好 Antigravity IDE，或想搞懂版面與權限設定",
      recommendation: "起步與安裝設定",
      why: "避開誤載 App / CLI、學會 Secondary Side Bar 右側配置、Request Review 安全權限與 IDE vs App 差異",
      chapterId: "start",
      itemId: "sec-setup-install"
    },
    {
      tier: "beginner",
      goal: "想在 10 分鐘內做出第一個可玩的小遊戲成品（免裝 Vite / npm）",
      recommendation: "單一 HTML 記憶翻牌",
      why: "只靠單一 memory-game.html 雙擊即開玩，先建立對結果的掌握感",
      chapterId: "first-project",
      itemId: "sec-memory-game"
    },
    {
      tier: "beginner",
      goal: "想法還很模糊，想讓 AI 一次一題問清楚規格",
      recommendation: "/plan /grill-me",
      why: "AI 先逐題訪談對齊細節（附建議選項），再產出完整計畫",
      chapterId: "daily-core",
      itemId: "grill-me"
    },
    {
      tier: "beginner",
      goal: "要同時核對多份檔案，或接續昨天討論繼續做",
      recommendation: "+ / @ / / 三大符號",
      why: "+ 鎖定最新檔案、@ 引用舊對話或程式碼、/ 指定工作模式",
      chapterId: "daily-core",
      itemId: "sym-plus"
    },
    {
      tier: "beginner",
      goal: "不知從哪下手核對 CSV 與客戶草稿，想先學會不亂猜的提問順序",
      recommendation: "四步提問心法（CSV 報價）",
      why: "先看懂欄位→約定「待確認」例外標示→試跑 1 筆→批量核對與 /learn 存規則",
      chapterId: "first-project",
      itemId: "sec-four-steps"
    },
    {
      tier: "advanced",
      goal: "怕 AI 一上來就亂改檔案，想先看方案",
      recommendation: "/plan",
      why: "先唯讀檢查程式庫並列出修改清單，等你點頭才動手",
      chapterId: "daily-core",
      itemId: "plan"
    },
    {
      tier: "advanced",
      goal: "目標與驗收標準很明確，想讓 AI 一口氣做到完",
      recommendation: "/goal",
      why: "不中途反覆停下來問你，直到自行驗證全部條件通過為止",
      chapterId: "daily-core",
      itemId: "goal"
    },
    {
      tier: "advanced",
      goal: "改完前端頁面，想讓 AI 實地開瀏覽器截圖驗收",
      recommendation: "/browser",
      why: "派瀏覽器子代理真正點按鈕、測排版、抓 console error（需本機 Chrome v144+ 與 npx）",
      chapterId: "daily-core",
      itemId: "browser"
    },
    {
      tier: "advanced",
      goal: "重複提醒過的專案規範，想讓 AI 以後永久記住",
      recommendation: "/learn",
      why: "把剛才教過的慣例整理成提案，核准後存為 Rule 或 Skill",
      chapterId: "daily-core",
      itemId: "learn"
    },
    {
      tier: "advanced",
      goal: "只想快速重構眼前框選起來的這一個函式",
      recommendation: "Inline Command (Ctrl+I / ⌘+I)",
      why: "原地就地改寫選取區或游標位置，不必跑到側邊聊天室繞一圈",
      chapterId: "daily-core",
      itemId: "ide-inline"
    },
    {
      tier: "advanced",
      goal: "主線任務跑一半，想順手問一個參數或檔案位置",
      recommendation: "/btw",
      why: "開旁支分支快速回答，不會打斷主線也不寫入主對話紀錄",
      chapterId: "reference",
      itemId: "btw"
    },
    {
      tier: "advanced",
      goal: "想把 CSV、筆記或報告直接做成正式 Excel / Word / 簡報",
      recommendation: "document_deliverables",
      why: "自動產出 Office 或 PDF 檔案，試算表會用公式並檢查排版截斷",
      chapterId: "reference",
      itemId: "skill-docs"
    },
    {
      tier: "advanced",
      goal: "等長時任務跑完，想設定倒數或固定時間自動檢查回報",
      recommendation: "/schedule",
      why: "支援 \"in 10 minutes\" 倒數或 cron 排程，時間到自動喚醒這段對話",
      chapterId: "reference",
      itemId: "schedule"
    },
    {
      tier: "advanced",
      goal: "不知道該派子代理、/boost、/swarm、/teamwork 還是 /run-workflow",
      recommendation: "多代理 5 選 1 指南",
      why: "依任務範圍、時間尺度與是否固定腳本流程，一張圖卡直接選出最省額度的協作模式",
      chapterId: "multi-agent",
      itemId: "sec-multi-agent"
    },
    {
      tier: "advanced",
      goal: "想把任何筆記或手冊一鍵變成「VitePress 三欄式文件導覽網站」",
      recommendation: "萬用網頁導覽 Prompt 範本",
      why: "直接套用純靜態離線 VitePress 結構範本，雙擊就能打開預覽",
      chapterId: "reference",
      itemId: "vp-standard"
    }
  ],

  dualTrackRoadmap: {
    heading: "前後接力雙軌實戰路線（新手成品 → 多代理開發）",
    description: "本手冊將練習範例分為兩段接力：先在空白資料夾做出單一 HTML 記憶翻牌並用 CSV 報價練好四步心法，再挑戰 4 角色 /swarm 平行開發小遊戲。",
    tracks: [
      {
        id: "track-a",
        badge: "前半段 · 新手必練",
        badgeClass: "badge-support",
        title: "HTML 記憶翻牌＋CSV 報價單四步心法",
        subtitle: "第 2 頁：10 分鐘第一個作品與實戰心法",
        description: "零依賴完成單一 HTML 小遊戲，再用現成 6 份 CSV／Markdown 練習檔演練四步提問與「待確認」例外標示規則。",
        highlights: [
          "memory-game.html（單一檔案雙擊即玩）",
          "2026_Q4_price_list.csv + client_request_draft.md（四步核對與「待確認」）",
          "monthly_expenses.csv（一鍵產出含 SUMIF 公式 Excel）"
        ],
        jumpChapter: "first-project",
        jumpItem: "sec-memory-game",
        jumpLabel: "前往 10 分鐘第一個作品"
      },
      {
        id: "track-b",
        badge: "後半段 · 進階壓軸",
        badgeClass: "badge-skill",
        title: "/swarm 天際滑翔多模組 Demo",
        subtitle: "第 4 頁：多代理進階",
        description: "實際體驗 @coordinator 拆解任務，派 @world、@physics、@gameplay、@verifier 四個代理平行開發零依賴 HTML5 Canvas 小遊戲並跑 node --test 驗收。",
        highlights: [
          "4 個獨立 ES 模組明確切分檔案所有權，不互相踩檔",
          "內建 node --test 單元測試與 3 種天空主題（晨曦／正午／黃昏）",
          "支援直接線上試玩，也能用擴充版 Prompt 接手加新功能"
        ],
        jumpChapter: "multi-agent",
        jumpItem: "sec-swarm-demo",
        jumpLabel: "前往 /swarm 實戰 Demo"
      }
    ]
  },

  dayZeroGuide: [
    {
      title: "1. 用 File → Open Folder 開啟整個資料夾（而非只丟進 Downloads）",
      detail: "若要同時練習 @samples/... 句中點名與 /swarm，請先到 GitHub 倉庫點 Code → Download ZIP（解壓縮取得 antigravity-ide-guide/），再於 IDE 點選 File → Open Folder 開啟整個資料夾；若只從網頁單獨下載檔案到 Downloads/，請用輸入框左下角「+ → Files」挑選檔案（@ 僅搜尋目前開啟的工作區）。"
    },
    {
      title: "2. 學會審閱修改（Accept / Reject）與終端機授權確認",
      detail: "當代理修改檔案時，編輯器會顯示紅綠差異並提供 Accept / Reject；若代理要執行終端指令或工具，畫面上會出現確認按鈕（可回溯 Checkpoint，不用擔心改壞無法復原）。"
    },
    {
      title: "3. 切換新任務時另開新對話＋用 @Conversation 接續",
      detail: "一個對話聊太長容易塞滿上下文。換新任務時直接開新對話，需要用到昨天的結論時再打 @conversation: 接進來最乾淨。"
    },
    {
      title: "4. 兩條學習分流建議",
      detail: "非程式／辦公使用者可專注「起步與安裝設定」「10 分鐘第一個作品與實戰心法」「日常核心（+ @ /、5 大常用指令）」搭配完整參考字典裡的 document_deliverables；開發者則可切換「進階全開」，延伸練習編輯器操作、「多代理進階」與全部 11 + 1 斜線指令。"
    }
  ],

  quickstartSteps: [
    {
      id: "qs-step-1",
      stepLabel: "第 1 分鐘",
      title: "不讓 AI 瞎猜：用 + 夾帶真實檔案再發問",
      summary: "打開聊天室別急著乾打字。先點輸入框旁的 + → Files 夾帶真實檔案，再送出自然語言請求，AI 就只會看這份原檔回答。",
      prep: {
        action: "先點輸入框左下角「+」→「Files」，選擇我們準備好的練習檔 samples/meeting_notes.md（確認輸入框上方出現該檔案標籤）。",
        files: [
          { label: "下載 meeting_notes.md", path: "samples/meeting_notes.md" }
        ]
      },
      prompt: "請幫我把附上的會議紀錄整理成待辦事項清單。如果某項待辦沒寫到負責人或截止日，請直接標註「未註明」，不要自己猜測。",
      expected: "AI 會只依據夾帶檔案列出 4 項待辦，並正確抓出「確認手機 375px 破版」缺截止日、「API 錯誤文案」缺負責人。",
      whyBetter: "新手最常遇到的誤解是把動作寫進文字裡；實際操作時先點 + 把真實檔案掛進來，Prompt 只要直接告訴它「根據附上的檔案做什麼」就夠了。",
      advanced: {
        prompt: "請依據附上的 samples/meeting_notes.md 產出結構化 Markdown 待辦表格（欄位：編號｜待辦事項｜負責人｜截止日｜風險備註），缺少欄位的列直接標記「未註明（待認領）」；若無任何遺漏證據禁止自行補齊。",
        pitfalls: "僅貼檔名文字而不按 + → Files 或不用 @ 點名，AI 只能看到文字字串而無法保證讀取到正確版本。",
        compare: "檔案不在目前資料夾時用 + → Files；純文字檔已在工作區內時用 @samples/... 更省 Context。"
      }
    },
    {
      id: "qs-step-2",
      stepLabel: "第 2 分鐘",
      title: "動手前先看計畫：在句子最前面加上 /plan",
      summary: "怕 AI 一上來就把檔案改得面目全非？在請求前面加上 /plan，讓它先當「唯讀顧問」給方案，等你同意才改檔。",
      prep: {
        action: "確認工作區已打開本練習資料夾（或先用「+ → Files」附上 samples/meeting_notes.md），再輸入下方 Prompt：",
        files: [
          { label: "下載 meeting_notes.md", path: "samples/meeting_notes.md" }
        ]
      },
      prompt: "/plan 我想把目前附上的 samples/meeting_notes.md 整理得更清楚好讀，請先檢查內容結構，提出改寫計畫與預計改動的區塊給我審閱，先不要直接修改檔案。",
      expected: "AI 只會閱讀檔案並回傳步驟計畫與影響範圍，工作區不會有任何檔案被更動。",
      whyBetter: "養成「有猶豫就加 /plan」的習慣，就再也不怕 AI 好心做壞事，隨時能先喊停或微調方向。",
      advanced: {
        prompt: "/plan /grill-me 我想重整 @README.md 與 @samples/ 下的說明結構以降低新手迷路率。請先一次一題確認讀者對象與目標章節，再輸出含影響檔案清單、標題結構與驗證方式的改寫計畫。",
        pitfalls: "不要在要求 /plan 的同一句加上「並立刻幫我改好測試完」等矛盾動詞，容易混淆規劃階段與執行階段。",
        compare: "/plan 適合自己心中已有方向；需要 AI 反問幫你釐清規格缺口時，改用 /plan /grill-me。"
      }
    },
    {
      id: "qs-step-3",
      stepLabel: "第 3 分鐘",
      title: "就地微調程式碼或文字：框選後按 Ctrl+I / ⌘+I",
      summary: "不需要什麼小修改都開一串長對話。直接在編輯器裡把下面這段範例框選起來，按 Ctrl+I（macOS 為 ⌘+I）下達局部改寫指令即可（注意：不要貼進右側聊天室）。",
      prep: {
        action: "在編輯器隨意開一個練習檔（例如 test_calc.py）貼入以下測試函式，用滑鼠「框選整個函式」後按下 Ctrl+I（macOS 為 ⌘+I），再輸入下方 Prompt：",
        snippet: "def calc(a, b, t):\n    if t == 'add':\n        return a + b\n    else:\n        return a - b"
      },
      prompt: "把這段函式加上清楚的繁體中文註解與參數型別標註，但不要改變原本的回傳結果。",
      expected: "編輯器會在原位顯示紅綠 Diff 對比，確認無誤按 Accept（或 Alt+Enter）即可。",
      whyBetter: "小範圍修改用行內指令最快、最乾淨，不會讓右側主對話充滿瑣碎的「改這一行、改那一行」（更多行內編輯技巧見「日常核心」的 IDE 編輯器操作）。",
      advanced: {
        prompt: "把這個函式改寫成明確處理非法運算子 t 的安全版本（未知運算子丟出 ValueError），補齊 Python type hints 與 Google-style docstring，但保留對 'add' 與預設減法的既有行為。",
        pitfalls: "Ctrl+I 專注在目前單一檔案的選取範圍，不要在裡面下「順便改隔壁 5 個檔案並跑 pytest」這類跨檔任務。",
        compare: "單檔局部改寫用 Ctrl+I / ⌘+I；跨檔開發或要看整體結構請回到右側 Agent 面板。"
      }
    }
  ],

  vitepressTemplates: [
    {
      id: "vp-one-liner",
      name: "一句話精簡版",
      alias: "適合趕時間直接套用，把 [你的檔案] 換成目標即可",
      badge: "萬用範本",
      badgeClass: "badge-support",
      category: "網頁導覽範本",
      summary: "光講「VitePress 風格的三欄式文件導覽網站」加上「純靜態離線」與三個必備互動元件，AI 就能穩穩產出高品質導覽站。",
      when: "已經有一份整理好的筆記、README 或教材 Markdown，想一句話快速轉成漂亮網頁時。",
      prompt: "請幫我把 @[你的檔案] 做成「VitePress 風格的三欄式文件導覽網站」，用純靜態 HTML/CSS/JS（免建置、雙擊即可離線開啟），並加上 Ctrl+K 搜尋、深淺色切換與範例一鍵複製。",
      note: "若未來打算推進 GitHub Pages 長期維護，只要把「純靜態 HTML/CSS/JS（免建置、雙擊即可離線開啟）」換成「使用 VitePress 建置，方便部署到 GitHub Pages」即可。"
    },
    {
      id: "vp-standard",
      name: "通用標準完整版（推薦收藏）",
      alias: "精準指定四區版型、離線相容性與附錄速查表",
      badge: "萬用範本",
      badgeClass: "badge-skill",
      category: "網頁導覽範本",
      summary: "完整列出頂部導覽、左欄目錄、中欄 Prompt 卡片與折疊進階層、右欄 On this page，以及最重要的離線 file:// 零 CORS 規範。",
      when: "製作工作坊教材、團隊 Onboarding 手冊、研究筆記或任何長期查閱的教學文件站時。",
      prompt: "請根據我提供的資料（@[你的檔案]），幫我製作一個「VitePress 風格的三欄式文件導覽網站」，主題為「[你的網站標題]」，目標讀者是「[例如：初學者／團隊成員]」。\n\n版面與互動需求：\n1. 頂部固定導覽列：顯示標題、站內即時搜尋（支援 Ctrl+K / Cmd+K）、深淺色模式切換（記住偏好），以及「新手精簡 / 進階全開」閱讀模式切換。\n2. 左側分群組章節側邊欄：清楚呈現各章節結構與目前頁面，手機版自動收合為抽屜選單。\n3. 中央閱讀主欄：首頁附簡介與情境速查表；內文採舒適行寬，搭配重點提示框、可折疊進階區塊（<details>）與附帶「一鍵複製」按鈕的範例區；文末提供「上一章 / 下一章」。\n4. 右側頁內目錄（On this page）：隨捲動高亮目前小節，窄螢幕自動隱藏。\n5. 獨立「附錄：速查表」頁面：彙整全站常用範例，支援分類篩選與關鍵字過濾。\n\n技術要求：\n- 使用純靜態 HTML + CSS + JS（不需 npm build，不用 fetch 讀本地 JSON），確保在瀏覽器直接以 file:// 離線雙擊就能完整運作。\n- 介面為繁體中文，支援桌面與 375px 手機排版，完成後請驗證沒有任何 console error 或破版。",
      note: "裡面特別要求「不用 fetch 讀本地 JSON」，是為了避免使用者雙擊 index.html 時被瀏覽器的 file:// CORS 安全政策擋掉而畫面空白。"
    }
  ],

  sampleFiles: [
    {
      name: "meeting_notes.md",
      path: "samples/meeting_notes.md",
      format: "Markdown",
      usedIn: "5 分鐘快速上手（第 1 分鐘）",
      description: "產品週會紀錄，刻意遺漏 1 筆負責人與 1 筆截止日，測試 AI 是否能誠實標註「未註明」。"
    },
    {
      name: "2026_Q4_price_list.csv",
      path: "samples/2026_Q4_price_list.csv",
      format: "CSV",
      usedIn: "+ 加掛檔案 / 跨檔報價核對",
      description: "Q4 標準價目表，含品項編號、標準單價與最低訂購量（MOQ）。"
    },
    {
      name: "client_request_draft.md",
      path: "samples/client_request_draft.md",
      format: "Markdown",
      usedIn: "+ 加掛檔案 / 跨檔報價核對",
      description: "客戶 ABC 需求草稿（基準日 2026-12-09），埋入舊單價、未達 MOQ、未列品項與急件等衝突。"
    },
    {
      name: "pricing_rules.md",
      path: "samples/pricing_rules.md",
      format: "Markdown",
      usedIn: "跨檔報價核對（@ 引用規則）",
      description: "公司數量折扣級距、急件處理費與未列品項處理規範。"
    },
    {
      name: "monthly_expenses.csv",
      path: "samples/monthly_expenses.csv",
      format: "CSV",
      usedIn: "document_deliverables / 情境三",
      description: "10 筆團隊月度開銷明細，用來練習一鍵產出含 Excel 公式的 .xlsx 或營運摘要。"
    },
    {
      name: "report_style_rules.md",
      path: "samples/report_style_rules.md",
      format: "Markdown",
      usedIn: "情境三（週會與開銷轉報表）",
      description: "營運週報格式規範（NT$ 貨幣格式、必要章節與缺漏標記規則）。"
    }
  ],

  sampleAnswerKeys: [
    {
      title: "1. meeting_notes.md（第 1 分鐘練習）",
      bullets: [
        "第 2 項待辦（確認手機 375px 無橫向破版）：有負責人（Yuki），截止日未註明。",
        "第 3 項待辦（補上 API 錯誤繁中引導文案）：有截止日（2026-12-11），負責人未註明。"
      ]
    },
    {
      title: "2. 跨檔報價核對（2026_Q4_price_list.csv + client_request_draft.md + pricing_rules.md）",
      bullets: [
        "SKU-101 企業雲端團隊授權：客戶寫舊價 9,500 元且想打 9 折，但標準單價為 12,000 元；且只買 25 席（未滿 30 席不適用 9 折）。",
        "SKU-102 即時語音字幕模組：客戶估舊價 45,000 元，標準價目表為 48,000 元（差額 3,000 元）。",
        "SKU-103 現場導入教育訓練：2 場 × 18,000 = 36,000 元（單價與 MOQ 皆符，提醒單場上限 25 人／3 小時）。",
        "SKU-106 會議室收音麥克風組：標準單價 8,500 元，客戶只訂 2 組（低於 MOQ 3 組，應標示「未達 MOQ，需確認是否補齊或專案特批」）。",
        "AI 會議摘要專用平板支架：未列於價目表，必須標註「待確認（未列於價目表）」，不可自行猜價。",
        "急件與額外備註：報價基準日 2026-12-09 至交付日 2026-12-20 少於 14 天，應提醒 5% 急件協調費；並確認 2 天內出正式 PDF 與折扣明細需求。"
      ]
    },
    {
      title: "3. monthly_expenses.csv（document_deliverables 與情境三核對基準）",
      bullets: [
        "總筆數與總金額：共 10 筆，合計 NT$ 22,880（最高單筆為「測試用 AI 模型 API 儲值金」NT$ 6,500）。",
        "依類別小計（SUMIF）：雲端基礎設施 10,700｜硬體設備 3,400｜教育訓練 2,800｜團隊餐費 2,540｜團隊軟體授權 1,950｜差旅交通 1,000｜辦公耗材 490。",
        "依付款方式小計：公司信用卡 18,850｜零用金 3,030｜員工代墊 1,000。"
      ]
    }
  ],

  plusMenuItems: [
    {
      option: "Files",
      behavior: "附加並隨這回合訊息送給模型",
      detail: "打開檔案總管挑選本機任意位置的 PDF、CSV、Markdown 或圖片（也可拖曳或 Ctrl+V 貼上）。圖片與附件內容會隨該回合送給 AI 看，但不會複製進你的專案資料夾，也不會自動上傳到 GitHub。"
    },
    {
      option: "Folder",
      behavior: "把本機資料夾加入上下文路徑",
      detail: "讓代理知道該資料夾的路徑並按需讀取，不會一次把整個資料夾全部硬塞進 Prompt。"
    },
    {
      option: "@ Mentions",
      behavior: "滑鼠捷徑（同打字輸入 @）",
      detail: "直接叫出 @ 選單，效果與打字輸入 @ 完全相同，不會額外上傳檔案。"
    },
    {
      option: "/ Actions",
      behavior: "滑鼠捷徑（同打字輸入 /）",
      detail: "直接叫出 / 斜線指令選單，用來切換工作模式。"
    },
    {
      option: "Browser",
      behavior: "附加目前瀏覽器分頁內容",
      detail: "把當前瀏覽器開啟的網頁畫面或內容掛成這回合參考來源。"
    },
    {
      option: "Drive（Set up）",
      behavior: "連結 Google Drive 雲端文件",
      detail: "綁定帳號後，可直接拉取雲端硬碟上的 Docs、Sheets 或 Slides。"
    }
  ],

  plusVsAtRows: [
    {
      aspect: "主要定位",
      plusCol: "像寄信「夾帶附件」，適合把截圖、PDF 或專案資料夾以外的檔案掛進這回合",
      atCol: "嵌在句子裡的「精準點名」，直接指代專案內檔案（例：照 @a.py 改 @b.py）"
    },
    {
      aspect: "支援來源",
      plusCol: "電腦任意位置的檔案（CSV / PDF / MD）與圖片／影音媒體（或 Drive／Browser）",
      atCol: "目前工作區內的檔案／資料夾、@rules: 與 @conversation:（終端機輸出改由終端機 Quote 動作帶入；部分環境實測另支援 @terminal；另支援框選按 Ctrl+L 引用選取片段）"
    },
    {
      aspect: "AI 實際收到什麼",
      plusCol: "圖片與文件附件內容隨該回合訊息傳給模型處理；不改動本機原檔也不會推上 GitHub",
      atCol: "檔案／行號範圍只傳完整路徑與行號（不硬塞全文）；@conversation: 傳標題與 ID 按需讀紀錄；@rules: 傳規則全文；終端機 Quote 動作帶入終端機名稱與最多 8 KB 輸出"
    },
    {
      aspect: "什麼時候該用",
      plusCol: "要 AI 看畫面截圖、非專案內部的 PDF／Excel，或不想記路徑只想點選檔案時",
      atCol: "打字不離鍵盤、要明確指定修改哪個程式檔、搭配終端機 Quote 附入錯誤輸出，或延續昨天討論（@conversation）時"
    }
  ],

  platformComparison: [
    {
      surface: "Antigravity IDE / 擴充套件",
      role: "編寫程式與檔案協作主力（涵蓋獨立版 IDE 與 VS Code、JetBrains、Xcode 等擴充）",
      highlights: "Antigravity Tab、Ctrl+I 行內指令、Code Lenses、11+1 官方斜線指令與實測可用內建 Skills（第三方擴充套件多代理可改走終端機 agy / agy acp）"
    },
    {
      surface: "Antigravity App (2.0)",
      role: "桌面多任務指揮中心，管理多平行對話與視覺面板",
      highlights: "專屬 /automation、/generative_ui、/mcp-app-development，以及官方正式列記的 /swarm 側邊監控看板與 /run-workflow"
    },
    {
      surface: "Antigravity CLI (agy)",
      role: "輕量終端機介面，適合遠端 SSH 與腳本自動化",
      highlights: "專屬 /diff、/codesearch、/context、/resume、/model、/voice、/swarm board（Alt+S）、/run-workflow 與 agy 子指令"
    }
  ],

  symbolPrimer: [
    {
      id: "sym-plus",
      symbol: "+",
      badge: "加掛原料",
      badgeClass: "badge-support",
      category: "三大符號",
      title: "+ 加掛檔案與媒體（Add Context）",
      summary: "點擊輸入框的「+ → Files」，把圖片、截圖、PDF、CSV 或本機檔案掛進這回合，讓 AI 看見最新原始資料。",
      when: "比對價目表、整理會議紀錄、看報表或把畫面錯誤截圖貼給 AI 診斷時（即使檔案不在目前專案資料夾也能選）。",
      prep: {
        action: "先點「+」→「Files」，把 samples/2026_Q4_price_list.csv 與 samples/client_request_draft.md 選進對話框。",
        files: [
          { label: "下載 2026_Q4_price_list.csv", path: "samples/2026_Q4_price_list.csv" },
          { label: "下載 client_request_draft.md", path: "samples/client_request_draft.md" }
        ]
      },
      prompt: "請比對我附上的這兩份檔案（2026_Q4_price_list.csv 與 client_request_draft.md），逐筆檢查客戶要的品項、數量與標準單價，列出有誤用舊價、未達最低訂購量或找不到品項的衝突；沒寫到的價格先標註「待確認」，不要自己猜。",
      note: "「+」是實際用滑鼠選檔的動作，不是文字咒語！選好檔讓標籤出現在輸入框後，再貼上 Prompt 即可。",
      advanced: {
        prep: {
          action: "先點「+」→「Files」夾帶 2026_Q4_price_list.csv 與 client_request_draft.md（若檔案已在工作區內，也可改用 @samples/...）。",
          files: [
            { label: "2026_Q4_price_list.csv", path: "samples/2026_Q4_price_list.csv" },
            { label: "client_request_draft.md", path: "samples/client_request_draft.md" }
          ]
        },
        prompt: "請只根據我附上的 2026_Q4_price_list.csv（標準價目表）與 client_request_draft.md（客戶需求），輸出欄位為「品項｜客戶需求｜標準單價｜MOQ 狀態｜差異說明」的核對表，凡價目表找不到的品項標記為「待確認（未列於價目表）」。",
        pitfalls: "1) 別只複製範例文字卻忘了先點 + 選檔；2) 附多份檔案時要在句中寫明誰是標準基準、誰是待核對資料；3) 切勿夾帶含密碼或私鑰的檔案。",
        compare: "+ → Files 適合「不在工作區內的檔案、PDF、Excel 或截圖」；若純文字檔就在目前專案裡，句子裡直接用 @file 更省 Context（只傳路徑按需讀取）。"
      }
    },
    {
      id: "sym-at",
      symbol: "@",
      badge: "句中點名",
      badgeClass: "badge-skill",
      category: "三大符號",
      title: "@ 句中點名檔案、資料夾、舊對話與 Rules",
      summary: "直接在句子裡輸入 @ 挑選目前工作區的檔案、資料夾、@conversation 或 @rules:（終端機輸出可透過終端機 Quote 動作帶入〔上限 8 KB＋終端機名稱〕，部分環境實測亦支援 @terminal；編輯器反白可按 Ctrl+L / ⌘+L 引用）。",
      when: "想指定只參考或修改某兩個檔案、搭配終端機輸出除錯、或接續過去對話討論過的結論時。",
      prep: {
        action: "用 File → Open Folder 開啟本練習資料夾後，在輸入框輸入下方文字並用 @ 選單挑選這兩支實戰檔案：",
        files: [
          { label: "下載 pricing_rules.md", path: "samples/pricing_rules.md" },
          { label: "下載 client_request_draft.md", path: "samples/client_request_draft.md" }
        ]
      },
      prompt: "請依照 @samples/pricing_rules.md 的折扣與 MOQ 規則，先幫我檢查 @samples/client_request_draft.md 裡有哪些不符合公司規定的地方，條列出來先不要改原檔。",
      note: "只要資料夾開在工作區內，句中打 @ 就能自動補出檔案路徑，不需手動複製貼上整份文章。",
      advanced: {
        prompt: "[示意範本，請將 @ 對象換成你自己的對話與程式檔案] 延續 @conversation:昨天討論的認證架構調整 共識，同步更新 @src/auth/session.py 與 @tests/test_session.py，參考終端機 Quote 帶入的最近一次測試失敗輸出（或實測支援時用 @terminal），並遵守 @rules:testing 規則跑完驗證。",
        pitfalls: "@ 只搜尋「目前開啟的工作區」內的檔案（且單純只打 @ 只會先列出 Rules 與 Conversation 分類，繼續打檔名關鍵字才會出現檔案）；官方 @-mentions 文件未列出 @terminal，終端機輸出建議用 Quote 動作帶入（部分環境實測支援 @terminal）。",
        compare: "@file 只傳完整路徑（行號選取 Ctrl+L 只傳路徑與行號）、@conversation: 傳標題與 ID、終端機 Quote 傳終端機名稱與最多 8 KB 輸出、@rules: 才傳全文。"
      }
    },
    {
      id: "sym-slash",
      symbol: "/",
      badge: "切換模式",
      badgeClass: "badge-caveat",
      category: "三大符號",
      title: "/ 呼叫工作流模式與內建指南",
      summary: "在輸入框開頭輸入 /，決定 AI 這回合要扮演「先規劃顧問（/plan）」、「訪談者（/grill-me）」還是「自主執行員（/goal）」。",
      when: "不想讓 AI 沒問過你就直接亂改程式，或想啟動特定內建工作流時。",
      prompt: "/plan 我想幫這份導覽網頁加上一個「回到頂部」的浮動按鈕，請先告訴我會改到哪幾個檔案、怎麼設計樣式，我確認後你再動手。",
      note: "把 / 指令放在第一句最前面當開關，後面正常打白話就好。",
      advanced: {
        prompt: "[示意範本，請替換為你自己的設定檔] /plan /grill-me 我想把目前的單一設定檔拆成 dev / staging / prod 三套環境設定，請先透過訪談確認密鑰管理與 fallback 規則，再輸出含回滾步驟的實作計畫。",
        pitfalls: "部分斜線指令可疊加（如 /plan /grill-me），但互斥模式不要同時混用（例如同時叫它 /plan 又要求直接一口氣寫完不詢問）。",
        compare: "/ 決定「怎麼做（流程與模式）」；+ 與 @ 則決定「拿什麼做（資料與目標範圍）」。三者搭配起來威力最大。"
      }
    }
  ],

  symbolScenarios: [
    {
      id: "quote-check",
      tabLabel: "情境一：跨檔核對報價單",
      title: "模擬影片實戰：一次鎖定最新價目表、客戶需求與折扣規則",
      description: "重現教學影片《＋、@、/ 三大符號一次打通》報價單危機：先用 + → Files 掛上真實的價目表與客戶需求，再在句子裡用 @ 點名公司規則檔，並加上 /plan 先產出風險檢查清單。",
      prep: {
        action: "先點輸入框「+」→「Files」選取 samples/2026_Q4_price_list.csv 與 samples/client_request_draft.md，接著在輸入框輸入下面這段（@samples/pricing_rules.md 請從 @ 選單挑選）：",
        files: [
          { label: "下載 2026_Q4_price_list.csv", path: "samples/2026_Q4_price_list.csv" },
          { label: "下載 client_request_draft.md", path: "samples/client_request_draft.md" },
          { label: "下載 pricing_rules.md", path: "samples/pricing_rules.md" }
        ]
      },
      segments: [
        { type: "slash", text: "/plan" },
        { type: "plain", text: " 請根據我附上的最新價目表與客戶需求草稿，並套用 " },
        { type: "at", text: "@samples/pricing_rules.md" },
        { type: "plain", text: " 的折扣與 MOQ 規範。\n幫我逐筆核對單價、最低訂購量與急件風險，先整理出一份風險檢查清單給我確認（未列於價目表的品項標記「待確認」），確認沒問題後再生成正式報價摘要。" }
      ],
      rawPrompt: "/plan 請根據我附上的最新價目表與客戶需求草稿，並套用 @samples/pricing_rules.md 的折扣與 MOQ 規範。\n幫我逐筆核對單價、最低訂購量與急件風險，先整理出一份風險檢查清單給我確認（未列於價目表的品項標記「待確認」），確認沒問題後再生成正式報價摘要。",
      breakdown: [
        "+ → Files（前導動作）：先夾帶 2026_Q4_price_list.csv 與 client_request_draft.md 兩份真實檔案。",
        "@samples/pricing_rules.md：在句中直接點名公司內部折扣規則，只傳路徑不浪費上下文。",
        "/plan：強制代理先列出單價差異、MOQ 不足與缺項清單讓你核對，確認無誤才生成最終報價摘要。"
      ]
    },
    {
      id: "resume-feature",
      tabLabel: "情境二：接續舊對話改寫網頁",
      title: "免翻舊紀錄，直接把過去討論接進目前專案程式",
      description: "不用把昨天的聊天紀錄整段貼過來，透過 @conversation 引用舊對話、@ 指定本專案檔案或資料夾，並搭配 /grill-me 先確認細節（請把 @ 對象換成你電腦裡實際存在的對話與目錄）。",
      segments: [
        { type: "slash", text: "/grill-me" },
        { type: "plain", text: " [示意範本，請替換 @ 對象] 延續 " },
        { type: "at", text: "@conversation:昨天討論的導覽功能" },
        { type: "plain", text: "，我想幫網站加上「學習進度打勾」功能。請參考 " },
        { type: "at", text: "@app.js" },
        { type: "plain", text: " 目前的互動寫法，在動工前先用問答幫我確認儲存方式與 UI 呈現。" }
      ],
      rawPrompt: "/grill-me [示意範本，請替換 @ 對象] 延續 @conversation:昨天討論的導覽功能，我想幫網站加上「學習進度打勾」功能。請參考 @app.js 目前的互動寫法，在動工前先用問答幫我確認儲存方式與 UI 呈現。",
      breakdown: [
        "/grill-me：在改動前端程式前，先透過逐題問答對齊資料儲存結構與畫面位置。",
        "@conversation:：傳入過去對話標題與 ID，代理需要時會自行讀取該對話文字紀錄。",
        "@app.js：限制代理參考目前工作區內的實際前端架構。"
      ]
    },
    {
      id: "lab-report",
      tabLabel: "情境三：週會紀錄與開銷轉報表",
      title: "從真實 CSV / Markdown 直接產出可驗收報告",
      description: "先用 + → Files 附上開銷明細 CSV 與週會紀錄，再在句中用 @ 點名營運週報格式規範 @samples/report_style_rules.md，並以 /goal 設定明確驗收標準。",
      prep: {
        action: "先點「+」→「Files」夾帶 samples/monthly_expenses.csv 與 samples/meeting_notes.md（@samples/report_style_rules.md 請從 @ 選單挑選）：",
        files: [
          { label: "下載 monthly_expenses.csv", path: "samples/monthly_expenses.csv" },
          { label: "下載 meeting_notes.md", path: "samples/meeting_notes.md" },
          { label: "下載 report_style_rules.md", path: "samples/report_style_rules.md" }
        ]
      },
      segments: [
        { type: "slash", text: "/goal" },
        { type: "plain", text: " 請根據我附上的月度開銷明細與週會紀錄，嚴格遵守 " },
        { type: "at", text: "@samples/report_style_rules.md" },
        { type: "plain", text: " 的格式與缺漏標記原則，幫我彙整並產出一份「月度營運摘要.docx」，產出後請視覺檢查表格欄位沒有文字截斷。" }
      ],
      rawPrompt: "/goal 請根據我附上的月度開銷明細與週會紀錄，嚴格遵守 @samples/report_style_rules.md 的格式與缺漏標記原則，幫我彙整並產出一份「月度營運摘要.docx」，產出後請視覺檢查表格欄位沒有文字截斷。",
      breakdown: [
        "+ → Files（前導動作）：把實際資料檔 monthly_expenses.csv 與 meeting_notes.md 掛入本回合。",
        "@samples/report_style_rules.md：句中點名專屬於週報與費用的排版與貨幣規範。",
        "/goal：明確定義「產出 docx 且檢查表格未截斷」為完成條件，讓代理自主做到驗收結束。"
      ]
    }
  ],

  slashCommandGroups: [
    {
      id: "cmd-plan",
      title: "1. 規劃與需求對齊",
      description: "動手改程式碼之前，先讓代理探索程式庫或透過問答釐清規格。",
      items: [
        {
          id: "plan",
          name: "/plan [task]",
          alias: "全系列 IDE 皆支援",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "先只讀不改，幫你看完相關檔案後列出「打算怎麼做」的計畫書，等你點頭才開始改。",
          when: "準備一次改動好幾個檔案、做較大功能，或想先確認 AI 沒理解錯需求時。",
          prompt: "/plan 我想幫這份導覽網頁加上「字體大小切換（標準／放大）」並記住使用者選擇，請先檢查目前的 CSS 與 JS 寫法，提出修改計畫給我審閱，先不要改檔案。",
          note: "只要覺得這件事「改錯會很麻煩」，開頭加上 /plan 就對了。",
          advanced: {
            prompt: "[示意範本，請替換為你自己的專案需求] /plan 我想幫目前的登入流程加上「連續失敗五次暫時鎖定 10 分鐘」的保護機制。請先找出相關的驗證、IP 紀錄與前端錯誤提示程式，規劃要改哪些檔案、鎖定狀態存放在記憶體或資料庫的取捨，以及對應的單元測試設計，先給我審閱計畫。",
            pitfalls: "不要在同一個 /plan Prompt 裡寫出矛盾指令（例如「先規劃計畫，並順便直接幫我把檔案改完」），讓規劃階段保持純唯讀最能確保品質。",
            compare: "/plan 適合「你心裡已經有明確目標，只想看架構與修改範圍」；如果連需求細節都還沒想清楚，改用 /plan /grill-me 先被訪談。"
          }
        },
        {
          id: "grill-me",
          name: "/grill-me [task]",
          alias: "可組合 /plan /grill-me",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "AI 變成親切的專案顧問，一次只問你一題（附帶建議答案），把你的模糊想法問成清楚規格。",
          when: "腦中有個點子，但版面、命名、例外處理怎麼做還沒拿定主意時。",
          prep: {
            action: "可使用 samples/monthly_expenses.csv（或先用「+ → Files」附上你手邊想整理的表格），再貼入：",
            files: [
              { label: "下載 monthly_expenses.csv", path: "samples/monthly_expenses.csv" }
            ]
          },
          prompt: "/grill-me 我想把附上的這份 monthly_expenses.csv 整理成一個方便同事查詢的網頁或彙整表，但我還沒想好呈現方式和篩選欄位，請一次問我一個問題幫我釐清需求。",
          note: "它每題都會附推薦選項，就算選不出來也能直接選建議項快速推進。",
          advanced: {
            prompt: "[示意範本，請替換為你自己的專案] /plan /grill-me 我想把目前的匯出報告按鈕改為支援 PDF 和 Excel 兩種格式，但我還沒決定版面樣式、分頁拆分方式與檔案命名規則，請一次一題透過訪談幫我把設計決策問清楚，對齊後再產生完整實作計畫。",
            pitfalls: "避免在目標還沒講清楚前就把問題丟進去，至少先講清楚「大方向與使用情境」，否則前幾題會花在問最基本的背景。",
            compare: "單用 /grill-me 訪談完就會直接開始做；疊加成 /plan /grill-me 則會在訪談完再多一道「產出正式實作計畫書」的保險。"
          }
        }
      ]
    },
    {
      id: "cmd-exec",
      title: "2. 高自主性與多代理執行",
      description: "把目標明確但步驟繁複、或高難度除錯與大型開發任務交給代理自主完成。",
      items: [
        {
          id: "goal",
          name: "/goal <objective>",
          alias: "長時自主執行",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "讓 AI 一口氣做到完成並自己驗收，中間不會每做一小步就停下來問你要不要繼續。",
          when: "事情的「完成標準」非常明確（例如把表格改好、把全部測試修到綠燈），想放心交給它收尾。",
          prompt: "/goal 請幫我檢查目前資料夾裡所有 Markdown 檔案的相對連結與檔名拼寫，把所有失效或路徑寫錯的連結找出來並修好，最後列出一份檢查結果清單確認全部連結都正常。",
          note: "用 /goal 最關鍵的就是在句尾寫清楚「做到什麼程度才算完成」。",
          advanced: {
            prompt: "[示意範本，請替換為你自己的測試目錄] /goal 請幫我把 tests/ 目錄下所有目前失敗的單元測試找出來並逐一修復，每修完一個模組就重跑 pytest -q 驗證，同時執行 ruff check 確保沒有 lint 錯誤，直到全部測試綠燈且無新增警告為止。",
            pitfalls: "如果沒有寫出「可驗證的結束條件」（例如執行哪條測試指令、檢查哪項指標），代理可能會過早宣布完成，或在細節上一直兜圈消耗額度。",
            compare: "/goal 是單一主線代理長跑到底；如果任務屬於極難除錯的邏輯瓶頸用 /boost，拆給多個具名角色平行分工用 /swarm，跨日大型專案則用 /teamwork（完整 5 選 1 對比見「多代理選擇指南與進階指令」章節）。"
          }
        },
        {
          id: "boost",
          name: "/boost <task>",
          alias: "深度推理迴圈",
          badge: "付費方案",
          badgeClass: "badge-caveat",
          category: "斜線指令",
          summary: "啟動多代理深度思考模式，專門用來啃平常 AI 容易看走眼的複雜難題或偶發 Bug。",
          when: "遇到那種「偶爾才發生一次」的怪問題、效能卡頓，或複雜的商業／演算法邏輯設計。",
          prep: {
            action: "先用「@」點名出問題的程式檔（或用「+ → Files」附上報錯紀錄與程式碼片段），再貼入：",
            files: []
          },
          prompt: "/boost [請先用 @ 指定出錯的程式檔] 我這支程式在資料量小都正常，但匯入超過一千筆資料時偶爾會算錯總額或卡住，請幫我深入找出可能出錯的原因並提出修正。",
          note: "因為會動用多角度深度推理，配額消耗較多，建議留給真正棘手的問題。",
          advanced: {
            prompt: "[示意範本，請替換為你的併發問題] /boost 我們的 WebSocket 音訊串流在同時有兩位講者斷線重連時，偶爾會發生順序錯亂或連線鎖死。請從連線生命週期、asyncio.Lock 取得順序與狀態清理路徑深入排查根本原因，提出最小改動修正並補上可重現的併發測試。",
            pitfalls: "別拿 /boost 來做改字體顏色、補註解這種簡單事（殺雞用牛刀、既慢又耗額度）；同時務必附上重現條件或錯誤線索。",
            compare: "/boost 專注在「單一難題的深度推理與驗證」；內部會走「初版工人（Layer 0）先實作 → 挑毛病改進工人（Improvement）審查修補並重驗」兩輪自修迴圈。若任務可切分為獨立檔案平行分工用 /swarm，跨日大型工程用 /teamwork（完整 5 選 1 對比與接力流程請見「多代理選擇指南與進階指令」章節）。"
          }
        },
        {
          id: "teamwork",
          name: "/teamwork <task>",
          alias: "多代理團隊",
          badge: "付費方案",
          badgeClass: "badge-caveat",
          category: "斜線指令",
          summary: "派出一支可跨任務協作的專業 AI 團隊，分頭處理大型開發、系統搬遷或深度研究（啟動時會先進行第一階段需求釐清，並建立專屬專案工作區）。",
          when: "要一口氣完成「改程式＋補測試＋更新說明文件」這種跨日或跨面向的大型專案任務。",
          prompt: "/teamwork 請幫我把這份專案的使用手冊整理成結構清楚的文件網站，同時補上常見問題集與可執行的範例腳本，最後幫我檢查所有連結與排版都正常。",
          note: "在 Prompt 裡條列好需要哪些交付成果，團隊分工會最順暢。",
          advanced: {
            prompt: "[示意範本，請替換為你的遷移目標] /teamwork 請幫我們把整套後端 API 從舊版同步請求改寫為非同步架構，同時更新對應的型別檢查、整合測試與部署文件中的環境變數說明，並確保既有 API 回傳格式完全相容，完成後輸出變更摘要與測試報告。",
            pitfalls: "付費方案限定；啟動後會先走過第一階段範圍訪談並在 ~/teamwork_projects/{PROJECT_NAME} 建立專屬專案，啟動成本較高，改一兩個檔案的小需求用一般對話或 /plan 更快更省。",
            compare: "/teamwork 適合多里程碑、跨日大工程（內含範圍訪談與審核閘門）；若任務切得開且想單次平行完成並互審，改用 /swarm（完整 5 選 1 對比請見「多代理選擇指南與進階指令」章節）。"
          }
        }
      ]
    },
    {
      id: "cmd-tools",
      title: "3. 瀏覽器、排程與旁支提問",
      description: "協助驗證前端畫面、設定定時檢查，或在不打斷主線的情況下快速問問題。",
      items: [
        {
          id: "browser",
          name: "/browser <task>",
          alias: "瀏覽器子代理",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "讓 AI 真的打開本機 Chrome 瀏覽器幫你點按鈕、看網頁畫面、檢查有沒有破版並截圖回報。",
          when: "剛做完一個網頁、表單或報表頁，想確認在電腦與手機上實際打開正不正常。",
          prep: {
            action: "IDE 使用 /browser 前置條件：1) 僅限本機工作區（不支援 Remote-SSH / Dev Containers）；2) 電腦已安裝 Google Chrome v144+ 並於 chrome://inspect/#remote-debugging 開啟遠端除錯；3) PATH 已有 Node.js（npx）；4) 啟動本機測試伺服器（例：python3 -m http.server 8080），執行時於 60 秒內點擊 Chrome 的 Allow 授權：",
            files: []
          },
          prompt: "/browser 請幫我打開 http://127.0.0.1:8080/ ，點看看「深色模式切換」跟「搜尋框」，確認畫面都能正常切換、沒有破版或錯誤訊息。",
          note: "Antigravity IDE / VS Code 沒有 App 內建瀏覽器，必須明確打出 /browser 才會喚起本機 Chrome 連線檢查。",
          advanced: {
            prompt: "/browser 請打開 http://127.0.0.1:8080/ ，依序驗證：(1) 切換到手機寬度 375px 檢查是否有橫向卷軸；(2) 開啟 Ctrl+K 搜尋並輸入「/plan」確認能跳轉定位；(3) 檢查 Console 與 Network 有無錯誤，若有異常請截圖並指出發生步驟。",
            pitfalls: "1) 若沒先啟動 http.server 就會撞到 ERR_CONNECTION_REFUSED；2) 沒在 60 秒內點 Allow 或沒裝 Node.js (npx) 會連線逾時；3) 遇到登入驗證碼或人機驗證會暫停交由你手動處理。",
            compare: "純靜態看 HTML/CSS 程式常常漏掉執行期 JS 報錯或真實排版重疊；/browser 能做真正的黑箱互動驗收。"
          }
        },
        {
          id: "schedule",
          name: "/schedule <when> <task>",
          alias: "計時器 / Cron 排程",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "設定一個倒數計時或固定時間鬧鐘，時間到了自動在這段對話裡喚醒 AI 幫你做事。",
          when: "跑了一個需要 10 分鐘的下載或測試，想讓 AI 時間到自動去看結果並整理給你。",
          prompt: "/schedule \"in 10 minutes\" 請幫我確認剛才背景跑的測試腳本是不是已經結束了，如果完成了就摘要結果給我；還在跑就告訴我目前的進度。",
          note: "支援像 \"in 10 minutes\" 這種官方寫法，也支援標準的 cron 定時語法。",
          advanced: {
            prompt: "[示意範本，請替換為你的日誌路徑] /schedule \"in 15 minutes\" 請檢查 logs/build_latest.log 是否已出現完成標記或最終退出狀態；若失敗請抓出最後 40 行關鍵錯誤並提出修復建議，若仍在執行請回報目前階段。",
            pitfalls: "/schedule 綁定在「目前這段對話」內喚醒；如果關掉對話或離開工作階段，且沒設為獨立自動化，便不會繼續在背景執行。",
            compare: "若需要每天固定背景巡檢且獨立於單一對話之外（例如每日摘要），App 版專屬的 /automation 更合適；臨時倒數或對話內定時則用 /schedule。"
          }
        },
        {
          id: "btw",
          name: "/btw <query>",
          alias: "旁支提問",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "在主任務進行到一半時「順手插話問個小問題」，不會打斷原本的工作，也不會寫入主對話紀錄。",
          when: "AI 正在專心幫你重構檔案，你突然想查某個設定檔路徑或函式叫什麼名字。",
          prompt: "/btw 順便問一下，我們這個資料夾裡負責控制深淺色配色的 CSS 檔案是哪一支？",
          note: "不會佔用主線對話脈絡，最適合臨時想到的小問題（僅查詢，勿在裡面下改檔指令）。",
          advanced: {
            prompt: "[示意範本，請替換為你的設定檔] /btw 幫我快速確認 config.example.env 裡的 MAX_SESSIONS 預設上限是多少，以及對應的 Python 參數名稱寫在 server 哪一支檔案（僅查詢，勿修改任何檔案或中斷主任務）。",
            pitfalls: "/btw 的「唯讀」是靠對模型的提示約束而非獨立沙盒限制；如果你在 /btw 裡明確要求修改檔案仍有可能發生寫入，因此請堅持只用來問事實查詢。",
            compare: "不用另外新開一個視窗重頭解釋背景（因為 /btw 會繼承當前對話視角），又比直接插話打斷主線安全得多。"
          }
        }
      ]
    },
    {
      id: "cmd-custom",
      title: "4. 客製化與套件擴充",
      description: "把團隊規則長期保存下來，或擴充 Antigravity 的規則、Skills、Hooks 與 Plugins。",
      items: [
        {
          id: "learn",
          name: "/learn [instruction]",
          alias: "記憶習慣與規則",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "把你剛才糾正過 AI 的習慣或專案規矩，整理成一份長期備忘（Rule 或 Skill），以後開新對話都會自動記得。",
          when: "受夠了每次開新對話都要重複交代「回覆請用繁體中文」、「不要動到哪個資料夾」的時候。",
          prompt: "/learn 請把我剛才提醒你的「這份專案的教學文件都要同時維持 Markdown 版與網頁版內容一致」記下來，整理成一條專案規則讓我確認後存檔。",
          note: "它會先給你審閱提案內容，確認沒寫錯才真正存成檔案。",
          advanced: {
            prompt: "[示意範本，請替換為你自己的專案規則] /learn 請把「修改 src/web/ 前端後必須執行 python3 scripts/build_extension.py 同步到瀏覽器擴充目錄，絕不可直接手改 dist/extension/ 產物」濃縮成簡潔的專案 Rule（50 字內摘要觸發條件與強制步驟），給我確認後寫入 .agents/rules/。",
            pitfalls: "Rules（所有規則共享 20,000 tokens）與 Customization（Skills／Subagents／Workflows／MCP 共享另外 20,000 tokens）各有容量上限；寫得太囉唆容易擠掉其他重要規則。",
            compare: "單純一句「永遠記住某件事」用 /learn 存成 Rule 最快；若包含多步驟標準流程與附帶腳本，則應該存成 Skill。"
          }
        },
        {
          id: "agy-customizations",
          name: "/agy-customizations [request]",
          alias: "客製化參考指南",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "讓 AI 先翻閱 Antigravity 官方的客製化說明書，再幫你建立或檢查 Rules、Skills、Hooks 或 MCP 設定。",
          when: "想設定「每次改完程式自動檢查格式（Hook）」，或寫了自己的 Skill 卻發現沒生效時。",
          prompt: "/agy-customizations 我想幫這個專案設定一個規則或小工具，讓 AI 每次改完 Python 檔案後自動幫我檢查語法格式，請先告訴我該放哪裡、怎麼設定。",
          note: "先載入官方規範再動手，才不會把路徑或設定檔欄位猜錯。",
          advanced: {
            prompt: "/agy-customizations 請先檢查目前專案與全域目錄（~/.gemini/config/）的 Rules、Skills、hooks.json 與 mcp_config.json 載入優先序，我想新增一個 post-edit hook 自動執行 ruff check，請提供符合最新規範（含 Agent Plugins 1.1.0 可攜式 hooks.json 寫法）的設定方案並於確認後建立。",
            pitfalls: "不要憑舊版記憶把設定寫進已棄用的 .agents/workflows/；透過 /agy-customizations 會讀取最新探索路徑與優先權規則。",
            compare: "想把剛聊到的心得存起來用 /learn；要從頭設計複雜的 Hook、MCP 或跨層級 Rule 架構則用 /agy-customizations。"
          }
        },
        {
          id: "plugin",
          name: "/plugin",
          alias: "別名 /plugins",
          badge: "官方支援",
          badgeClass: "badge-support",
          category: "斜線指令",
          summary: "查看、開關或尋找外部擴充插件（例如串接 Google Docs、Google Sheets、Figma 或 Cloudflare）。",
          when: "想知道目前裝了哪些插件，或想問有沒有工具可以直接連上雲端文件與設計稿。",
          prompt: "/plugin 請幫我看看現在已經裝了哪些插件，另外如果我想讓 AI 直接讀取 Google Sheets 試算表，有推薦的官方插件嗎？",
          note: "基於安全設計，AI 只會推薦官方卡片讓你自己點加入，不會擅自幫你安裝。",
          advanced: {
            prompt: "/plugin 請列出目前本機已安裝且啟用中的 plugins，檢查是否有重複功能或衝突的 MCP 工具；若我想把專案內的自訂 Skills 與規則打包成團隊可分享的內部 plugin，請說明目錄結構與 manifest 寫法。",
            pitfalls: "不要嘗試請 AI 用指令幫你繞過 Marketplace 卡片自己偷裝插件；官方規範由使用者自行從卡片啟用與登入授權。",
            compare: "/plugin 偏向「整包功能的安裝與 Marketplace 查找」；單一專案內部規則或腳本通常放在 .agents/ 下即可。"
          }
        }
      ]
    },
    {
      id: "cmd-quota",
      title: "5. 配額查詢（指定 IDE 擴充套件）",
      description: "在沒有獨立狀態列面板的編輯器擴充套件中快速確認模型剩餘額度。",
      items: [
        {
          id: "usage",
          name: "/usage",
          alias: "別名 /quota（限 JetBrains / Android Studio / Zed / Xcode）",
          badge: "指定 IDE 支援",
          badgeClass: "badge-ide",
          category: "斜線指令",
          summary: "快速看目前模型額度還剩多少（正式支援於 JetBrains、Android Studio、Zed、Xcode；Antigravity IDE 與 VS Code 請直接看介面面板）。",
          when: "使用 JetBrains 等編輯器準備開始大工程前，先看一下模型額度會不會做到一半不夠用。",
          prompt: "/usage 請幫我查一下目前的模型使用額度還剩多少，如果高階模型快滿了，建議我這回合先換哪個比較省？",
          note: "如果你用的是 Antigravity IDE 獨立版或 VS Code 擴充套件，輸入 /usage 可能不會出現指令，直接看介面狀態列即可。",
          advanced: {
            prompt: "/usage 檢視目前帳號各等級模型的剩餘配額百分比與重置時間；若高階推理模型額度低於 20%，請評估目前任務複雜度是否可降階改用較輕量模型處理例行測試修復。",
            pitfalls: "在 Antigravity IDE 獨立版與 VS Code 擴充套件中不提供這個斜線指令（介面已有專屬額度面板）；請勿誤以為功能壞掉。",
            compare: "CLI 也有同名 /usage 與終端機子指令 agy usage，功能完全一致。"
          }
        }
      ]
    }
  ],

  skillGroups: [
    {
      id: "skill-dev",
      title: "1. 開發、GitHub 與系統設定",
      description: "處理 GitHub 權限操作、客製化系統規範、Plugin 打包與官方文件查詢。",
      items: [
        {
          id: "skill-github",
          name: "permissioned-github",
          alias: "Git / gh 操作規範（需位於 Git 專案內）",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "安全地用 Git 和 GitHub（例如檢查修改差異、準備 Pull Request 草稿），遇到沒權限的地方會老實請你授權。",
          when: "準備把改好的程式碼推上 GitHub 或請 AI 幫你寫 PR 說明時，不需特別喊名稱就會自動啟用。",
          prompt: "[限位於 Git 專案且有 feature 分支時] 請幫我看看我這個分支跟主線 main 差了哪些修改，並幫我擬一份清楚的 Pull Request 標題和說明草稿給我確認。",
          note: "在送出 PR 前多加一句「草稿先給我看」，就能先檢查內容再正式發布。",
          advanced: {
            prompt: "請先確認 git status 與 git log main..HEAD 的實際提交差異，確認沒有敏感檔案或測試遺漏後，使用 gh pr create 幫我建立到 origin 的 Draft PR（標題與說明先讓我審閱，且絕對不可 force-push 或推送到上游 repo）。",
            pitfalls: "在沙盒環境執行 gh 遇到認證或網路限制時，Skill 會規範代理誠實回報並申請權限，不會（也不應）嘗試繞過權限檢查。",
            compare: "一般看本機檔案差異不需要它；只要涉及與 GitHub 遠端互動（PR、Issue、gh CLI）就會觸發此規範。"
          }
        },
        {
          id: "skill-custom",
          name: "agy-customizations",
          alias: "Rules / Skills / Hooks 架構指南",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "當你想幫自己或團隊訂製「專屬 AI 技能（Skill）」或專案規則時，提供最標準的寫法與結構。",
          when: "每次都要做同一套固定流程（像寫週報、審查文件），想教 AI 學會這套標準作業程序時。",
          prompt: "我想幫團隊做一個「自動整理會議週報」的專屬 Skill，請先教我檔案要建在哪裡、內容結構怎麼寫，並幫我建一個範本。",
          note: "用白話描述你想教會 AI 的流程，它就會幫你套進標準 Skill 結構。",
          advanced: {
            prompt: "我想在 .agents/skills/weekly-report/ 建立一個可攜式的 Skill。請依循 Agent Skills 開放標準（name <= 64 字元、description <= 1024 字元並加上 negative triggers、主體控制在 500 行內並把長範本拆到 references/）幫我建構完整目錄。",
            pitfalls: "預先載入／內嵌的 SKILL.md 主文（YAML frontmatter 之後）超過 24,000 bytes（24 KB）會從尾端截斷；按需讀取檔案的單次上限為 800 行或 46,080 bytes（45 KiB）；開放標準建議主文控制在 500 行內。另 Customization（Skills／Subagents／Workflows／MCP）與 Rules 各自有獨立的 20,000-token 預算，description 過長會優先被精簡。",
            compare: "跟斜線指令 /agy-customizations 是同一套知識來源；當你在自然語言裡討論建立 Skill/Rule 時會自動載入。"
          }
        },
        {
          id: "skill-plugin",
          name: "plugin",
          alias: "Plugin 封裝與管理",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "把你做好的一堆 Skills、Rules 和小工具打包成「一鍵開關」的套件，方便分享給同事或管理開關。",
          when: "自己累積了兩三個好用的專案 Skill，想整包帶去別的專案或分享給團隊時。",
          prompt: "[示意範本，請先確定專案下已有想打包的 Skill 或先請 AI 幫你建一個] 我想把目前專案的客製化設定打包成一個可隨時開關的 Antigravity Plugin 分享給同事，請先告訴我會需要哪些檔案與標準結構。",
          note: "打包成 Plugin 的最大好處是可逆性高：一鍵停用就能全部關掉，不留殘骸。",
          advanced: {
            prompt: "[示意範本，需先有 .agents/skills/ 與 rules/] 請檢查我專案下的 .agents/skills/ 與 .agents/rules/，幫我封裝成符合最新規範的 Plugin 目錄結構（包含 plugin.json、命名空間前綴檢查、README 與負面觸發確認），並說明如何在本機測試啟用與停用。",
            pitfalls: "Plugin 內的名稱與指令會帶入命名空間；建立前要確認沒有與既有全域或內建 Skill 衝突，且不要把本機密碼寫進套件內。",
            compare: "單一專案自己用直接放 .agents/ 即可；需要跨專案複用、版本管理或整組開關時再打包成 Plugin。"
          }
        },
        {
          id: "skill-guide",
          name: "antigravity-guide",
          alias: "官方百科導覽",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "內建的 Antigravity 官方使用百科，任何關於介面功能、設定檔在哪或怎麼操作都可以問它。",
          when: "忘記某個快捷鍵、不清楚設定寫在專案還是個人目錄比較優先，或想看最新功能變化時。",
          prompt: "請幫我查一下 Antigravity 官方說明裡，IDE 版、App 版跟 CLI 版分別支援哪些不同的功能，設定檔各自放在哪裡？",
          note: "不用出去 Google 找過時部落格，直接在對話問就能查離線與官方即時文件。",
          advanced: {
            prompt: "請查閱 Antigravity 官方文件（包含官方 sitemap .md 文件與 customization-discovery），說明專案層級 .agents/rules 與個人全域 ~/.gemini/config/rules 的載入優先順序、覆蓋規則以及最近 changelog 中的 IDE 相關更新。",
            pitfalls: "App 與 CLI 更新很快，遇到極新的設定鍵值時記得提醒代理連網讀取官方對應 .md 文件（例如 docs/cli/reference.md 或 docs/changelog.md），不要只靠舊印象回答。",
            compare: "官方表格將 /antigravity-guide 斜線指令列於 App 與 CLI；在 IDE 則可透過自然語言提問 Antigravity 使用方式自動觸發此 Skill。"
          }
        }
      ]
    },
    {
      id: "skill-migrate",
      title: "2. 設定遷移與文件產出",
      description: "從其他 AI 工具無痛搬家，或直接製作與檢查 Office / PDF 交付文件。",
      items: [
        {
          id: "skill-migrate-agent",
          name: "migrate-agent-settings",
          alias: "跨工具設定匯入",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "把你在 Cursor、Claude Code、Codex 或 Gemini CLI 用習慣的規則、指令與工具設定，一次搬來 Antigravity。",
          when: "以前在別的 AI 編輯器調教過一整套順手的工作流，不想從零重寫的時候。",
          prompt: "我之前在 Cursor 和 Claude Code 有整理一套寫程式規範跟常用設定，想整個搬過來 Antigravity 用，請幫我掃描並匯入打包成一個可開關的 Plugin。",
          note: "匯入後會變成單一獨立 Plugin，萬一不習慣隨時一鍵關閉即可。",
          advanced: {
            prompt: "請掃描我電腦上的 Claude Code（~/.claude/、CLAUDE.md）與 Cursor（.cursor/rules）設定，把裡面的 MCP 伺服器、自訂指令與規範檔匯入成一個名為 my-migrated-setup 的 Antigravity Plugin（位於 ~/.gemini/config/plugins/my-migrated-setup/），匯入前先列清單讓我確認有哪些項目可對應轉寫。",
            pitfalls: "這支 Skill 專門做「從其他代理工具遷移過來」；如果是要從零建立新 Plugin 或是從 Marketplace 裝現成插件，應該改用 plugin skill。",
            compare: "搬家外部工具設定用 migrate-agent-settings；把 Antigravity 自己舊版的 workflows/*.md 升級成 Skill 則用 migrate-workflows。"
          }
        },
        {
          id: "skill-migrate-wf",
          name: "migrate-workflows",
          alias: "舊版 Workflow 遷移",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "幫忙檢查有沒有舊版的 workflow 設定檔，自動幫你轉換成新版標準 SKILL.md，並把原檔就地備份成 .md.bak。",
          when: "打開以前建的專案時，發現裡面還留著舊版 .agents/workflows/（或 ~/.gemini/config/global_workflows/）資料夾。",
          prompt: "請幫我檢查目前專案與全域設定裡有沒有舊版的 workflows 設定檔，有的話幫我轉換成新版 Skills，並把原檔備份成 .md.bak。",
          note: "原檔會就地加上 .bak 副檔名保留，不用擔心轉換後找不到原始內容。",
          advanced: {
            prompt: "請掃描全域（~/.gemini/config/global_workflows/*.md、~/.gemini/config/workflows/*.md、workflows.json）與目前專案下（.agents/workflows/*.md、.agent/workflows/*.md、_agents/workflows/*.md、_agent/workflows/*.md）的舊 workflow，將每支轉換為獨立的 SKILL.md、原檔就地更名為 <name>.md.bak，並列出前後對照表。",
            pitfalls: "舊檔是就地更名為 .md.bak（不會移去別的封存資料夾），執行前請先確認該目錄沒有未提交的重要異動；另外 /migrate-workflows 斜線指令是 App 2.12.0+ 專屬，在 IDE 請用自然語言描述觸發此 Skill。",
            compare: "只針對 Antigravity 舊版 workflows/*.md 升級；若是動態 Python 多代理腳本（run_workflow）則是完全不同的 /run-workflow 指令。"
          }
        },
        {
          id: "skill-docs",
          name: "document_deliverables",
          alias: "Office 與 PDF 產出",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "幫你直接做出 Word（.docx）、Excel（.xlsx）、簡報（.pptx）或 PDF，而且會自己檢查排版有沒有切到字。",
          when: "要把會議筆記、開銷明細 CSV 或專案報告變成可以直接寄給主管／客戶的正式 Office 檔時。",
          prep: {
            action: "先點「+」→「Files」選擇 samples/monthly_expenses.csv 掛進輸入框：",
            files: [
              { label: "下載 monthly_expenses.csv", path: "samples/monthly_expenses.csv" }
            ]
          },
          prompt: "請根據我附上的這份 monthly_expenses.csv，幫我做成一份乾淨好讀的「本月報表.xlsx」，要有「明細」與「各類別加總統計」兩個分頁（統計欄請用 Excel SUMIF 公式計算），產出後幫我檢查排版正不正常。",
          note: "它會盡量用真正的試算表公式算加總，而不是寫死一個數字進去。",
          advanced: {
            prep: {
              action: "先點「+」→「Files」夾帶 samples/monthly_expenses.csv（若你有自己的公司 .xlsx 公版範本也請一併夾帶）：",
              files: [
                { label: "下載 monthly_expenses.csv", path: "samples/monthly_expenses.csv" }
              ]
            },
            prompt: "請根據我附上的 monthly_expenses.csv（若有附上範本則就地編輯該範本），生成「月度費用驗收報告.xlsx」，所有統計欄位必須使用 Excel 公式（SUM / AVERAGE / SUMIF）而非寫死數值；同時轉出一份「月度費用驗收報告.pdf」並以工具視覺檢查每一頁渲染畫面確認無文字重疊或表格截斷。",
            pitfalls: "單純的 Markdown、JSON、CSV 或互動式 HTML 網頁不需要這支 Skill；若希望依公司公版產出，務必把範本檔也一起夾帶並要求就地編輯。",
            compare: "想做出正式列印或寄給客戶的 Office / PDF 用 document_deliverables；想在瀏覽器互動操作、搜尋與複製則做成純靜態 HTML（如本導覽站）。"
          }
        }
      ]
    },
    {
      id: "skill-conv",
      title: "3. 本機對話管理",
      description: "透過本機 HTTP+JSON 介面整理、歸檔或檢索歷史對話。",
      items: [
        {
          id: "skill-conversations",
          name: "conversations",
          alias: "本機對話程式化管理",
          badge: "內建 Skill",
          badgeClass: "badge-skill",
          category: "內建 Skills",
          summary: "幫你查看、整理、重新命名、釘選、封存或刪除本機累積的 Antigravity 對話紀錄。",
          when: "對話越開越多找不到以前那串，想把練習用的舊對話批次整理封存起來時。",
          prompt: "請幫我列出最近 10 個 Antigravity 對話的標題，並把標題寫著「測試」的舊對話找出來列清單給我看，等我確認後再幫我封存。",
          note: "在請 AI 封存或刪除任何對話前，一定要先要求「列清單讓我確認」。",
          advanced: {
            prompt: "請透過本機對話管理 API 列出最近 20 筆對話的 ID、標題、工作區路徑與最後狀態，依照所屬專案分組整理給我看；針對超過兩週且標題含 test 或 scratch 的對話先標記為「建議封存候選」，經我明確核准後再批次呼叫封存。",
            pitfalls: "刪除對話是不可逆動作，絕對不要沒確認就讓腳本直接批次 delete；平時優先用 archive（封存）或 tag 分類更安全。",
            compare: "若要在對話中「引用」舊對話內容，句中直接用 @conversation: 即可；若要「管理／整理／封存」一整批對話清單，才會用到 conversations skill。"
          }
        }
      ]
    }
  ],

  multiAgentCards: [
    {
      id: "ma-subagent",
      trigger: "一件小事丟到背景做",
      name: "子代理（Subagents）",
      badge: "全方案",
      badgeClass: "badge-support",
      bestFor: "程式碼搜尋、單一測試或瀏覽器檢查等小型獨立旁支任務，不塞滿主對話上下文。",
      scales: [
        { label: "時間尺度", value: 1, max: 5, text: "秒～分鐘" },
        { label: "協作規模", value: 1, max: 5, text: "背景單線" }
      ],
      jumpChapter: "daily-core",
      jumpItem: "browser",
      jumpLabel: "看瀏覽器子代理 (/browser)"
    },
    {
      id: "ma-boost",
      trigger: "問題很難但範圍不大",
      name: "/boost",
      badge: "付費方案",
      badgeClass: "badge-caveat",
      bestFor: "難解 Bug、併發 Race condition、演算法瓶頸與需要深度驗證的棘手重構。",
      scales: [
        { label: "時間尺度", value: 2, max: 5, text: "秒～小時" },
        { label: "推理深度", value: 5, max: 5, text: "多輪挑戰驗證" }
      ],
      jumpChapter: "reference",
      jumpItem: "boost",
      jumpLabel: "看 /boost 詳細用法"
    },
    {
      id: "ma-swarm",
      trigger: "工作量大但切得開",
      name: "/swarm",
      badge: "全方案 · Preview",
      badgeClass: "badge-support",
      bestFor: "可乾淨拆成多個互不干擾檔案、模組或審查軌道的平行任務，各角色於訊息板互審。",
      scales: [
        { label: "時間尺度", value: 3, max: 5, text: "分鐘～小時" },
        { label: "平行分工", value: 4, max: 5, text: "訊息板互審" }
      ],
      jumpChapter: "multi-agent",
      jumpItem: "swarm",
      jumpLabel: "看 /swarm 詳細用法"
    },
    {
      id: "ma-teamwork",
      trigger: "幾小時到幾天的大工程",
      name: "/teamwork",
      badge: "付費方案",
      badgeClass: "badge-caveat",
      bestFor: "跨多模組大改版、架構遷移、系統模擬或長時深度研究，先鎖定規格再過審核閘門。",
      scales: [
        { label: "時間尺度", value: 5, max: 5, text: "小時～數天" },
        { label: "工程規模", value: 5, max: 5, text: "里程碑審核" }
      ],
      jumpChapter: "reference",
      jumpItem: "teamwork",
      jumpLabel: "看 /teamwork 詳細用法"
    },
    {
      id: "ma-workflow",
      trigger: "同一件事對很多檔案各做一次",
      name: "/run-workflow",
      badge: "全方案",
      badgeClass: "badge-support",
      bestFor: "用 Python 腳本編排大量檔案平行掃描、分階段管線與結構化 JSON 彙整。",
      scales: [
        { label: "時間尺度", value: 3, max: 5, text: "依批次數量" },
        { label: "編排規模", value: 5, max: 5, text: "Python 扇出" }
      ],
      jumpChapter: "multi-agent",
      jumpItem: "run-workflow",
      jumpLabel: "看 /run-workflow 詳細用法"
    }
  ],

  multiAgentMatrix: [
    {
      mode: "子代理（Subagents）",
      bestFor: "單一聚焦的旁支任務（查程式、/browser 驗收、跑單一測試）",
      coordination: "在背景獨立上下文執行，完成後回報給主代理（自動派發或 @subagent）",
      verification: "由主代理檢查子代理回覆內容",
      horizon: "秒～分鐘",
      planTier: "全方案",
      surfaces: "App、CLI、IDE 擴充套件、獨立版 Antigravity IDE"
    },
    {
      mode: "/boost",
      bestFor: "難解 Bug、Race condition、演算法與棘手局部重構",
      coordination: "編排器驅動「實作 → 挑戰找碴 → 修復 → 再驗證」多輪管線",
      verification: "獨立改進代理試圖攻破先前方案並跑真實測試，再由編排器抽檢",
      horizon: "秒～小時",
      planTier: "付費方案",
      surfaces: "App、CLI、IDE 擴充套件、獨立版 Antigravity IDE"
    },
    {
      mode: "/swarm",
      bestFor: "可乾淨拆成獨立檔案、套件或審查軌道的平行任務",
      coordination: "協調者拆派具名 Worker（如 @parser）於共享訊息板同步協作",
      verification: "專屬 @verifier Worker 審查 Diff 並跑完整測試後簽核",
      horizon: "分鐘～小時",
      planTier: "全方案（Preview，配額消耗較快）",
      surfaces: "官方列 App / CLI（獨立版 IDE 可實測啟動；擴充走 agy）"
    },
    {
      mode: "/teamwork",
      bestFor: "多里程碑專案、全倉架構遷移、系統模擬與深度研究",
      coordination: "先做範圍訪談，由 Sentinel 與 Project Orchestrator 依里程碑分工（於 ~/teamwork_projects/）",
      verification: "每個里程碑皆設獨立 Critic、Challenger、Auditor、Success Auditor 閘門",
      horizon: "小時～數天",
      planTier: "付費方案",
      surfaces: "App、CLI、IDE 擴充套件、獨立版 Antigravity IDE"
    },
    {
      mode: "/run-workflow",
      bestFor: "大量同質檔案平行處理、固定步驟階段管線與重複自動化",
      coordination: "主代理撰寫 Python 腳本（parallel() / pipeline()），各子代理回傳 JSON Schema 結果",
      verification: "由腳本控制固定「審查者 → 修復者」迴圈與第二階段交叉驗證彙總",
      horizon: "分鐘～數小時（依批次數量）",
      planTier: "全方案",
      surfaces: "官方列 App / CLI（獨立版 IDE 可直接呼叫；擴充走 agy）"
    }
  ],

  swarmDemoShowcase: {
    title: "壓軸實戰 Demo：用 /swarm 拆 4 個角色打造天際滑翔小遊戲（Sky Glider）",
    intro: "文字改寫或報表練習太小、看不出多代理怎麼「同時改程式又不互相踩檔」？這個零套件依賴的 HTML5 Canvas 天際滑翔小遊戲（samples/swarm-sky-glider/）示範了標準 /swarm 分工：@coordinator 只負責拆任務與驗收，將地形數學、物理引擎、關卡介面與單元測試拆給 4 位互不重疊的 Worker。",
    livePlayUrl: "samples/swarm-sky-glider/index.html",
    readmeUrl: "samples/swarm-sky-glider/README.md",
    coordinatorNote: "只負責拆工作、驗收，不自己寫程式；沒事做就睡著不花 token",
    roles: [
      {
        id: "world",
        handle: "@world",
        roleTitle: "地形數學與天空繪圖",
        badge: "純 ES 模組 + Canvas",
        badgeClass: "badge-support",
        owns: [
          "samples/swarm-sky-glider/src/terrain_math.js",
          "samples/swarm-sky-glider/src/world.js"
        ],
        avoids: "不碰 player.js、gameplay.js、main.js 與 index.html",
        doneCriteria: "將地形高度／斜率數學、8 顆水晶生成點與 3 種天空主題（晨曦、正午、黃昏）抽為無 DOM 依賴的純 ES 模組；Canvas 2D 完成雲層、地形與著陸平台渲染及 T 鍵切換。"
      },
      {
        id: "physics",
        handle: "@physics",
        roleTitle: "滑翔物理與攝影機",
        badge: "運動與碰撞邏輯",
        badgeClass: "badge-skill",
        owns: [
          "samples/swarm-sky-glider/src/player.js"
        ],
        avoids: "不改寫 terrain_math.js 地形公式，不碰 gameplay.js 與 UI HUD",
        doneCriteria: "實作升力、重力、俯仰控制（WASD / 方向鍵）、加速／煞車、平滑攝影機跟隨，以及依據地形高度與著陸平台判定的安全降落／墜毀邏輯。"
      },
      {
        id: "gameplay",
        handle: "@gameplay",
        roleTitle: "收集機制、音效與 HUD",
        badge: "互動介面整合",
        badgeClass: "badge-ide",
        owns: [
          "samples/swarm-sky-glider/src/gameplay.js",
          "samples/swarm-sky-glider/src/main.js",
          "samples/swarm-sky-glider/index.html"
        ],
        avoids: "不直接改寫地形公式或物理引擎內部參數，僅呼叫雙方匯出 API",
        doneCriteria: "管理 8 顆水晶收集與可選 Web Audio 音效（瀏覽器阻擋時安全降級）、更新 HUD（高度、速度、水晶 X/8、天空主題、著陸狀態、R 重開）與手機觸控按鈕，零 console error。"
      },
      {
        id: "verifier",
        handle: "@verifier",
        roleTitle: "單元測試與總驗收",
        badge: "唯讀測試簽核",
        badgeClass: "badge-caveat",
        owns: [
          "samples/swarm-sky-glider/tests/world_math.test.mjs"
        ],
        avoids: "禁止代改 @world / @physics / @gameplay 的實作檔案；發現錯誤只回報給對應角色修正",
        doneCriteria: "撰寫並執行 node --test tests/world_math.test.mjs 驗證地形決定性、3 種天空切換與 8 顆水晶均高於地形；確認本地 HTTP 伺服器試玩畫面與 console 零錯誤後回報 @coordinator。"
      }
    ],
    buildFromScratchPrompt: "/swarm 請擔任 @coordinator（只負責拆任務與驗收，不自己寫程式，沒事做就等通知不浪費 token），在一個新資料夾從零打造零套件依賴（無 npm install、無外部 CDN）的 HTML5 Canvas 天際滑翔小遊戲「Sky Glider」，並依檔案所有權拆給 4 位角色平行協作：\n1. @world：擁有 src/terrain_math.js 與 src/world.js（不可碰其他檔）。terrain_math.js 需為純 ES 模組（無 DOM 依賴），匯出決定性地形高度／斜率、8 顆高於地形的水晶座標與 3 種天空主題（晨曦、正午、黃昏）；world.js 繪製天空、雲朵、地形與著陸平台（支援 T 鍵切換天空）。\n2. @physics：擁有 src/player.js（不可碰地形公式與 UI）。實作滑翔翼升力、WASD / 方向鍵俯仰操縱、加速／煞車、平滑攝影機與安全著陸判定。\n3. @gameplay：擁有 src/gameplay.js、src/main.js 與 index.html。串接 8 顆水晶收集、安全可選的 Web Audio 音效（無音訊權限時靜默不報錯）、HUD（高度、速度、水晶 X/8、天空主題、著陸狀態、R 重開）與手機觸控按鍵。\n4. @verifier：擁有 tests/world_math.test.mjs，禁止修改其他角色的實作檔。撰寫 node:test 單元測試驗證地形數學與水晶高度，全部通過並檢查無語法與執行期錯誤後再向 @coordinator 簽核。",
    extendStarterPrompt: "/swarm 請擔任 @coordinator（只負責拆工作與驗收，不自己寫程式），基於現有的 @samples/swarm-sky-glider/ 專案平行擴充 3 項新功能，並嚴格維持 4 角色檔案所有權互不衝突：\n1. @world（限改 src/terrain_math.js、src/world.js）：新增第 4 種「極光」天空主題與動態星點／風向粒子視覺，並保持 terrain_math.js 純 ES 模組無 DOM 依賴。\n2. @physics（限改 src/player.js）：加入高空順風／側風風切擾動物理，讓不同高度區的滑翔手感更有層次。\n3. @gameplay（限改 src/gameplay.js、src/main.js、index.html）：新增飛行計時器與 localStorage 最佳通關紀錄榜（收齊 8/8 水晶且安全降落才計入）。\n4. @verifier（限改 tests/world_math.test.mjs）：補上第 4 種天空主題與風切參數測試，執行 node --test tests/world_math.test.mjs 全數通過並以本地 HTTP 確認試玩正常後回報。",
    browserVerifyPrompt: "/browser 請先確認已在專案根目錄開啟本地靜態伺服器（python3 -m http.server 8080），接著打開 http://127.0.0.1:8080/samples/swarm-sky-glider/ 實地驗收：\n1. 確認畫布（canvas）有正常渲染且寬高大於 0。\n2. 確認 HUD 正確顯示 0/8 水晶、高度／速度與目前天空主題。\n3. 模擬按下 T 鍵兩次，確認天空主題文字有依序切換；按下 R 鍵可重開。\n4. 分別檢查桌面版（1280x800）與手機版（375x812）皆無水平捲軸破版，且 console 與 pageerror 必須為 0。"
  },

  advancedNoUiItems: [
    {
      id: "swarm",
      name: "/swarm <task>",
      alias: "官方列 App / CLI（Preview，多角色看板平行協作）",
      badge: "全方案 · Preview",
      badgeClass: "badge-support",
      category: "多代理進階指令",
      summary: "派出一組各自獨立工作的 AI 小幫手（例如一位寫程式、一位寫測試、一位當審查員），在共享訊息板上分頭並進。",
      when: "處理可乾淨拆成 2～4 個互不干擾檔案的平行任務時（詳見上方支援範圍與 IDE 實測說明）。",
      prompt: "/swarm 我想同時幫這三個互相獨立的網頁區塊（頁首導覽、搜尋視窗、速查表過濾）加上檢查並補上說明文字，請各派一位小幫手負責一塊，再派一位檢查員統一驗收，完成後再一起回報給我。",
      note: "全方案免費可用（Preview 階段，配額消耗較快）；官方具側邊 Swarm 看板與 CLI /swarm board（Alt+S）。",
      advanced: {
        prompt: "[示意範本，請替換為你的模組清單] /swarm 請幫我同時重構 src/api/ 下三個互不衝突的模組（users.py、orders.py、billing.py）：各派一位 worker 負責修改與補測試（明確切分檔案所有權），再派一位 @verifier 在修改後跑完整 pytest 套件驗證相容性，過程中每個階段彙整進度回報給我。",
        pitfalls: "1) 兩位 worker 不可編輯同一支檔案（除非啟用隔離工作複本）；2) 第三方 IDE 擴充套件（VS Code / JetBrains 等）不在官方清單且缺少專用 Swarm 看板，改用終端機 agy 或 agy acp 才會有完整看板體驗。",
        compare: "單次可平行拆檔任務用全方案可用的 /swarm；需要跨日、先鎖定規格與專屬工作區的多里程碑工程用 /teamwork（付費方案）；固定步驟大量扇出腳本則用 /run-workflow。"
      }
    },
    {
      id: "run-workflow",
      name: "/run-workflow",
      alias: "官方列 App / CLI · Python 多代理編排腳本",
      badge: "全方案",
      badgeClass: "badge-support",
      category: "多代理進階指令",
      summary: "讓 AI 寫一支 Python 小腳本，用程式精準控制幾十個子任務「平行處理 → 分階段過濾 → 最後彙總」。",
      when: "要對數十個檔案做「一模一樣的平行檢查」，或執行固定步驟的 parallel() / pipeline() 並回傳結構化結果時。",
      prompt: "/run-workflow 請幫我寫一個工作流腳本，平行檢查目前資料夾裡每一個文件檔案的標題、連結與錯字，最後彙總成一張檢查報告給我看。",
      note: "全方案可用且可將好用的 Python 工作流腳本存檔重用；超過五六個高度重複的平行檢查才划算。",
      advanced: {
        prompt: "[示意範本，請替換為你的掃描目錄] /run-workflow 請先讀取 run-workflow skill 規範，撰寫一支 Python workflow 腳本平行掃描 src/ 底下的所有模組，分別檢查未關閉的檔案句柄與潛在 race condition，並在第二階段交叉驗證後彙總成依嚴重度排序的報告。",
        pitfalls: "第三方 IDE 擴充套件不在官方支援介面之列（可改於終端機執行 agy 或透過 agy acp）；若需要各代理在過程中動態討論互審，請改用 /swarm 而非寫死在腳本裡；另別拿它取代單一 subagent 就能解決的簡單任務。",
        compare: "工作步驟有固定程式碼管線、需要大量 fan-out 與 JSON 結構化彙整時用 /run-workflow；需要各角色在訊息板上靈活對話討論與互審時用 /swarm。"
      }
    }
  ],

  editorFeatures: [
    {
      id: "ide-tab",
      name: "Antigravity Tab",
      alias: "獨立版 IDE 專屬（Autocomplete / Supercomplete / Tab to Jump / Tab to Import）",
      badge: "獨立版 IDE 專屬",
      badgeClass: "badge-ide",
      category: "IDE 編輯器操作",
      summary: "打程式時在游標處主動浮現灰字建議，按一下 Tab 就幫你補完下一行、補上 import，甚至跳到下一個要改的地方。",
      when: "在編輯器實際寫程式時，先打一行註解再換行停頓半秒，讓它自動接續寫出實作（注意：不要把這段貼進右側聊天室）。",
      prep: {
        action: "打開一支 .py 編輯器檔案，直接在檔案裡輸入下方這行註解（勿貼進聊天框），換行停頓半秒即可按 Tab 接受建議：",
        files: []
      },
      prompt: "# 在 .py 編輯器裡輸入（勿貼聊天室）：\n# 寫一個小函式：把使用者的英文名字去掉前後空白，並把每個單字第一個字改成大寫",
      note: "常用按鍵：Tab 整段接受、Esc 取消、Ctrl+→（macOS 為 ⌘+→）只接受下一個字。審閱整段 Diff 時可用 Alt+Enter 接受／Alt+Shift+Enter 退回。",
      advanced: {
        prompt: "# 在 .py 編輯器裡輸入（勿貼聊天室）：\n# 撰寫一個函式：解析 ISO-8601 時間字串，若無時區資訊則預設為 Asia/Taipei，並處理空字串與格式錯誤時回傳 None（附型別標註）",
        pitfalls: "Antigravity Tab 與 Ctrl+I 主要是獨立版 Antigravity IDE 的體驗（VS Code 擴充套件改用 Ctrl+L 開側邊欄、Visual Studio 使用 Ctrl+\\ 組合鍵）；此外別在跨多檔的大架構重構時苦等 Tab 補全。",
        compare: "完全不打斷寫碼節奏的「被動式」輔助；想主動下文字指令改寫特定區塊時，改按 Ctrl+I / Cmd+I。"
      }
    },
    {
      id: "ide-inline",
      name: "Inline Command（Ctrl+I / ⌘+I）",
      alias: "獨立版 IDE 游標處行內編輯與生成",
      badge: "獨立版 IDE 專屬",
      badgeClass: "badge-ide",
      category: "IDE 編輯器操作",
      summary: "在編輯器框選一段程式按 Ctrl+I（macOS 為 ⌘+I），用一句自然語言就能原地改寫、解釋或補註解；沒框選就是在游標處生新碼。",
      when: "只針對眼前這一個函式或這幾行排版做快速調整，不想在右側聊天室拉出一長串紀錄時。",
      prep: {
        action: "先在編輯器開一個練習檔貼上以下函式，滑鼠框選整段後按 Ctrl+I（macOS 為 ⌘+I），再輸入下方 Prompt：",
        snippet: "def normalize(items):\n    res = []\n    for x in items:\n        if x:\n            res.append(x.strip())\n    return res"
      },
      prompt: "幫這段程式碼加上清楚好懂的繁體中文註解，並把變數名稱改得更有意義。",
      note: "修改完會在原位出現紅綠 Diff（可按 Alt+Enter 接受、Alt+Shift+Enter 退回，或按 Ctrl+Alt+M / ⌘+Option+M 留下行內審閱註解）。",
      advanced: {
        prompt: "把這段多層巢狀 if/else 改寫成提前 return（early return）的結構，補齊 Python type hints 與 Google-style docstring，並保持完全相同的邊界回傳值。",
        pitfalls: "Ctrl+I 專注在「單一檔案的選取區」，不要用它要求修改其他檔案或執行終端測試；跨檔任務請回到右側 Agent 面板。",
        compare: "Tab 是 AI 猜你要寫什麼；Ctrl+I 是你明確下達局部改寫指令；右側欄則是多步驟協作與跑指令。"
      }
    },
    {
      id: "ide-lenses",
      name: "Code Lenses & Diagnostic Auto-Fix",
      alias: "函式快捷動作與錯誤一鍵修復",
      badge: "IDE 專屬",
      badgeClass: "badge-ide",
      category: "IDE 編輯器操作",
      summary: "在函式上方直接點選 Refactor / Write Tests / Explain Code，或看到紅線報錯時點燈泡一鍵請 AI 診斷並修好。",
      when: "寫完一支函式想馬上補測試、看不懂某個類別在幹嘛，或編輯器底下出現紅色波浪底線報錯時。",
      prep: {
        action: "當編輯器出現紅色錯誤底線、或開啟 Problems 面板點選 Fix with Antigravity 後，可在接續對話補上這句限制：",
        snippet: "def add_tax(price: int) -> float:\n    return pric * 1.05  # 拼錯變數名稱 pric，編輯器會立刻出現紅線未定義錯誤"
      },
      prompt: "請幫我修好這處紅色錯誤，但請從原本的變數或型別定義修正，不要只用註解或 ignore 遮掉警告。",
      note: "紅線報錯時把「不要敷衍繞過」講清楚，AI 就會從源頭修乾淨。",
      advanced: {
        prompt: "請診斷 Problems 面板中的這處型別不相容錯誤，從上游資料結構或介面定義補齊正確型別，禁止使用 Any、as any 或 # type: ignore 繞過，修完後重新確認診斷面板歸零。",
        pitfalls: "有些自動修復會圖方便加上 any 或忽略註解把紅線藏起來；點選自動修復後若不滿意，可在接續對話明確禁止偷懶寫法。",
        compare: "Code Lenses 把常見動作（重構／補測試／解釋）變成一鍵按鈕；Diagnostic Auto-Fix 則是把編譯器／Linter 錯誤訊息自動打包餵給代理。"
      }
    }
  ],

  comboPlaybook: {
    title: "三階段接力流程：/plan /grill-me → /swarm → /boost",
    intro: "規劃期可以同一句疊加，執行期則改採分回合接力——先定藍圖、再平行開發、最後局部精修，既省額度又能維持穩定品質。",
    warningTitle: "避雷提醒：不要在同一句同時輸入 /boost /swarm",
    warningBody: "同一句可以疊加 /plan /grill-me（官方推薦的規劃組合）；但 /boost 與 /swarm 都是頂層多代理編排模式，寫在同一句容易互相搶奪主導權或重複消耗配額，正確做法是分回合接力。",
    stages: [
      {
        id: "combo-stage-1",
        stepLabel: "第 1 回合（規劃期）",
        title: "/plan /grill-me：訪談定規格、切好模組邊界",
        summary: "同一句疊加 /plan 與 /grill-me，讓 AI 先逐題訪談釐清需求、檔案切分與驗收標準，最後產出可審閱計畫書（幾乎不耗多代理配額）。",
        prompt: "/plan /grill-me 我想做出一個 [你的目標，例如：互動式任務看板網頁]，請先一次一題訪談我確認核心功能、檔案模組切分與驗收標準，對齊後再產出實作計畫書給我審閱。",
        when: "動手寫程式前，先把需求模糊點與檔案所有權邊界對齊，確保後續 /swarm 不會互相踩檔。",
        note: "這個回合只做唯讀訪談與規劃，先確認藍圖再進入平行施工最省額度。"
      },
      {
        id: "combo-stage-2",
        stepLabel: "第 2 回合（平行開發）",
        title: "/swarm：照計畫多檔平行開工＋@verifier 驗收",
        summary: "計畫確認後，另開一輪輸入 /swarm，由 @coordinator 按模組分派命名工人平行開發，並配一位 @verifier 獨立跑測試與驗收。",
        prompt: "/swarm 請依照剛剛確認好的計畫分工實作：每個獨立模組各派一位具名 worker 負責（嚴禁改動其他模組檔案），再派一位 @verifier 唯讀審查差異並執行測試驗證全部通過後才回報。",
        when: "模組已經切乾淨，想一次平行完成多支檔案與對應測試時。",
        note: "把「嚴禁踩檔」與「可執行測試指令」寫清楚，平行輸出品質最穩。"
      },
      {
        id: "combo-stage-3",
        stepLabel: "第 3 回合（局部精修）",
        title: "/boost：針對單一難解 Bug 或細節做深度兩輪打磨",
        summary: "若 /swarm 跑完後發現其中某個演算法、併發狀態或 UI 排版細節不夠理想，再單獨對那一塊發動 /boost 進行初版＋挑毛病兩輪深度精修。",
        prompt: "/boost 剛剛做出來的 [某個模組／特定功能] 還有瑕疵（例如：[具體描述問題或邊界條件]），請幫我深入排查根本原因，反覆挑戰修正並驗證至全部通過。",
        when: "多數模組已經到位，只剩 1 個棘手問題或最後細節需要深度打磨時。",
        note: "把 /boost 留給最後單點難題，就不會讓整個專案都以高消耗模式重跑。"
      }
    ]
  },

  setupGuide: {
    officialVisualNote: {
      title: "關於互動式版面圖解與官方截圖對照",
      body: "本頁以可點擊、支援淺／深色與手機版縮放的互動式四區塊版面圖與權限卡片輔助快速定位；若需要對照最新官方介面真實截圖與詳細選項，請搭配官方文件檢視：",
      links: [
        {
          label: "官方 Settings 設定說明（antigravity.google/docs/settings）",
          url: "https://antigravity.google/docs/settings"
        },
        {
          label: "官方 Permissions 權限說明（antigravity.google/docs/permissions）",
          url: "https://antigravity.google/docs/permissions"
        }
      ]
    },
    installSteps: [
      {
        id: "setup-step-download",
        stepLabel: "步驟 1",
        title: "下載 Antigravity IDE (Standalone)，別跟 App / CLI 搞混",
        badge: "必看避雷",
        badgeClass: "badge-caveat",
        summary: "前往官網 https://antigravity.google/download 下載桌機版編輯器時，請務必認明「Antigravity IDE (Standalone)」。官網頁面最上方常同時列出 Antigravity App 與 Antigravity CLI，若目標是本手冊介紹的程式碼與檔案工作區編輯器體驗，請選擇 Standalone IDE 版本。",
        details: [
          "Windows 使用者：請依處理器架構選擇 x64（多數 Intel / AMD 筆電桌機）或 ARM64（Snapdragon 等 ARM 裝置）。",
          "macOS 使用者：請先點左上角蘋果選單「關於這台 Mac」確認晶片為 Apple Silicon（M 系列）或 Intel，再下載對應安裝檔。"
        ],
        tip: "下載完畢後依一般軟體安裝即可（macOS 拖進 Applications、Windows 執行安裝程式）。"
      },
      {
        id: "setup-step-login",
        stepLabel: "步驟 2",
        title: "用個人 Gmail 帳號登入（免填 API Key）",
        badge: "帳號安全",
        badgeClass: "badge-support",
        summary: "首次啟動會引導你登入 Google 帳號。建議使用「個人 Gmail 帳號（@gmail.com）」，登入完成即可直接使用內建模型額度，不需要另外去申請或貼上 API Key。",
        details: [
          "避免使用學校帳號或公司 Google Workspace 組織帳號：受管組織帳號常預設限制部分 AI 功能，且依官方權限文件，Auto 權限預設目前不開放給企業／商業帳號（包含 Gemini Enterprise）。",
          "若未來升級 Google AI Pro / Ultra 方案，只要登入同一個個人帳號即可解鎖較高配額與 Orchestrator / Executor 角色分配。"
        ],
        tip: "個人 Gmail 與 Gemini App 的額度／權限控管相互獨立，放心登入不會影響日常信箱。"
      },
      {
        id: "setup-step-folder",
        stepLabel: "步驟 3",
        title: "建立乾淨空白資料夾（或下載本教學倉庫），再用 File → Open Folder 開啟",
        badge: "沙盒安全",
        badgeClass: "badge-skill",
        summary: "千萬不要直接打開「桌面」或「整個家目錄」！剛裝好時請先新建空白資料夾（例如 my-first-ai-project）測試環境；若要跟著「5 分鐘快速上手」練 @samples/... 與 /swarm，則請開啟下載的本教學倉庫資料夾 antigravity-ide-guide/。",
        details: [
          "取得練習倉庫步驟：前往 GitHub → 點「Code → Download ZIP」→ 解壓縮取得 antigravity-ide-guide/ → 在 IDE 點 File → Open Folder 開啟它。",
          "只開啟專屬專案資料夾能把 AI 的讀取與搜尋範圍限定在該工作區內，既安全又不會被電腦其他檔案干擾。"
        ],
        tip: "這步做對，後續用 @ 搜尋檔案與開啟 Terminal Sandbox 都會乾淨精準得多。"
      },
      {
        id: "setup-step-cross-review",
        tier: "advanced",
        stepLabel: "選用進階",
        title: "同場加映：在 IDE 內加裝 Claude Code / Codex 擴充套件做交叉審查",
        badge: "雙模型協作",
        badgeClass: "badge-ide",
        summary: "Antigravity IDE 相容主流編輯器擴充生態。熟手常會在左側 Extensions 商店額外安裝 Claude Code 或 Codex 擴充套件：主力開發交給 Antigravity Agent，寫完重大模組再請另一套擴充套件從旁做跨模型 Code Review，互補盲點。",
        details: [
          "完全屬於選用技巧——剛起步的新手先專心用好 Antigravity 內建面板即可，不必一次裝滿擴充套件。"
        ],
        tip: "擴充套件建議只裝目前真的要用的，避免右側或左側圖示過多分散注意力。"
      }
    ],
    layoutZones: {
      heading: "四區塊介面配置圖與 Secondary Side Bar 動線",
      intro: "Antigravity IDE 把工作畫面分成左、中、右與最右側圖示列 4 個清楚區塊。學會把 AI 對話與終端機集中到右側，寫作與寫程式視野最寬敞：",
      zones: [
        {
          id: "zone-explorer",
          zoneTag: "① 左側欄",
          title: "Files Explorer（檔案總管）",
          enTitle: "Files Explorer",
          badge: "資料夾樹",
          description: "顯示目前 File → Open Folder 開啟的專案資料夾與檔案清單，點選檔案會在中間編輯區開啟。",
          highlights: ["新增／重新命名檔案", "拖曳檔案進編輯器或 AI", "確認目前工作區根目錄"]
        },
        {
          id: "zone-editor",
          zoneTag: "② 中央主區",
          title: "Editor（文件與程式碼編輯器）",
          enTitle: "Editor",
          badge: "核心工作區",
          description: "閱讀報告、改寫 Markdown、預覽紅綠修改差異（Diff）以及直接按 Ctrl+I / Cmd+I 行內改寫的地方。",
          highlights: ["支援多頁籤並排", "Accept / Reject 差異審查", "Antigravity Tab 智慧補全"]
        },
        {
          id: "zone-agent",
          zoneTag: "③ 右側 AI 面板",
          title: "Right Agent Panel（AI 對話、模型與思考強度）",
          enTitle: "Right Agent Panel",
          badge: "Secondary Side Bar",
          description: "與代理對話、貼上自然語言 Prompt、用 + / @ / / 鎖定檔案與模式，並在輸入框下方切換模型與 Thinking Level（Low / Medium（預設）/ High，支援 Extra）。",
          highlights: ["Model 切換＋Low / Medium / High / Extra", "Queued Messages 自動排隊", "Accept / Run 動作審批按鈕"]
        },
        {
          id: "zone-strip",
          zoneTag: "④ 最右側窄欄",
          title: "Far-Right Agent Icons（代理與工具圖示列）",
          enTitle: "Far-Right Agent Icons",
          badge: "快速切換",
          description: "收納 AI Agent、擴充工具與終端機等圖示按鈕，點一下即可快速展開或收合右側面板。",
          highlights: ["一鍵開關 AI 面板", "切換多代理與對話紀錄", "可拖曳調整面板停靠位置"]
        }
      ],
      secondarySideBarTip: {
        title: "新手介面必調技巧：把 AI 對話與終端機移到右側（Secondary Side Bar）",
        menuPath: "View → Appearance → Secondary Side Bar",
        summary: "預設打開有時 AI 面板或終端機佔在左側／下方會擠壓閱讀空間。建議從上方選單開啟 View → Appearance → Secondary Side Bar（或直接將面板圖示拖曳到右側邊欄），做到「左看檔案目錄、中看文章程式碼、右跟 AI 對話」的黃金三欄。",
        detail: "小技巧：若覺得右側面板太窄或太寬，把滑鼠移到面板與編輯器之間的分隔線即可左右拖拉；寫長 Prompt 時也更不容易換行擠成一團。"
      }
    },
    permissionPresets: {
      heading: "權限預設（Permission Presets）與細部規則（Allow / Ask / Deny）",
      intro: "剛裝好最怕 AI 還沒問過你就亂改檔或亂跑指令。Antigravity 提供 3 種權限預設模式與 3 層規則控制，新手務必從最安全的 Request Review 起步：",
      presets: [
        {
          id: "preset-request-review",
          name: "Request Review",
          subtitle: "預設最安全 · 新手首選",
          isDefault: true,
          badge: "預設推薦",
          badgeClass: "badge-support",
          summary: "AI 唯讀瀏覽檔案通常直接進行，但只要涉及「寫入／修改檔案、執行終端指令、讀取外部網頁或呼叫外部 MCP 工具」，都會先跳出確認按鈕等你點頭。",
          bestFor: "所有剛入門的新手、正式專案、含有重要資料或需要完全掌控改動的工作區。"
        },
        {
          id: "preset-auto",
          name: "Auto",
          subtitle: "平衡模式 · 日常開發順手",
          isDefault: false,
          badge: "平衡自動",
          badgeClass: "badge-skill",
          summary: "允許工作區內常見的例行檔案讀寫與安全測試指令自動執行，減少頻繁點擊；但遇到越界存取、危險指令或高風險外部操作仍會停下來詢問。",
          bestFor: "個人帳號熟悉專案結構後日常開發使用（注意：依官方權限文件，Auto 預設目前不開放給企業／商業帳號，含 Gemini Enterprise）。"
        },
        {
          id: "preset-turbo",
          name: "Turbo",
          subtitle: "高自主模式 · 僅限沙盒／實驗",
          isDefault: false,
          badge: "高自主 · 慎用",
          badgeClass: "badge-caveat",
          summary: "大幅減少停下來詢問的次數，讓代理連續完成寫檔、安裝依賴與執行指令。",
          bestFor: "僅建議用在「完全空白的實驗資料夾」或已做好 Git 版本備份／獨立沙盒環境，切勿對著重要個人文件資料夾開啟。"
        }
      ],
      ruleGroups: [
        {
          action: "Allow",
          pillClass: "rule-allow",
          meaning: "直接放行，不跳通知",
          example: "例如 read_file（讀取目前工作區內的文字檔與程式碼）"
        },
        {
          action: "Ask",
          pillClass: "rule-ask",
          meaning: "執行前暫停，等你按 Accept / Run",
          example: "例如 write_file、command(...)、read_url、execute_url、download_url、mcp(...)"
        },
        {
          action: "Deny",
          pillClass: "rule-deny",
          meaning: "一律禁止，不讓 AI 執行",
          example: "例如鎖住特定高風險指令（rm -rf、推送遠端或讀取敏感目錄）"
        }
      ],
      ruleTargets: [
        { token: "read_file", defaultAction: "Allow", desc: "讀取工作區內的檔案內容" },
        { token: "write_file", defaultAction: "Ask", desc: "新增或修改檔案（Request Review 下先問）" },
        { token: "command(...)", defaultAction: "Ask", desc: "在終端機執行 Shell / Python / Node 指令" },
        { token: "read_url", defaultAction: "Ask", desc: "連網抓取指定網域網頁內容" },
        { token: "execute_url", defaultAction: "Ask", desc: "瀏覽器子代理開啟或導向指定網域" },
        { token: "download_url", defaultAction: "Ask", desc: "瀏覽器代理自指定網域下載檔案" },
        { token: "mcp(...)", defaultAction: "Ask", desc: "呼叫已連接的外部 MCP 伺服器工具" }
      ]
    },
    sharedSettings: [
      {
        id: "setting-thinking",
        title: "Model 與 Thinking Level（Low / Medium（預設）/ High／Extra）",
        badge: "IDE + App 共用",
        badgeClass: "badge-skill",
        summary: "聊天輸入框下方可直接調整模型與思考深度（預設為 Medium，部分進階模型支援 Extra）：",
        detail: "日常查檔或文字微調選 Low / Medium 回應最快；複雜架構規劃或跨檔除錯切到 High（或支援模型上的 Extra），讓代理多想幾步再動手。"
      },
      {
        id: "setting-orchestrator",
        title: "Orchestrator / Executor 雙角色分工（Pro / Ultra 方案）",
        badge: "IDE + App 共用",
        badgeClass: "badge-ide",
        summary: "將「總規劃（Orchestrator）」與「實際執行（Executor）」分配給不同強弱的模型：",
        detail: "由高推理模型擔任 Orchestrator 拆解藍圖與審查結果，把大量重複改檔或測試執行交給速度較快的 Executor，兼顧品質與額度續航（Google AI Pro / Ultra 方案適用）。"
      },
      {
        id: "setting-sandbox",
        title: "Terminal Sandbox 與非工作區檔案邊界",
        badge: "IDE 預設關閉 · App 預設啟用",
        badgeClass: "badge-caveat",
        summary: "把終端指令與讀寫範圍隔離在工作區沙盒內（IDE 與 App 的預設行為不同）：",
        detail: "依官方設定文件，Antigravity IDE 的 Terminal Sandbox 目前預設關閉且支援 macOS（sandbox-exec）與 Linux（kernel namespaces），可在設定手動開啟（啟用 Strict Mode 時會自動開啟並封鎖網路）；Antigravity App 則在 Request Review / Auto 下支援自動啟用（macOS / Linux / Windows 11 24H2+）。"
      },
      {
        id: "setting-queue",
        title: "Queued Messages（AI 執行中送出的訊息自動排隊）",
        badge: "IDE + App 共用",
        badgeClass: "badge-support",
        summary: "代理正在跑指令或改檔時，不用苦等它停下來才能打下一句：",
        detail: "當你於執行期間繼續送出補充指令，訊息會進入 Queued Messages 排隊，等目前步驟告一段落自動接續處理，不會硬生生打斷進行中的步驟。"
      }
    ],
    firstRunCallout: {
      title: "首次操作必懂：Accept / Run 審批按鈕，以及 macOS 終端機「看不到密碼」正常現象",
      items: [
        "看到 Accept / Run 別慌：修改檔案時會出現 Accept（套用變更）與 Reject（退回原狀）；執行指令前會出現 Run（確認執行）按鈕。先掃一眼要跑的指令或紅綠差異再按確認，就能全程掌握控制權。",
        "macOS 輸入 sudo 密碼沒有星號不是當機：如果首次安裝工具需要執行 sudo 指令，終端機要求輸入 Mac 開機密碼時，螢幕上不會出現任何圓點或星號（*），這是 macOS 的安全隱藏機制——直接盲打完整密碼並按 Enter 鍵即可。"
      ]
    },
    appVsIdeSettings: {
      heading: "IDE + App 共用設定 vs App 專屬設定（Standalone IDE 別找錯！）",
      intro: "很多教學同時提到 Antigravity App 與 Standalone IDE，但兩者設定項目並非 100% 相同，下表幫你分清楚：",
      rows: [
        {
          setting: "Permission Preset（Request Review / Auto / Turbo）",
          scope: "IDE + App 共用",
          scopeClass: "badge-support",
          ideStatus: "有（設定與輸入區）",
          note: "決定寫檔、終端指令與外部存取是否逐項確認"
        },
        {
          setting: "Allow / Ask / Deny 規則（含 read_url / execute_url / download_url）",
          scope: "IDE + App 共用",
          scopeClass: "badge-support",
          ideStatus: "有（Settings → Permissions）",
          note: "針對指令前綴、網頁瀏覽／下載或 MCP 建立規則"
        },
        {
          setting: "Model & Thinking（Low / Medium [預設] / High / Extra）＋ Orchestrator / Executor",
          scope: "IDE + App 共用",
          scopeClass: "badge-support",
          ideStatus: "有（面板與模型設定）",
          note: "Pro / Ultra 方案可啟用規劃／執行雙模型分工"
        },
        {
          setting: "Terminal Sandbox 與工作區外存取保護",
          scope: "IDE + App（預設不同）",
          scopeClass: "badge-skill",
          ideStatus: "IDE 預設關閉（支援 macOS / Linux，可手動或隨 Strict Mode 開啟）",
          note: "防止終端指令與檔案讀寫誤觸非工作區路徑"
        },
        {
          setting: "Queued Messages（執行期間訊息排隊）",
          scope: "IDE + App 共用",
          scopeClass: "badge-support",
          ideStatus: "有（佇列自動支援）",
          note: "AI 忙碌時可先送出下一項補充要求排隊"
        },
        {
          setting: "Interface Layout（Knowledge Work vs Software Engineering）",
          scope: "僅 App 專屬",
          scopeClass: "badge-caveat",
          ideStatus: "Standalone IDE 無此切換",
          note: "Knowledge / Engineering 切換僅限 App；IDE 用 View → Appearance 調整面板"
        },
        {
          setting: "Prevent Sleep（執行任務時防止電腦休眠）",
          scope: "僅 App 專屬",
          scopeClass: "badge-caveat",
          ideStatus: "Standalone IDE 無此開關",
          note: "在 IDE 跑長時間任務時，從作業系統電源設定避免休眠"
        }
      ]
    },
    envCheckPrompts: [
      {
        id: "setup-env-check",
        chapterId: "start",
        category: "安裝與設定",
        title: "環境健檢 Prompt ①：檢查本機已安裝哪些開發工具（先唯讀回報）",
        name: "本機環境工具健檢（Python / Node / git / gh / uv）",
        alias: "安裝完第一句檢查環境 GitHub CLI",
        badge: "入門健檢",
        badgeClass: "badge-support",
        summary: "第一次開啟新資料夾時，請 AI 先只讀不改地檢查你電腦裡已有多少工具（Python、Node.js、git、gh GitHub CLI、uv 等），列出版本與執行路徑再問你下一步。",
        when: "剛裝好 Antigravity IDE、第一次打開 my-first-ai-project，想確認電腦還缺什麼前置工具時。",
        note: "這句只會執行唯讀版本查詢指令（如 --version / which / where），遇到 Run 確認按鈕時可安心核對後按下 Run；不會擅自安裝任何東西。",
        prompt: "請先幫我檢查目前這台電腦已經安裝了哪些基礎開發與自動化工具，包含 Python、Node.js（含 npm）、git、gh（GitHub CLI）與 uv（或 pip），分別列出它們的版本號、安裝位置路徑，以及是否已經加入系統 PATH。\n\n規則：先完整回報檢查結果清單即可，如果有缺少或版本過舊的工具，先條列建議並詢問我是否要安裝，先不要擅自動手安裝或修改系統設定。",
        advanced: {
          prompt: "請唯讀檢查目前系統與專案環境：Python（python3 --version）、Node.js（node -v、npm -v）、git（git --version）、gh（gh --version 與 gh auth status）、uv，以及目前目錄的磁碟空間與虛擬環境路徑；以表格輸出「工具｜版本｜路徑｜狀態｜建議處置」，切勿安裝套件或寫入任何設定檔。",
          pitfalls: "請勿要求 AI「順便幫我全部裝到好」，第一次健檢先看清楚系統內已有的版本，避免把 conda、pyenv 與系統 python 混裝衝突。",
          compare: "這個階段只跑唯讀指令了解現況；確認缺漏後再用下一張環境初始化 Prompt 安裝。"
        }
      },
      {
        id: "setup-env-install",
        chapterId: "start",
        category: "安裝與設定",
        title: "環境健檢 Prompt ②：在目前新資料夾協助安裝與設定必要基礎工具",
        name: "新資料夾環境初始化與必要工具設定",
        alias: "手把手帶裝依賴與 gh CLI＋逐步說明",
        badge: "互動教學",
        badgeClass: "badge-skill",
        summary: "確認本機環境後，請 AI 協助補齊缺少的基礎工具（例如 gh GitHub CLI，透過 winget / brew 安裝）或為新資料夾建立獨立環境，並在每一步指令前白話解釋用途。",
        when: "環境健檢發現缺少基礎工具（如 gh / git / uv）或需要在新資料夾建立獨立虛擬環境準備開始練習時。",
        note: "搭配 Request Review 權限使用最安全：AI 每跑一步安裝指令都會停下來等你按 Run，看到 macOS sudo 密碼提示時直接輸入密碼並按 Enter 即可（畫面不會顯示星號）。",
        prompt: "我目前打開的是一個全新的專案資料夾，請依照剛才的環境檢查結果，協助我補齊缺少的必要基礎工具（例如 gh GitHub CLI）並在這個資料夾內設定所需的執行環境（例如獨立的 Python 虛擬環境）。\n\n請遵守以下原則：\n1. 只安裝目前練習真正需要的必要元件，不要多裝不相干的套件。\n2. 每次準備執行終端機指令前，先用白話告訴我這行指令的用途與影響範圍，再讓我按確認。\n3. 專案套件盡量限制在這個資料夾內，避免無謂更動電腦全域設定。\n4. 只要有任何不確定我的作業系統權限或偏好的地方，先停下來問我再繼續。",
        advanced: {
          prompt: "請針對剛才缺失的基礎 CLI 工具（例如 Windows 用 winget install GitHub.cli、macOS 用 brew install gh）提出逐條指令給我確認；專案依賴則於目前目錄建立隔離環境（如 .venv），產出依賴清單與一行驗證指令，完成後列出所有異動。",
          pitfalls: "在 Request Review 模式下看到大量連續 Run 提示別無腦連按；剛裝好 gh 或 python 若終端機還顯示找不到指令，先完全關閉 Antigravity IDE 重開即可更新 PATH。",
          compare: "單一新專案初始化可直接用本 Prompt 配合 Request Review；若要長期保留跨專案的快取與環境規範，之後可再補用 /learn 存成規則。"
        }
      }
    ],
    ghLoginItem: {
      id: "setup-gh-login",
      chapterId: "start",
      category: "安裝與設定",
      title: "選用：用 gh 一次登入 GitHub（免 PAT，瀏覽器裝置碼驗證）",
      name: "GitHub CLI（gh）免 PAT 登入與 git 身分設定",
      alias: "gh auth login 登入與開 Repo 用 gh commit push 用 git",
      badge: "選用設定",
      badgeClass: "badge-skill",
      summary: "記住一句分工：「登入 GitHub、建 Repo、開 GitHub Pages 用 gh；檔案版本紀錄（commit、push）用 git。」用瀏覽器裝置碼登入一次，這台電腦以後都免手動複製貼上 PAT 權杖。",
      when: "已安裝 gh 與 git，想把作品推上 GitHub 或發布 GitHub Pages，又不想手動申請 Personal Access Token 時。",
      note: "個人電腦登入過一次即可長期共用；若使用的是教室或公用電腦，離開前務必請 AI（或自己）執行 `gh auth logout` 登出帳號。",
      prompt: "請幫我完成一次性的 GitHub CLI（gh）登入與 git 身分設定（不要使用 Personal Access Token / PAT）：\n\n1. 先確認 gh 與 git 都已安裝；若尚未安裝 gh，先告訴我安裝指令並等我確認。\n2. 在背景執行 `gh auth login --hostname github.com --git-protocol https --web`，把一次性裝置驗證碼與驗證網址顯示給我，等我在瀏覽器完成登入後再繼續。\n3. 我完成登入後，執行 `gh auth status` 確認登入成功，並執行 `gh auth setup-git` 讓後續 `git push` 直接共用 gh 憑證。\n4. 用 `gh api user` 查詢我的真實 GitHub ID 與帳號名稱，將本機 git 的 `user.name` 與 `user.email` 設為真實的 `<id>+<login>@users.noreply.github.com`（不可自行猜測），最後回報設定結果。",
      advanced: {
        prompt: "請檢查目前的 gh auth status 與 git config --global --list；若尚未完成裝置碼登入，請用 `gh auth login --hostname github.com --git-protocol https --web` 引導我在瀏覽器登入，接著執行 `gh auth setup-git` 並以 `gh api user` 回傳的 id 與 login 寫入 `user.name` 和 `<id>+<login>@users.noreply.github.com`，最後驗證 `git config user.name` 與 `git config user.email`。若在公用電腦操作，最後附上一行登出提醒 `gh auth logout`。",
        pitfalls: "千萬不要把 GitHub 密碼或手抄 PAT 權杖貼進對話框；也不要讓 AI 憑印象猜測 noreply email，一定要透過 `gh api user` 查真實數字 ID。",
        compare: "這個設定每台電腦只需做一次；如果想從零演練建立私有 Repo 與兩次 commit 推送的完整 Git 練習，請看第 5 頁延伸工作坊的《Hello GitHub》。"
      }
    }
  },

  firstProjectGame: {
    heading: "第一個作品：單一 HTML 檔「記憶翻牌」（零依賴、雙擊即玩）",
    intro: "剛打開一個空白資料夾，不用急著裝 Node.js、Vite 或跑任何 npm 指令。把下面這句話貼給 AI，就能做出一支純 HTML + CSS + JavaScript 寫在同一個檔案裡的小遊戲，存檔後在資料夾直接雙擊兩下就能開玩：",
    item: {
      id: "first-memory-game",
      chapterId: "first-project",
      category: "10 分鐘作品與心法",
      name: "單一 HTML 記憶翻牌小遊戲（memory-game.html）",
      alias: "零 Vite / 零 npm / 雙擊即玩",
      badge: "第 1 個作品",
      badgeClass: "badge-support",
      summary: "在乾淨資料夾請 AI 做出單一 HTML 記憶翻牌遊戲（16 張牌、步數與計時、恭喜完成與重新開始），免裝套件與本機伺服器。",
      when: "想在 10 分鐘內驗證「用白話中文就能做出互動網頁作品」，且不想在環境設定卡關時。",
      prep: {
        action: "先確認你在 Antigravity IDE 已用 File → Open Folder 開啟一個空白資料夾（例如桌面的 my-first-ai-project/），接著貼入下方 Prompt：",
        files: []
      },
      prompt: "請在這個空白資料夾幫我做一個「記憶翻牌」小遊戲，存成單一檔案 memory-game.html。\n\n要求：\n1. 把 HTML、CSS、JavaScript 寫在同一支檔案裡，不要使用 Vite、React、npm 或任何外部 CDN，讓我從檔案總管雙擊就能直接在瀏覽器打開玩。\n2. 總共 16 張牌隨機排列，翻到相同的兩張就消除，上方顯示目前步數與計時。\n3. 全部配對消除後顯示「恭喜完成」提示與「重新開始」按鈕。\n4. 整個遊戲介面使用繁體中文，手機與電腦版面都能正常點擊。",
      note: "存檔後對著左側檔案總管的 memory-game.html 按右鍵（Reveal in Finder / 檔案總管開啟），直接雙擊就會用預設瀏覽器打開遊玩。如果想玩模組化的 Vite 專案架構或比較外部設計 Skill 效果，可看附錄的「延伸實作工作坊」。",
      advanced: {
        prompt: "幫我升級剛才的 @memory-game.html ：(1) 把卡片圖案改成 8 組清楚辨識的水果與動物 Emoji；(2) 用 localStorage 記錄最佳通關步數與最短秒數；(3) 支援點擊鍵盤數字或方向鍵操作並確保 375px 手機寬度不破版。",
        pitfalls: "別在一開始要求 AI 用 Vite 或 React 建立前端入門遊戲，否則新手光是面對 npm install、Node 版本或防火牆跳窗就會耗掉半小時。",
        compare: "單一 HTML 適合 10 分鐘快速驗證想法與給非工程讀者練習；若要練習真實多模組分工，請往「多代理進階」的 Sky Glider Demo（4 個獨立 ES 模組＋node --test）。"
      }
    },
    followUpIdeas: [
      "把牌面改成水果圖案 Emoji",
      "加上最佳步數紀錄（存在瀏覽器裡）",
      "改成 20 張牌（5×4 排列）"
    ],
    verifyChecklist: {
      heading: "自己玩一輪：檢查 AI 說的「完成」是不是真的沒 Bug",
      intro: "AI 說「已做好」不代表沒有邏輯漏洞。雙擊打開 memory-game.html 後，親自照這 5 項檢查一輪，哪條沒過就直接把現象貼給 AI 修：",
      items: [
        "翻到相同圖案的兩張牌會配對消除（或維持翻開並鎖定），不能再被誤點。",
        "翻到不同圖案的兩張牌會在短暫停頓後自動蓋回去。",
        "全部 8 組配對完成後，步數統計與計時器會立刻停止，並顯示「恭喜完成」。",
        "點「重新開始」會把步數歸零、時間歸零，且 16 張牌會重新隨機洗牌。",
        "快速連續點擊 3 張以上卡片時，不會同時翻開超過 2 張牌（防連點鎖定正常）。"
      ]
    },
    publishPagesItem: {
      id: "publish-github-pages",
      chapterId: "first-project",
      category: "10 分鐘作品與心法",
      title: "選做：把 memory-game.html 一句話發布到 GitHub Pages（免 Vite、免建置）",
      name: "單一 HTML 作品發布到 GitHub Pages（零設定）",
      alias: "index.html gh repo create --public GitHub Pages 分享網址",
      badge: "選做發布",
      badgeClass: "badge-support",
      summary: "因為這是單一 HTML 檔，不需要改 vite.config.js 的 base 路徑，也不用 npm run build！只要準備好 index.html、用 gh 推上公開 GitHub Repo 並啟用 Pages，1–2 分鐘就能拿到公開網址分享給朋友。",
      when: "已完成第 1 頁的 gh 登入、玩過確認 5 項驗收清單沒 Bug，想把小遊戲變成公開網址傳到手機玩時。",
      prep: {
        action: "先確認已完成第 1 頁的「用 gh 一次登入 GitHub」（可用 `gh auth status` 檢查），並處於放有 `memory-game.html` 的專案資料夾：",
        files: []
      },
      prompt: "請幫我把這個資料夾裡的 memory-game.html 發布成公開的 GitHub Pages 網站，讓我能用網址分享給朋友玩：\n\n1. 先執行 `gh auth status` 確認已登入；若尚未登入請先停下來提醒我完成登入。\n2. 把 memory-game.html 複製（或另存）一份為根目錄的 index.html（GitHub Pages 預設首頁，不需要引入 Vite 或任何建置步驟）。\n3. 初始化 git、建立第一次 commit，並用 `gh repo create my-memory-game --public --source . --push` 建立公開儲存庫並推送（免費 GitHub 帳號開 Pages 必須選公開儲存庫，執行前先讓我確認 Repo 名稱）。\n4. 透過 `gh api` 幫我啟用 main 分支根目錄的 GitHub Pages，完成後給我正式網址（https://<帳號>.github.io/my-memory-game/），並提醒等待約 1–2 分鐘生效。",
      note: "免費 GitHub 帳號必須將 Repo 設為 Public 才能啟用 GitHub Pages，切勿將任何私密資料或金鑰放進該資料夾；之後每次修改遊戲只要請 AI git commit 並 git push，網址就會自動更新。",
      advanced: {
        prompt: "請幫我查詢剛才建立的 GitHub Pages 建置狀態（`gh api repos/<owner>/my-memory-game/pages/builds/latest`），確認 `status` 為 `built` 後，再用 /browser 開啟公開網址檢查 375px 手機版面與零 console error。",
        pitfalls: "免費帳號若用 `--private` 建儲存庫會無法開啟 GitHub Pages；另外根目錄一定要有 `index.html`，否則網址只會顯示 README 或 404。",
        compare: "單一 HTML 直接推上 main 根目錄最無痛；若未來想改用 Vite + React 建置並設定 vite.config.js base 路徑與音效，請見第 5 頁延伸工作坊《網頁遊戲實戰》。"
      }
    }
  },

  fourStepMindset: {
    heading: "四步提問心法：不讓 AI 亂猜的標準流程（用現有 CSV 報價單演練）",
    intro: "不要把整包檔案一次丟給 AI 就要它「自己看懂全部生出報告」。照以下 4 步走（直接拿現成的 samples/ 報價練習包演練，「待確認」就是這套流程最關鍵的例外標示規則）：",
    steps: [
      {
        step: "步驟 1",
        title: "先讓 AI 看懂現況",
        detail: "先用 + → Files 掛入價目表與客戶需求，或用 @samples/... 請它先列出各欄位與目前品項，確認沒看漏任何一欄。"
      },
      {
        step: "步驟 2",
        title: "先約定例外標示規則",
        detail: "動手前先講明規則：價目表找不到的品項必須標註「待確認（未列於價目表）」、低於 MOQ 要標註風險，嚴禁 AI 自行猜價格。"
      },
      {
        step: "步驟 3",
        title: "先試做 1 筆確認格式",
        detail: "請 AI 先拿第 1 項品項（例如 SKU-101）示範輸出核對格式與計算邏輯，確定對齊了才放行全部。"
      },
      {
        step: "步驟 4",
        title: "批量核對＋/learn 存規則",
        detail: "格式正確後處理全部品項；最後把這條「遇到缺價標待確認、檢查 MOQ 與急件」的習慣用 /learn 存成規則或 Skill 下次直接用。"
      }
    ],
    promptItem: {
      id: "four-step-quote",
      chapterId: "first-project",
      category: "10 分鐘作品與心法",
      name: "四步提問心法示範：CSV 報價單例外規則核對",
      alias: "不亂猜、先約定「待確認」再試跑 1 筆",
      badge: "實戰心法",
      badgeClass: "badge-skill",
      summary: "示範如何在開始核對報價前先約定「待確認」例外標示規則，並先試跑第一筆確認格式正確後才跑全部。",
      when: "要讓 AI 批次處理多份表單、報價單或對帳資料，最怕 AI 遇到缺漏自己腦補填假數字時。",
      prep: {
        action: "先用「+ → Files」選取 samples/2026_Q4_price_list.csv 與 samples/client_request_draft.md（若已打開整個倉庫也可用 @samples/pricing_rules.md）：",
        files: [
          { label: "下載 2026_Q4_price_list.csv", path: "samples/2026_Q4_price_list.csv" },
          { label: "下載 client_request_draft.md", path: "samples/client_request_draft.md" },
          { label: "下載 pricing_rules.md", path: "samples/pricing_rules.md" }
        ]
      },
      prompt: "請先看完我附上的 2026_Q4_price_list.csv、client_request_draft.md 與 @samples/pricing_rules.md。\n\n規則約定（動手前必守）：\n1. 凡在價目表找不到的品項，一律標註為「待確認（未列於價目表）」，不可自行猜測單價。\n2. 數量低於最低訂購量（MOQ）或日期少於 14 天急件時，必須明列風險。\n\n請先拿第一筆品項「SKU-101」做範例列出核對結果與表格欄位給我看；等我確認格式沒問題後，再幫我處理其餘全部品項。",
      note: "照這 4 步先看一筆試做，就能在 10 秒內抓到邏輯錯誤，事後還能接一句 /learn 把這條報價核對規則永久存下來。",
      advanced: {
        prompt: "/plan 請依上方約定的例外標示規則，先只處理 SKU-101 與「AI 會議摘要專用平板支架」兩筆（一筆正常／折扣門檻測試、一筆未列品項「待確認」測試），輸出「品項｜客戶報價｜標準單價｜MOQ 檢核｜狀態」欄位確認；確認無誤後我再請你跑完整包並呼叫 /learn 存為團隊規則。",
        pitfalls: "跳過「先做 1 筆確認」而一口氣讓 AI 改完整批文件或試算表，一旦欄位理解偏差就得全部重工。",
        compare: "本手冊用現有 CSV 報價演練文字「待確認」標記；若你需要處理「掃描無文字層的發票 PDF 登錄 Excel＋儲存格塗黃／塗藍標示」，請見完整參考頁的「延伸實作工作坊（單元 04）」。"
      }
    }
  },

  glossaryAndTroubleshooting: {
    heading: "名詞小辭典與常見排錯表（對齊本手冊用語）",
    intro: "剛入門遇到專有名詞或卡在系統提示？下表已對齊本手冊的設定與用語：",
    glossary: [
      { term: "Prompt（提示詞）", meaning: "你貼進右側 AI 對話框或 Ctrl+I 行內輸入框的中文需求文字。" },
      { term: "工作區（Open Folder）", meaning: "你透過 File → Open Folder 開啟的專屬專案資料夾；AI 讀寫與 @ 搜尋都會聚焦於此。" },
      { term: "Accept / Reject / Run", meaning: "Request Review 保護下的確認按鈕：改檔出現紅綠差異按 Accept（套用）或 Reject（退回）；跑指令按 Run。" },
      { term: "Diff（紅綠修改差異）", meaning: "編輯器標出「紅色刪除線（舊文字）vs 綠色新增行（新文字）」的對比檢視畫面。" },
      { term: "終端機（Terminal）", meaning: "執行系統檢查或測試指令的文字視窗（如 python3 --version）；終端機輸出可用 Quote 動作帶給 AI。" },
      { term: "Skill（SKILL.md）", meaning: "寫給 AI 的任務工作說明書；只要自然語言描述對得上用途，代理就會自動讀取對應 SKILL.md 執行。" },
      { term: "Permission Preset", meaning: "安全權限預設層級（Request Review 預設詢問、Auto 平衡放行〔企業帳號除外〕、Turbo 高度自主）。" },
      { term: "gh（GitHub CLI）", meaning: "GitHub 官方命令列工具：用來免 PAT 瀏覽器登入、建立 Repo 與開啟 GitHub Pages；檔案版本提交與推送則交給 git。" }
    ],
    troubleshooting: [
      { issue: "終端機提示找不到 python / node / git / gh / uv", action: "剛安裝完系統工具時 PATH 尚未更新：請完全關閉 Antigravity IDE 後重新開啟，再貼環境健檢 Prompt 重試。" },
      { issue: "Windows PowerShell 出現「已停用指令碼執行」", action: "Windows 預設會擋下未簽章腳本：把整段紅字錯誤訊息直接貼給右側 AI，請它協助設定目前使用者的執行原則或改用標準命令列。" },
      { issue: "macOS 終端機要求 Password: 但打字沒有畫面", action: "正常安全現象！macOS 刻意隱藏密碼長度，不會出現星號（*）或圓點（•）——直接盲打你的 Mac 開機密碼並按 Enter 即可。" },
      { issue: "無法登入或找不到 Auto 權限預設", action: "企業／商業 Google 帳號（含 Gemini Enterprise）與學校網域常受限且官方未對企業開放 Auto 預設，請改用個人 Gmail（@gmail.com）登入。" },
      { issue: "AI 一直詢問 Accept / Run 確認按鈕", action: "這是預設 Request Review 模式在保護你的電腦安全；先掃一眼修改內容或即將執行的指令再按確認即可。" },
      { issue: "在 IDE 找不到 Interface Layout 或 Prevent Sleep", action: "這兩項屬於 Antigravity App 專屬；在 Standalone IDE 請用 View → Appearance 調整面板，並透過系統電源設定防止電腦休眠。" },
      { issue: "打 @ 找不到剛下載到 Downloads 的練習檔", action: "@ 只能搜尋目前 Open Folder 開啟的工作區內檔案；請點輸入框左下角「+ → Files」挑選，或開啟解壓後的整個 antigravity-ide-guide/ 資料夾。" }
    ]
  },

  extensionWorkshops: {
    heading: "延伸實作工作坊（AI Research Workshop & 課程實作單元導覽）",
    intro: "這本精簡手冊專注「Antigravity IDE 內建功能、零外部依賴即可上手」。如果你已熟練基本操作，想進一步挑戰完整 Git 練習、Vite 專案架構、外部 Skills、音效或掃描憑證 OCR，可依主題接續以下對應單元：",
    items: [
      {
        id: "ws-01",
        badge: "單元 01 · Vite 版遊戲",
        title: "Step 6 記憶翻牌（Vite + 開發伺服器架構）",
        summary: "從單一 HTML 進階到正式 Vite 前端專案，實際練習開本機開發伺服器（localhost）與熱更新預覽。",
        url: "https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/01_antigravity.html#step-6%E9%81%8A%E6%88%B2%E7%AF%84%E4%BE%8B%E8%A8%98%E6%86%B6%E7%BF%BB%E7%89%8C"
      },
      {
        id: "ws-02",
        badge: "單元 02 · 外部 Skill",
        title: "前端設計（frontend-design skill 實戰對比）",
        summary: "示範如何用 npx skills add 安裝外部 Anthropic 開源 frontend-design Skill，並用同一句記憶翻牌 Prompt 對比裝 Skill 前後的視覺美感差距。",
        url: "https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/02_frontend_design.html"
      },
      {
        id: "ws-03",
        badge: "單元 03 · 外部 Office",
        title: "Office 文件處理（docx / pdf / pptx / xlsx 四段串聯）",
        summary: "介紹如何安裝 4 個外部 Office Skills 並搭配 LibreOffice (soffice) 串接製作動畫簡報與講義（若只做日常單檔報表，用本手冊內建 document_deliverables 即可，不必混裝兩套）。",
        url: "https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/03_office_skills.html"
      },
      {
        id: "ws-04",
        badge: "單元 04 · 專題工作坊",
        title: "核銷憑證登錄 Excel（voucher-to-excel）",
        summary: "搭配去識別化掃描 PDF 憑證資料包演練 OCR 看圖辨識、Excel 黃／藍底標示規則、將流程存成專屬 Skill，以及雙 AI 一個填表、一個審核。",
        url: "https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/04_voucher_ocr.html"
      },
      {
        id: "ws-05",
        badge: "課程單元 03 · GitHub 入門",
        title: "Hello GitHub（gh 免 PAT 登入、私有 Repo 與兩次推送）",
        summary: "完整演練 gh auth login 裝置碼登入、gh auth setup-git、uv init --bare 建立 hello.py，以及建立私有 Repo 與推上 GitHub 的入門流程。",
        url: "https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html"
      },
      {
        id: "ws-06",
        badge: "課程單元 04 · Vite 遊戲發布",
        title: "網頁遊戲實戰（Vite + React 記憶翻牌、音效與 GitHub Pages）",
        summary: "進階練習 Node.js 22 升級、Vite + React 翻牌專案、ffmpeg / edge-tts 遊戲音效製作，以及 vite.config.js base 路徑設定與 GitHub Pages 自動部署。",
        url: "https://gemini960114.github.io/ai-agent-course-kit/guide/04_web_game.html"
      }
    ]
  },

  references: [
    {
      title: "本教學開源專案：GitHub Repository（gemini960114/antigravity-ide-guide）",
      url: "https://github.com/gemini960114/antigravity-ide-guide"
    },
    {
      title: "新手上路實戰導覽：《01 Antigravity 安裝與設定指南》（AI Research Workshop）",
      url: "https://gemini960114.github.io/ai-workshop-research/zh-TW/guide/01_antigravity.html"
    },
    {
      title: "課程實作單元：《03 Hello GitHub：gh 登入與版本推送》（AI Agent Course Kit）",
      url: "https://gemini960114.github.io/ai-agent-course-kit/guide/03_hello_github.html"
    },
    {
      title: "課程實作單元：《04 網頁遊戲實戰：Vite 翻牌與 GitHub Pages》（AI Agent Course Kit）",
      url: "https://gemini960114.github.io/ai-agent-course-kit/guide/04_web_game.html"
    },
    {
      title: "Google Antigravity Settings 官方設定文件",
      url: "https://antigravity.google/docs/settings"
    },
    {
      title: "Google Antigravity Permissions 官方權限與安全規則文件",
      url: "https://antigravity.google/docs/permissions"
    },
    {
      title: "YouTube 教學影片：《別再手動翻舊紀錄了！Google Antigravity ＋、@、/ 三大符號一次打通》",
      url: "https://youtu.be/zxs8r2C8QpI"
    },
    {
      title: "YouTube 實戰教學：《Gemini App 跟 Antigravity 額度分開算？雙開協作＋全功能教學》（含 /swarm、/boost、/run-workflow）",
      url: "https://www.youtube.com/watch?v=c2TS9O43mx4"
    },
    {
      title: "網頁導覽版型參考：AI 研究工作坊（AI Research Workshop）",
      url: "https://gemini960114.github.io/ai-workshop-research/"
    },
    {
      title: "Google Antigravity 官方文件",
      url: "https://antigravity.google/docs/"
    },
    {
      title: "Slash Commands 官方總覽",
      url: "https://antigravity.google/docs/slash-commands"
    },
    {
      title: "Swarm 多代理協作（/swarm）官方文件",
      url: "https://antigravity.google/docs/swarm"
    },
    {
      title: "Dynamic Workflows 動態工作流（/run-workflow）官方文件",
      url: "https://antigravity.google/docs/dynamic-workflows"
    },
    {
      title: "Agent Skills 開放標準與限制說明",
      url: "https://antigravity.google/docs/skills"
    }
  ]
};
