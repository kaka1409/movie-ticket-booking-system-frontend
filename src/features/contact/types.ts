/** POST /contact body — `name` is optional; an empty/whitespace value is omitted by the action. */
export interface ContactMessageRequest {
  name?: string;
  email: string;
  subject: string;
  message: string;
}

/** POST /contact answers `{ message }` once the row saves — it never confirms delivery. */
export interface ContactMessageResponse {
  message: string;
}
