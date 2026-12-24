# M0 Decision Log

Date: 2026-12-24

The original `AGENTS.md` and `docs/PRD.md` were not present in the workspace when Milestone 0 began. The owner supplied and locked the authoritative M0 updates recorded in `AGENTS.md` at the repository root:

1. Exact `DemoBanner` copy and `"Price on WhatsApp"` nullable price fallback.
2. Expanded shared routes: `/occasions`, `/packages`, `/trial`, and `/faq`.
3. Static `wa.me` click-to-chat helper gated strictly behind a verified phone number, plus `"Copy product reference"` fallback (no WhatsApp API, no backend POST).
4. Per-store themes, hero headlines, and hard data guards (including Elegance Rs 5,000 hard block and unverified Rs 14,999 status; Royal Ethnics secondary phone & `"open 365 days"` exclusion; PK Mens Wear unverified branch/handle flags).
5. Stack confirmed: Next.js (App Router) + TypeScript + Tailwind CSS with static export compatibility.
