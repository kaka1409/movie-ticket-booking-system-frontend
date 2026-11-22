export interface LegalSection {
  /** Anchor slug — also the table-of-contents target (`#cookies` etc.). */
  id: string;
  title: string;
  paragraphs: string[];
  /** Optional bullet list rendered after the paragraphs (e.g. data categories). */
  items?: string[];
}

export interface LegalDocument {
  title: string;
  intro: string;
  /** Human-readable effective date, already localized (e.g. "January 21, 2026"). */
  effectiveDate: string;
  /** Human-readable last-updated date, already localized. */
  updatedDate: string;
  /** Policy version identifier — bumped on every material change. */
  version: string;
  sections: LegalSection[];
}
