"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { LegalSection } from "@/content/legal/types";
import { PRESS_SOFT_CLASS } from "@/libs/press";

interface LegalTocProps {
  sections: LegalSection[];
  /** "On this page" label, already localized by the caller. */
  label: string;
}

function tocTitle(title: string): string {
  return title.replace(/^\d+\.\s*/, "");
}

/**
 * Google-policies-style table of contents for the legal document pages: a sticky
 * scroll-spy sidebar on desktop and a collapsible panel on mobile. Section
 * ids already carry `scroll-mt-24`, so plain anchors land clear of the header.
 */
export default function LegalToc({ sections, label }: LegalTocProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topmost = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
        );
        setActiveId(topmost.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections]);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setIsOpen(false);
  };

  const linkClass = (id: string) =>
    `block border-l-2 py-1.5 pl-3 text-[13px] leading-5 transition-colors ${PRESS_SOFT_CLASS} ${
      activeId === id
        ? "border-(--color-gold) font-medium text-(--color-text-primary)"
        : "-ml-px border-transparent text-(--color-text-muted) hover:border-(--color-border-strong) hover:text-(--color-text-primary)"
    }`;

  return (
    <>
      <div className="hidden lg:block lg:w-60 lg:shrink-0">
        <nav aria-label={label} className="sticky top-24">
          <p className="text-[11px] font-bold tracking-widest text-(--color-text-muted) uppercase">
            {label}
          </p>
          <ul className="mt-3">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => handleClick(event, section.id)}
                  aria-current={activeId === section.id ? "location" : undefined}
                  className={linkClass(section.id)}
                >
                  {tocTitle(section.title)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mb-8 lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border border-(--color-border) bg-(--color-surface) px-4 py-3 text-sm font-semibold text-(--color-text-primary) ${PRESS_SOFT_CLASS}`}
        >
          {label}
          <ChevronDown
            size={16}
            aria-hidden
            className={`text-(--color-text-muted) transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
        {isOpen && (
          <nav
            aria-label={label}
            className="mt-2 rounded-xl border border-(--color-border) bg-(--color-surface) p-3"
          >
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => handleClick(event, section.id)}
                    aria-current={activeId === section.id ? "location" : undefined}
                    className={linkClass(section.id)}
                  >
                    {tocTitle(section.title)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </>
  );
}
