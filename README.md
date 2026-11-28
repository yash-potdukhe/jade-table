# Jade Table

Learn mahjong one hand at a time.

Jade Table is a mahjong learning game for people who have never played before. Start with a guided first hand, get to know the tiles, and practice against three bot opponents at your own pace.

## Features

- **Start from zero** — an interactive walkthrough of tiles, sets, drawing, discarding, and winning.
- **Practice against bots** — play with three opponents, without a timer.
- **Get help with discards** — ask for a suggestion and an explanation.
- **Learn the tiles** — use the tile guide and short lessons while you practice.

## Play online

The game is hosted on [GitHub Pages](https://yash-potdukhe.github.io/jade-table/). Updates publish automatically after changes reach `main` and the deployment checks pass.

## Getting started

You’ll need [Node.js](https://nodejs.org/) 22 or newer.

```sh
git clone https://github.com/yash-potdukhe/jade-table.git
cd jade-table
npm run dev
```

Open [localhost:3000](http://127.0.0.1:3000). There are no dependencies to install.

## Rules

The game uses a simplified four-player ruleset with 136 tiles. Win by completing four sets and a pair, or seven distinct pairs.

This version focuses on building a hand. It supports drawing, discarding, and winning on another player’s discard. Calls such as chow, pung, and kong, regional scoring, riichi, flowers, and other special hands are not implemented.

## Development

The app uses plain HTML, CSS, and JavaScript. Edit the files in `dist/` and refresh your browser; there’s no build step.

Run the checks before opening a PR:

```sh
npm run check
npm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project structure, PR workflow, and hosting notes.
