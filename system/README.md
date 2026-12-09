# Offer-page generator

Turns one prospect's call notes into a co-branded pre-call offer page, following
Esteban's locked template exactly. One JSON in → one static `index.html` out,
ready to deploy at `remotelatinos.com/<slug>`.

```
system/
  template.js                     the LOCKED structure + visual design (don't change per prospect)
  build.js                        the generator
  prospects/
    _new-prospect.json            blank skeleton — copy this to start a prospect
    minuteman-press-norfolk.json  worked example (real data)
dist/                             generated output (git-ignored)
```

## Make a new prospect page

1. Copy the skeleton and rename it to the client slug:
   ```
   cp system/prospects/_new-prospect.json system/prospects/acme-signs-austin.json
   ```
2. Fill it in from the setter's call notes (see the intake checklist below).
   Set `"slug": "acme-signs-austin"` to match the filename.
3. Generate:
   ```
   node system/build.js acme-signs-austin     # one prospect
   node system/build.js                        # or rebuild all prospects
   ```
4. The page lands at `dist/acme-signs-austin/index.html`. Open it, review, then deploy.

Files whose name starts with `_` are ignored by the generator.

## What's locked vs. what you fill in

**Locked (lives in `template.js`, same for every prospect):** the 13-section
order, the section headings/eyebrows ("What you told us", "Problem to promise",
"The seat", "Owners like you", "Your two options", "Year one, side by side",
"How we start", "Why Remote Latinos"), and the whole visual design.

**Per prospect (lives in the JSON):** client + contact + address, call date/time,
the personalized hero, the ROI card numbers, the pain points, the problem→promise
rows, the role spec and sample day, which testimonials to show (and the worry each
one answers), pricing estimates, the year-one cost table, and the FAQ.

## Intake checklist — what to collect on the call

- **Client:** legal name, brand name, address. Prospect's name.
- **Call:** date, time (with timezone). Date the page was prepared.
- **The leak / ROI:** their own numbers — volume per day, what's being missed,
  average order value, and the one number that makes the cost of inaction concrete.
- **Pains:** ~6, in the owner's words. Their stated goal.
- **The seat:** role title, hours, what it owns, the tools they use, what the
  business sells, the traits to hire for, a realistic sample day.
- **Problem→promise:** for each pain — what they want, what we do, is it both
  options or managed-only, and the promise.
- **Testimonials:** pick from the library the ones that answer *this* owner's
  worries; set the `worry` line per story.
- **Pricing:** direct-hire fee range and specialist pay for this seat; the
  year-one cost comparison numbers (local salary estimates from the call).
- **FAQ:** their specific objections.

## Before anything goes to a client (CLAUDE.md)

- **Copy:** the example copy was reconstructed from the live template, not taken
  verbatim. Lock Esteban's exact wording before client use.
- **Logos:** the co-brand lockup uses a text/monogram stand-in. Swap in the real
  Remote Latinos + client logos (inline SVG for artifacts; normal `<img>` when
  deployed to a real host).
- **Sign-off:** anything client-facing goes out only with Daniel's explicit OK.

## Hosting (still to confirm)

`dist/<slug>/` is plain static HTML with no build step — drop it on Cloudflare
Pages, Vercel or Railway. The target URL shape is `remotelatinos.com/<slug>`.
No candidate/Match-Engine data feed is needed: this template is driven entirely
by call notes.
