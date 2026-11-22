import type { ReactNode } from "react";

interface StaticPageProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** Fine-print disclaimer rendered under the content (policy version notes etc.). */
  note?: string;
  /** Match the desktop home/movie container width instead of the narrow reading column. */
  wide?: boolean;
  /** Gold vertical bar + gold title, matching the desktop page-header treatment. */
  accentTitle?: boolean;
}

/**
 * Shared shell for text-only public pages (credits, refund policy, help,
 * contact): one column that reads correctly inside the mobile `max-w-md`
 * shell and the desktop container, so these routes never need device trees.
 */
export default function StaticPage({
  title,
  subtitle,
  children,
  note,
  wide = false,
  accentTitle = false,
}: StaticPageProps) {
  return (
    <main
      className={`mx-auto w-full px-5 py-10 md:px-8 md:py-14 ${wide ? "max-w-7xl" : "max-w-3xl"}`}
    >
      <h1
        className={`text-2xl font-bold text-(--color-text-primary) md:text-3xl ${
          accentTitle ? "flex items-center gap-2.5" : ""
        }`}
      >
        {accentTitle && (
          <span
            aria-hidden
            className="inline-block h-7 w-1 shrink-0 rounded-sm bg-(--color-gold)"
          />
        )}
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-sm leading-6 text-(--color-text-secondary)">{subtitle}</p>
      )}
      <div className="mt-8 space-y-4">{children}</div>
      {note && <p className="mt-8 text-xs leading-5 text-(--color-text-muted)">{note}</p>}
    </main>
  );
}

/** Card wrapper matching the credits page surface. */
export function StaticPageCard({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6">
      {title && <h2 className="text-lg font-semibold text-(--color-text-primary)">{title}</h2>}
      <div className={title ? "mt-3 space-y-3" : "space-y-3"}>{children}</div>
    </section>
  );
}

/** Body copy inside a `StaticPageCard`. */
export function StaticPageText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-sm leading-6 ${className || "text-(--color-text-primary)"}`}>{children}</p>
  );
}
