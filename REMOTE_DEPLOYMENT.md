# v1.2.1 教師 HTTPS 後端部署（進階，私人成人備課）
此後端與 GitHub Pages 是不同服務。GitHub Pages 僅靜態教師 UI，不運行 Node。沒有私人授權後端時，教師版可用內建範本、Prompt、JSON 匯入、審查與匯出，不會對模型發出請求。請勿讓未成年人接觸成人教師 AI 服務，也不送出學生個資。年齡提醒並非身份驗證；部署責任人要確認使用者為成人教師。

## 前端
將 teacher-github/ 的 index.html 與 .nojekyll 放到另一個教師 GitHub Pages 專案。學生版本必須另建專案。若平台能限制頁面存取，建議啟用；否則只能把網頁視為公開，私人教師權杖絕不能交給學生。CORS 只核對 origin（例如 https://your-account.github.io），不核對 repo 路徑；相同 origin 的其他網頁也可能發出請求，所以請使用信任的獨立教師來源，權杖是獨立的授權機制，不是完整的教師身份登入系統。

## 後端
1. 將 teacher-private/ 置於自己管理的私人 Node.js 20+ 主機，**不得放入 Pages 公開目錄**。維持環境變數方式設定 GEMINI_API_KEY、GEMINI_MODEL、OPENAI_API_KEY、OPENAI_MODEL。模型與免費/付費額度以供應商帳號為準。
2. 用終端機產生 256 位元隨機權杖：`node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`。將權杖透過主機的環境變數/密鑰管理設定為 TEACHER_ACCESS_TOKEN（64 字元十六進位）。不要把實際權杖寫入 shell 歷程、GitHub、公開文檔、教材或前端程式。設定 TEACHER_WEB_ORIGIN 為教師網頁完整 origin（不含 repo 路徑）。例如 https://your-account.github.io。TEACHER_DAILY_LIMIT 預設 20、TEACHER_MINUTE_LIMIT 預設 2；為單程序記憶體的滑動 24 小時/分鐘上限，重啟會重設，不是付費上限。可在供應商額外限制用量，並定期輪替權杖。
3. 執行 `node remote-server.cjs`，預設只綁定 127.0.0.1:8788。可設定 REMOTE_PORT。自行配置可信 HTTPS 反向代理（有效憑證、HTTPS、只轉發 /api/status 和 /api/generate；保留 Origin、Authorization 與 Content-Type header，允許 OPTIONS；不要記錄 Authorization、請求/回應正文；不要對外開放 Node 原始連接埠）。不需轉發本機 server.cjs。服務只提供教材狀態與生成端點，沒有學生路由。
4. 教師 GitHub Pages → AI 連線說明 → 輸入自己管理的純 HTTPS 後端 origin（例如 https://teacher-api.example.org）與私下取得的教師權杖 → 設定 HTTPS 連線 → 檢查連線。成功僅表示設定/授權可通，不代表模型金鑰有效；用小批次測試實際生成。
5. 權杖僅存在網頁本次記憶體（重新整理、關頁或中斷即清除），不存於 localStorage/JSON。不要把權杖當作 Gemini/OpenAI Key。換權杖請更新後端環境並重啟。請保護主機與代理、限制成年授權人員、使用強密碼與額外身份驗證（如有）、監控帳務。
6. 已實測本機 HTTP 後端及模擬上游，未實測公開 HTTPS 反向代理、實際 GitHub Pages、真實金鑰、真實付費、Safari/Chrome 視覺。若未建立這些基礎設施，不要聲稱線上 AI 串接已啟用。
