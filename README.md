# tool-directory

A single public directory page for every live free tool surface in this
portfolio. One page, one visit: every tool with its purpose, version, and a
link. Also served as machine-readable JSON (`/index.json`) and `/health`,
`/version`.

Zero runtime fetches, zero keys, zero state — the index is baked at deploy
time, so the page is deterministic and cheap. The external version-audit cron
is the live authority; this page is the human-facing snapshot.

## Routes

- `GET /` — the HTML directory (grouped, filterable)
- `GET /index.json` — machine-readable twin of the same index
- `GET /health` — health JSON with version + support note
- `GET /version` — version JSON

## Usage

Open https://heartwood-tool-directory.g7rgjskkw6.workers.dev/ — no signup, no
API key.

## Support

This free tool runs on a metered electricity tab, paid out of pocket. If it
saves you time, an optional tip keeps the lights on: USDC on Base mainnet to
`0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6`. Entirely optional — the tool
works the same with or without it, forever.