# AGENTS.md — Locked M0 Contract (Multi-Store Menswear v1)

This file records the locked M0 requirements approved for this repository.

## Build Order
1. **PK Mens Wear** (`pk-mens-wear`) — Black, maroon, antique gold, cream. Hero: `"Royal Looks for Every Occasion"`. Keep branch/handle unverified flags until owner confirms main handle/branch.
2. **Royal Ethnics** (`royal-ethnics`) — Ivory, deep maroon, gold foil. Hero: `"Designed for the Groom. Crafted for the Occasion."`. Do NOT display secondary phone or `"open 365 days"` claim.
3. **Elegance Men's Wear by Yash Kapoor** (`elegance-mens-wear`) — Emerald, cream, gold. Hero: `"5 Groom Looks. One Wedding Package."`. **HARD BLOCK:** Never include the old Rs 5,000 package. Keep Rs 14,999 package unverified / non-live until confirmed.

## Exact Copy Locks
- **DemoBanner:** `"Concept demo. Prices, offers and stock to be confirmed by store."`
- **Default `price: null` fallback:** `"Price on WhatsApp"` (never `"Price on request"`).

## Scope Locks (v1)
- No database, no authentication, no payments/cart/checkout, no WhatsApp Business API, no backend POST routes.
- Static `wa.me` click-to-chat URL helper (pre-filled with Store Name + Design Code) renders **only** when a verified phone exists. Always provide `"Copy product reference"` fallback.
- No invented price, stock count/status, rating/review, branch, address, phone number, hours, or offer.

## Shared Routes (Demo & Production)
- `/` (Demo: 3-store selector; Production: active store Home)
- `/collections`, `/collections/[category]`, `/products/[productSlug]`
- `/occasions`, `/packages`, `/trial`, `/faq`, `/about`, `/visit`
