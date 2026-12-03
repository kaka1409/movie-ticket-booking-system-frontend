"use server";

import { apiMutation, toActionFailure, type ActionFailure } from "@/libs/api";
import type { ContactMessageRequest, ContactMessageResponse } from "./types";

export type ContactActionResult = { success: true; data: ContactMessageResponse } | ActionFailure;

/**
 * POST /contact — public and throttled 5/min server-side; always answers
 * `{ message }` once the row saves, so a success only means "received".
 */
export async function submitContactAction(
  prevState: ContactActionResult,
  data: ContactMessageRequest,
): Promise<ContactActionResult> {
  void prevState;
  const name = data.name?.trim();
  try {
    const result = await apiMutation<{ data: ContactMessageResponse }>("/contact", {
      method: "POST",
      body: JSON.stringify({
        ...(name ? { name } : {}),
        email: data.email.trim(),
        subject: data.subject.trim(),
        message: data.message.trim(),
      }),
    });
    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}
