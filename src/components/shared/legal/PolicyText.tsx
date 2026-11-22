import Link from "next/link";
import type { ReactNode } from "react";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Renders policy copy with optional `[label](/internal-path)` inline links —
 * the lightweight markup the legal content files use. Anything else,
 * including `[PLACEHOLDER]` markers, stays literal text.
 */
export function policyNodes(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    nodes.push(
      <Link
        key={index}
        href={match[2]}
        className="text-(--color-gold-light) underline underline-offset-2 hover:text-(--color-gold)"
      >
        {match[1]}
      </Link>,
    );
    cursor = index + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export default function PolicyText({ text, className }: { text: string; className?: string }) {
  return <p className={className}>{policyNodes(text)}</p>;
}
