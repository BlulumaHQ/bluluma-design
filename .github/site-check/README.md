# 每次 deploy 自動檢查

- `check.mjs`：檢查程式（不用 AI），跟 swiftlift-app 同一份。紅 = 以後會擋上線；黃 = 該修但不擋。
- `config.json`：網域；`ignore` 放刻意保留的項目，每條都要寫 `why`。
- `serve.mjs`：本機模擬 Netlify（乾淨網址 + `_redirects`）。
- 流程在 `.github/workflows/site-check.yml`，結果寫進 HQ（`pcc_deploy_checks`）。
- 目前是「只警告」模式，不影響 Netlify 上線。
- 規則只能變嚴，不准為了過關放寬。每修好一種新 bug，就加一條檢查。

本機跑：`npm ci && npm run build`、`npm install --prefix .github/site-check`、`node .github/site-check/serve.mjs`，再 `node .github/site-check/check.mjs http://127.0.0.1:8787`
