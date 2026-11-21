"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PRESS_SOFT_CLASS } from "@/libs/press";

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqCategory {
  title: string;
  items: FaqItem[];
}

function FaqEntry({ item }: { item: FaqItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `faq-${item.q.length}-${item.q.slice(0, 12).replace(/\W/g, "")}`;

  return (
    <div className="border-b border-(--color-border) last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left ${PRESS_SOFT_CLASS}`}
      >
        <span className="text-sm font-semibold text-(--color-text-primary)">{item.q}</span>
        <ChevronDown
          size={16}
          aria-hidden
          className={`shrink-0 text-(--color-text-muted) transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <p id={panelId} className="pb-4 text-sm leading-6 text-(--color-text-secondary)">
          {item.a}
        </p>
      )}
    </div>
  );
}

/**
 * FAQ list for the help page: each entry owns its open state so categories
 * can expand independently, and answers stay in the DOM only while open
 * (keeps the page light — ~20 items).
 */
export default function FaqAccordion({ categories }: { categories: FaqCategory[] }) {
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
              <FaqEntry key={item.q} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
