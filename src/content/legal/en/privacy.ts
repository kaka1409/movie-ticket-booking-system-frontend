import type { LegalDocument } from "../types";

/**
 * English Privacy Policy draft. Operator identity fields are placeholders —
 * they MUST be replaced with verified legal entity details before release.
 * Practices described match the actual app: email/phone/fullname, booking
 * contact fields, payment references only (no card data), refresh cookie +
 * RAM access token, localStorage wishlist draft.
 */
export const PRIVACY_POLICY_EN: LegalDocument = {
  title: "Privacy Policy",
  intro:
    "This Privacy Policy explains how PrimeSeat collects, uses, stores and protects your personal data when you use our movie ticket booking service. Please read it carefully before creating an account or booking a ticket.",
  effectiveDate: "January 21, 2026",
  updatedDate: "November 21, 2026",
  version: "1.0-draft",
  sections: [
    {
      id: "introduction",
      title: "1. Introduction and Data Controller",
      paragraphs: [
        'PrimeSeat ("we", "us", "our") operates a movie ticket booking platform. The data controller responsible for your personal data is [CẦN BỔ SUNG: legal entity name], located at [CẦN BỔ SUNG: registered address]. You can reach our data contact at [CẦN BỔ SUNG: privacy contact email].',
        "This policy applies to the PrimeSeat website and applications, regardless of how you access them.",
      ],
    },
    {
      id: "data-we-collect",
      title: "2. Personal Data We Collect",
      paragraphs: [],
      items: [
        "Account data: full name, email address, phone number (required at registration), avatar, and optional date of birth you may add later in your profile.",
        "Booking data: the contact name, email and phone you provide for each booking, plus your selected seats, snacks, showtime and payment references.",
        "Ticket and transaction data: ticket identifiers, QR credentials, booking and payment history, transfer records, cancellations and refund requests.",
        "Content you create: reviews, ratings and helpful votes, and your wishlist.",
        "Technical data: session tokens (an access token kept in memory and a refresh token in a secure HttpOnly cookie), locale preference, and standard request logs needed to operate the service.",
      ],
    },
    {
      id: "how-we-use",
      title: "3. How We Use Personal Data",
      paragraphs: [
        "We use your data to create and manage your account, process bookings and payments, issue and validate tickets, enable ticket transfers and modifications, provide customer support, prevent fraud and abuse, and meet legal obligations.",
        "We do not sell your personal data. Where marketing communications are offered in the future, they will require your separate opt-in and can be withdrawn at any time; transactional messages about your bookings are not marketing.",
      ],
    },
    {
      id: "legal-grounds",
      title: "4. Legal Grounds for Processing",
      paragraphs: [
        "We process personal data on the grounds of performing our contract with you (account and booking services), complying with legal obligations, and our legitimate interests in operating and securing the platform, balanced against your rights.",
      ],
    },
    {
      id: "data-sharing",
      title: "5. Data Sharing and Third Parties",
      paragraphs: [
        "We share data only with service providers needed to run the platform: the payment providers made available at checkout, cloud hosting and database providers, and image hosting for movie artwork. Each receives only the data required for its function. The exact set of providers can change as integrations are added or removed.",
        "We may disclose data when required by law or to protect the rights and safety of users and the platform.",
      ],
    },
    {
      id: "international-transfers",
      title: "6. International Data Transfers",
      paragraphs: [
        "Some service providers may process data outside Vietnam. Where this happens we rely on appropriate safeguards provided by those providers and applicable law.",
      ],
    },
    {
      id: "data-retention",
      title: "7. Data Retention",
      paragraphs: [
        "We keep account data while your account is active. Booking, ticket, payment and refund records are retained for the period required for accounting, tax and dispute-resolution purposes, after which they are deleted or anonymized.",
      ],
    },
    {
      id: "data-security",
      title: "8. Data Security",
      paragraphs: [
        "Passwords are stored only as salted hashes. Session credentials use short-lived access tokens and an HttpOnly refresh cookie. We apply transport encryption and access controls appropriate to the sensitivity of the data.",
      ],
    },
    {
      id: "cookies",
      title: "9. Cookies and Tracking",
      paragraphs: [
        "We use a small set of cookies and browser storage: an HttpOnly refresh-token cookie for authentication, a locale preference cookie, and localStorage entries for guest wishlist drafts. We do not use advertising trackers.",
      ],
    },
    {
      id: "your-rights",
      title: "10. Your Data Protection Rights",
      paragraphs: [
        "Depending on applicable law (including Vietnam's Personal Data Protection framework), you may have rights to access, correct, delete or restrict processing of your personal data, and to object to certain processing. To exercise these rights, contact us at [CẦN BỔ SUNG: privacy contact email] or via the [Contact page](/contact).",
      ],
    },
    {
      id: "childrens-privacy",
      title: "11. Children's Privacy",
      paragraphs: [
        "Our service is not directed at children, and we do not knowingly collect personal data from them. If you believe a child has provided us data, contact us and we will delete it.",
      ],
    },
    {
      id: "policy-updates",
      title: "12. Policy Updates",
      paragraphs: [
        "We may update this policy from time to time. The current version, effective date and version identifier are shown at the top of this page, and material changes are announced there before they take effect. Where applicable law or the nature of a change requires it, we will provide separate notice or request your acknowledgment; otherwise the updated policy applies from its effective date.",
      ],
    },
    {
      id: "contact",
      title: "13. Contact and Data Requests",
      paragraphs: [
        "For privacy questions or data requests, contact [CẦN BỔ SUNG: privacy contact email]. We will respond within the timeframe required by applicable law.",
      ],
    },
  ],
};
