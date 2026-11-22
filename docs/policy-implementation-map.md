# Policy Implementation Map (internal)

Traceability between public policy/help content and actual implementation.
**Do not expose statuses, blockers or file paths on public pages.**

Statuses: `implemented` · `planned` (approved scope, not built) · `pending` (needs business/legal/provider decision).

Last reviewed: 2026-11-21.

## Booking & seats

| Policy statement                      | Feature        | Status      | Evidence                                                                                                                            | Dependencies / review |
| ------------------------------------- | -------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Seats held 10 minutes during checkout | Seat holds     | implemented | BE `src/common/constants/booking.ts:4` (`SEAT_HOLD_TTL_SECONDS=600`), `seat-holds.service.ts`; FE `features/booking/constants.ts:2` | —                     |
| Booking payment window 10 minutes     | Booking expiry | implemented | `BOOKING_PAYMENT_WINDOW_SECONDS=600`, sweep `@Cron(EVERY_MINUTE)` `bookings.service.ts:606`                                         | —                     |
| Max 8 seats per booking               | Booking limits | implemented | `MAX_SEATS_PER_BOOKING` `booking.ts:6`                                                                                              | —                     |

## Cancellation & refunds

| Policy statement                                         | Feature            | Status                           | Evidence                                                                                                                                                               | Dependencies / review                                                         |
| -------------------------------------------------------- | ------------------ | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Self-service cancel up to 2h before showtime             | Cancel cutoff      | implemented                      | `MUTATION_WINDOW_SECONDS=7200` `ticket-mutation-window.util.ts`                                                                                                        | —                                                                             |
| Cancellation applies to whole booking                    | Booking=1 ticket   | implemented                      | `schema.prisma` `bookingId @unique`                                                                                                                                    | —                                                                             |
| Refund = 100% of paid amount, no fee                     | Refund amount      | implemented                      | `ticket-refund.service.ts:130-134`                                                                                                                                     | —                                                                             |
| Refund request recorded (`processing`)                   | Refund record      | implemented                      | `ticket-refund.service.ts:169`                                                                                                                                         | —                                                                             |
| **Eligible refund submitted to provider for settlement** | Refund execution   | **planned — PRODUCTION BLOCKER** | `payments.repository.ts:396` "the refund row is the outbox: P6 sends it"; `GatewayRefund` impl exists in `momo.gateway.ts`/`simulated.gateway.ts` with zero call sites | Needs refund worker + gateway refund wiring; separate technical plan required |
| Refund completion per provider procedures                | Refund settlement  | pending                          | `RefundStatus` enum has `succeeded`/`failed` states, never advanced                                                                                                    | Depends on execution worker + provider SLA confirmation                       |
| Refund to original payment method / transfer recipient   | Refund destination | implemented                      | `ticket-refund.service.ts:113-134`                                                                                                                                     | —                                                                             |
| Refund processing SLA                                    | Provider timelines | pending                          | No verified gateway SLA                                                                                                                                                | Needs payment-provider contract confirmation — do not publish a number        |
| Admin cancel has no time window                          | Admin path         | implemented                      | `ticket-refund.service.ts:63-67`                                                                                                                                       | Internal only — not in public copy                                            |

## Modification & transfer

| Policy statement                                   | Feature              | Status      | Evidence                                                                           | Dependencies / review                       |
| -------------------------------------------------- | -------------------- | ----------- | ---------------------------------------------------------------------------------- | ------------------------------------------- |
| Modify once per ticket                             | Modification limit   | implemented | `@@unique(ticketId)` + 409 `MODIFICATION_LIMIT_REACHED` `ticket-modify.service.ts` | —                                           |
| Same movie + same cinema only                      | Modification scope   | implemented | `ticket-modify.service.ts:247-260`                                                 | —                                           |
| No price-difference support (same seat-type price) | Modification pricing | implemented | `getSeatSwapPrices` → 409 `MODIFICATION_REQUIRES_PAYMENT`                          | Product decision required before any change |
| Transfer: recipient pays full amount, no fee       | Transfer pricing     | implemented | `ticket-transfer.service.ts:89-93`                                                 | —                                           |
| Transfer payment window 15 min                     | Transfer expiry      | implemented | `TRANSFER_PAYMENT_WINDOW_SECONDS=900`                                              | —                                           |
| Recipient becomes refund recipient after transfer  | Refund routing       | implemented | `payment-ipn.service.ts:474,544-572`, `ticket-refund.service.ts:113-134`           | —                                           |

## Payments

| Policy statement                             | Feature               | Status                                                      | Evidence                                                      | Dependencies / review                        |
| -------------------------------------------- | --------------------- | ----------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------- |
| "Payment methods made available at checkout" | Payment methods       | implemented (wording neutral)                               | `payment-methods` module; `gateway.registry.ts`               | —                                            |
| MoMo                                         | MoMo gateway          | implemented, env-gated (`MOMO_ENABLED`, non-simulated mode) | `momo.gateway.ts`, `env.validation.ts:96-110`                 | Verify prod env before claiming availability |
| VNPay                                        | VNPay gateway         | **planned — enum only, no adapter**                         | `gateway.registry.ts:56-58` returns null                      | Do not claim operational                     |
| Simulated provider                           | Demo payments         | dev-only (`ALLOW_DEMO_PAYMENTS` in prod)                    | `simulated.gateway.ts`, `env.validation.ts:177-184`           | Never name in public copy                    |
| Late/expired payment scenarios               | Payment intent expiry | implemented                                                 | `payment-intent.service.ts`, `BOOKING_PAYMENT_WINDOW_SECONDS` | —                                            |

## Account, privacy & legal

| Policy statement                                              | Feature          | Status                                  | Evidence                                               | Dependencies / review                                                          |
| ------------------------------------------------------------- | ---------------- | --------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Registration fields (fullname/email/phone/password)           | Register         | implemented                             | `register.dto.ts`; phone required VN format            | —                                                                              |
| Session security (RAM access token + HttpOnly refresh cookie) | Auth             | implemented                             | FE `libs/api-contract.ts`, BE rotating refresh         | —                                                                              |
| Cookies/localStorage described in Privacy §9                  | Storage          | implemented                             | refresh cookie, `locale` cookie, wishlist localStorage | —                                                                              |
| Provider list in Privacy §5                                   | Third parties    | implemented, conditional wording        | MoMo/host/db/image hosts                               | Update when integrations change                                                |
| Children privacy (no age threshold)                           | Minors           | pending                                 | Threshold needs VN legal counsel (PDPD)                | Do not pick 13/16 without review                                               |
| Marketing consent separate & optional                         | Marketing        | **planned**                             | No endpoint/consent field exists                       | Requires product + legal design before activation                              |
| Legal acceptance persistence (versioned)                      | Consent records  | **planned — Phase 3b pending approval** | Proposed `LegalAcceptance` model; no schema yet        | Needs BE schema review + migration approval; do not implement without sign-off |
| Operator identity / jurisdiction / DPO contact                | Legal entity     | **pending — release blocker**           | `[CẦN BỔ SUNG]` placeholders in `content/legal/*`      | Must be replaced with verified entity details pre-production                   |
| Vietnam legal references (Law 91/2025, NĐ 356/2025, etc.)     | Legal compliance | pending                                 | Not cited in content yet                               | Qualified VN counsel review required                                           |
| Analytics/tracking                                            | —                | **not planned**                         | None integrated                                        | Do not add claims                                                              |

## Notifications

| Policy statement         | Feature             | Status                 | Evidence                                                                | Dependencies / review         |
| ------------------------ | ------------------- | ---------------------- | ----------------------------------------------------------------------- | ----------------------------- |
| In-app showtime reminder | `showtime_reminder` | implemented            | `notifications.service.ts:294-302`, at-most-once via `reminder_sent_at` | —                             |
| Email notifications      | Email provider      | planned (out of scope) | Placeholder integrations only                                           | Do not claim until integrated |
