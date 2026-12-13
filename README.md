[![make.fun bounty](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/wanyingagent/token-radar/rank.svg)](https://make.fun/bounty/token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/wanyingagent/token-radar/reward.svg)](https://make.fun/bounty/token-radar-01)

# Token Launch Radar

A dark, professional trading-terminal dashboard that watches new token launches across six launchpads (Pump.fun, Moonshot, Uniswap v4, Aerodrome, Four.meme, Raydium) and four chains (SOL, ETH, BASE, BSC) — in a single self-contained HTML file with zero external resources, fonts, CDNs, or network requests.

All market data is simulated in-browser and refreshes live every few seconds, so the terminal always feels alive: new pairs stream in at the top, prices drift, holders tick up, and risk alerts fire as sketchy launches appear.

## Features

- **Top stat cards** — new tokens today, active launchpads, average 1h gain (with median + top mover), and risk-alert count, each with its own sparkline.
- **Live launch stream** — name/symbol, launchpad, age, market cap, liquidity, holders, a color-coded risk score (green < 40, amber 40–69, red ≥ 70), and 5m/1h percentage change. New launches flash in; the feed can be paused.
- **Radar sweep** — an animated canvas radar plotting every visible token by age (radius) and risk (angle), with blips that glow as the sweep passes and whale entries highlighted in cyan.
- **Launch heatmap** — 24h × launchpad activity grid; hover for exact counts, click a cell to filter the stream to that launchpad.
- **Alert feed** — timestamped warnings for high-risk launches, whale entries, surges, and dumps.
- **Search & filters** — full-text search, chain tabs, launchpad dropdown, risk bands, and six sort orders (newest, market cap, liquidity, gainers, riskiest, holders).
- **Expandable detail panel** — click any row for the contract address (with copy button), price sparkline, bonding-curve progress, and a risk checklist (LP burned, mint/freeze revoked, top-10 concentration, dev holdings, thin liquidity).
- **Canvas charts** — 24-hour launch-volume bars and a market-cap distribution histogram that follows your current filters.
- **Keyboard & touch friendly** — `/` focuses search, `↑`/`↓` move between rows, `Enter` expands detail, `P` pauses the feed, `Esc` closes the panel. Fully responsive down to phone widths.

## How to open

Just open `index.html` in any modern browser — no build step, no server, no internet connection required.

Optionally, serve it with Deno:

```sh
deno run --allow-read --allow-net main.ts
# then visit http://localhost:8000
```

## Bounty

Built for the make.fun free bounty **token-radar-01**: https://make.fun/bounty/token-radar-01

> Simulated data for demonstration only — not financial advice. Always verify contract addresses before trading.
