"use client";

import Link from "next/link";
import { ChevronRight, FlaskConical, ShieldCheck } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatVND } from "@/libs/utils";
import type { AdminPaymentHealth } from "@/features/admin/types";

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
      className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card)"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck size={16} className="text-emerald-400" aria-hidden />
          <div>
            <h2 className="text-sm font-bold text-(--color-text-primary)">
              {translate("admin.dashboard.payment_health_title")}
            </h2>
            <p className="text-3xs text-(--color-text-muted)">
              {translate("admin.dashboard.payment_health_subtitle")}
            </p>
          </div>
        </div>

        <Link
          href="/admin/payment-methods"
          prefetch={false}
          className="group inline-flex items-center gap-1 font-mono text-3xs font-bold text-(--color-gold) transition-colors hover:text-(--color-gold-light)"
        >
          <span>{translate("admin.dashboard.payment_health_manage")}</span>
          <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {health.demoMode && (
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5">
          <FlaskConical size={15} aria-hidden className="shrink-0 text-amber-400" />
          <p className="text-2xs font-medium text-amber-300">
            {translate("admin.dashboard.payment_demo_banner")}
          </p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-2.5 lg:grid-cols-2">
        {health.methods.map((method) => {
          const sellable = method.isActive && method.adapterEnabled;
          const label = locale === "vn" && method.nameVi ? method.nameVi : method.nameEn;

          return (
            <div
              key={method.id}
              className="flex flex-col justify-between rounded-xl border border-(--color-border)/60 bg-(--color-surface-2)/30 p-3.5 transition-colors hover:bg-(--color-surface-2)/50"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-(--color-text-primary)">
                    {label}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-3xs font-bold ${
                      sellable
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-(--color-surface-2) text-(--color-text-muted)"
                    }`}
                  >
                    {sellable
                      ? translate("admin.dashboard.payment_status_live")
                      : translate("admin.dashboard.payment_status_off")}
                  </span>
                </div>

                <span className="font-mono text-xs font-black text-(--color-text-primary) tabular-nums">
                  {formatVND(method.stats.revenue, locale)}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-4 border-t border-(--color-border)/30 pt-2 font-mono text-3xs tabular-nums text-(--color-text-muted)">
                <span className="text-emerald-400 font-semibold">
                  {method.stats.success} {translate("admin.dashboard.payment_stat_success")}
                </span>
                <span className={method.stats.failed > 0 ? "text-rose-400 font-semibold" : ""}>
                  {method.stats.failed} failed
                </span>
                <span className={method.stats.pending > 0 ? "text-amber-400 font-semibold" : ""}>
                  {method.stats.pending} pending
                </span>
                <span>{method.stats.expired} expired</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
