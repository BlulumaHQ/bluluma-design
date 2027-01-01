# DECISIONS — bluluma-design

新的放最上面。格式：`- YYYY-MM-DD：決定內容（為什麼）`。資料來源：roadmap.md、AGENTS.md 與 git commit 訊息。

- 2027-01-01｜上線檢查有紅燈就不上線：main 檢查過才推到 live 分支，Cloudflare 從 live 部署｜12 月 18 次紅燈有 16 次已上線｜Claude 提出，Sony 同意先修漏洞
- 2027-01-01：牙醫案例裡的 AI 電話接待員和櫃台系統標「測試中」。任何一項正式啟用，同一天就要改這篇（`src/lib/caseStories.ts` 的 `next`：標籤、時態、截圖，有真實數字就補上，中英文一起改）。Sony 決定。
- 2027-01-01：案例頁改成完整版（`src/lib/caseStories.ts` 一個案例一筆資料），第一篇是牙醫（Friendly＋Little Mountain），沿用舊網址 `/case-studies/friendly-dental`。只寫看得到、查得到的事實，不寫沒數據的成效。Sony 決定客戶都已同意公開。
- 2027-01-01｜案例文章的網站主圖截圖，要選 hero 有照片的那一張，不用只有字的畫面；MLS 房源照片不用（版權）｜Sony 看 Eric Kim 案例時說「hero 一定要有照片的呀」；房源照片一項是 Claude 的判斷｜Sony
- 2026-12-31：AI 影片文章寫明各 AI 分工（ChatGPT 畫圖、Muse 初稿影片、Claude 3D 和剪輯、ElevenLabs 聲音）。不寫實作 know-how，「自己試試看」段落已拿掉。（Sony 決定）
- 2026-12-31：worker 對 /video/*.mp4 回應分段讀取（206），iPhone Safari 播影片和拖動時間軸都需要；首頁品牌影片一起修好。
- 2026-12-31：Insights 新文章「AI made this ad」（/insights/ai-product-video-without-a-camera），附 32 秒 AI 影片（英文旁白、中文大字；英文頁用加了小英文的 -en 版，中文頁之後用原版，都不加系統字幕）。同一天補上中文版（繁體，簡體自動轉）。只有英文的文章可以用 `enOnly` 加 `EN_ONLY_PATHS` 先擋住中文頁。（Sony 核准）
- 2026-12-31：〈五個品牌〉文章配圖改用 Sony 本人照片（文章用「I」寫，原本的陌生女生會被當成作者）。
- 2026-12-31：文章區新增〈How I run five brands alone with AI departments〉（中英文），結尾按鈕連到 score.bluluma.com 測驗。Sony 通過內容和配圖後同意發佈。
- 2026-12-28：（分支預覽，等 Sony 看過才上線）新增 Apps 專區：/portfolio 網站作品後面接 App 區、/apps 依產業篩選、每個 App 一頁。資料在 src/lib/apps.ts，截圖是各 App 示範模式的真實畫面（public/images/apps/）。「看全部」連 apps.bluluma.com，該站建好前不可上線。
- 2026-12-24：三個表單加 Turnstile（只驗證送出，不擋爬蟲；密鑰在 Cloudflare Worker `human-check`）；可疑的送出不進 n8n、不自動回信，改寄「疑似垃圾」信。
- 2026-12-24：其他內頁全部重新設計，不再用重複的白卡片。共用零件在 src/components/InnerParts.tsx 和 src/styles/inner.css，每頁挑適合內容的形式。拿掉關於頁的舊 logo（WEB / GRAPHIC DESIGN）照片。（Sony 看過截圖後核准全部上線）
- 2026-12-24：/services 不再用兩排三張白卡片。每段用自己的形式：hero 照片、AI 團隊「普通的星期二」時間表（標明是示範）、行銷服務大字索引、門面服務放真作品。（Sony 看過預覽後核准上線）
- 2026-12-24：首頁 hero 第一張改成老闆跟家人吃晚餐、手機蓋在桌上的照片，三個機器人拿掉；三個打勾依序跳出。（Sony 看過預覽後核准上線）
- 2026-12-24：手機加速。每頁拆成自己的程式檔（src/lib/lazyPage.tsx），首頁先載入第一張 hero，其他照片晚一點；載入動畫只在程式 1.5 秒內到時出現，慢手機不再用白畫面蓋住已經看得到的內容。CSS 維持一份，避免閃爍。（Sony 核准）
- 2026-12-24：cookie 列手機縮成一行，「全部接受」改成外框按鈕；萊姆綠只留給頁面自己的 CTA。（Sony 核准）
- 2026-12-24：首頁品牌影片裡的機器人可以留；hero 不用機器人（新版已上線）。（Sony 決定）
- 2026-12-23：首頁信任區塊下面加「哪件事最拖累你？」三選一（漏接電話／晚上做雜事／網站沒客人），各自帶到已勾好需求的諮詢表單或網站服務頁（Sony 核准；讓客人先說需求，表單少填一步）。
- 2026-12-23：加上每次 push 的自動網站檢查（.github/site-check，只警告不擋上線，結果寫進 HQ），含「爬蟲讀得到正文」；文章頁與作品頁的預先產生 HTML 補上畫面上原有的文字，畫面不變。（Sony 核准 HQ 任務 015275eb）
- 2026-12-23：年資統一說法：Bluluma 品牌創立於 2012 年；20 多年是 Sony 個人的設計資歷（大學畢業開始），不寫成公司年資。About 頁原本的 Founded 2024 是錯的，已改 2012。不可寫「2012 年註冊」（BC 登記是 2026-11-30）。（Sony 決定）
- 2026-12-19：首頁 hero 重新設計（HomeHero）：第一張是影片的三個機器人放進 logo 六角形，後三張是專為這個版面拍的 21:9 照片。hero 不放網站截圖、不放左右分割和分隔線；照片主體要完整，不放大低解析度的圖。
- 2026-12-19：首頁 hero eyebrow 和英文 title 改為「team of thirty」，跟影片一致；中文不變。
- 2026-12-19：首頁 hero 下面加 49 秒品牌影片（IntroFilm），hero 第二個按鈕改成「看 49 秒影片」，按了直接播放；影片檔自架在 public/video，平常只載入封面圖。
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

- 2026-12-28：準備從 Netlify 搬到 Cloudflare（branch `cloudflare-move`）。Worker 入口是 `worker/index.js`，API／表單程式沿用 `netlify/` 裡同一份檔案，不寫第二份。domain 還沒切換。
