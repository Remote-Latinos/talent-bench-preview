# Talent Bench Preview — co-branded offer pages

Pre-call sales asset for Remote Latinos. For each prospect we generate a
personalized, co-branded offer page that follows Esteban's locked template, and
send it before the call with a link on our own hosting
(`https://offers.remotelatinos.com/<client-slug>`).

## How it works

1. The setter's call notes become one JSON file in `system/prospects/<slug>.json`.
2. `node system/build.js` renders each JSON through the locked template into
   `dist/<slug>/index.html` — plain static HTML, no runtime, no database.
3. Cloudflare Pages runs that build on every push and serves the result.

See [`system/README.md`](system/README.md) for the generator, the data shape and
the call-notes intake checklist.

```
index.html             hand-built reference copy of the first page (what we showed internally)
system/                the generator — template.js, build.js, prospects/*.json
dist/                  generated output (git-ignored; Cloudflare rebuilds it)
```

The generator in `system/` is the source of truth for production pages.

## Add a prospect

```bash
cp system/prospects/_new-prospect.json system/prospects/acme-signs-austin.json
# fill it in from the call notes, set "slug" to match the filename
node system/build.js acme-signs-austin     # preview locally in dist/
git add system/prospects/acme-signs-austin.json
git commit -m "Add offer page: Acme Signs Austin"
git push                                    # Cloudflare builds + publishes
```

## Deploy (Cloudflare Pages)

Connect this repo once in the Cloudflare dashboard:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** 20 (pinned in `.nvmrc`)

Then attach the custom domain `offers.remotelatinos.com` to the Pages project
(Pages → the project → Custom domains → Set up a domain). If remotelatinos.com's
DNS is in this Cloudflare account, the CNAME is created automatically; otherwise
add a CNAME `offers` → `<project>.pages.dev` at the DNS host. Each prospect is
then live at `https://offers.remotelatinos.com/<slug>`.

## Before anything reaches a client

- **Copy:** lock Esteban's exact wording (the example copy is reconstructed).
- **Logos:** swap the text/monogram stand-in for the real Remote Latinos + client
  logos.
- **Sign-off:** anything client-facing goes out only with Daniel's explicit OK.

Prospect call notes are company data — this repository is private.
