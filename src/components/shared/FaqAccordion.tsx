"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PRESS_SOFT_CLASS } from "@/libs/press";
import type { FaqItem } from "@/content/faq/types";

function FaqEntry({ item }: { item: FaqItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-button-${item.id}`;

  return (
    <div className="border-b border-(--color-border) last:border-b-0">
      <button
        type="button"
        id={buttonId}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-3.5 -mx-3 text-left transition-colors hover:bg-(--color-surface-2) ${PRESS_SOFT_CLASS}`}
      >
        <span className="text-sm font-semibold text-(--color-text-secondary) transition-colors group-hover:text-(--color-gold)">
          {item.q}
        </span>
        <ChevronDown
          size={16}
          aria-hidden
          className={`shrink-0 text-(--color-text-muted) transition-all duration-200 group-hover:text-(--color-gold) ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <p
        id={panelId}
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="-mx-3 px-3 pb-4 text-sm leading-6 text-(--color-text-secondary)"
      >
        {item.a}
      </p>
    </div>
  );
}

/**
 * Grouped FAQ accordion shared by `/help` (popular subset) and `/faq` (full
 * corpus). Panel ids derive from the item's stable slug, so duplicate
 * question text can never collide. `flatItems` renders one borderless list —
 * used for search/filter results that span categories.
 */
export default function FaqAccordion({
  categories = [],
  flatItems,
}: {
  categories?: { title: string; items: FaqItem[] }[];
  flatItems?: FaqItem[];
}) {
  if (flatItems) {
    return (
      <section className="rounded-2xl border border-(--color-border) bg-(--color-surface) px-6">
        {flatItems.map((item) => (
          <FaqEntry key={item.id} item={item} />
        ))}
      </section>
    );
  }

  return (
    <div className="space-y-4">
      {categories.map((category) => (
        <section
          key={category.title}
          className="rounded-2xl border border-(--color-border) bg-(--color-surface) px-6"
        >
          <h2 className="pt-5 text-base font-bold text-(--color-text-primary)">{category.title}</h2>
          <div>
            {category.items.map((item) => (
              <FaqEntry key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
