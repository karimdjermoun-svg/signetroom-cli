#!/usr/bin/env node
/**
 * signetroom CLI v0.1.0 (MIT, zero dependencies, Node >=18)
 * Calls keyless GET https://signetroom.com/api/check?domain=...&ref=cli
 * Exit codes: 0 = pass, 1 = posture below --min-score, 2 = usage/network/API error
 */

const VERSION = "0.1.0";
const DEFAULT_API = process.env.SIGNETROOM_API_URL || "https://signetroom.com/api/check";

function printHelp() {
  console.log(`signetroom v${VERSION} — B2B Trust Room Cryptographic Posture CLI

Usage:
  signetroom --domain <domain> [options]

Options:
  --domain <host>      Domain to audit (e.g. acme.com) [required]
  --min-score <0-100>  Minimum passing score (default: 0)
  --ref <tag>          Attribution tag passed to API (default: cli)
  --json               Output raw JSON response
  --version, -v        Print version
  --help, -h           Show this help

Exit codes:
  0  Check succeeded and score >= --min-score
  1  Check succeeded but score < --min-score
  2  Invalid arguments, network error, or non-200 API response

Disclaimer:
  Technical posture verification only. SignetRoom is not an AICPA/ISO auditor,
  legal counsel, or SOC 2 / ISO 27001 certification.
`);
}

function parseArgs(argv) {
  const opts = { domain: "", minScore: 0, ref: "cli", json: false, version: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--version" || a === "-v") opts.version = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--json") opts.json = true;
    else if (a === "--domain" && i + 1 < argv.length) opts.domain = argv[++i].trim();
    else if (a.startsWith("--domain=")) opts.domain = a.slice(9).trim();
    else if (a === "--min-score" && i + 1 < argv.length) opts.minScore = Number(argv[++i]);
    else if (a.startsWith("--min-score=")) opts.minScore = Number(a.slice(12));
    else if (a === "--ref" && i + 1 < argv.length) opts.ref = argv[++i].trim();
    else if (a.startsWith("--ref=")) opts.ref = a.slice(6).trim();
    else if (!a.startsWith("-") && !opts.domain) opts.domain = a.trim();
    else {
      console.error(`Unknown option: ${a}`);
      process.exit(2);
    }
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.version) {
    console.log(VERSION);
    process.exit(0);
  }
  if (opts.help) {
    printHelp();
    process.exit(0);
  }
  if (!opts.domain || !/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(opts.domain.replace(/^https?:\/\//, "").split("/")[0])) {
    console.error("Error: provide a valid --domain (e.g. --domain acme.com). Run --help for usage.");
    process.exit(2);
  }
  if (Number.isNaN(opts.minScore) || opts.minScore < 0 || opts.minScore > 100) {
    console.error("Error: --min-score must be a number between 0 and 100.");
    process.exit(2);
  }

  const cleanDomain = opts.domain.replace(/^https?:\/\//, "").split("/")[0].toLowerCase();
  const url = new URL(DEFAULT_API);
  url.searchParams.set("domain", cleanDomain);
  url.searchParams.set("ref", opts.ref || "cli");

  let res;
  try {
    res = await fetch(url.toString(), {
      headers: { "accept": "application/json", "user-agent": `signetroom-cli/${VERSION}` },
      signal: AbortSignal.timeout(20000),
    });
  } catch (err) {
    console.error(`Network error calling ${url.toString()}: ${err?.message || err}`);
    process.exit(2);
  }

  if (!res.ok) {
    console.error(`API error: HTTP ${res.status} from ${url.toString()}`);
    process.exit(2);
  }

  const data = await res.json();
  const score = typeof data.score === "number" ? data.score : 0;

  if (opts.json) {
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.log(`SignetRoom Posture Check — ${data.domain || cleanDomain}`);
    console.log(`Score: ${score}/100 (Grade ${data.grade || "?"}) | Checked: ${data.verifiedAt || data.checkedAt || "now"}`);
    if (Array.isArray(data.checks)) {
      for (const c of data.checks) {
        const mark = (c.pass || c.status === "pass") ? "PASS" : c.status === "warn" ? "WARN" : "FAIL";
        console.log(`  [${mark}] ${c.label || c.id}${c.detail ? " — " + c.detail : ""}`);
      }
    }
    console.log(`Preview Trust Room: ${data.trustRoomPreviewUrl || `https://signetroom.com/?domain=${cleanDomain}&ref=cli`}`);
    console.log("Disclaimer: Technical posture check only; not an AICPA/ISO auditor or legal counsel.");
  }

  if (score < opts.minScore) {
    console.error(`FAIL: score ${score} is below --min-score ${opts.minScore}`);
    process.exit(1);
  }
  process.exit(0);
}

main();
