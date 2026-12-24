# GHL → draft offer page (Make scenario spec)

Status: **active** since 2026-12-23; **auto-publish since 2026-12-24**. First
end-to-end run passed on a real booking (Beachside Rentals, 2026-12-23). Make
scenario
"Talent Bench Preview | Paid Ads booking -> offer page (auto-publish) + #appt-setting-and-sales-rl | v2"
(id 5125205, Remote Latinos org, team 186014). GHL sends to it from both
paid-ads workflows: Paid Ads - Lead "Demo + Intro Call Booked" Talent Hunt
(calendar Hire Your In-House A-Players VA Team) and Paid Ads - Lead "Pro Team
Demo Call Booked" (copy of DP) (calendar ... Pro Team). Make needs GitHub
organization access for Remote-Latinos (granted 2026-12-23 under Authorized
OAuth Apps), or module 8 fails with 403.

**As built** (module ids in Make): 1 webhook · 3 set variables, gated by the
filter `contact_source` contains "Remote Latinos Ads" AND revenue
(`What is your approximately MONTHLY revenues?`) exists and is not
"Below 10k/m" AND a role exists · 4 Match Engine request body · 5 HTTP POST
intake (HTTP errors do not stop the run) · 6 prospect file (Create JSON) ·
7–10 GitHub ref, branch, file, PR · 12 wait 150 s · 13 read the
"Cloudflare Pages" check run on the file commit · 14 router: if the check
passed, 15 merge (squash) and 17 post the live link in Slack #appt-setting-and-sales-rl
(RockyBot, private channel; tags both closers, Gabriel Kmiec and Omer Bloch, until
posts can tag the assigned closer); otherwise 16 post "not published" with the PR link. Module 6
fills `review.approvedBy` ("Auto-published by the paid-ads pipeline") and
`review.approvedAt`, so `main` builds the page. The Gmail notice to Daniel
was removed on 2026-12-24. Role = first
value of `What type of role do you need right now?`; bookingId =
`calendar.appointmentId`; call start = `calendar.startTime` read in
`calendar.selectedTimezone`. Do not use the `Source` field: it is not reliable.

## Flow

```
GHL: customer books the sales call
  └─ GHL workflow "Appointment booked" → Webhook action
       └─ Make (RL account)
            1. Custom webhook            receives the booking
            2. Set variables             slug, branch, call start, fallbacks
            2b. HTTP: Match Engine       real bench candidates for the role
            3. Create JSON               the lean prospect file (+ candidates)
            4. GitHub: get main sha
            5. GitHub: create branch     prospect/<slug>-<YYYYMMDDHHmm>
            6. GitHub: create file       system/prospects/<slug>.json
            7. GitHub: open pull request → base main
  └─ Cloudflare Pages builds the PR branch (same checks as main)
  └─ Make, 150 s later: reads the Cloudflare check
       passed → merges the PR, posts the live link + closer bench link
                in Slack #appt-setting-and-sales-rl
       failed → leaves the PR open, posts "not published" + PR link
  └─ main builds → live at offers.remotelatinos.com/<slug>
  └─ Sales team checks the page and decides whether to share it
```

Unfinished pages cannot go live. Any field Make cannot fill is written as a
`[[placeholder]]`, and `build.js` refuses to build a page that still has one.
A page without `review.approvedBy` is never built on `main`. Make only merges
after the Cloudflare check on the PR passed, so a broken page never reaches
`main` and never blocks the other pages.

## 1. GHL workflow (needs a GHL admin)

- **Trigger:** *Customer Booked Appointment*, filtered to the sales-call calendar(s).
- **Action:** *Webhook*: POST to the Make custom-webhook URL (step 1).
- GHL's standard webhook payload carries the contact's standard fields
  (name, company name, website) and the appointment (start time, time zone,
  ids), plus the contact's custom fields.
- **To confirm from the first test booking:** the exact payload keys, and
  where the **role they are hiring for** lives (a contact custom field or a
  booking-form question). Until then the role maps to `[[Role from booking]]`.

## 2. Make modules

Names below are the Make modules to use. `{{1.x}}` means a field of the webhook
payload, to be pointed at the real keys once a sample is in.

**1 · Webhooks › Custom webhook.** Create it, then send one real test booking
so Make learns the payload structure.

**2 · Tools › Set multiple variables**

| Variable | Value |
|---|---|
| `company` | `{{trim(1.company_name)}}` |
| `slug` | `{{lower(replace(replace(company; "/[^a-zA-Z0-9]+/g"; "-"); "/^-+\|-+$/g"; ""))}}` (if empty, fall back to the contact name) |
| `branch` | `prospect/{{slug}}-{{formatDate(now; "YYYYMMDDHHmm")}}` |
| `callStart` | appointment start as ISO 8601 **with offset**, e.g. `{{formatDate(parseDate(1.calendar.startTime; <format from sample>; 1.calendar.selectedTimezone); "YYYY-MM-DDTHH:mm:ssZ")}}` |

**2b · HTTP › Make a request**: the Match Engine intake (spec on `main`:
`docs/ghl-intake-webhook.md`). `POST …/api/prospect-pages/intake`, header
`X-Intake-Secret`, body `{ bookingId, role, companyName, website, contactFirstName, appointmentTime }`.
Parse the response. If it fails or returns no candidates, carry on: the page
falls back to placeholder cards and stays blocked until Daniel fills them.

The response must include the candidates as data, not only the page URL (see
**Match Engine response contract** below). That change is made in Google AI
Studio, not from this repo.

**3 · JSON › Create JSON** (data structure = the lean schema). Missing values
become placeholders so the build blocks until someone fills them:

```json
{
  "_source": { "ghlContactId": "{{1.contact_id}}", "ghlAppointmentId": "{{1.calendar.appointmentId}}" },
  "layout": "lean",
  "review": { "approvedBy": "", "approvedAt": "" },
  "slug": "{{slug}}",
  "client": {
    "name": "{{ifempty(company; \"[[Company name]]\")}}",
    "website": "{{ifempty(1.website; \"\")}}"
  },
  "contact": { "name": "{{1.full_name}}" },
  "seat": { "roleTitle": "{{ifempty(<role field>; \"[[Role from booking]]\")}}" },
  "call": { "start": "{{callStart}}", "timeZone": "{{1.calendar.selectedTimezone}}" },
  "preparedDate": "{{formatDate(now; \"MMMM D, YYYY\")}}",
  "scheduleUrl": "<RL reschedule URL>",
  "email": "esteban@remotelatinos.com",
  "matchEngine": { "candidates": {{2b.data.candidates}} },
  "bench": { "vip": [ 3 × the placeholder card from _new-prospect-lean.json ] }
}
```

Do **not** send the contact's email or phone. They would be stored in the
repo and are not shown on the page; `_source.ghlContactId` is enough to look
the contact up.

Pass the candidates array through untouched; do not map it field by field in
Make. Do **not** store the response's `url`: the `/p/<token>` link opens a
page with candidates, and the token is its only protection. At build time `build.js` turns `matchEngine.candidates` into the
"Examples of fit" cards (first 5 → `bench.vip`, next 6 → `bench.more`). It
does this only when `bench.vip` is still all placeholders: hand-picked cards
always win. Candidate text is escaped, names are cut to "First L.", and only
http(s) video links are kept.

### Match Engine response contract (live since 2026-12-23)

```json
{
  "url": "https://…/p/<token>",
  "roleMatched": true,
  "roleMatchedCandidates": 1,
  "candidates": [
    {
      "name": "Ana G.",
      "role": "Customer Service Specialist",
      "country": "Colombia",
      "city": "Medellín",
      "englishLevel": "Near-native",
      "yearsExperience": 4,
      "summary": "One or two sentences on what they did.",
      "skills": ["Zendesk", "HubSpot"],
      "videoUrl": "https://…",
      "illustrative": false
    }
  ]
}
```

Only `name` is required per candidate; empty fields are left off the card.
`name` should already be "First L.": the response is stored as-is in the
prospect JSON in this repo, so a full name, email or phone would end up in
git history even though the page never shows them.
Order = best match first.

`illustrative: true` marks a pre-approved profile from another seat, used to
fill up to 3 cards when the requested role has too few. The page then labels
those cards "Example · other seat", and if every card is one, it drops "People
who fit your <role> seat" for "The caliber we hire". `roleMatchedCandidates`
counts the cards that do match the role. The response also carries `token`
and `url`: never store either in this repo.

**4–8 · GitHub › Make an API Call** (repo `Remote-Latinos/talent-bench-preview`)

| # | Method + URL | Body |
|---|---|---|
| 4 | `GET /repos/Remote-Latinos/talent-bench-preview/git/ref/heads/main` | (none). Use `body.object.sha` |
| 5 | `POST /repos/…/git/refs` | `{"ref": "refs/heads/{{branch}}", "sha": "{{4.body.object.sha}}"}` |
| 6 | `PUT /repos/…/contents/system/prospects/{{slug}}.json` | `{"message": "Draft offer page: {{company}}", "content": "{{base64(3.json)}}", "branch": "{{branch}}"}` |
| 7 | `POST /repos/…/pulls` | `{"title": "Offer page draft: {{company}} — {{role}}", "head": "{{branch}}", "base": "main", "body": <checklist below>}` |
| 8 | `POST /repos/…/pulls/{{7.body.number}}/requested_reviewers` | `{"reviewers": ["<Daniel's GitHub username>"]}` |

The PR body checklist:

```
New booking → draft offer page. Nothing is published until this is approved and merged.

- [ ] Check the bench cards from the Match Engine (or add 3–5 by hand if none came back)
- [ ] Fill anything still in [[...]]
- [ ] Check the Cloudflare preview below (pink DRAFT banner)
- [ ] Set review.approvedBy + review.approvedAt (YYYY-MM-DD), then merge
```

**Error handler** on steps 4–8: send Daniel an email with the company and
the error. The most likely error is step 6 returning 422 because
`system/prospects/<slug>.json` already exists on `main` (a returning
company). In that case, update the existing page by hand.

## 3. Gotchas

- **Notification:** GitHub does not notify you about your own actions. If
  the Make GitHub connection is authorized **as Daniel**, the PR and review
  request will **not** email him. Use a separate GitHub account (a bot user
  with write access to the repo) for the connection, or add a Make email step
  after step 7.
- **Org access:** the Remote-Latinos GitHub org may need to approve Make's
  OAuth app before the connection can write to the repo.
- **Preview URLs are public:** Cloudflare preview deployments (`*.pages.dev`)
  can be opened by anyone with the link. Drafts carry `noindex` and the DRAFT
  banner, and contain only booking basics, but do not share preview links with
  prospects.
- **Cloudflare:** branch (preview) deployments must be enabled for
  `prospect/*` (they are on by default for all branches). The production
  branch must be `main`. Preview mode switches on only for `prospect/*`
  branches, so drafts can never build on production.
- **Call time:** `call.start` must carry a UTC offset. A bare
  `2026-12-22T16:30:00` would be read as UTC on Cloudflare and show the wrong time.

## 4. Test plan (once built)

1. Book a test appointment in GHL. Check that Make receives it, then point every
   `{{1.x}}` at the real keys (above all the role field).
2. Run once. Check: branch created, file content, PR opened, review requested,
   notification received.
3. Open the Cloudflare preview for the PR. The page must show the pink DRAFT banner.
4. Without approving, merge to a scratch branch, or just confirm the `main` build
   log says `waiting for approval`.
5. Fill the cards, approve, merge. The page goes live at `/<slug>`.
6. Book the same company again. Step 6 should fail cleanly and send the error email.

## Open items

- Connect the **RL Make account** to Claude. Then build steps 1–8 there.
- Match Engine returns `candidates` as data (AI Studio change), plus
  `PROSPECT_INTAKE_SECRET` set in Railway.
- GHL admin adds the workflow, and the role field's name is confirmed.
- A bot GitHub account (or a Make email step) for the notification, plus org approval.
- RL's general reschedule URL for `scheduleUrl`.
- Real git clone with push access. This working copy is a ZIP.
