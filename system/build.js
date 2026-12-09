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
   ===================================================================== */

const fs = require("fs");
const path = require("path");
const { render } = require("./template.js");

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
    return false;
  }
  if (!data.slug) {
    console.error(`  ✗ ${file}: missing "slug"`);
    return false;
  }
  const html = render(data);
  const outDir = path.join(DIST, data.slug);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");
  console.log(`  ✓ ${data.slug.padEnd(28)} → dist/${data.slug}/index.html  (${(html.length / 1024).toFixed(0)} KB)`);
  return true;
}

const only = process.argv[2];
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

console.log(`Building ${files.length} page(s):`);
let ok = 0;
for (const f of files) if (build(f)) ok++;
console.log(`Done — ${ok}/${files.length} built into dist/.`);
process.exit(ok === files.length ? 0 : 1);
