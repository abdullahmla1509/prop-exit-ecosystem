"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { Menu } from "lucide-react";

function closeMenus(root: HTMLElement) {
  root.querySelectorAll("details[open]").forEach(menu => menu.removeAttribute("open"));
}

export function PublicMenu({ mobile, children }: { mobile: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const element = root.current!;
    closeMenus(element);
    function dismiss(event: Event) {
      if (!element.contains(event.target as Node)) closeMenus(element);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [path]);

  const links = (
    <>
      <a href="/" aria-current={path === "/" ? "page" : undefined}>Home</a>
      {children}
    </>
  );
  return (
    <div ref={root} className={mobile ? "mobile-nav" : "desktop-menu"}
      onClick={event => {
        if ((event.target as Element).closest("a")) closeMenus(event.currentTarget);
      }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        const menu = (event.target as Element).closest<HTMLDetailsElement>("details[open]");
        if (!menu) return;
        event.preventDefault();
        closeMenus(menu);
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }}
    >
      {mobile ? (
        <details>
          <summary aria-label="Menu"><Menu size={23} /></summary>
          <nav aria-label="Mobile navigation">{links}</nav>
        </details>
      ) : <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>}
    </div>
  );
}
