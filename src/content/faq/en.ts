import type { FaqCategory } from "./types";

/**
 * English FAQ corpus. Answers must match backend behavior — see the BE audit:
 * 10-minute seat holds, 2-hour cancel cutoff, whole-booking cancellation,
 * modify once per ticket (same movie/cinema, same price), transfer with no
 * fee and a 15-minute payment window, refunds recorded as `processing`.
 */
export const FAQ_CATEGORIES_EN: FaqCategory[] = [
  {
    id: "booking",
    title: "Booking",
    items: [
      {
        id: "how_to_book",
        popular: true,
        q: "How do I book a ticket?",
        a: "Open a movie, pick a showtime, choose your seats and snacks, then enter your contact details and pay. Your e-ticket appears in My Tickets as soon as payment is confirmed.",
      },
      {
        id: "seat_hold",
        q: "How long are seats held during checkout?",
        a: "Seats are held for 10 minutes from the moment you confirm your seat selection, covering the rest of booking and payment. If the hold expires, the seats return to sale automatically. Just start again to pick new ones.",
      },
      {
        id: "seats_per_booking",
        q: "How many seats can I book at once?",
        a: "A single booking covers up to 8 seats, all under one ticket. For larger groups, please contact the cinema directly.",
      },
      {
        id: "book_for_someone",
        q: "Can I book for someone else?",
        a: "Yes. After payment you can transfer the ticket to another PrimeSeat user. They pay the same amount you did (there is no transfer fee) within 15 minutes of accepting.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        id: "payment_methods",
        popular: true,
        q: "Which payment methods are supported?",
        a: "The payment methods made available at checkout depend on the providers integrated at the time. The exact set can change without notice.",
      },
      {
        id: "payment_pending",
        q: "My payment succeeded but the ticket is not ready yet",
        a: "Payments are confirmed asynchronously. Stay on the status page. It updates automatically once the provider confirms. You can also check My Tickets a moment later.",
      },
      {
        id: "payment_expired",
        q: "What if my payment expires or fails?",
        a: "If payment fails or the window expires before confirmation, no ticket is issued. A genuinely failed payment is not charged. If the provider still captures the payment after the booking expired, PrimeSeat records a refund obligation for the captured amount. See the Refund Policy. If money was deducted but no ticket was issued, contact us via the Contact page.",
      },
      {
        id: "payment_receipt",
        q: "Where is my payment receipt?",
        a: "Your booking and payment history are available under Profile. The transaction reference shown at checkout can be used to look up the payment with support if needed.",
      },
    ],
  },
  {
    id: "tickets",
    title: "Tickets & Check-in",
    items: [
      {
        id: "qr_checkin",
        popular: true,
        q: "How does QR check-in work?",
        a: "Show the QR code on your ticket at the cinema entrance. Staff scan it to check you in. Arrive early, as doors typically close shortly after the showtime begins.",
      },
      {
        id: "download_ticket",
        q: "How do I download or print my ticket?",
        a: "Open the ticket and use Download Ticket to save it as an image, or Print for a paper copy. The QR code works from either.",
      },
      {
        id: "lost_ticket",
        q: "What should I do if I lost my ticket?",
        a: "Your tickets are always available in My Tickets while you are signed in, so sign in again on any device to see them.",
      },
      {
        id: "showtime_reminder",
        q: "Will I be reminded before the showtime?",
        a: "PrimeSeat sends an in-app notification before your showtime as a reminder. Keep notifications enabled to receive it.",
      },
    ],
  },
  {
    id: "refunds",
    title: "Cancellation & Refunds",
    items: [
      {
        id: "cancel_deadline",
        popular: true,
        q: "Until when can I cancel a booking?",
        a: "You can cancel free of charge up to 2 hours before the showtime begins. After that, self-service cancellation is no longer available.",
      },
      {
        id: "cancel_scope",
        q: "Can I cancel only some seats in my booking?",
        a: "No. Each booking is a single ticket covering all its seats, so cancellation always applies to the whole booking. There is no partial cancellation.",
      },
      {
        id: "refund_amount",
        q: "How much will I be refunded?",
        a: "A successful cancellation refunds 100% of the amount you paid for the booking, including seats and snacks. There is no cancellation fee.",
      },
      {
        id: "refund_timing",
        q: "When will the refund arrive?",
        a: "Cancelling records a refund request against your payment immediately. Once refund processing is available, eligible refunds will be submitted to the payment provider for settlement, which follows the provider's own procedures. See the Refund Policy for the full process.",
      },
      {
        id: "cancel_after_showtime",
        q: "What can I do if I missed the cancellation deadline?",
        a: "Bookings cannot be cancelled within 2 hours of the showtime or after it has started. Please contact the cinema or our support team to explain your situation.",
      },
    ],
  },
  {
    id: "modify-transfer",
    title: "Modify & Transfer",
    items: [
      {
        id: "modify_rules",
        q: "How does ticket modification work?",
        a: "Open the ticket in My Tickets and choose Modify Ticket. A ticket can be modified only once, only within the same movie and cinema, and only to seats with the same price. Price-changing swaps are not supported, so cancel and rebook instead.",
      },
      {
        id: "transfer_how",
        q: "How do I transfer my ticket to someone?",
        a: "Open the ticket, choose Transfer and enter the recipient's account email. They accept the offer and pay the full ticket amount within 15 minutes. After that, the ticket is theirs.",
      },
      {
        id: "transfer_fee",
        q: "Is there a fee for transferring a ticket?",
        a: "No. The recipient pays exactly the amount you paid. There is no transfer surcharge.",
      },
      {
        id: "transfer_refund",
        q: "Who gets the refund if a transferred ticket is cancelled?",
        a: "The person who paid for the ticket. When a transfer completes, the sender's original payment enters the refund process and the recipient becomes the payer, so a later cancellation refunds the recipient.",
      },
      {
        id: "withdraw_transfer",
        q: "Can I cancel a transfer offer?",
        a: "Yes. While the offer is pending you can withdraw it at any time from the ticket page. Once the recipient accepts and pays, the transfer can no longer be undone.",
      },
    ],
  },
  {
    id: "account",
    title: "Account & Security",
    items: [
      {
        id: "login_issues",
        q: "Why can't I log in?",
        a: "Check your email and password. If your account was banned for violating the terms, login is blocked. Contact support if you believe this is a mistake.",
      },
      {
        id: "update_profile",
        q: "How do I update my profile or password?",
        a: "Go to Profile → Edit to change your details, or Profile → Password to set a new password.",
      },
      {
        id: "payment_data",
        q: "Is my payment information stored?",
        a: "We never store card numbers or e-wallet credentials. Payments are handled by the provider and only a transaction reference is kept.",
      },
      {
        id: "session_security",
        q: "How are my sessions protected?",
        a: "Your access token stays in memory only and your refresh token is kept in a secure HttpOnly cookie. Signing out revokes the session on our side.",
      },
    ],
  },
];
