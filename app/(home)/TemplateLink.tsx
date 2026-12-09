"use client";

import type { ReactNode } from "react";

type Props = { slug: string; href: string; className?: string; children: ReactNode };

/**
 * A template card's link. Every tap asks for the security code first: it opens the popup (by adding
 * ?unlock=<slug> to the address) instead of leaving the page.
 * A plain <a> on purpose: each template has its own root layout, so opening one is a full page
 * load anyway, and the server checks access on that load.
 */
export function TemplateLink({ slug, href, className, children }: Props) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        // New-tab and modified clicks follow the link; the server asks for the code there if needed.
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        history.pushState(null, "", `/?unlock=${encodeURIComponent(slug)}`);
      }}
    >
      {children}
    </a>
  );
}
