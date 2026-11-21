import type { ReactNode } from "react";

interface StaticPageProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** Fine-print disclaimer rendered under the content (policy version notes etc.). */
  note?: string;
}

/**
 * Shared shell for text-only public pages (credits, refund policy, help,
 * contact): one column that reads correctly inside the mobile `max-w-md`
 * shell and the desktop container, so these routes never need device trees.
 */
export default function StaticPage({ title, subtitle, children, note }: StaticPageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 md:px-8 md:py-14">
      <h1 className="text-2xl font-bold text-(--color-text-primary) md:text-3xl">{title}</h1>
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
export function StaticPageText({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-6 text-(--color-text-secondary)">{children}</p>;
}
