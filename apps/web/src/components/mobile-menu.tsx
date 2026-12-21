"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu } from "lucide-react";

export function MobileMenu({ navigation }: { navigation: readonly (readonly [string, string])[] }) {
  const details = useRef<HTMLDetailsElement>(null);
  function close() {
    if (details.current) details.current.open = false;
  }

  return (
    <details className="mobile-nav" ref={details}>
      <summary aria-label="Menu"><Menu size={23} /></summary>
      <nav aria-label="Mobile navigation">
        {navigation.map(([href, name]) => <Link key={href} href={href} onClick={close}>{name}</Link>)}
        <Link href="/consultation" onClick={close}>Request a consultation</Link>
      </nav>
    </details>
  );
}
