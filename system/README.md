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

## Lean pages (from a booking)

`_new-prospect-lean.json` is the skeleton for the lean page. It is built from the
booking basics only: company name, website and role, plus optional contact and
call time. Daniel adds the hand-picked bench examples. Set `"layout": "lean"` to
use it. The page shows the co-brand header, a hero built from the company and
role, RL stats, **Examples of fit** (the bench cards), How we start, Why Remote
Latinos and the final CTA. It has no ROI, pains, problem→promise, sample day,
pricing, cost table or FAQ.

- Booking fields (`client.*`, `contact.*`, `seat.roleTitle`) are **plain text**.
  The template escapes them, so do not put HTML in them.
- The generic copy (hero, steps, why, final CTA, disclaimer) lives in
  `applyLean()` in `template.js`. To override it for one prospect, add that key
  to the prospect's JSON. That copy is a **draft**: lock Esteban's wording first.
- `build.js` refuses to build any page that still contains a `[[placeholder]]`,
  has an invalid slug, or (lean) has no bench cards. A page never ships half-filled.

How a GHL booking becomes a draft page (Make → GitHub pull request → Cloudflare
preview) is specified in [`GHL-INTEGRATION.md`](GHL-INTEGRATION.md).

**Review gate.** A lean page is built only when `review.approvedBy` is filled
in. Daniel fills it in as the last step, together with `review.approvedAt`
(YYYY-MM-DD). Until then `npm run build`, which is what Cloudflare runs, skips
the page and deletes any old output for it, so nothing unapproved goes live. To
review a draft locally, run `npm run preview`. It builds drafts with a pink
"DRAFT — NOT APPROVED" banner. Never deploy preview output. Every page, approved or not, is `noindex` (meta tag plus an `X-Robots-Tag` header): they name real prospects and stay out of search results.

> **The manual approval is temporary, for the MVP.** It exists because the
> bench cards are still picked by hand, and because of the project rule that
> nothing goes client-facing without Daniel's explicit OK (`CLAUDE.md`). The
> goal is that it is no longer needed once the system is fully ready.
>
> Not built yet: there is **no notification** when a new draft is created. The
> GHL → Make → JSON flow does not exist yet. When it is built, Make should
> notify Daniel (email or Slack) right after it creates the draft JSON, with the
> company, the role and what is still missing.
>
> **When to remove or automate the gate (all must hold):**
> 1. Bench examples are selected automatically by role (phase 2), from the
>    maintained VIP pre-approved list, with guaranteed fallback examples.
> 2. The generic lean copy is locked with Esteban's wording.
> 3. A run of auto-generated pages has been reviewed with no corrections needed.
> 4. Daniel (and Esteban) explicitly decide to change the `CLAUDE.md` rule.
>
> How, once decided: either Make sets `review.approvedBy` to `"auto"` when the
> page meets those conditions (recognised role, 3–5 VIP cards), or the
> `isApproved()` check in `build.js` is removed. Until then, do not let Make
> fill in `review.approvedBy`.

In the full layout, every section is optional too. A section with no data is left
out, and the numbered eyebrows renumber themselves.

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
