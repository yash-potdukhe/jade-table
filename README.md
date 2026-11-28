# Jade Table

Learn mahjong from zero, then practice against three bots. Includes a step-by-step first hand, explanations for discards, and a tile guide.

## Run locally

Install [Node.js 22 or newer](https://nodejs.org/), then:

```sh
git clone https://github.com/yash-potdukhe/jade-table.git
cd jade-table
npm run dev
```

Open **http://127.0.0.1:3000**. No dependency installation, API keys, or database are needed. Edit the files in `dist/` and refresh your browser. Stop the server with Ctrl+C. If port 3000 is busy, set the `PORT` environment variable to another port.

Tutorial completion is saved in your browser's local storage. The **Start from zero** tab lets you revisit it.

## Make a change and open a PR

```sh
git switch main
git pull --ff-only
git switch -c improve-tutorial
# Make your changes.
npm run check
npm test
git add .
git commit -m "Improve the beginner tutorial"
git push -u origin improve-tutorial
```

Then open the repository on GitHub and choose **Compare & pull request**. If you use the [GitHub CLI](https://cli.github.com/), you can instead run `gh pr create --base main --web` after pushing.

Checks run automatically on pull requests and pushes to `main`. Merge a PR after reviewing it and its checks. Before starting another change, switch back to `main` and pull again.

## Project layout

- `dist/index.html`: page structure and practice table.
- `dist/style.css`: responsive styles.
- `dist/app.js`: game state, hand evaluation, bot decisions, and lessons.
- `dist/tutorial.js`: interactive first-hand walkthrough.
- `scripts/dev.mjs`: local static server, using built-in Node modules.
- `scripts/check.mjs`: JavaScript syntax and local asset checks.
- `tests/`: hand evaluator tests and tutorial behavior checks.
- `.github/workflows/checks.yml`: GitHub Actions checks.
- `.openai/hosting.json`: existing ChatGPT Sites project identity and static hosting configuration.

`dist/` is the editable source for this buildless website, not generated output. There is no build step. The tests exercise game rules and tutorial behavior with a lightweight DOM stand-in; they do not replace testing the actual site in a browser, including mobile layouts.

## Rules being taught

This is simplified four-player foundation mahjong using 136 tiles. A winning hand has four sets and a pair, or seven distinct pairs. Draw/discard turns and wins on discards are supported. Non-winning calls (chow, pung, kong), regional scoring, riichi, flowers, and other special hands are omitted. Bot hints use a simple matching-and-neighbor heuristic.

## Hosting

The existing private site is [Jade Table](https://jade-table-mahjong-learn.yashpotdukhe.chatgpt.site). This GitHub repository provides source control and PR checks. **Merging a PR does not automatically publish to ChatGPT Sites.** Publication is a separate step; ask Codex to publish the reviewed GitHub revision when ready.

The `.openai/hosting.json` file contains a project identifier, not credentials. Preserve it when updating the existing site. The static files can also be served on another static host.
