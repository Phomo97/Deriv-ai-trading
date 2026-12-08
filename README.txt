DERIV AI TRADER — DEVELOPMENT BUILD 0.1

This is a front-end prototype for an Android-friendly standalone web app.
It does NOT connect to Deriv, receive live prices, calculate real signals, or place trades.
The balance is illustrative only. The sample signal intentionally returns WAIT.

FILES
- index.html: app screen
- style.css: mobile layout and styling
- app.js: prototype interactions
- manifest.json + sw.js: installable PWA support

ANDROID INSTALLATION
For an installable home-screen app, the files must be hosted over HTTPS.
A free route is GitHub Pages:
1. Create/sign in to a GitHub account in your Android browser.
2. Create a public repository named deriv-ai-trader.
3. Upload all five app files to the repository root.
4. In repository Settings > Pages, deploy from the main branch and root folder.
5. Open the published HTTPS site in Chrome on Android.
6. Chrome menu (three dots) > Add to Home screen or Install app.

NEXT DEVELOPMENT STAGES
1. Validate EMA + RSI rules against historical/demo data.
2. Add a trusted live market-data source.
3. Build a secure MT5 execution bridge for a DEMO account.
4. Add server-side position sizing, stop-loss, take-profit, duplicate-order protection,
   daily loss limits, and an emergency stop.
5. Only consider real-money execution after extensive demo testing.

SECURITY
Never put your Deriv password, MT5 password, API token, or account credentials in
this front-end app, GitHub files, screenshots, or chat. Credentials must be handled
only by a secure backend when that stage is implemented.
