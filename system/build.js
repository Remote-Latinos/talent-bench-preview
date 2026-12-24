#!/usr/bin/env node
/* =====================================================================
   build.js — generate one static offer page per prospect.
   ---------------------------------------------------------------------
   Reads every system/prospects/<slug>.json (skips files starting with
   "_"), runs it through the locked template, and writes
   dist/<slug>/index.html — ready to deploy to remotelatinos.com/<slug>.

   Usage:
     node system/build.js              # build every prospect
     node system/build.js minuteman-press-norfolk   # build one
     node system/build.js --preview    # also build unapproved drafts (local only)

   Review gate: a lean page ("layout": "lean") is built only once
   "review.approvedBy" is filled in (by Make for auto-published paid-ads pages,
   or by hand). Without it the
   page is skipped, and any old output for it is deleted, so Cloudflare never
   publishes an unapproved page. --preview builds drafts anyway, with a
   DRAFT banner, for review on your own machine. Never use
   --preview in the Cloudflare build command. (On Cloudflare, preview mode
   switches on by itself only for branches named prospect/*.)
   ===================================================================== */

const fs = require("fs");
const path = require("path");
const { render, validate, fillBenchFromMatchEngine } = require("./template.js");

// Any string still holding a "[[...]]" placeholder blocks the build, so an
// unfinished page (e.g. bench cards not yet picked) can never be published.
// Cloudflare Pages sets CF_PAGES_BRANCH. Branches named prospect/* are the
// draft PRs Make opens from a GHL booking: their preview deployments show
// drafts (with the DRAFT banner) so Daniel can review before approving.
// Every other branch, main included, builds approved pages only.
const CF_BRANCH = process.env.CF_PAGES === "1" ? (process.env.CF_PAGES_BRANCH || "") : "";
const PREVIEW = process.argv.includes("--preview") || CF_BRANCH.startsWith("prospect/");

function isApproved(d) {
  if (d.layout !== "lean") return true; // full call-notes pages: reviewed by hand, as before
  const by = d.review && d.review.approvedBy;
  return typeof by === "string" && by.trim() !== "" && !/\[\[.*?\]\]/.test(by);
}

function findPlaceholders(node, at = "", out = []) {
  if (typeof node === "string") { if (/\[\[.*?\]\]/.test(node)) out.push(at || "(root)"); }
  else if (Array.isArray(node)) node.forEach((v, i) => findPlaceholders(v, `${at}[${i}]`, out));
  else if (node && typeof node === "object")
    for (const [k, v] of Object.entries(node)) if (!k.startsWith("_")) findPlaceholders(v, at ? `${at}.${k}` : k, out);
  return out;
}

const ROOT = __dirname;
const PROSPECTS = path.join(ROOT, "prospects");
const DIST = path.join(ROOT, "..", "dist");

function build(file) {
  const raw = fs.readFileSync(path.join(PROSPECTS, file), "utf8");
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    console.error(`  ✗ ${file}: invalid JSON — ${e.message}`);
    return "failed";
  }
  const me = fillBenchFromMatchEngine(data);
  if (me.used) console.log(`  · ${file}: ${me.used} bench card(s) filled from the Match Engine`);
  if (me.mix === "illustrative") console.warn(`  ! ${file}: no bench card matches the requested role; page shows examples from other seats`);
  else if (me.mix === "mixed") console.warn(`  ! ${file}: some bench cards are from other seats (labeled on the page)`);
  const { errors, warnings } = validate(data);
  const holes = findPlaceholders(data);
  if (holes.length) errors.push(`unfilled [[placeholders]] at: ${holes.join(", ")}`);
  if (data.slug && file !== data.slug + ".json") warnings.push(`filename does not match slug "${data.slug}"`);
  warnings.forEach(w => console.warn(`  ! ${file}: ${w}`));
  if (errors.length) {
    errors.forEach(e => console.error(`  ✗ ${file}: ${e}`));
    return "failed";
  }
  const outDir = path.join(DIST, data.slug);
  const approved = isApproved(data);
  if (!approved && !PREVIEW) {
    fs.rmSync(outDir, { recursive: true, force: true }); // never leave a stale copy behind
    console.log(`  – ${data.slug.padEnd(28)} draft: waiting for review.approvedBy, not built (see it with --preview)`);
    return "skipped";
  }
  // "published": false takes a page offline (e.g. the call already happened)
  // without deleting its file; it can still be viewed with --preview.
  const unpublished = data.published === false;
  if (unpublished && !PREVIEW) {
    fs.rmSync(outDir, { recursive: true, force: true });
    console.log(`  – ${data.slug.padEnd(28)} unpublished ("published": false), not built`);
    return "skipped";
  }
  let html;
  try {
    html = render(data, { draft: !approved || unpublished });
  } catch (e) {
    console.error(`  ✗ ${file}: render failed — ${e.message}`);
    return "failed";
  }
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");
  console.log(`  ✓ ${data.slug.padEnd(28)} → dist/${data.slug}/index.html  (${(html.length / 1024).toFixed(0)} KB)${unpublished ? "  [unpublished, preview only]" : approved ? "" : "  [DRAFT preview, not approved]"}`);
  return "built";
}

const only = process.argv.slice(2).find(a => !a.startsWith("--"));
let files = fs.readdirSync(PROSPECTS).filter(f => f.endsWith(".json") && !f.startsWith("_"));
if (only) {
  const want = only.endsWith(".json") ? only : only + ".json";
  files = files.filter(f => f === want);
  if (!files.length) {
    console.error(`No prospect file matches "${only}". Available:`);
    fs.readdirSync(PROSPECTS).filter(f => f.endsWith(".json") && !f.startsWith("_")).forEach(f => console.error("  - " + f.replace(/\.json$/, "")));
    process.exit(1);
  }
}

// The site root has no page of its own: send visitors to the main site. This
// also keeps dist/ non-empty, which Cloudflare Pages needs to deploy.
fs.mkdirSync(DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, "_redirects"), "/ https://remotelatinos.com/ 302\n", "utf8");
// Same rule as the page's robots meta tag, sent as a header on every file.
fs.writeFileSync(path.join(DIST, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n", "utf8");

console.log(`Building ${files.length} page(s)${PREVIEW ? " — PREVIEW: drafts included, do not deploy" : ""}:`);
const tally = { built: 0, skipped: 0, failed: 0 };
for (const f of files) tally[build(f)]++;
console.log(`Done — ${tally.built} built, ${tally.skipped} skipped (draft or unpublished), ${tally.failed} failed.`);
process.exit(tally.failed ? 1 : 0);
