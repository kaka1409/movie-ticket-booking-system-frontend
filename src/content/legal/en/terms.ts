import type { LegalDocument } from "../types";

/**
 * English Terms of Service draft. Every clause mirrors actual PrimeSeat
 * functionality (verified against the backend): 10-minute seat holds,
 * 2-hour cancellation cutoff, whole-booking cancel at 100%, modify once per
 * ticket (same movie/cinema, same price), transfer with no fee and a
 * 15-minute payment window, MoMo + simulated payments.
 * Operator identity fields are placeholders — NOT production-ready.
 */
export const TERMS_OF_SERVICE_EN: LegalDocument = {
  title: "Terms of Service",
  intro:
    "These Terms of Service govern your use of the PrimeSeat movie ticket booking platform. By creating an account or completing a booking you agree to these terms. If you do not agree, please do not use the service.",
  effectiveDate: "January 21, 2026",
  updatedDate: "November 21, 2026",
  version: "1.0-draft",
  sections: [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      paragraphs: [
        'These terms form a binding agreement between you and [CẦN BỔ SUNG: legal entity name] ("PrimeSeat", "we", "us"). If you use the service on behalf of an organization, you confirm you are authorized to bind it.',
      ],
    },
    {
      id: "eligibility",
      title: "2. Eligibility and Account Registration",
      paragraphs: [
        "You must provide accurate registration information (full name, a valid email address and a Vietnamese-format phone number) and keep it up to date. You are responsible for all activity under your account.",
        "One person may hold one account. Accounts found to be shared, automated or abusive may be suspended.",
      ],
    },
    {
      id: "account-security",
      title: "3. Account Security",
      paragraphs: [
        "Keep your password confidential and do not share your session. Notify us immediately at [CẦN BỔ SUNG: support email] if you suspect unauthorized access.",
      ],
    },
    {
      id: "movie-information",
      title: "4. Movie Information and Showtimes",
      paragraphs: [
        "Movie details, posters, ratings, showtimes and seat maps are provided for convenience and may change without notice. Showtimes, pricing and availability are confirmed by the cinema at the time of booking; we are not responsible for last-minute schedule changes by venues.",
      ],
    },
    {
      id: "booking-tickets",
      title: "5. Booking and Ticket Issuance",
      paragraphs: [
        "A booking reserves the selected seats and snacks for 10 minutes while you complete payment. Once payment is confirmed, an e-ticket with a QR code is issued to your account.",
        "You must present a valid ticket QR code for check-in. Screenshots or transfers of the QR are handled by our systems. The ticket in My Tickets is always the current valid version.",
      ],
    },
    {
      id: "pricing-payment",
      title: "6. Pricing and Payment",
      paragraphs: [
        "All prices are shown in the currency displayed at checkout and include applicable taxes where stated. The payment methods made available to you are listed at checkout and depend on the providers integrated at the time.",
        "An issued ticket is only valid after payment is confirmed. A payment that fails or expires without a confirmed charge does not create a ticket. If a payment provider captures a payment after the booking has expired, PrimeSeat records a refund obligation rather than issuing a ticket. See the Refund Policy.",
      ],
    },
    {
      id: "cancellation-refunds",
      title: "7. Cancellation and Refunds",
      paragraphs: [
        "You may cancel a booking free of charge up to 2 hours before the showtime. Cancellation applies to the entire booking (individual seats cannot be cancelled separately) and refunds 100% of the amount paid.",
        "Self-service cancellation is unavailable within 2 hours of the showtime or after it has started. Where a refund applies, PrimeSeat records the refund request against your payment. Once the applicable refund-processing functionality is available, eligible refunds will be submitted to the payment provider for settlement. Completion will follow the provider's procedures and timelines. See the Refund Policy for the full process.",
      ],
    },
    {
      id: "modification",
      title: "8. Ticket Modification",
      paragraphs: [
        "Each ticket may be modified once: you can change the showtime and seats within the same movie and cinema, provided the new seats carry the same price. Modifications that would change the price are not supported. Cancel and rebook instead.",
      ],
    },
    {
      id: "transfer",
      title: "9. Ticket Transfer",
      paragraphs: [
        "You may transfer a paid ticket to another PrimeSeat user. The recipient pays the full ticket amount (there is no transfer fee) within 15 minutes of accepting. After the transfer completes, the recipient owns the ticket and any refund rights attached to it.",
        "A pending transfer offer can be withdrawn at any time before the recipient pays.",
      ],
    },
    {
      id: "check-in",
      title: "10. Ticket Usage and Check-in",
      paragraphs: [
        "Tickets are checked in by QR scan at the cinema entrance. Once checked in, a ticket cannot be cancelled or refunded. Arrive early. Venues may close doors shortly after the showtime begins.",
      ],
    },
    {
      id: "prohibited",
      title: "11. Prohibited Activities",
      paragraphs: [
        "You may not: use the service for unlawful purposes; attempt to bypass payment, seat holds or check-in; scrape or overload the platform; create multiple accounts to circumvent limits; or resell tickets outside the transfer feature.",
      ],
    },
    {
      id: "availability",
      title: "12. Service Availability",
      paragraphs: [
        "We aim for high availability but do not guarantee uninterrupted service. Maintenance, provider outages or force majeure may affect bookings and payments.",
      ],
    },
    {
      id: "liability",
      title: "13. Limitation of Liability",
      paragraphs: [
        "To the maximum extent permitted by law, our liability for any claim relating to the service is limited to the amount you paid for the affected booking. We are not liable for indirect or consequential losses, venue-side disruptions, or content provided by third parties such as movie metadata.",
      ],
    },
    {
      id: "disputes",
      title: "14. Dispute Resolution",
      paragraphs: [
        "Please contact us first at [CẦN BỔ SUNG: support email] so we can resolve issues directly. Unresolved disputes are subject to the laws of [CẦN BỔ SUNG: jurisdiction] and the competent courts of [CẦN BỔ SUNG: jurisdiction].",
      ],
    },
    {
      id: "amendments",
      title: "15. Amendments",
      paragraphs: [
        "We may update these terms from time to time. The current version, effective date and version identifier are shown at the top of this page, and material changes are announced there before they take effect. Where applicable law or the nature of a change requires it, we will provide separate notice or request your acknowledgment; otherwise the updated terms apply from their effective date.",
      ],
    },
    {
      id: "contact",
      title: "16. Contact Information",
      paragraphs: [
        "Questions about these terms: [CẦN BỔ SUNG: legal entity name], [CẦN BỔ SUNG: registered address], [CẦN BỔ SUNG: support email].",
      ],
    },
  ],
};
