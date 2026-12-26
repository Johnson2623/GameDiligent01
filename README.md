# AI 品格教育情境冒險工作室 v1.2.2 — GitHub Teacher
成人教師獨立備課專用。保持 v1.2 漫畫與動畫、色彩管理、576 目標覆蓋、五項審查、Structured JSON、Prompt、教材備份。請勿與學生分享教師服務、API 或權杖。成人提示不是身分驗證。

## GitHub Pages
1. 另外建立教師 GitHub repository，勿混入學生 repository。
2. 解壓縮後把 index.html 與 .nojekyll 放入教師 repository 的根目錄；其他程式來源檔可選擇保留，但不需上傳。
3. 在 repository Settings → Pages 選擇由分支部署、main / root（實際選項取決於 GitHub 設定）。
4. 取得網址後在瀏覽器開啟，確認為 v1.2.1 GitHub 教師版。若可限制存取，建議啟用；公開頁不可當成教師身分驗證。不要放 API Key、權杖、個資或私有教材進 repository。
5. 免 API 即可使用「載入內建範本」「複製外部 AI 指令」「貼回 JSON」「五項審查」「匯出已審查教材」。靜態版沒有內建遠端 AI 服務。
6. 實際 API 呼叫須另外部署完整雙核心 ZIP 的 teacher-private/remote-server.cjs；參考 REMOTE_DEPLOYMENT.md。API 金鑰只存在私人後端，教師輸入的是後端授權權杖（不保存、不匯出、不寫入 GitHub）。可先使用 Prompt 方式，不必架設後端。
7. 與學生資料及教師本機版不同來源時，瀏覽器本機教材庫不會自動同步。可匯出備份再匯入（重新審查）。
8. 執行 node build.cjs 可重新生成已內嵌素材的 index.html。JSON Schema 維持 v1.1。
實際公開部署、真實 API、實機視覺尚未驗證。


## v1.2.2 示範教材選單
學生首頁「選擇 DEMO」→ 教材庫 → 選擇 10 份 DEMO JSON → 預覽 → 成人教師確認後合併或開始此 DEMO。教師「匯入／匯出」→ 選擇 10 份教師 DEMO → 預覽 → 載入為草稿 → 原五項教師審查。均可下載獨立 JSON。示範未經您本人真人確認，教師版不得直接視為已核准；學生範例使用 demo 狀態且只有內建完全一致案例可直接預覽，變更需走標準教師審查。20 份示範均內嵌於對應 index.html，離線可使用；原始 JSON 位於 demos/，無需額外部署。程式核心及 schema v1.1、儲存鍵及 API 安全架構保持不變。
