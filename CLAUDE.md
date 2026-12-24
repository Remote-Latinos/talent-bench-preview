# Co-Branded Talent Bench Preview

A pre-call sales asset for Remote Latinos. Before a sales call, auto-generate a personalized, co-branded landing page for the prospect so they arrive having already seen the caliber of talent we place.

Conversation with Daniel can be in Spanish. **Every deliverable is in English** (UI text, docs, team messages).

## The idea (from the call with Esteban)

- Co-branded page: client logo + **"Remote Latinos in partnership with [company]"**. If no logo, at least the name. Light web research on the client for context.
- Leads with **3-5 strong VIP matches** for the role they need + a **wider bench** of more customized options.
- VIP matches are **human-pre-approved** and always relevant (great English, right role) — chosen deliberately, not found by luck each time. Always keep best-example profiles ready even if the system finds no one.
- Framing: **examples of fit, not a promise** those specific people are available. "Sample the ice cream before you buy."
- Sent **before the call**. The setter pre-frames it; the closer opens with "did you see the profiles we sent you?" → product-driven handoff from lead to appointment.

## Architecture (to confirm)

- Generate via **Claude Code on the subscription** if possible (Daniel to confirm exact wiring; the subscription also includes ~$100/mo of API as a fallback).
- Host as a co-branded page — Cloudflare (URL like `remotelatinos.com/[client]`) or Vercel/Railway.
- Pull candidates from the existing **Talent Bench / Match Engine**, plus a maintained **VIP pre-approved list** and guaranteed fallback examples.

## Depends on / relates to

- `../rl-systems/areas/recruiter-match-engine.md` — the Match Engine + Talent Bench this consumes; its closer-facing `/bench view` is the sibling thread.
- `../rl-systems/areas/talent-bench-preview.md` — status / frontmatter.

## Rules

- **Match Engine: Google AI Studio is the source of truth. Never push to the production repo from Claude Code.**
- Map before build; verify IDs from primary sources.
- Offer pages from paid-ads bookings **auto-publish** (Daniel's decision, 2026-12-24, at Esteban's request). Make posts each one in Slack #appt-setting-and-sales-rl, and the sales team decides whether to share it with the prospect. Anything else client-facing goes out only with Daniel's explicit OK.
