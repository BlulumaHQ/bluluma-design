# DECISIONS — bluluma-design

新的放最上面。格式：`- YYYY-MM-DD：決定內容（為什麼）`。資料來源：roadmap.md、AGENTS.md 與 git commit 訊息。

- 2026-12-21：`/realtor-kit` 接上同意紀錄與退訂（Netlify functions `realtor-kit`、`realtor-kit-unsubscribe`；資料表 `realtor_kit_leads`，migration 在 `supabase/migrations/`，尚未套用）。寄信由 Netlify env `REALTOR_KIT_SEND_ENABLED` 控制，只有值為 `true` 才寄，預設關閉；另需 `SUPABASE_SERVICE_ROLE_KEY`、`REALTOR_KIT_PDF_URL`。同意框維持必勾（照 11/30 表單 spec）。取代 12/18 的 `deliveryConnected` 開關（Claude 自己決定）。
- 2026-12-18：`/realtor-kit`（+ `/zh/`、`/zh-cn/`）Realtor 小幫手包領取頁做成預覽：noindex（LocaleHead、Pages/Netlify middleware 的 X-Robots-Tag）、不進 sitemap／seoRoutes；表單為預覽狀態，`src/lib/realtorKit.ts` 的 `deliveryConnected=false` 時只驗證、不送出、不寄信。PDF 寄送、同意紀錄、跟進信排程尚未接，接好後才改 true 並移除 noindex（Claude 自己決定）。
- 2026-12-14：品牌描述語改為「AI Business Systems」，hero eyebrow 改為「Run your business like a team of ten」／「一個人，也能像一間公司」。
- 2026-12-14：首頁 hero 改用 Hero工廠 H04 重做，canvas 會跟著游標，依裝置調整大小。
- 2026-12-13：品牌更新：深夜色 + lime 強調色。
- 2026-12-12：robots.txt 允許 AI 搜尋爬蟲、封鎖 AI 訓練爬蟲。
- 2026-12-12：新增 `/install` 頁與 `install-guide.js`（把 web app 加到主畫面）；logo 尺寸調整（手機 44、產業頁 header 48/44），產業頁語言切換放在選單外，控制項與標籤最小 14px。
- 2026-12-11：新增簡體中文 `/zh-cn`（OpenCC 由繁轉簡，hreflang zh-Hans），EN / 繁 / 简 切換。
- 2026-12-10：SEO：產業頁 title / meta 加關鍵字與 Vancouver（EN + ZH）；移除 index.html 寫死的 canonical 與 og:url；加入 IndexNow。
- 2026-12-08：首頁把 Sony 放第一：創辦人區塊上移，加策略通話與每月 Zoom 檢視。
- 2026-12-06：首頁動態版（Lenis + GSAP）實驗後回到原版面，動態只留兩處。
- 2026-12-06：首頁 hero 加「I am…」角色選擇；頁尾加 Facebook、Instagram、LinkedIn、YouTube 連結。
- 2026-12-03：header logo 放大（桌面 64px、手機 54px）；logo 描述語為 AI Operations，hero 標語為「AI Departments for Solo Business／一人公司的 AI 部門」。
- 2026-12-02：房仲頁改為 Lead-to-Close 系統與新價格；診所與預售頁改為病患成長與 VIP 系統與新方案。
- 2026-12-02：首頁證明區：10+ 品牌、35 個 AI 員工、中英文各自的 AI 辦公室截圖。
- 2026-11-29：品牌識別板改用寫實 mockup；新增 `/branding` 作品集與 6 個品牌頁。
- 2026-11-29：`llms.txt` 重新定位為一人公司的 AI 團隊；電商頁加 SBS Shopify 案例與 NightClerk 自動化區塊。
- 2026-11-18：價格改為 Growth System 方案（$1,500 設定費 + $199/月），全站（首頁、/pricing、產業頁）一致。
- 2026-11-18：提案頁表單優先、價格在側邊，拿掉預算欄位，`/contact` 改為 `/proposal`。
- 2026-11-18：沒有正式網域的作品集頁面標示「Design concept for portfolio purposes only.」。
- 2026-11-15：舊 WordPress 網址加 301 轉址（處理 Search Console 的 soft 404）。
- 2026-11-14：聯絡表單 lead 送 n8n workflow，Resend 為備援。
- 2026-11-13：加入 GA4。

## 早期（日期不明）
- 作品集分類直接對應產業分類，並保留舊分類轉址（roadmap.md「Category renames」，沒有日期）。
- 首頁價格區間只改首頁，其餘版面不動（roadmap.md，沒有日期）。
- 不改寫已推送的 git 歷史（AGENTS.md，沒有日期）。
