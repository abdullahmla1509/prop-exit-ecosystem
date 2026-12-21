"use client";

import { useEffect, useRef } from "react";

type Ornament = "orbit" | "progress" | "tower";

export function ScrollOrnament({ kind }: { kind: Ornament }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ornament = ref.current;
    const section = ornament?.closest("[data-scroll-section]");
    if (!ornament || !section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;

    function paint() {
      frame = 0;
      if (!ornament || !section || reduced.matches) return;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      const top = rect.top + scroll;
      const start = Math.max(0, top - viewport);
      const end = Math.min(top + rect.height, document.documentElement.scrollHeight - viewport);
      const progress = Math.max(0, Math.min(1, (scroll - start) / Math.max(1, end - start)));
      ornament.style.setProperty("--scroll-progress", String(progress));
      const fade = Math.min(1, (1 - progress) / 0.16);
      ornament.style.setProperty("--scroll-fade", String(fade));
    }

    function update() {
      if (!frame && visible && !reduced.matches) frame = window.requestAnimationFrame(paint);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) update();
      else if (!frame && !reduced.matches) frame = window.requestAnimationFrame(paint);
    });
    observer.observe(section);

    function onPreferenceChange() {
      if (reduced.matches) {
        ornament?.style.removeProperty("--scroll-progress");
        ornament?.style.removeProperty("--scroll-fade");
      } else {
        update();
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reduced.addEventListener("change", onPreferenceChange);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reduced.removeEventListener("change", onPreferenceChange);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={"scroll-ornament scroll-ornament--" + kind} aria-hidden="true">
      {kind === "orbit" && (
        <span className="orbit-disc">
          <span className="orbit-ring orbit-ring--clockwise" />
          <span className="orbit-ring orbit-ring--counterclockwise" />
          <i /><b /><em />
        </span>
      )}
      {kind === "progress" && <span className="progress-fill" />}
      {kind === "tower" && (
        <span className="tower-shape">
          <i /><b /><em />
          <span className="tower-crown" />
          <span className="tower-windows" />
        </span>
      )}
    </div>
  );
}
