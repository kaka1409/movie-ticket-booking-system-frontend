"use client";

import { CreditCard } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatCalendarDate } from "@/libs/date";
import { formatVND } from "@/libs/utils";
import { formatRelativeTime } from "@/libs/date";
import type { AdminLiveBookingItem, AdminPaymentMethod } from "@/features/admin/types";
import AdminAvatar from "../shared/AdminAvatar";
import AdminPoster from "../shared/AdminPoster";
import AdminCardHeader from "../shared/AdminCardHeader";

interface LiveBookingsFeedProps {
  bookings: AdminLiveBookingItem[];
  paymentMethods: AdminPaymentMethod[];
}

function paymentMethodLabel(
  methods: AdminPaymentMethod[],
  methodId: string,
  locale: "en" | "vn",
): string {
  const match = methods.find((method) => method.id === methodId);
  if (match) return locale === "vn" && match.nameVi ? match.nameVi : match.nameEn;
  return methodId;
}

/**
 * Real-time transaction ticker detailing recent bookings, payment channels, and ticket orders.
 */
export default function LiveBookingsFeed({ bookings, paymentMethods }: LiveBookingsFeedProps) {
  const { locale, translate } = useLocale();

  return (
    <div className="flex h-full flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card) transition-colors hover:border-(--color-text-primary)/50">
      <AdminCardHeader
        pulse
        titleKey="admin.dashboard.live_bookings_title"
        subtitleKey="admin.dashboard.live_bookings_subtitle"
        actionHref="/admin/transactions"
        actionLabelKey="admin.dashboard.view_all_bookings"
      />

      {bookings.length === 0 ? (
        <p className="mt-4 flex-1 rounded-xl border border-dashed border-(--color-border) px-4 py-8 text-center text-xs text-(--color-text-muted)">
          {translate("admin.dashboard.empty_bookings")}
        </p>
      ) : (
        <div className="mt-4 flex-1 space-y-2.5">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="flex flex-col gap-2 rounded-xl border border-(--color-border)/50 bg-(--color-surface-2)/30 p-3 transition-colors hover:border-(--color-border-strong) hover:bg-(--color-surface-2)/60"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <AdminAvatar
                    name={booking.customerName}
                    avatarUrl={booking.customerAvatarUrl}
                    size={22}
                  />
                  <span className="font-mono text-xs font-bold text-(--color-gold)">
                    #{booking.bookingCode}
                  </span>
                  <span className="truncate text-xs font-semibold text-(--color-text-primary)">
                    {booking.customerName}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-3xs text-(--color-text-muted)">
                  {formatRelativeTime(booking.createdAt, locale)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-2xs text-(--color-text-secondary)">
                <span className="flex min-w-0 items-center gap-2">
                  <AdminPoster
                    src={booking.moviePosterUrl}
                    alt={booking.movieTitle}
                    className="h-8 w-6 shrink-0 rounded object-cover shadow-sm"
                  />
                  <span className="truncate font-medium text-(--color-text-primary)">
                    {booking.movieTitle}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-3xs tabular-nums text-(--color-text-muted)">
                  {booking.seatCount} {translate("admin.dashboard.seats_suffix")}
                  {booking.comboCount > 0 &&
                    ` + ${booking.comboCount} ${translate("admin.dashboard.combo_suffix")}`}
                </span>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-(--color-border)/30">
                <div className="flex items-center gap-1.5 text-3xs text-(--color-text-muted)">
                  <CreditCard size={11} aria-hidden />
                  <span className="truncate">
                    {booking.paymentMethod
                      ? paymentMethodLabel(paymentMethods, booking.paymentMethod, locale)
                      : translate("admin.dashboard.no_payment")}
                  </span>
                  <span className="text-(--color-text-muted)">·</span>
                  <span className="font-mono">
                    {booking.showtime.startTime} {formatCalendarDate(booking.showtime.date, locale)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-(--color-text-primary) tabular-nums">
                    {formatVND(booking.totalAmount, locale)}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-3xs font-bold ${
                      booking.status === "paid"
                        ? "bg-(--color-success)/15 text-(--color-success)"
                        : booking.status === "cancelled"
                          ? "bg-(--color-danger)/15 text-(--color-danger)"
                          : "bg-(--color-warning)/15 text-(--color-warning)"
                    }`}
                  >
                    {booking.status === "paid"
                      ? translate("admin.dashboard.paid")
                      : booking.status === "cancelled"
                        ? translate("admin.dashboard.cancelled")
                        : translate("admin.dashboard.holding")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
