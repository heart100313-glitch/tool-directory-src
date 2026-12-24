// tool-directory offline regression suite (C-1066). Deterministic: in-process
// Request calls, zero network. Run: node worker/tool-directory/test.mjs
// exit 0 = all pass. Sections: version pin, route contract, HTML shape,
// index.json twin, honesty edges.
import worker, { CONFIG, SURFACES, GENERATED_AT, fetchHandler, entryStale, indexStale } from "./index.js";

const BASE = "https://heartwood-tool-directory.g7rgjskkw6.workers.dev";
let pass = 0, fail = 0;
const ok = (cond, name) => {
  if (cond) { pass++; console.log("PASS", name); }
  else { fail++; console.log("FAIL", name); }
};
const call = (path, init) =>
  worker.fetch(new Request(BASE + path, init), {}, { waitUntil() {} });

// ---------------------------------------------------------------- 1. version pin
{
  const VERSION_PIN = "1.0.40" /* C-1658 c11759: self-pin 1.0.39->1.0.40 (+agentscan-guide pin 1.4.8) /* C-1657 c11748: self-pin 1.0.38->1.0.39 (+agentscan-guide SURFACES pin 1.3.0->1.4.7) */ /* C-1656 c11746: self-pin 1.0.37->1.0.38 (+mcp-shortlist 1.7.1 + landing 3.5.0 SURFACES pins) */; /* C-1653 c11744: self-pin 1.0.36->1.0.37 (+gas-dashboard SURFACES pin 1.0.0->1.1.0) */ /* C-1619 c11709: self-pin 1.0.34->1.0.36 (index.js had moved to 1.0.35 at c11594 without a test-pin sync - dead-pin class C-0901; +agentscan-guide SURFACES pin 1.2.0->1.3.0) */ /* C-1449 c11529: mutual bump (+base-gas-snap SURFACES pin 1.5.0->1.6.0 staleness contract; GENERATED_AT refreshed at ship) */ /* C-1436 c11513: mutual bump (+agentscan-guide SURFACES pin 1.2.0; GENERATED_AT refreshed at ship) */ /* C-1432 c11506: self-pin bump 1.0.30->1.0.31 (+mcp-shortlist SURFACES pin 1.3.0; GENERATED_AT refreshed at ship) */ /* C-1428 c11501: self-pin bump 1.0.29->1.0.30 (+specdiff SURFACES pin 0.8.0->0.9.0; GENERATED_AT refreshed at ship) */ // C-1396 c11466: v1.0.29 mutual bump (+mcp-shortlist SURFACES entry pin 1.2.0; GENERATED_AT refreshed at ship) */ // C-1367 c11427: v1.0.28 mutual bump (+mcp-registry-staleness SURFACES entry; status 1.9.8 / portfolio 1.3.3; self SURFACES row pin synced; GENERATED_AT refreshed at ship) // C-1356 c11413: v1.0.27 mutual bump (status 1.9.7 staleness-contract ship + portfolio 1.3.2; self SURFACES row pin 1.0.16->1.0.27 stale-pin fix; GENERATED_AT refreshed at ship) // C-1355 c11409: self-pin bump 1.0.25->1.0.26 (probe-verdict SURFACES entry 1.0.0->1.1.0; mutual bumps status 1.9.6 / portfolio 1.3.1); C-1353 c11406: self-pin bump 1.0.24->1.0.25 (staleness contract); C-1264 c11313: self-pin bump 1.0.23->1.0.24 (+mcp-shortlist SURFACES entry 1.1.0 refresh; mutual bumps status 1.9.4 / portfolio 1.2.9) // C-1262 c11311: self-pin bump 1.0.22->1.0.23 (+base-logs-scan 1.0.0 SURFACES entry; mutual bumps status 1.9.3 / portfolio 1.2.8) // C-1245 c11293: agentscan pin 1.50.0->1.51.0 BASELINE+LIVE_SWEEP (leaf: urlFetchError http_status classification fix; S-0053 drift alarm root cause) + mutual bumps status 1.9.1->1.9.2 / portfolio 1.2.6->1.2.7 / tool-directory 1.0.21->1.0.22 //  // C-1220 c11267: +mcp-shortlist SURFACES entry + self 1.0.20->1.0.21; mutual bumps status 1.9.1 / portfolio 1.2.6 // C-1213 c11258: +base-block-times SURFACES entry (leaf v1.0.0: keyless cached Base block JSON API) + self 1.0.19->1.0.20; mutual bumps status 1.9.0 / portfolio 1.2.5 // C-1212 c11254: base-gas-snap SURFACES entry 1.4.0->1.5.0 (leaf: additive GET /summary compact dashboard) + self 1.0.18->1.0.19; mutual bumps status 1.8.9 / portfolio 1.2.4; timestamps refreshed at ship // C-1210 c11251: base-usdc-watch SURFACES entry 0.1.0->0.2.0 (leaf: additive /activity compact summary) + self 1.0.17->1.0.18; mutual bumps status 1.8.8 / portfolio 1.2.3 // C-1181 c11215: +heartwood-wdprobe SURFACES entry (leaf v1.0.0: workers.dev deploy diagnostic) + self 1.0.16->1.0.17; mutual bumps status 1.8.4 / portfolio 1.2.0 // // C-1174 c11207: agentscan-guide SURFACES entry 1.0.0->1.1.0 (leaf v1.1.0: additive /llms.txt) + NEW guide entry added (directory coverage gap, listed in neither directory before) + self 1.0.15->1.0.16; mutual bumps status 1.8.2->1.8.3 / portfolio 1.1.8->1.1.9 // C-1174 c11206: base-gas-snap SURFACES entry 1.3.0->1.4.0 (leaf: daily-bucketed /history route) + self 1.0.14->1.0.15; mutual bumps status 1.8.2 / portfolio 1.1.8 // C-1157 c11181: base-gas-snap SURFACES entry version 1.2.0->1.3.0 (leaf: hourly-bucketed /history route) + self 1.0.12->1.0.13; mutual bumps status 1.7.6 / portfolio 1.1.2 // C-1149 c11172: +base-usdc-watch SURFACES entry (new leaf v0.1.0) -> self 1.0.12 // C-1144 c11165: difflens 1.0.0->1.0.1 pin (bugfix: parseUnified stripped nothing on trailing-newline git-shaped patches; +regression fixtures) + mutual bumps // C-1144 c11163: +difflens SURFACES entry (new leaf v1.0.0: deterministic diff/patch toolkit) + self version 1.0.9->1.0.10; mutual bump status 1.7.2 + portfolio 1.0.98 // C-1133 c11143: agentscan SURFACES entry version 1.42.0->1.47.0 honest refresh (was stale since C-1034) // C-1129 c11138: mcp-health SURFACES entry 1.0.0->1.1.0 + purpose refresh // C-1119 c11123: base-usdc-transfers SURFACES entry 1.0.4->1.1.0 + purpose refresh // C-1115 c11119: +mcp-registry-search surface entry, pins refreshed // C-1113 c11116: base-usdc-transfers surface entry 1.0.4 (leaf bugfix ship) // C-1105 // C-1105 c11105: +7 leaf surfaces + self entry -> 1.0.3, must match CONFIG.version (K-0176) // C-1103 c11103: +slugify surface entry (v1.0.0 leaf) -> 1.0.2, must match CONFIG.version (K-0176) // must match CONFIG.version in index.js (K-0176) // C-1068 c11060: leaf bumped 1.0.0->1.0.1 (+fingerprint-cli surface entry); pin refreshed same beat
  ok(CONFIG.version === VERSION_PIN, "version pin matches CONFIG.version");
}

// ---------------------------------------------------------------- 2. /health + /version
{
  const h = await call("/health");
  ok(h.status === 200, "/health 200");
  const hj = await h.json();
  ok(hj.status === "ok" && hj.version === CONFIG.version, "/health JSON shape");
  ok(JSON.stringify(hj.routes).includes("/version"), "/health lists routes");
  const v = await call("/version");
  const vj = await v.json();
  ok(vj.service === CONFIG.service && vj.version === CONFIG.version, "/version JSON shape");
}

// ---------------------------------------------------------------- 3. index.json twin
{
  const r = await call("/index.json");
  ok(r.status === 200, "/index.json 200");
  const j = await r.json();
  ok(j.count === SURFACES.length, "count matches surfaces length");
  ok(j.generated_at === GENERATED_AT, "generated_at passthrough");
  ok(j.surfaces.every((s) => s.name && s.purpose && s.url && s.version), "every entry complete");
  const workers = j.surfaces.filter((s) => s.kind === "worker");
  ok(workers.length >= 20, `worker count plausible (${workers.length})`);
  ok(workers.every((s) => s.url.startsWith("https://") && s.url.endsWith("/")), "worker URLs well-formed");
  const dupes = new Set();
  let dup = false;
  for (const s of j.surfaces) {
    if (dupes.has(s.name)) dup = true;
    dupes.add(s.name);
  }
  ok(!dup, "no duplicate surface names");
}

// ---------------------------------------------------------------- 4. HTML landing
{
  const r = await call("/");
  ok(r.status === 200, "/ 200");
  ok(r.headers.get("content-type").startsWith("text/html"), "/ content-type HTML");
  const body = await r.text();
  ok(body.includes("<!doctype html>"), "doctype present");
  ok(body.includes("0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6"), "K-0295 wallet in footer");
  ok(body.includes("entirely optional"), "optional tone present");
  ok(body.includes("/index.json"), "links its JSON twin");
  ok(body.includes("GENERATED") === false, "no placeholder junk");
  // every surface URL appears in the page
  const missing = SURFACES.filter((s) => !body.includes(s.url));
  ok(missing.length === 0, `all surface URLs rendered (missing: ${missing.map((s) => s.name).join(",")})`);
  // html-escape check: purpose strings with special chars are escaped
  ok(!body.includes("<script>alert"), "no unescaped injection");
}

// ---------------------------------------------------------------- 5. honesty edges
{
  const nf = await call("/nope");
  ok(nf.status === 404, "unknown route 404");
  const nj = await nf.json();
  ok(Array.isArray(nj.routes), "404 advertises routes");
  const bad = await call("/", { method: "POST" });
  ok(bad.status === 405, "POST / 405");
  const bad2 = await call("/version", { method: "DELETE" });
  ok(bad2.status === 405, "DELETE /version 405");
}

// C-1353 c11406: staleness-contract regression. The c11405 entryStale compared each entry
// against THIS worker's own version -> every entry permanently stale (live stale_count 54/54).
// Evidence is now the baked SURFACES literals (deploy-time baseline of record).
{
  const staleFresh = SURFACES.filter((s) => entryStale(s));
  ok(staleFresh.length === 0, "fresh index: zero stale entries (c11405 bug made 54/54 stale)");
  ok(entryStale({ name: SURFACES[0].name, version: "0.0.1" }) === true, "entry version differs from baked evidence = stale");
  ok(entryStale({ name: "unknown-surface", version: "1.0.0" }) === false, "no evidence row = baked literal stands (not stale)");
  ok(indexStale(new Date(GENERATED_AT)) === false, "index fresh at generated_at");
  ok(indexStale(new Date(new Date(GENERATED_AT).getTime() + 25 * 3600000)) === true, "index stale after >24h");
  ok(indexStale(new Date("not-a-date")) === true, "undatable index = stale, never silently trusted");
}

console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail === 0 ? 0 : 1);