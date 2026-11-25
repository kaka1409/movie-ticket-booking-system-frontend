import { cache } from "react";
import type { ApiResponse } from "@/libs/api";
import { apiFetch, settleApiResponse, withLang } from "@/libs/api";
import { getPaymentMethods } from "@/features/booking/api";
import { DEFAULT_TICKET_META } from "./constants";
import type {
  EligibleShowtime,
  EligibleShowtimeWire,
  PastTicket,
  ProcessingTicket,
  Recipient,
  SearchRecipientWire,
  TicketDetailWire,
  TicketListData,
  TicketPageMeta,
  TicketSummaryWire,
  TicketTab,
  UpcomingTicket,
} from "./types";
import {
  toDetailTicket,
  toEligibleShowtime,
  toPastTicket,
  toProcessingTicket,
  toRecipient,
  toUpcomingTicket,
} from "./adapters";

/* ─── Ticket listing & detail (LIVE) ─────────────────────── */

/** Upcoming tickets — paginated (`meta` drives the pager). */
export async function getUpcomingTickets(
  page: number,
  cookie?: string,
  locale: "en" | "vn" = "en",
): Promise<ApiResponse<UpcomingTicket[], TicketPageMeta>> {
  const result = await apiFetch<TicketSummaryWire[], TicketPageMeta>(
    `/tickets/upcoming?page=${page}`,
    undefined,
    undefined,
    cookie,
  );
  if ("error" in result) return result;
  return {
    data: result.data.map((summary) => toUpcomingTicket(summary, locale)),
    meta: result.meta,
  };
}

/** Past tickets — paginated (`meta` drives the pager). */
export async function getPastTickets(
  page: number,
  cookie?: string,
  locale: "en" | "vn" = "en",
): Promise<ApiResponse<PastTicket[], TicketPageMeta>> {
  const result = await apiFetch<TicketSummaryWire[], TicketPageMeta>(
    `/tickets/past?page=${page}`,
    undefined,
    undefined,
    cookie,
  );
  if ("error" in result) return result;
  return {
    data: result.data.map((summary) => toPastTicket(summary, locale)),
    meta: result.meta,
  };
}

/** Processing tickets — tickets with an open money obligation, paginated. */
export async function getProcessingTickets(
  page: number,
  cookie?: string,
  locale: "en" | "vn" = "en",
): Promise<ApiResponse<ProcessingTicket[], TicketPageMeta>> {
  const result = await apiFetch<TicketSummaryWire[], TicketPageMeta>(
    `/tickets/processing?page=${page}`,
    undefined,
    undefined,
    cookie,
  );
  if ("error" in result) return result;
  return {
    data: result.data.map((summary) => toProcessingTicket(summary, locale)),
    meta: result.meta,
  };
}

/** Ticket detail — an absent ticket surfaces as the backend 404, not `undefined`. */
export async function getTicketById(
  id: string,
  cookie?: string,
  locale: "en" | "vn" = "en",
): Promise<ApiResponse<UpcomingTicket | PastTicket>> {
  const [result, catalog] = await Promise.all([
    apiFetch<TicketDetailWire>(`/tickets/${encodeURIComponent(id)}`, undefined, undefined, cookie),
    getPaymentMethods(locale),
  ]);
  if ("error" in result) return result;
  // The receipt prints the gateway label, and ids are opaque wire values; a
  // catalog outage degrades to readable ids instead of dropping the ticket.
  const paymentMethods = "error" in catalog ? [] : catalog.data.methods;
  return { data: toDetailTicket(result.data, locale, paymentMethods) };
}

/**
 * LIVE - `GET /tickets/:id` read with the RAM Bearer token. A transfer charge
 * that reports success does not say whether the deal settled or was refunded
 * after it closed; ownership is the difference, so the checkout asks whose the
 * ticket is instead of guessing from the attempt.
 */
export function getTicketOwnership(
  ticketId: string,
  token: string,
): Promise<ApiResponse<Pick<TicketDetailWire, "viewerRole">>> {
  return apiFetch<Pick<TicketDetailWire, "viewerRole">>(
    `/tickets/${encodeURIComponent(ticketId)}`,
    undefined,
    token,
  );
}

/* ─── Transfer recipient (LIVE) ─────────────────────────── */

/**
 * Exact-email recipient lookup — `GET /user/search?email=`. The result keeps
 * "no such recipient" (backend 404) apart from a real lookup failure
 * (network/5xx) so the UI never claims an invalid email on a transport error.
 *
 * Client callers pass the RAM `token`; server components pass the forwarded
 * refresh `cookie` (the route accepts Bearer OR refresh cookie).
 */
export async function getRecipient(
  email: string,
  options?: { token?: string; cookie?: string },
): Promise<{ recipient: Recipient | null; isError: boolean }> {
  const trimmed = email.trim();
  if (!trimmed) return { recipient: null, isError: false };

  const result = await apiFetch<SearchRecipientWire>(
    `/user/search?email=${encodeURIComponent(trimmed)}`,
    undefined,
    options?.token,
    options?.cookie,
  );
  if ("error" in result) return { recipient: null, isError: result.error.status !== 404 };
  return { recipient: result.data ? toRecipient(result.data) : null, isError: false };
}

/* ─── Modification Queries ──────────────────────────────── */

/**
 * Showtimes this ticket may move to (same movie, outside the change window) —
 * `GET /tickets/:id/modify/eligible-showtimes`. `format` is catalog content, so
 * the read takes the visitor's locale.
 */
export async function getEligibleShowtimes(
  ticketId: string,
  locale: "en" | "vn",
  cookie?: string,
): Promise<ApiResponse<EligibleShowtime[]>> {
  const result = await apiFetch<EligibleShowtimeWire[]>(
    withLang(`/tickets/${encodeURIComponent(ticketId)}/modify/eligible-showtimes`, locale),
    undefined,
    undefined,
    cookie,
  );
  if ("error" in result) return result;
  return { data: result.data.map((row) => toEligibleShowtime(row, locale)) };
}

/** Cached visible-tab list shared by both ticket-list device trees. */
export const getTicketsForTab = cache(
  async (
    tab: TicketTab,
    page: number,
    cookie: string | undefined,
    locale: "en" | "vn",
  ): Promise<TicketListData> => {
    const result =
      tab === "past"
        ? await settleApiResponse(getPastTickets(page, cookie, locale))
        : tab === "processing"
          ? await settleApiResponse(getProcessingTickets(page, cookie, locale))
          : await settleApiResponse(getUpcomingTickets(page, cookie, locale));

    if ("error" in result) {
      return {
        upcoming: [],
        processing: [],
        past: [],
        meta: DEFAULT_TICKET_META,
        error: result.error,
        isUnauthorized: result.error.status === 401,
      };
    }

    return {
      upcoming: tab === "upcoming" ? (result.data as UpcomingTicket[]) : [],
      processing: tab === "processing" ? (result.data as ProcessingTicket[]) : [],
      past: tab === "past" ? (result.data as PastTicket[]) : [],
      meta: result.meta ?? DEFAULT_TICKET_META,
      error: null,
      isUnauthorized: false,
    };
  },
);

/** Profile overview and next-screening sections share the first upcoming page. */
export const getProfileUpcomingTickets = cache((cookie: string | undefined, locale: "en" | "vn") =>
  settleApiResponse(getUpcomingTickets(1, cookie, locale)),
);
