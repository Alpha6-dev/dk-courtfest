# Payments

DK CourtFest works in **XOF / FCFA**. There is **no online payment gateway** in the app since 8 Dec 2026: the PayDunya integration and the unused CinetPay fallback were removed (Edge Functions `payment-init`, `payment-webhook`, `paydunya-webhook`, the `/pay/<id>` page). They stay recoverable from git history if a gateway is ever wanted again.

## Ticket sales for Courtfest Dakar 2026 (buy page)
- `/buy` shows the online price of the day, same as Hello-Tix (presale General 6,000 / VIP 11,000 until 30 Nov 2026, then 8,000 / 13,000; door 10,000 / 15,000 is shown as a note only), then two payment paths:
  - **Wave or card**: opens the CourtFest-branded Hello-Tix checkout. The link lives in the `HELLOTIX_URL` constant in `src/pages/buy/data.ts` (the page is split into `src/pages/Buy.tsx` plus `src/pages/buy/`: ticket options, order summary, payment methods); while it is empty the button is disabled and reads "bientôt disponible".
  - **Orange Money**: the buyer sends the amount to the personal Orange Money number shown on the page, then confirms on WhatsApp with a prefilled message (name, ticket, amount). The team issues the QR pass (free pass on Hello-Tix, or a manual ticket in `/admin/tickets`, recorded as a cash payment).
- Analytics events: `buy_hellotix`, `buy_orange_money`, `buy_orange_money_whatsapp`.
- Quantity 1 to 5 per order (total shown in the summary and in the WhatsApp message) and an FR/EN toggle stored as `cf_lang` in localStorage, shared with `/register`.

## Cash / manual issuance
Admins issue tickets in `/admin/tickets`; a `payments` row (`provider='cash'`, `status='paid'`) is recorded for each priced ticket. This feeds reporting and the SYSCOHADA ledger, with no third-party account required.

## Academy cotisations
`/admin/athletes` creates the cotisation (`memberships` row, status `due`) and offers a prefilled **WhatsApp** reminder to the guardian. The guardian pays the academy directly and an admin records it. There is no payment link any more.
- Ledger: cotisations export as crédit **7062** (vs 7061 billetterie, 7068 sponsoring).

## Left in the database on purpose
Migrations stay as they are (`payments.provider` enum still has `cinetpay` and `paydunya`, migration `0009_paydunya.sql`). Dropping enum values is risky and buys nothing.

## Cleanup in Supabase (done by the owner, not by code)
- Delete the Edge Functions `payment-init`, `payment-webhook`, `paydunya-webhook` (Edge Functions page).
- Delete the secrets `PAYDUNYA_MASTER_KEY`, `PAYDUNYA_PRIVATE_KEY`, `PAYDUNYA_TOKEN`, `PAYDUNYA_MODE` (and `CINETPAY_*` if present) under Edge Functions > Secrets.
- Close or leave the PayDunya sandbox app (mode test, KYC never completed).

## Security
Never expose the `service_role` key in the client.

## WhatsApp delivery
Ticket confirmations go out via **WhatsApp** (the channel in Dakar). The admin ticket list generates a `wa.me` link prefilled with the ticket URL: one click sends it, no WhatsApp Business API needed for the MVP.
