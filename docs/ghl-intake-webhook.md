# GHL → Prospect-Page Intake — webhook spec (DRAFT)

**Goal:** when a client books a sales call, automatically create their co-branded
prospect preview by calling the Bench Manager intake. No manual step, no sending yet.

Status: DRAFT. Build in Draft, test with a new contact, then activate. Nothing
client-facing without Daniel's OK.

---

## 1. Endpoint

```
POST https://recruiter-match-engine-bench-production.up.railway.app/api/prospect-pages/intake
Content-Type: application/json
X-Intake-Secret: <PROSPECT_INTAKE_SECRET>
```

Body:

```json
{
  "bookingId": "<appointment id>",
  "role": "<single role>",
  "companyName": "<company>",
  "companyEmail": "<email>",
  "website": "<domain from email>",
  "contactFirstName": "<first name>",
  "appointmentTime": "<ISO start time>",
  "setterName": "<setter>",
  "closerName": "<closer>"
}
```

- Only `bookingId` and `role` are required.
- Idempotent per `bookingId` — safe to re-fire; it returns the existing page.
- Response: `{ url, path: "/p/<token>", roleMatched, roleLabel, ... }`.

## 2. Source fields (GHL — "Remote Latinos Enrollment" location `nBJaHWqLWmHJZScjsZJS`)

| Intake field | GHL source |
|---|---|
| `role` | `{{contact.what_type_of_role_do_you_need_right_now}}` — multi-select, **take the FIRST value** |
| `companyName` | `{{contact.company_name}}` |
| `companyEmail` | `{{contact.email}}` |
| `contactFirstName` | `{{contact.first_name}}` |
| `website` | derive: the part of the email after `@` (jane@acme.com → acme.com); blank for free providers (gmail/outlook/yahoo/hotmail/icloud) |
| `bookingId` | appointment id from the trigger |
| `appointmentTime` | appointment start time |
| `setterName` / `closerName` | assigned user / calendar owner |

These fields are populated by the `remotelatinos.com/hire` form before the call.
Fields captured but NOT used by the intake: responsibilities (`{{contact.notes}}`),
core business, monthly revenue, # employees — available to enrich the page later.

## 3. Trigger

Client books on a client-hiring calendar (rl-sales-chat / "Chat With Hiring
Advisors", B2B Scale, "Remote Latinos Chat (Website)", Gabriel, Esteban Pro,
Johan, Hiring Experience Interview, Subto, Creators Hub). Same booking signal as the
live workflow **"Leads | Organic - Talent Hunt Appointment Booked"** — but only for
the client-hiring calendars. EXCLUDE internal calendars: Omer Bloch chats, Podcast.

## 4. Build — recommended: Make (handles the two transforms)

1. **Trigger** — GHL "Customer Booked Appointment" watching the client-hiring
   calendars, OR a GHL workflow custom-webhook that forwards the contact + appointment
   to a Make webhook.
2. **Guard** — if `what_type_of_role_do_you_need_right_now` is empty → stop (no /hire,
   so no role, so no page).
3. **Transform**
   - `role` = first item of the multi-select (`split(",")[0]`, trimmed).
   - `website` = text after `@` in the email; blank for free providers.
4. **HTTP POST** the JSON in §1 with the `X-Intake-Secret` header.
5. *(optional)* write the returned `url` back to a GHL contact field (e.g.
   `prospect_preview_url`) so the setter can grab the link.

**Alternative (no Make):** a GHL workflow "Webhook" action (POST + custom header +
hand-built JSON body with merge fields). Limitation: it can't take the first of a
multi-select or derive the website, so `role` would be sent as the full multi-value
string (match may miss) and `website` omitted. Make is preferred.

## 5. Prerequisites / open

- `PROSPECT_INTAKE_SECRET` set in the **Railway** env of the bench service (Daniel) —
  AI Studio Secrets do not reach Railway. Same value in the Make/GHL header.
- Confirm `remotelatinos.com/hire` writes `{{contact.what_type_of_role_do_you_need_right_now}}`
  (see the open question in the project notes). If /hire is a separate Webflow-native
  form, the role field key may differ.
- Reconcile the /hire role option labels with the bench role labels so `roleMatched` fires.
- Do NOT automate sending the link yet (Esteban) — create the page only.

## 6. Rollout

Build in Draft → test with a NEW test contact (fill /hire with a role + company, then
book) → confirm a `/p/<token>` page is created with the right co-brand + role match →
activate.
