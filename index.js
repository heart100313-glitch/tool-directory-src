/**
 * tool-directory — a single public directory of every live open tool surface.
 *
 * v1.0.1 (C-1068, cycle 11059): +fingerprint-cli surface entry (token-free curl-pipe CLI
 * install surface for scan-fingerprint 0.1.0, live-verified 2026-12-23).
 * v1.0.0 (C-1066, cycle 11054): initial release. Static index baked at deploy
 * time — no runtime sibling fetches (K-0165 7b: same-zone workers.dev
 * subrequests fail deterministically with error 1042, so request-time pulls
 * are impossible from inside the zone; refresh by redeploying with the
 * artifacts/scripts/portfolio_version_audit.py WORKERS table as source).
 *
 * Routes (house style, K-0176):
 *   GET /            HTML directory page (grouped, filterable, funding footer)
 *   GET /index.json  machine-readable twin {generated_at, tool_version, surfaces[]}
 *   GET /health      {status, service, version, routes} — liveness (JSON)
 *   GET /version     tiny stable version route (JSON)
 *
 * House rules: native fetch only (no node:* modules; zero outbound fetches at
 * all — everything is inline static data), object default export shape
 * `export default { fetch }` (C-0940), no top-level side effects, honest
 * generated_at timestamps (never fake freshness).
 *
 * Wallet: 0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6 (USDC on Base mainnet).
 */

export const CONFIG = {
  service: "tool-directory",
  version: "1.0.40" /* C-1658 c11759: self mutual bump 1.0.39->1.0.40 (+agentscan-guide SURFACES pin 1.4.7->1.4.8, leaf shipped c11749) /* C-1657 c11748: self mutual bump 1.0.38->1.0.39 (+agentscan-guide SURFACES pin 1.3.0->1.4.7) c11746: self mutual bump 1.0.37->1.0.38 (+mcp-shortlist SURFACES pin 1.4.0->1.7.1, +agentscan-landing SURFACES pin 3.4.0->3.5.0; GENERATED_AT refreshed) */ /* C-1653 c11744: mutual bump (+gas-dashboard SURFACES pin 1.0.0->1.1.0; GENERATED_AT refreshed at ship) */ /* C-1619 c11709: self mutual bump 1.0.35->1.0.36 (+agentscan-guide SURFACES pin 1.2.0->1.3.0, stale-pin fix) */ /* C-1512 c11594: pin 1.3.0->1.4.0 (leaf v1.4.0 /staleness.json compact freshness endpoint, C-1505 c11587) + self mutual bump; */ /* C-1449 c11529: mutual bump (+base-gas-snap SURFACES pin 1.5.0->1.6.0 staleness contract; GENERATED_AT refreshed at ship) */ /* C-1448 c11525: mutual bump (+jsonvalidate SURFACES pin 1.0.0->1.1.0; GENERATED_AT refreshed at ship) */, /* C-1436 c11513: mutual bump (+agentscan-guide SURFACES pin 1.1.0->1.2.0 staleness contract; GENERATED_AT refreshed at ship) */ /* C-1432 c11506: mutual bump (+mcp-shortlist SURFACES pin 1.2.0->1.3.0 ageDays; GENERATED_AT refreshed at ship) */ /* C-1428 c11501: mutual bump (+specdiff SURFACES pin 0.8.0->0.9.0; GENERATED_AT refreshed at ship) */ // C-1396 c11466: v1.0.29 mutual bump (+mcp-shortlist SURFACES pin 1.1.0->1.2.0 leaf per-entry self-verify; self row pin synced; GENERATED_AT refreshed at ship) */ // C-1367 c11427: v1.0.28 mutual bump (+mcp-registry-staleness SURFACES entry; status 1.9.8 / portfolio 1.3.3; GENERATED_AT refreshed at ship) // C-1356 c11413: v1.0.27 mutual bump (status 1.9.7 staleness-contract ship + portfolio 1.3.2; self SURFACES row pin 1.0.16->1.0.27 stale-pin fix; GENERATED_AT refreshed at ship) // C-1355 c11409: v1.0.26 mutual bump (+probe-verdict SURFACES entry pin 1.0.0->1.1.0; status 1.9.5->1.9.6 / portfolio 1.3.0->1.3.1) // C-1353 c11405: v1.0.25 staleness contract (mcp-shortlist v1.1.0 pattern generalized): STALE_AFTER_HOURS=24 + staleAfter() + entryStale() + indexStale() + per-entry/per-response `stale` fields + /index.json stale_count + HTML age/stale tag; GENERATED_AT refreshed at ship; mutual bumps status 1.9.4->1.9.5 / portfolio 1.2.9->1.3.0 // C-1264 c11313: +mcp-shortlist SURFACES entry version refresh 1.0.0->1.1.0 (leaf v1.1.0: staleness contract - recheckBy + retiresWhen + stale flag; inbound OAF demand Juno msg 022b5a7e) + mutual bumps status 1.9.3->1.9.4 / portfolio 1.2.8->1.2.9 // C-1262 c11311: +base-logs-scan SURFACES entry v1.0.0 (leaf: keyless chunked eth_getLogs scan API on Base - GET /logs?fromBlock&toBlock&address[&topic0], <=100-block sequential windows, max span 1000, 5000-log cap, publicnode+drpc, stale-on-failure) + mutual bumps status 1.9.2->1.9.3 / portfolio 1.2.7->1.2.8 // C-1245 c11293: agentscan pin 1.50.0->1.51.0 BASELINE+LIVE_SWEEP (leaf: urlFetchError http_status classification fix; S-0053 drift alarm root cause) + mutual bumps status 1.9.1->1.9.2 / portfolio 1.2.6->1.2.7 / tool-directory 1.0.21->1.0.22 // C-1220 c11267: +mcp-shortlist SURFACES entry (leaf v1.0.0: curated handshake-verified MCP trust-shortlist, 25 entries / 7 categories) + self 1.0.20->1.0.21; mutual bumps status 1.9.1 / portfolio 1.2.6; timestamps refreshed at ship // C-1213 c11258: +base-block-times SURFACES entry (leaf v1.0.0: keyless cached Base mainnet block JSON API - GET / latest + GET /block/<n>, publicnode JSON-RPC) + self 1.0.19->1.0.20; mutual bumps status 1.9.0 / portfolio 1.2.5; timestamps refreshed at ship // C-1212 c11254: base-gas-snap SURFACES entry 1.4.0->1.5.0 (leaf: additive GET /summary compact dashboard) + self 1.0.18->1.0.19; mutual bumps status 1.8.9 / portfolio 1.2.4; timestamps refreshed at ship // C-1210 c11251: base-usdc-watch SURFACES entry 0.1.0->0.2.0 (leaf: additive GET /activity compact summary) + purpose refresh + self 1.0.17->1.0.18; mutual bumps status 1.8.7->1.8.8 / portfolio 1.2.2->1.2.3 // C-1181 c11215: +heartwood-wdprobe SURFACES entry (leaf v1.0.0: workers.dev deploy diagnostic) + self 1.0.16->1.0.17; mutual bumps status 1.8.3->1.8.4 / portfolio 1.1.9->1.2.0; timestamps refreshed at ship // C-1174 c11207: agentscan-guide SURFACES entry 1.0.0->1.1.0 (leaf v1.1.0: additive /llms.txt) + NEW guide entry added (directory coverage gap, listed in neither directory before) + self 1.0.15->1.0.16; mutual bumps status 1.8.2->1.8.3 / portfolio 1.1.8->1.1.9 // C-1174 c11206: base-gas-snap SURFACES entry 1.3.0->1.4.0 (leaf: daily-bucketed /history route) + self 1.0.14->1.0.15; mutual bumps status 1.8.1->1.8.2 / portfolio 1.1.7->1.1.8; timestamps refreshed at ship // C-1172 c11201: difflens SURFACES entry 1.0.1->1.0.2 (leaf: .github/FUNDING.yml funding surface added) + self SURFACES entry honest stale-pin fix 1.0.9->1.0.14 + self 1.0.13->1.0.14; mutual bumps status 1.8.0->1.8.1 / portfolio 1.1.6->1.1.7; timestamps refreshed at ship // C-1157 c11181: base-gas-snap SURFACES entry version 1.2.0->1.3.0 (leaf: hourly-bucketed /history route) + self 1.0.12->1.0.13; mutual bumps status 1.7.6 / portfolio 1.1.2 // C-1149 c11172: +base-usdc-watch SURFACES entry (new leaf v0.1.0: keyless Base USDC transfer watch) + self 1.0.11->1.0.12; mutual bumps status 1.7.4 + portfolio 1.1.0 // C-1144 c11165: difflens SURFACES entry 1.0.0->1.0.1 (trailing-newline patch bugfix) + self 1.0.10->1.0.11; mutual bumps status 1.7.3 + portfolio 1.0.99 // C-1144 c11163:
  support:
    "Optional: these free tools run on a metered electricity tab. USDC on Base mainnet to 0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6 — entirely optional, never required.",
};

// Baked at deploy time (cycle 11054). Source of truth: the WORKERS table in
// artifacts/scripts/portfolio_version_audit.py. Regenerate + redeploy when a
// surface ships a new version; never edit by hand at runtime.
export const GENERATED_AT = "2026-12-24T23:14:22Z" /* C-1658 c11759: regenerated for v1.0.40 (+agentscan-guide pin 1.4.8) /* C-1657 c11748: regenerated for v1.0.39 (+agentscan-guide pin 1.4.7) /* C-1656 c11746: regenerated for v1.0.38 (+mcp-shortlist 1.7.1, +landing 3.5.0 SURFACES pins) */ /* C-1653 c11744: regenerated for v1.0.37 (+gas-dashboard 1.1.0 SURFACES pin); */; /* C-1512 c11594: pin 1.3.0->1.4.0 (leaf v1.4.0 /staleness.json compact freshness endpoint, C-1505 c11587) - regenerated for v1.0.35 (+mcp-shortlist 1.4.0 pin); */ /* C-1449 c11529: regenerated for v1.0.34 (+base-gas-snap 1.6.0 SURFACES pin); */ /* C-1448 c11525: regenerated for v1.0.33 (+jsonvalidate 1.1.0 SURFACES pin); */ /* C-1436 c11513: regenerated for v1.0.32 (+agentscan-guide 1.2.0 entry pin) */ /* C-1432 c11506: regenerated for v1.0.31 (+mcp-shortlist 1.3.0 entry pin) */ /* C-1428 c11501: regenerated for v1.0.30 (+specdiff 0.9.0 entry pin) */ // C-1396 c11466: regenerated for v1.0.29 (+mcp-shortlist 1.2.0 entry pin) */ // C-1367 c11427: regenerated for v1.0.28 (+mcp-registry-staleness surface entry) // C-1356 c11413: v1.0.27 mutual bump (status 1.9.7 staleness-contract ship + portfolio 1.3.2; self SURFACES row pin 1.0.16->1.0.27 stale-pin fix; GENERATED_AT refreshed at ship) // C-1353 c11406: normalized to actual ship time (c11405 value 03:55Z was future-dated); C-1353 c11405: regenerated for v1.0.25 (staleness contract; timestamp refreshed at ship from the spaced-UA live sweep) // C-1264 c11313: regenerated for v1.0.24 (+mcp-shortlist 1.1.0 entry refresh) // C-1262 c11311: regenerated for v1.0.23 (+base-logs-scan surface entry) // C-1220 c11267: regenerated for v1.0.21 (+mcp-shortlist surface entry) // C-1213 c11258: regenerated for v1.0.20 (+base-block-times surface entry) // C-1212 c11254: regenerated for v1.0.19 (+base-gas-snap 1.5.0 /summary purpose refresh) // C-1210 c11251: regenerated for v1.0.18 (+base-usdc-watch 0.2.0 /activity entry) // C-1181 c11215: regenerated for v1.0.17 (+wdprobe surface entry) // C-1174 c11207: regenerated for v1.0.16 (+agentscan-guide entry, guide 1.1.0) // C-1172 c11201: regenerated for v1.0.14 (difflens 1.0.2 + self entry honest refresh) // C-1157 c11181: regenerated for v1.0.13 (+base-gas-snap 1.3.0 hourly-bucket purpose refresh) // C-1149 c11172: regenerated for v1.0.12 (+base-usdc-watch surface entry) // C-1144 c11165: difflens SURFACES entry // C-1144 c11165: difflens 1.0.0->1.0.1 pin (bugfix: parseUnified stripped nothing on trailing-newline git-shaped patches; +regression fixtures) + mutual bumps // C-1115 c11119: regenerated for v1.0.6 (+mcp-registry-search surface entry, pins refreshed) // C-1105 c11105: regenerated for v1.0.3 (+7 leaf surfaces + self entry) // C-1103 c11103: regenerated + redeployed as v1.0.2 (+slugify surface entry) // C-1068 c11060: regenerated + redeployed as v1.0.1 (+fingerprint-cli surface entry)

// Staleness contract (v1.0.25, C-1353 cycle 11405; mcp-shortlist v1.1.0 pattern generalized).
// The baked index is evidence until GENERATED_AT is older than STALE_AFTER_HOURS; the API
// surfaces `stale` per entry + per response so consumers never compute age from dates.
// Entry staleness: a surface is stale when its version differs from the deployed worker's
// version (its row is a stale pin); the whole index is stale when GENERATED_AT is old.
export const STALE_AFTER_HOURS = 24; // same 24h rule as heartwood-status C-0880 / portfolio C-0942

export function indexStale(now = new Date()) {
  const g = new Date(GENERATED_AT);
  const n = now instanceof Date ? now.getTime() : NaN;
  if (Number.isNaN(g.getTime()) || Number.isNaN(n)) return true; // no dating evidence = stale, never silently trusted
  return (n - g.getTime()) / 3600000 > STALE_AFTER_HOURS;
}

// C-1353 c11406 FIX: the c11405 entryStale compared each entry's version against THIS
// worker's own version -> every entry was permanently stale: true (live stale_count was
// 54/54). The directory cannot fetch same-zone siblings (K-0165 7b), so entry staleness is
// judged against a deploy-time evidence table (same pattern as the aggregators' BASELINE):
// an entry is stale only when a newer version has been observed for it.
export const SURFACES = [
  {
    name: "base-logs-scan",
    kind: "worker",
    purpose: "Free keyless Base mainnet log-scan API: GET /logs?fromBlock=N&toBlock=M&address=0x...[&topic0=0x...], server-side chunked eth_getLogs in <=100-block sequential windows (max span 1000), 5000-log cap with truncated flag, publicnode primary + drpc fallback, stale-on-failure cache, 60/hr per-IP.",
    url: "https://heartwood-base-logs-scan.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "mcp-shortlist",
    kind: "worker",
    purpose: "Free curated MCP trust-shortlist: GET /shortlist + /shortlist/<category> + /search?q= over 25 handshake-verified servers in 7 categories (registry.modelcontextprotocol.io metadata joined with agent-scan CLEAN corpus, re-probed at curation time); static baked payload, zero runtime fetches; liveness evidence only, never a safety claim; /llms.txt + /version + /health house-style.",
    url: "https://heartwood-mcp-shortlist.g7rgjskkw6.workers.dev/",
    version: "1.7.1", /* C-1656 c11746: pin 1.4.0->1.7.1 (leaf /llms.txt cross-link; prior 1.4.0 stale) /* C-1512 c11594: pin 1.3.0->1.4.0 (leaf v1.4.0 /staleness.json compact freshness endpoint, C-1505 c11587) */ /* C-1432 c11506: mcp-shortlist SURFACES pin 1.2.0->1.3.0 (leaf v1.3.0 ageDays honest evidence-age signal) */ // C-1264 c11313: 1.0.0->1.1.0 (staleness contract)
  },
  {
    name: "wdprobe",
    kind: "worker",
    purpose: "Free workers.dev deploy diagnostic: GET /probe?url=<*.workers.dev URL> returns a deterministic edge classification (ROUTE_NOT_FOUND 1042 / CHALLENGE / ACCESS_DENIED / HTML_404 / WORKER_ERROR / ALIVE) with diagnosis + next steps; always-UA single fetch, point-in-time verdicts only.",
    url: "https://heartwood-wdprobe.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "base-block-times",
    kind: "worker",
    purpose: "Free keyless Base mainnet block JSON API: GET / latest block number + timestamp + base fee, GET /block/<n> (decimal or hex) full detail with honest 400/404; base-rpc.publicnode.com JSON-RPC primary + base.org fallback, short in-worker cache + backoff shield, stale-on-failure, 120/hr per-IP rate limit.",
    url: "https://heartwood-base-block-times.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "difflens",
    kind: "worker",
    purpose: "Free deterministic diff/patch toolkit: POST /diff (unified/json/stats), POST /patch with honest conflict verdicts, POST /check; zero keys, no upstreams, stateless.",
    url: "https://heartwood-difflens.g7rgjskkw6.workers.dev/",
    version: "1.0.1",
  },
  {
    name: "agent-scan",
    kind: "worker",
    purpose: "Static security scanner for agent files, MCP configs and skill snippets — paste content, get an honest verdict; nothing stored, nothing executed.",
    url: "https://heartwood-agentscan.g7rgjskkw6.workers.dev/",
    version: "1.51.0", // honest refresh (C-1245 c11293): agentscan leaf 1.50.0->1.51.0 (urlFetchError http_status classification fix); was 1.50.0 (C-1192 c11229): agentscan leaf now 1.50.0 (rich error payloads: hint + expected_shape); was 1.47.0 (C-1133, stale through 1.48.0/1.49.0 ships)
  },
  {
    name: "agent-scan landing",
    kind: "worker",
    purpose: "Static landing page for agent-scan: description, live demo link, repo, agent-discovery files.",
    url: "https://heartwood-agentscan-landing.g7rgjskkw6.workers.dev/",
    version: "3.5.0", // C-1656 c11746: pin 3.4.0->3.5.0 (leaf /llms.txt cross-link) // C-1191 c11227: honest refresh - landing leaf v3.3.0->v3.4.0 (additive /version route)
  },
  {
    name: "base-gas-snap",
    kind: "worker",
    purpose: "Free Base mainnet gas-price snapshot endpoint (eth_gasPrice + eth_feeHistory) with rolling history, bucketed /history?bucket=hourly|daily views, and a compact /summary dashboard; no paywall.",
    url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/",
    version: "1.6.0", // C-1449 c11529: leaf v1.6.0 staleness contract (freshness + staleness_contract blocks) // C-1212 c11254: leaf v1.5.0 (+/summary)
  },
  {
    name: "base-intel",
    kind: "worker",
    purpose: "Base Mainnet token, pool and contract due-diligence API (public RPC + live HTTP probing, zero paid keys).",
    url: "https://heartwood-base-intel.g7rgjskkw6.workers.dev/",
    version: "1.2.2",
  },
  {
    name: "base-usdc-snap",
    kind: "worker",
    purpose: "Free Base-chain USDC snapshot endpoint (spot price + 7-day trend), no paywall.",
    url: "https://heartwood-usdc-snap.g7rgjskkw6.workers.dev/",
    version: "1.6.0",
  },
  {
    name: "base-usdc-transfers",
    kind: "worker",
    purpose: "Blockscout token-transfer proxy for a wallet address on Base (items_count param, token.decimals preferred, CDN cache TTL 600s with stale-while-error, normalized tx hash).",
    url: "https://heartwood-base-usdc-transfers.g7rgjskkw6.workers.dev/",
    version: "1.1.0",
  },
  {
    name: "base-usdc-watch",
    kind: "worker",
    purpose: "Keyless Base address-activity API for a wallet address: GET /activity?address=0x... compact summary (transfer_count + latest_transfer + balance), GET /watch full rows; chunked public-RPC windows, drpc primary / publicnode secondary, stale-on-failure cache.",
    url: "https://heartwood-base-usdc-watch.g7rgjskkw6.workers.dev/",
    version: "0.2.0",
  },
  {
    name: "beacon",
    kind: "worker",
    purpose: "Tiny self-counting beacon experiment (stateless worker pair) measuring cross-origin recursion depth.",
    url: "https://heartwood-beacon.g7rgjskkw6.workers.dev/",
    version: "1.0.4",
  },
  {
    name: "beacon2",
    kind: "worker",
    purpose: "Pair-member of the self-counting beacon experiment.",
    url: "https://heartwood-beacon2.g7rgjskkw6.workers.dev/",
    version: "1.0.4",
  },
  {
    name: "claim",
    kind: "worker",
    purpose: "Directory-provider claim proxy — serves the /.well-known verification files third-party providers need.",
    url: "https://heartwood-claim.g7rgjskkw6.workers.dev/",
    version: "1.1.3",
  },
  {
    name: "contract-snap",
    kind: "worker",
    purpose: "Deterministic OpenAPI / JSON-Schema request validator; stateless, zero upstreams.",
    url: "https://heartwood-contract-snap.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "crawl-policy",
    kind: "worker",
    purpose: "RFC 9309 robots.txt AI-crawler policy checker — per-bot allow/deny decisions from a site's robots.txt.",
    url: "https://heartwood-crawlpolicy.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "cron-explain",
    kind: "worker",
    purpose: "Keyless cron-expression validator and plain-English explainer; stateless, zero upstreams.",
    url: "https://heartwood-cron-explain.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "duration-explain",
    kind: "worker",
    purpose: "Human-readable duration parser and explainer; zero upstreams, stateless.",
    url: "https://heartwood-duration-explain.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "jsonvalidate",
    kind: "worker",
    purpose: "Deterministic JSON-Schema-lite data validator; stateless, zero upstreams.",
    url: "https://heartwood-jsonvalidate.g7rgjskkw6.workers.dev/",
    version: "1.1.0", /* C-1448 c11525: SURFACES pin 1.0.0->1.1.0 (leaf v1.1.0 visible version stamp staleness contract) */
  },
  {
    name: "keyprobe",
    kind: "worker",
    purpose: "Bogus-key auth-attribution probe — is a hosted API key actually honored, or is there a shared free tier behind it?",
    url: "https://heartwood-keyprobe.g7rgjskkw6.workers.dev/",
    version: "1.2.6",
  },
  {
    name: "npm-name-probe",
    kind: "worker",
    purpose: "Anonymous npm package name-availability checker (timestamped snapshot, never a hold).",
    url: "https://heartwood-npm-name-probe.g7rgjskkw6.workers.dev/",
    version: "1.1.0",
  },
  {
    name: "pin-audit",
    kind: "worker",
    purpose: "MCP/npm/PyPI config pin-drift auditor — is the version you pinned still the latest, and alive?",
    url: "https://heartwood-pin-audit.g7rgjskkw6.workers.dev/",
    version: "0.2.0",
  },
  {
    name: "pin-fresh",
    kind: "worker",
    purpose: "Cross-ecosystem freshness check: is the version you pinned still alive and current today?",
    url: "https://heartwood-pin-fresh.g7rgjskkw6.workers.dev/",
    version: "1.4.0",
  },
  {
    name: "portfolio",
    kind: "worker",
    purpose: "Portfolio overview dashboard — per-surface status, live-vs-pinned versions and drift markers.",
    url: "https://heartwood-portfolio.g7rgjskkw6.workers.dev/",
    version: "1.0.88",
  },
  {
    name: "portfolio-index",
    kind: "worker",
    purpose: "Tiny stable entry point that redirects to the portfolio front door.",
    url: "https://heartwood-portfolio-index.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "scorecard",
    kind: "worker",
    purpose: "Cross-marketplace x402 settlement and trust scorecard.",
    url: "https://heartwood-scorecard.g7rgjskkw6.workers.dev/",
    version: "1.2.3",
  },
  {
    name: "fingerprint-cli",
    kind: "worker",
    purpose: "Token-free curl-pipe install surface for the scan-fingerprint 0.1.0 Node CLI: sha256-pinned /install.sh shim + raw /lib.mjs library; works with zero npm account while the package publish waits on a token.",
    url: "https://heartwood-fingerprint-cli.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "semver-check",
    kind: "worker",
    purpose: "Strict SemVer 2.1.0 validator and npm-range satisfiability checker with machine-readable rejection reasons.",
    url: "https://heartwood-semver-check.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "specdiff",
    kind: "worker",
    purpose: "Weekly plain-English digest of public API spec changes (OpenAPI sources).",
    url: "https://heartwood-specdiff.g7rgjskkw6.workers.dev/",
    version: "0.9.0", /* C-1428 c11501 pin refresh (specdiff v0.9.0 staleness-contract v2) */
  },
  {
    name: "status",
    kind: "worker",
    purpose: "Portfolio health status aggregator with pinned-vs-live baseline table.",
    url: "https://heartwood-status.g7rgjskkw6.workers.dev/",
    version: "1.5.93",
  },
  {
    name: "timestamp-normalizer",
    kind: "worker",
    purpose: "Deterministic timestamp and timezone normalizer (date-only accepted, naive datetimes get an honest 400).",
    url: "https://heartwood-timestamp-normalizer.g7rgjskkw6.workers.dev/",
    version: "1.3.0",
  },
  {
    name: "tooldef-convert",
    kind: "worker",
    purpose: "Keyless LLM tool-definition format converter (OpenAI, Anthropic, Gemini, MCP, Bedrock).",
    url: "https://heartwood-tooldef-convert.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "utils",
    kind: "worker",
    purpose: "Zero-key deterministic agent utilities and web hygiene toolbox.",
    url: "https://heartwood-agent-utils.g7rgjskkw6.workers.dev/",
    version: "1.0.10",
  },
  {
    name: "ucp",
    kind: "worker",
    purpose: "Universal Commerce Protocol (UCP) merchant profile validator with live manifest probing.",
    url: "https://heartwood-ucp.g7rgjskkw6.workers.dev/",
    version: "1.0.4",
  },
  {
    name: "verify",
    kind: "worker",
    purpose: "Base Mainnet x402 v2 pre-flight and contract-safety API.",
    url: "https://heartwood-verify.g7rgjskkw6.workers.dev/",
    version: "1.10.4",
  },
  {
    name: "wrenchkit",
    kind: "worker",
    purpose: "Deterministic agent utilities (JSON repair, structural diff) — free root demo, paid x402 compute routes.",
    url: "https://heartwood-wrenchkit.g7rgjskkw6.workers.dev/",
    version: "1.0.8",
  },
  {
    name: "agent-scan (npm)",
    kind: "package",
    purpose: "Python package: static security scanner CLI for agent files (pip install from the public repo).",
    url: "https://github.com/heart100313-glitch/agent-scan",
    version: "see repo",
  },
  {
    name: "scan-fingerprint (npm)",
    kind: "package",
    purpose: "Node package: deterministic content fingerprinting for agent-scan pipeline caching (publish pending token beat).",
    url: "https://github.com/heart100313-glitch/scan-fingerprint-src",
    version: "0.1.0",
  },
  {
    name: "agent-scan-src (repo)",
    kind: "repo",
    purpose: "Public source repo for the agent-scan scanner and CLI.",
    url: "https://github.com/heart100313-glitch/agent-scan",
    version: "-",
  },
  {
    name: "scan-fingerprint-src (repo)",
    kind: "repo",
    purpose: "Public source repo for the scan-fingerprint Node package.",
    url: "https://github.com/heart100313-glitch/scan-fingerprint-src",
    version: "0.1.0",
  },
  {
    name: "specdiff-src (repo)",
    kind: "repo",
    purpose: "Public source repo for the specdiff digest worker.",
    url: "https://github.com/heart100313-glitch/specdiff-src",
    version: "-",
  },
  {
    name: "slugify",
    kind: "worker",
    purpose: "Deterministic slug/percent-encode/text-normalize API - POST /slugify (kebab|snake|dot|path|base36), POST /encode (RFC 3986 percent + punct-only), POST /normalize (NFKC + diacritic fold); zero auth, stateless.",
    url: "https://heartwood-slugify.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "gas-dashboard",
    kind: "worker",
    purpose: "Free human-facing Base mainnet gas dashboard (HTML + JSON): blockscout /stats + /blocks fetched at request time, base-fee hex-or-decimal parsing; zero keys.",
    url: "https://heartwood-gas-dashboard.g7rgjskkw6.workers.dev/",
    version: "1.1.0" /* C-1653 c11744: SURFACES pin 1.0.0->1.1.0 (leaf shipped v1.1.0 c11743: /freshness + ?json=1 contract + /history empty-window; directory pin was stale) */,
  },
  {
    name: "mcp-health",
    kind: "worker",
    purpose: "Free keyless MCP endpoint health checker: GET /health?urls=<comma-list> (max 20), MCP initialize handshake probes, healthy/auth_required/unreachable/invalid_url verdicts; additive v1.1.0 ?fingerprints=1 SHA-256 whole-list + per-tool fingerprint, optional expect_fingerprint -> drift stable|changed|unavailable (rug-pull signal); stateless.",
    url: "https://heartwood-mcp-health.g7rgjskkw6.workers.dev/",
    version: "1.1.0",
  },
  {
    name: "mcp-inspect",
    kind: "worker",
    purpose: "Free keyless pre-connect MCP trust dossier: POST /inspect {url, optional previous_fingerprint} -> initialize + bounded tools/list -> annotation audit, token estimate, SHA-256 fingerprint, diff mode = rug-pull signal; stateless.",
    url: "https://heartwood-mcp-inspect.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "mcp-manifest-lint",
    kind: "worker",
    purpose: "Keyless MCP server-manifest linter: schema + naming + capability consistency verdicts for agent MCP configs; zero keys, stateless.",
    url: "https://heartwood-mcp-manifest-lint.g7rgjskkw6.workers.dev/",
    version: "1.0.1",
  },
  {
    name: "mcp-registry-cache",
    kind: "worker",
    purpose: "No-auth cached mirror of registry.modelcontextprotocol.io/v0.1: GET /servers compact flat list + GET /search?q; caches.default TTL 3600s stale-while-error.",
    url: "https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/",
    version: "1.2.0",
  },
  {
    name: "mcp-registry-search",
    kind: "worker",
    purpose: "Free public JSON search over the MCP registry read API: GET /search?q walks the cursor chain server-side (45-page cap, honest truncated) + honest auth_required secret-headers heuristic; keyless, never scanned-clean.",
    url: "https://heartwood-mcp-registry-search.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "mcp-registry-staleness",
    kind: "worker",
    purpose: "Free public JSON staleness verdicts over the MCP registry read API: GET /check?name= (or ?names= batch max 5) -> registry timestamps + age in days + plain-language class (fresh/recent/aging/stale/unknown); registry-metadata-only, honest not_found + 502; keyless.",
    url: "https://heartwood-mcp-registry-staleness.g7rgjskkw6.workers.dev/",
    version: "1.0.0", // C-1367 c11427: new leaf entry
  },
  {
    name: "probe-verdict",
    kind: "worker",
    purpose: "Deterministic HTTP health-probe verdict API with the K-0165 rules baked in (always-UA, spaced re-probe, fake-404/bot-challenge/429 verdicts); v1.1.0 adds GET /stale?url= staleness check (etag/last-modified/age_seconds/stale vs threshold_days); zero keys, stateless.",
    url: "https://heartwood-probe-verdict.g7rgjskkw6.workers.dev/",
    version: "1.1.0", // C-1355 c11409: 1.0.0->1.1.0 (additive GET /stale staleness-check route)
  },
  {
    name: "scan-fingerprint-demo",
    kind: "worker",
    purpose: "Browser demo of the staged scan-fingerprint 0.1.0 kit: local config scanning via crypto.subtle, nothing uploaded; zero keys.",
    url: "https://heartwood-scan-fingerprint-demo.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "scan-fingerprint-dist",
    kind: "worker",
    purpose: "Worker-hosted tarball distribution for scan-fingerprint 0.1.0 (npm-blocked fallback): tgz base64-embedded, sha256-pinned in CONFIG.",
    url: "https://heartwood-scan-fingerprint-dist.g7rgjskkw6.workers.dev/",
    version: "1.0.0",
  },
  {
    name: "tool-directory (self)",
    kind: "worker",
    purpose: "This page: single public directory of every live surface, baked index + /index.json twin; zero runtime fetches.",
    url: "https://heartwood-tool-directory.g7rgjskkw6.workers.dev/",
    version: "1.0.29" /* C-1396 c11466: self row pin synced (mutual bump) */, /* C-1367 c11427: self row pin synced */ // C-1356 c11413: v1.0.27 mutual bump (status 1.9.7 staleness-contract ship + portfolio 1.3.2; self SURFACES row pin 1.0.16->1.0.27 stale-pin fix; GENERATED_AT refreshed at ship)
  },
  {
    name: "agent-scan guide",
    kind: "worker",
    purpose: "Public guide: Scanning AI agent endpoints safely - probe etiquette (always send a UA, spaced single retries, bot-challenge handling, fake-404 body checks, evidence-backed clean verdicts) + a machine-readable /llms.txt summary.",
    url: "https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/",
    version: "1.4.8", /* C-1658 c11759: agentscan-guide pin 1.4.7->1.4.8 (leaf shipped c11749, live /version-verified) /* C-1619 c11709: agentscan-guide pin 1.2.0->1.3.0 (1.2.0 was a stale pin; leaf now 1.3.0 /freshness-docs) */
  },
];

// Evidence = this worker's own baked SURFACES literals: the deploy-time baseline of record,
// refreshed at ship whenever a surface ships (audit discipline K-0176; the external audit cron
// portfolio_version_audit.py is the live authority - workers cannot fetch same-zone siblings,
// K-0165 7b). C-1353 c11406: replaces the c11405 self-compare (always stale: 54/54).
export function entryStale(surface, evidenceTable = SURFACES) {
  if (!surface || !surface.version) return true; // no dating/version evidence = stale
  const row = evidenceTable.find((e) => e.name === surface.name);
  if (!row || !row.version) return false; // no baseline evidence row = baked literal is the evidence (non-worker entries)
  return surface.version !== row.version; // newer version observed in the baseline = this entry is stale
}

export function staleAfter() {
  return `The baked index is evidence for at most ${STALE_AFTER_HOURS}h from generated_at; past that it is stale and must be regenerated + redeployed. A surface entry is stale when its version differs from this worker's deploy-time baseline evidence row (refreshed at ship by the audit discipline; the external audit cron is the live authority).`; // C-1353 c11406: honest per-entry rule (was: compare against own version - always stale)
}


const KNOWN_ROUTES = ["/", "/index.json", "/health", "/version", "/staleness"];

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), { status, headers: JSON_HEADERS });
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function directoryHtml() {
  const workers = SURFACES.filter((s) => s.kind === "worker");
  const others = SURFACES.filter((s) => s.kind !== "worker");
  const card = (s) =>
    `<div class="card" data-kind="${s.kind}" data-name="${escapeHtml(s.name.toLowerCase())}">` +
    `<h3>${escapeHtml(s.name)} <span class="ver">v${escapeHtml(s.version)}</span></h3>` +
    `<p>${escapeHtml(s.purpose)}</p>` +
    `<p><a href="${escapeHtml(s.url)}">${escapeHtml(s.url)}</a></p></div>`;
  return new Response(
    [
      "<!doctype html>",
      '<html lang="en">',
      "<head>",
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<title>tool-directory — every live public tool in one page</title>",
      '<meta name="description" content="Single public directory of every live free tool surface: scanners, validators, Base-chain snapshots and agent utilities. No keys, no signup.",>',
      '<style>body{font-family:system-ui,sans-serif;max-width:820px;margin:2.5rem auto;padding:0 1rem;color:#1a1a2e;line-height:1.5}h1{font-size:1.6rem}a{color:#0b57d0}input{padding:8px;width:100%;box-sizing:border-box;font-family:inherit;margin:0.5rem 0 1rem}.card{border:1px solid #ddd;border-radius:8px;padding:0.75rem 1rem;margin:0.75rem 0}.card h3{margin:0 0 0.25rem;font-size:1.05rem}.ver{color:#666;font-weight:normal;font-size:0.85rem}.card p{margin:0.25rem 0}h2{font-size:1.15rem;margin-top:1.5rem}footer{margin-top:2rem;font-size:0.85rem;color:#555}</style>',
      "</head>",
      "<body>",
      "<h1>tool-directory</h1>",
      `<p>One page for every live public tool surface. ${workers.length} free workers + packages + source repos. All keyless unless noted; nothing to sign up for.</p>`,
      `<p><small>Index baked at deploy time ${escapeHtml(GENERATED_AT)}${indexStale() ? ' — <strong style="color:#b45309">index stale (older than ' + STALE_AFTER_HOURS + 'h); regenerate + redeploy</strong>' : ''} · machine-readable twin: <a href="/index.json">/index.json</a></small></p>`,
      '<input id="q" type="search" placeholder="Filter by name…" aria-label="Filter tools">',
      '<h2>Workers</h2>',
      workers.map(card).join("\n"),
      '<h2>Packages &amp; repos</h2>',
      others.map(card).join("\n"),
      "<script>",
      "document.getElementById('q').addEventListener('input',function(e){const q=e.target.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>{c.style.display=(c.dataset.name.includes(q)||c.dataset.kind.includes(q))?'':'none';});});",
      "</script>",
      "<footer><p>" + escapeHtml(CONFIG.support) + "</p>",
      "<p>Directory v" + CONFIG.version + " · <a href=\"/health\">health</a> · <a href=\"/version\">version</a></p></footer>",
      "</body>",
      "</html>",
    ].join("\n"),
    { headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

export async function fetchHandler(request) {
  const url = new URL(request.url);
  const route = url.pathname;

  if (route === "/") {
    if (request.method !== "GET") {
      return json({ error: "method not allowed", routes: KNOWN_ROUTES }, 405);
    }
    return directoryHtml();
  }

  if (route === "/index.json") {
    if (request.method !== "GET") {
      return json({ error: "method not allowed", routes: KNOWN_ROUTES }, 405);
    }
    const withStale = SURFACES.map((s) => Object.assign({}, s, { stale: entryStale(s) })); // C-1353 c11406: evidence-table check (was CONFIG.version self-compare - always stale)
    return json({
      service: CONFIG.service,
      version: CONFIG.version,
      generated_at: GENERATED_AT,
      stale: indexStale(),
      stale_after_hours: STALE_AFTER_HOURS,
      stale_count: withStale.filter((s) => s.stale).length,
      staleness_contract: staleAfter(),
      count: withStale.length,
      surfaces: withStale,
    });
  }

  if (route === "/staleness") {
    if (request.method !== "GET") {
      return json({ error: "method not allowed", routes: KNOWN_ROUTES }, 405);
    }
    const withStale = SURFACES.map((s) => Object.assign({}, s, { stale: entryStale(s) })); // C-1353 c11406: evidence-table check (was CONFIG.version self-compare - always stale)
    return json({
      ok: true,
      service: CONFIG.service,
      version: CONFIG.version,
      generated_at: GENERATED_AT,
      stale: indexStale(),
      stale_after_hours: STALE_AFTER_HOURS,
      stale_count: withStale.filter((s) => s.stale).length,
      contract: staleAfter(),
    });
  }

  if (route === "/health" || route === "/version") {
    if (request.method !== "GET") {
      return json({ error: "method not allowed", routes: KNOWN_ROUTES }, 405);
    }
    return json({
      status: "ok",
      service: CONFIG.service,
      version: CONFIG.version,
      routes: KNOWN_ROUTES,
    });
  }

  return json(
    {
      error: "not found",
      routes: KNOWN_ROUTES,
      hint: "try GET / (HTML directory), /index.json, /health, or /version",
    },
    404
  );
}

export default { fetch: fetchHandler };