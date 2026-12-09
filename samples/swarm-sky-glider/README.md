# Sky Glider 天際滑翔 — `/swarm` 多模組實戰範例

這是一個**零外部套件依賴**（免 `npm install`、無任何外部 CDN）的純前端 HTML5 Canvas + 原生 ES Modules 滑翔機小遊戲，專為示範 Google Antigravity IDE 的 **`/swarm` 多代理平行協作** 而設計。

## 四角色檔案所有權分工表（`/swarm` Blueprint）

在 `/swarm` 模式中，由 `@coordinator` 負責拆解任務與最後驗收（本身不寫程式，待命時不消耗額外 token），並將專案依檔案邊界切給四個明確分工的角色：

| 角色 | 負責檔案（Owns） | 禁止觸碰（Avoids） | 完成標準（Done Criteria） |
|---|---|---|---|
| `@world` | `src/terrain_math.js`、`src/world.js` | `src/player.js`、`src/gameplay.js`、`src/main.js` | 地形高度與斜率函式具決定性；提供 `晨曦`、`正午`、`黃昏` 三種天色與 `T` 鍵循環切換；繪製遠山、雲層、地形與降落跑道。 |
| `@physics` | `src/player.js` | `src/world.js`、`src/gameplay.js`、`src/terrain_math.js` | 支援 `W/S` 或 `↑/↓` 仰俯、`D/→` 推進、`A/←` 減速；平滑攝影機跟隨；偵測安全降落跑道與迫降條件。 |
| `@gameplay` | `src/gameplay.js` | `src/world.js`、`src/player.js`、`src/terrain_math.js` | 生成 8 顆空中水晶並處理收集判定；提供安全可降級的 Web Audio API 音效（無音效環境不報錯）；輸出 HUD 狀態快照（高度、空速、水晶 `X/8`、天色、狀態）。 |
| `@verifier` | `tests/world_math.test.mjs`（只讀檢查其餘檔案） | 不修改遊戲邏輯程式碼 | 執行 `node --test tests/world_math.test.mjs` 全數通過，並在瀏覽器確認 Canvas 正常繪製、`T` 鍵切換天色與無 console error。 |

> `index.html` 與 `src/main.js` 作為外殼整合層，由協調者指派整合或在最初骨架建立後維持介面契約穩定。

## 本機執行與測試

### 1. 執行單元測試（Node.js 內建 `node:test`）

```bash
cd samples/swarm-sky-glider
node --test tests/world_math.test.mjs
```

### 2. 本機試玩（務必透過 HTTP 伺服器開啟）

```bash
cd samples/swarm-sky-glider
python3 -m http.server 8080
```

接著在瀏覽器開啟 `http://127.0.0.1:8080/index.html`。

> **為什麼不能直接雙擊 `index.html`（`file://`）？**  
> 本範例使用瀏覽器原生 ES Modules（`<script type="module" src="src/main.js">`）。基於瀏覽器的 CORS 安全規範，原生 ES Modules 必須透過 HTTP/HTTPS 協定（例如 `python3 -m http.server` 或 GitHub Pages）載入，直接以 `file://` 開啟會被瀏覽器阻擋。

## 操作說明

- **`W` / `↑`**：拉升機頭（爬升）
- **`S` / `↓`**：俯衝加速
- **`D` / `→` / `Shift`**：順風推進
- **`A` / `←`**：空氣煞車減速（建議進場降落時使用）
- **`T`**：切換天色主題（`晨曦` → `正午` → `黃昏`）
- **`M`**：靜音 / 開啟音效
- **`R`**：重新起飛

## 如何拿來練習 `/swarm`

1. **從零打造練習**：在空白資料夾啟動 `/swarm`，貼上導覽手冊中的「從零打造版 Prompt」，觀察 4 個 Agent 如何各自編輯對應模組、互不踩檔並透過留言板完成整合。
2. **既有專案擴充練習**：直接以此資料夾為起點，啟動 `/swarm` 請 `@world` 新增第 4 種「極光」天色、`@physics` 加入側風／亂流物理、`@gameplay` 加入最快安全降落計時紀錄，最後由 `@verifier` 補測試並用瀏覽器驗證。
