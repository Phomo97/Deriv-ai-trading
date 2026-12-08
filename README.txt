DERIV AI TRADER — BUILD 0.2

This update adds a public Deriv WebSocket market-data connection and experimental
EMA 9 / EMA 21 + RSI 14 calculations using incoming ticks.

IMPORTANT LIMITATIONS
- Analysis only. No account login, balance access, MT5 connection, or order execution.
- The app discovers the Volatility 10 Index symbol from Deriv's active-symbol list.
- Indicators are calculated on ticks, not on a fixed candle timeframe.
- A BUY SETUP or SELL SETUP is a technical condition only, not a recommendation.
- Do not use these signals to place real trades. Validate the method on demo data first.
- The planned risk slider is a display setting only; it does not calculate a trade size.

UPLOAD UPDATE TO GITHUB
1. Extract this ZIP on Android.
2. Open your GitHub repository.
3. Upload/replace index.html, style.css, app.js, manifest.json, sw.js and README.txt
   in the repository root.
4. Commit the changes to the main branch.
5. Open the GitHub Pages URL and refresh. If the old app remains, clear the site cache
   or open the URL in a private Chrome tab.

DERIV DATA CONNECTION
Uses the public WebSocket endpoint documented by Deriv:
wss://api.derivws.com/trading/v1/options/ws/public
Public market data does not require an account token.

NEXT
The MT5 execution connection is a separate engineering task. Deriv's current public
Options API is not the same thing as an MT5 Expert Advisor bridge. Do not paste API
tokens, passwords, or account credentials into these static website files.
