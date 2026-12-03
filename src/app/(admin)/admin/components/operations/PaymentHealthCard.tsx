"use client";

import { FlaskConical } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatVND } from "@/libs/utils";
import type { AdminPaymentHealth } from "@/features/admin/types";
import AdminCardHeader from "../shared/AdminCardHeader";

interface PaymentHealthCardProps {
  health: AdminPaymentHealth;
}

/**
 * Payment gateway operations & settlement health monitor.
 * Reports active payment channels, 30-day settlement volume, and gateway status.
 */
export default function PaymentHealthCard({ health }: PaymentHealthCardProps) {
  const { locale, translate } = useLocale();

  return (
    <section
      aria-label={translate("admin.dashboard.payment_health_title")}
      className="flex h-full flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card) transition-colors hover:border-(--color-text-primary)/50"
    >
      <AdminCardHeader
        titleKey="admin.dashboard.payment_health_title"
        subtitleKey="admin.dashboard.payment_health_subtitle"
        actionHref="/admin/payment-methods"
        actionLabelKey="admin.dashboard.payment_health_manage"
      />

      {health.demoMode && (
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-(--color-warning)/30 bg-(--color-warning)/10 px-3.5 py-2.5">
          <FlaskConical size={15} aria-hidden className="shrink-0 text-(--color-warning)" />
          <p className="text-xs font-medium text-(--color-warning)">
            {translate("admin.dashboard.payment_demo_banner")}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-1 flex-col content-start gap-2">
        {health.methods.map((method) => {
          const sellable = method.isActive && method.adapterEnabled;
          const label = locale === "vn" && method.nameVi ? method.nameVi : method.nameEn;
          const { success, failed, pending, expired, revenue } = method.stats;

          return (
            <div
              key={method.id}
              className="flex flex-col justify-between rounded-xl border border-(--color-border)/60 bg-(--color-surface-2)/30 p-3.5 transition-colors hover:border-(--color-text-primary)/50 hover:bg-(--color-surface-2)/50"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-(--color-text-primary)">
                    {label}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      sellable
                        ? "bg-(--color-success)/15 text-(--color-success)"
                        : "bg-(--color-warning)/15 text-(--color-warning)"
                    }`}
                  >
                    {sellable
                      ? translate("admin.dashboard.payment_status_live")
                      : translate("admin.dashboard.payment_status_off")}
                  </span>
                </div>

                <span className="font-mono text-xs font-black text-(--color-text-primary) tabular-nums">
                  {formatVND(revenue, locale)}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-4 border-t border-(--color-border)/30 pt-2 font-mono text-xs tabular-nums text-(--color-text-muted)">
                <span className="text-(--color-success) font-semibold">
                  {success} {translate("admin.dashboard.payment_stat_success")}
                </span>
                <span
                  className={failed > 0 ? "text-(--color-danger) font-semibold" : ""}
                >
                  {failed} {translate("admin.dashboard.payment_stat_failed")}
                </span>
                <span
                  className={pending > 0 ? "text-(--color-warning) font-semibold" : ""}
                >
                  {pending} {translate("admin.dashboard.payment_stat_pending")}
                </span>
                <span>
                  {expired} {translate("admin.dashboard.payment_stat_expired")}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
