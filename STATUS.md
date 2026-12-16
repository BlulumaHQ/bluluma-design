# STATUS — bluluma-design

最後更新：2026-12-16

## 一句話
Bluluma Design 的官方網站（bluluma.com）：網頁設計、品牌、產業解決方案與「AI Business Systems」，定位是讓一個人也能像一間公司。

## 正式網址
- https://bluluma.com

## 目前狀態
上線。

## 已完成的主要功能
- 雙語加簡體：英文、繁中、簡體 `/zh-cn`（2026-12-11，OpenCC 由繁轉簡，hreflang zh-Hans），EN / 繁 / 简 切換。
- 首頁：hero 以 Hero工廠 H04 重做（2026-12-14）、「I am…」角色選擇（solo、owner、clinic、Realtor、developer）、創辦人區塊上移與策略通話／每月 Zoom 檢視（2026-12-08）、證明區（10+ 品牌、35 個 AI 員工、AI 辦公室截圖）。
- 產業頁：web-design、healthcare、real-estate、presale、ai-automation；房仲頁為 Lead-to-Close 系統與新價格，診所與預售頁為病患成長與 VIP 系統。
- 品牌作品集 `/branding`（6 個品牌頁，寫實 mockup）、電商頁（SBS Shopify 案例與 NightClerk 自動化）。
- 價格：Growth System 方案（$1,500 設定費 + $199/月，2026-11-18）。
- `/proposal` 提案表單：lead 送 n8n workflow，Resend 為備援。
- `/install` 頁：教人把 web app 加到主畫面（iPhone、Android、桌面；EN / 繁 / 简），另有 `install-guide.js` 與 manifest 檢查清單 README。
- SEO：產業頁關鍵字加 Vancouver 的 title / meta、`llms.txt`、IndexNow、移除寫死的 canonical；robots 允許 AI 搜尋爬蟲、封鎖 AI 訓練爬蟲（2026-12-12）。
- 品牌更新（2026-12-13）：深夜色 + lime 強調色；描述語改為「AI Business Systems」，hero eyebrow「Run your business like a team of ten」／「一個人，也能像一間公司」（2026-12-14）。
- Restyle pass 1 與 2（`roadmap.md`）：共用色票、Header/Footer、13 個作品集分類、124 種路由／語言／寬度組合驗證、41 個測試通過。

## 已知問題 / 未完成
- `roadmap.md` 記載：既有未翻譯的英文文案依要求保留。

## 下一步
- repo 內文件沒有記載下一步。

## 架構與部署
- Vite + React + TypeScript + Tailwind，bun；有 `functions/_middleware.ts` 與 `netlify/`（edge functions、functions）。
- repo 內沒有 wrangler 或 `netlify.toml`，部署設定沒有記載。
- 不改寫已推送的 git 歷史（AGENTS.md）。
