export interface FaqItem {
  /** Stable slug — also used for accordion panel ids, so keep it unique. */
  id: string;
  q: string;
  a: string;
  /** Surfaced in the Help Center "popular questions" block. */
  popular?: boolean;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}
