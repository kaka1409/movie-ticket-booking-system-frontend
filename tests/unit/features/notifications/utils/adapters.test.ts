import { describe, expect, it } from "vitest";

import { toNotification } from "@/features/notifications/utils/adapters";
import type { NotificationWire } from "@/features/notifications/types";

function makeWire(overrides: Partial<NotificationWire> = {}): NotificationWire {
  return {
    id: "n-1",
    type: "info",
    title: "Hello",
    message: "World",
    href: null,
    actionLabel: null,
    isRead: false,
    meta: null,
    createdAt: "2026-06-15T10:00:00Z",
    ...overrides,
  };
}

describe("toNotification", () => {
  it("maps the wire row onto the inbox view model", () => {
    const notice = toNotification(makeWire({ isRead: true, type: "success" }));
    expect(notice).toMatchObject({
      id: "n-1",
      type: "success",
      title: "Hello",
      message: "World",
      read: true,
      createdAt: "2026-06-15T10:00:00Z",
    });
    expect(notice.action).toBeUndefined();
    expect(notice.meta).toBeUndefined();
  });

  it("degrades unknown server categories to info", () => {
    expect(toNotification(makeWire({ type: "promo" })).type).toBe("info");
    expect(toNotification(makeWire({ type: "warning" })).type).toBe("warning");
  });

  it("defaults a null message to an empty string", () => {
    expect(toNotification(makeWire({ message: null })).message).toBe("");
  });

  it("only exposes an action when both label and href are present", () => {
    expect(toNotification(makeWire({ href: "/tickets/1", actionLabel: "View" })).action).toEqual({
      label: "View",
      href: "/tickets/1",
    });
    expect(
      toNotification(makeWire({ href: "/tickets/1", actionLabel: null })).action,
    ).toBeUndefined();
    expect(toNotification(makeWire({ href: null, actionLabel: "View" })).action).toBeUndefined();
  });

  it("narrows meta to a ticketId only", () => {
    expect(toNotification(makeWire({ meta: { ticketId: "t-9" } })).meta).toEqual({
      ticketId: "t-9",
    });
    expect(toNotification(makeWire({ meta: { ticketId: 42 } })).meta).toBeUndefined();
    expect(toNotification(makeWire({ meta: "string" })).meta).toBeUndefined();
    expect(toNotification(makeWire({ meta: { other: "x" } })).meta).toBeUndefined();
  });
});
