# Contributing

Changes that make mahjong easier to understand are welcome: clearer explanations, better practice interactions, accessibility improvements, and bug fixes.

## Local development

Follow the [README](README.md#getting-started) to start the app. Edit files in `dist/` and refresh your browser. Stop the server with Ctrl+C. If port 3000 is busy, set the `PORT` environment variable to another port.

Tutorial completion is saved in your browser’s local storage. Use **Start from zero** to revisit the walkthrough.

## Opening a pull request

Create a branch from the latest `main`:

```sh
git switch main
git pull --ff-only
git switch -c improve-tutorial
```

Make your changes, then validate them:

```sh
npm run check
npm test
```

Try the affected flow in a browser as well. Check a mobile layout if you changed the interface.

Commit and push:

```sh
git add .
git commit -m "Improve the beginner tutorial"
git push -u origin improve-tutorial
```

Open the repository on GitHub and choose **Compare & pull request**, or run `gh pr create --base main --web` if you use the GitHub CLI. Describe the problem, what changed, and how you checked it.

GitHub Actions runs checks on PRs and pushes to `main`. The tests cover hand evaluation and tutorial behavior using a lightweight DOM stand-in; browser testing is still needed for rendering, focus, and responsive layouts.

## Project structure

| Path | Purpose |
| --- | --- |
| `dist/index.html` | Page structure and practice table |
| `dist/style.css` | Styles and responsive layouts |
| `dist/app.js` | Game logic, bots, hints, and lessons |
| `dist/tutorial.js` | Guided first-hand walkthrough |
| `scripts/` | Local server and source checks |
| `tests/` | Hand evaluation and tutorial tests |
| `.github/` | PR template and automated checks |

Despite its name, `dist/` contains the editable app source. There’s no generated build output.

## Hosting

The public game is hosted on [GitHub Pages](https://yash-potdukhe.github.io/jade-table/). The `Deploy GitHub Pages` workflow runs source checks and tests, uploads only `dist/`, and publishes after a push or PR merge to `main`. PR branches are not published. You can also rerun deployment from the workflow’s **Run workflow** button.

The app can run on any static host that serves `dist/`.

The existing private deployment is on [ChatGPT Sites](https://jade-table-mahjong-learn.yashpotdukhe.chatgpt.site). Publishing there is a separate step: merging a PR does not update that deployment.

`.openai/hosting.json` identifies the existing Sites project and its static directory. Preserve it when updating that deployment; it contains no credentials.
