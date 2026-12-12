# Add to home screen: shared kit for every Bluluma web app

Our apps are not in the App Store, so every app needs three things:

1. A valid web app manifest and icons (checklist below), so it opens full screen from the home screen.
2. The `install-guide.js` snippet, which shows a dismissible "Install this app" banner.
3. A link to the public help page: `https://bluluma.com/install?app=<App name>` (Chinese: `https://bluluma.com/zh/install?app=<App name>`). The app name is shown in the page title.

## 1. Manifest checklist (each app)

Put these in the app's `<head>`:

```html
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#1f2a44">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">            <!-- 180x180 PNG -->
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="App">                 <!-- short name under the icon -->
<meta name="apple-mobile-web-app-status-bar-style" content="default">
```

`/manifest.webmanifest` (served as `application/manifest+json`):

```json
{
  "name": "Full App Name",
  "short_name": "App",
  "description": "One line about the app",
  "id": "/",
  "start_url": "/?source=pwa",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait",
  "theme_color": "#1f2a44",
  "background_color": "#ffffff",
  "lang": "en",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

Checklist (tick every line before launch):

- [ ] `manifest.webmanifest` linked from every page, with `name`, `short_name` (12 characters or fewer), `start_url`, `display: "standalone"`, `theme_color`, `background_color`.
- [ ] Icons: 192x192 and 512x512 PNG (`purpose: any`), plus a 512x512 PNG with `purpose: "maskable"` (keep the logo inside the centre 80% circle, fill the whole square with the brand colour).
- [ ] `apple-touch-icon` 180x180 PNG, square, no transparency (iOS fills transparent pixels with black), linked in `<head>`.
- [ ] `apple-mobile-web-app-capable` meta (and `mobile-web-app-capable`), plus `apple-mobile-web-app-title`.
- [ ] `theme-color` meta matches the manifest.
- [ ] Served over HTTPS. `start_url` and `scope` return 200 (not a redirect to a login page that breaks the install).
- [ ] `viewport-fit=cover` and `env(safe-area-inset-*)` padding on fixed headers and bars, so the notch and home indicator do not cover content in full-screen mode.
- [ ] Links that must stay inside the app are within `scope`; external links are fine to leave the app.
- [ ] Add `install-guide.js` (below) and link to `https://bluluma.com/install?app=<App name>` from the app's help or account page.
- [ ] Test: Chrome DevTools, Application, Manifest shows no errors and "Installable"; on a real iPhone, Safari, Share, Add to Home Screen opens full screen with the right icon and name; on Android Chrome the install banner appears.

A service worker is only needed if the app should work offline. Current Chrome does not require one to offer installation, but check the Manifest panel in DevTools for what it reports.

## 2. The banner snippet

Copy `install-guide.js` into the app's public folder and include it once, at the end of `<body>` or with `defer`:

```html
<script src="/install-guide.js" defer data-app-name="Housvis"></script>
```

What it does:

- Android and desktop Chrome or Edge: waits for `beforeinstallprompt`, then shows "Install" and calls the browser's own install prompt.
- iPhone and iPad: shows "Show me how" which opens a short sheet (Share, Add to Home Screen, Add).
- Hidden when already running as an installed app (`display-mode: standalone` or `navigator.standalone`).
- "Not now" and a declined prompt are remembered in `localStorage` for 14 days. Storage errors are caught, so private windows work (the banner just reappears).
- English or Traditional Chinese from `<html lang>` (any `zh*` value shows Chinese). Styles live in a shadow root, so the app's CSS does not affect it.

Options (all `data-` attributes on the script tag): `data-app-name`, `data-help-url`, `data-delay` (ms, default 3000), `data-snooze-days` (default 14), `data-lang` (`en` or `zh`), `data-accent` (button colour).

Extras: any element with `data-install-guide` reopens the guide on click (for an "Install app" menu item). `window.InstallGuide.show()`, `.hide()` and `.reset()` are available for testing.

Do not forward the visitor's data anywhere: the snippet makes no network requests.
