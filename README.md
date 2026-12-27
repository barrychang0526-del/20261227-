# 淡水町・三廟尋印 — VS Code 完整版

適用國小五、六年級的淡水廟宇文化 3D 教學遊戲。包含日系 3D 導覽員阿晴、18 個歷史導覽點、三座廟宇室內場景、30 題題庫、開場及結局、遶境及北管風格音樂。

## 在 VS Code 開啟

1. 將 ZIP 完整解壓縮到一個資料夾，不要只打開 ZIP 裡的 HTML。
2. 在 VS Code 選擇「File > Open Folder」，選取解壓縮的資料夾（這一層應看見 index.html）。
3. 在 Extensions 安裝 Live Server 擴充套件（若已安裝可跳過）。
4. 在檔案總管上找到 index.html，按右鍵選擇 Open with Live Server，或點右下角 Go Live。
5. 每間廟宇固定隨機抽出兩題，靠近提問者立即開始問答，三廟共六題（滿分600分，400分通關）。第一題可選玩原有的小任務，返回後保留同一組題目。電腦使用 WASD、方向鍵或畫面上的搖桿，手機使用觸控搖桿；H 可召喚導覽員。若手機要測試，建議將網站發布至 HTTPS 的 GitHub Pages 後用 Safari 開啟。

若不想安裝 Live Server，而電腦已有 Python，可以於 VS Code 終端機執行 `python -m http.server 8000`（macOS 或 Linux 可用 `python3 -m http.server 8000`），再開啟 `http://localhost:8000`。不建議直接雙擊 HTML 作為主要測試方式，因為瀏覽器對本機檔案的 CSV 與音訊讀取限制可能不同。

## 專案檔案

- `index.html`：頁面結構、介面樣式與載入入口。
- `town.js`：Three.js 遊戲場景、角色、動畫、移動、問答、古蹟導覽、計分與結局。
- `three.js`：本機 Three.js 函式庫，不需另外安裝 npm 套件。
- `data/questions.csv`：正式題庫，共 30 題。欄位 group 0/1/2 分別代表福佑宮、清水巖、龍山寺。
- `bank.js`：CSV 無法載入時的備用題庫。
- `beiguan.mp3`：遊戲使用的原創北管風格音樂。
- `guide-preview.png`：阿晴的 3D 模型渲染預覽（特寫渲染不可用時的備援圖）。
- `LICENSE-three.txt`：Three.js 授權。
- `專案報告書.md`：教學設計、劇本、素材來源、AI 協作歷程與測試反思。

題庫若修改，務必維持 CSV 的八欄結構，並同步更新 bank.js 的備用資料。新版 25 張授權照片存放於 assets/photos/，可直接在遊戲內顯示；未納入圖庫之博物館展覽資料僅提供外部連結。

## GitHub Pages 部署

1. 在 GitHub 建立 repository，把解壓縮後的所有檔案及 `data`、`assets` 資料夾上傳到 repository 根目錄，確保根目錄直接有 `index.html`。
2. Commit 後前往 Settings > Pages，選擇 Deploy from a branch、main 與 /(root)，儲存。
3. 等待 GitHub 顯示發布成功的 HTTPS 網址，再用桌面及手機測試。

場景採教學用藝術縮景，並非實地等比例掃描。瀏覽器需要支援 WebGL；實際手機效能需依裝置測試。

## 新增：實景圖庫與遶境隊伍

- 請保持 assets/photos/ 資料夾完整；25 張照片已放在這裡，不依賴外部圖片載入。所有18個景點（包括福佑宮）及三廟殿內導覽可看實景照片，部分景點可切換歷史照。按照片可放大。
- 按「看遶境」後點「下一段」切換觀賞舞龍、舞獅、神將、神轎、神童及花車；點「回到角色」繼續探索。
- 照片個別授權、作者及原始網址請見 照片素材授權.md；原相片保留 CC BY 或 CC BY-SA 授權，未經授權的博物館展覽圖片僅連結原網站。
