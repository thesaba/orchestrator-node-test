# orchestrator-node-test

A small Express app for testing Node deploys on Orchestrator.

- `npm run build` writes `dist/build.json` and needs a dev dependency (`is-number`).
- `npm start` listens on `PORT` / `HOST` and shows the release it runs from, when it was built, and whether the dev dependency was pruned (`devDependencyPresent` should be `false` after a deploy).
- `GET /health` returns `{ "ok": true }`; `GET /info` returns the same details as JSON.

The `broken` branch fails at startup on purpose: deploying it should roll back to the previous release by itself.
