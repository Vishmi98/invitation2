"use client";

import type { ReactNode } from "react";

type Props = {
  slug: string;
  href: string;
  className?: string;
  children: ReactNode;
};

export function TemplateLink({ slug, href, className, children }: Props) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        history.pushState(null, "", `/?unlock=${encodeURIComponent(slug)}`);
      }}
    >
      {children}
    </a>
  );
}
