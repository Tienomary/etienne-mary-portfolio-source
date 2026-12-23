"use client";

import type { ReactNode } from "react";

// A native hash change triggers vinext's popstate handler and a server request
// for the same route. Static hosting only needs a local scroll and focus change.
export function SectionLink({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        history.replaceState(history.state, "", `#${id}`);
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      }}
    >
      {children}
    </a>
  );
}
