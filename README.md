[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/Wanxt27/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/Wanxt27/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

# BTC Tomorrow: The Sharpest One-Line Call

The entry is a single 125-character sentence:

> Bitcoin closes tomorrow at $51,200 as a soft November CPI print extends the first back-to-back spot ETF inflows in six weeks.

The call is grounded in the live price at build time: Bitcoin was trading at $50,010 (CoinGecko, 10 Dec 2026 00:44 UTC), so the $51,200 close is a modest +2.4% move. The catalyst was verified the same day: the US November CPI prints on 10 Dec at 13:30 UTC, and spot Bitcoin ETFs had just logged back-to-back net inflows (about $632M on 9 Dec, the largest in six weeks).

`main.ts` writes that exact sentence to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`) and guards it before and after the write: 1–160 characters, single sentence, exactly one price figure equal to the pinned $51,200, and no digits anywhere outside that price figure.
