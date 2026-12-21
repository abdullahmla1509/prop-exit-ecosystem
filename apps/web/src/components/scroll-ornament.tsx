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
        <svg className="tower-shape" viewBox="0 0 180 620" role="img" aria-label="Animated Burj Khalifa inspired tower">
          <defs>
            <linearGradient id="burj-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d9f1ec" stopOpacity=".95" />
              <stop offset=".42" stopColor="#77aaa9" stopOpacity=".92" />
              <stop offset=".72" stopColor="#eac58d" stopOpacity=".88" />
              <stop offset="1" stopColor="#7c9da0" stopOpacity=".96" />
            </linearGradient>
            <linearGradient id="burj-edge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#a9cbc5" stopOpacity=".7" />
              <stop offset=".5" stopColor="#eef7f2" stopOpacity=".95" />
              <stop offset="1" stopColor="#d7ad70" stopOpacity=".75" />
            </linearGradient>
            <clipPath id="burj-building">
              <path d="M90 26 L96 26 L96 92 L102 92 L102 134 L108 134 L108 176 L114 176 L114 218 L122 218 L122 257 L132 257 L132 297 L142 297 L142 335 L151 335 L151 373 L158 373 L158 414 L166 414 L166 468 L174 468 L174 548 L164 548 L164 566 L150 566 L150 578 L30 578 L30 566 L16 566 L16 548 L6 548 L6 468 L14 468 L14 414 L22 414 L22 373 L29 373 L29 335 L38 335 L38 297 L48 297 L48 257 L58 257 L58 218 L66 218 L66 176 L72 176 L72 134 L78 134 L78 92 L84 92 L84 26 Z" />
            </clipPath>
          </defs>
          <g className="tower-fill">
            <rect x="0" y="20" width="180" height="560" fill="url(#burj-glass)" clipPath="url(#burj-building)" />
            <g clipPath="url(#burj-building)" className="tower-windows">
              {Array.from({ length: 44 }, (_, index) => (
                <line
                  key={index}
                  x1="8"
                  y1={82 + index * 11}
                  x2="172"
                  y2={82 + index * 11}
                  className="tower-window-row"
                />
              ))}
            </g>
          </g>
          <path className="tower-outline" d="M90 26 L96 26 L96 92 L102 92 L102 134 L108 134 L108 176 L114 176 L114 218 L122 218 L122 257 L132 257 L132 297 L142 297 L142 335 L151 335 L151 373 L158 373 L158 414 L166 414 L166 468 L174 468 L174 548 L164 548 L164 566 L150 566 L150 578 L30 578 L30 566 L16 566 L16 548 L6 548 L6 468 L14 468 L14 414 L22 414 L22 373 L29 373 L29 335 L38 335 L38 297 L48 297 L48 257 L58 257 L58 218 L66 218 L66 176 L72 176 L72 134 L78 134 L78 92 L84 92 L84 26 Z" />
          <path className="tower-edge" d="M90 26 L90 578 M78 92 L78 578 M102 92 L102 578 M66 176 L66 578 M114 176 L114 578 M48 257 L48 578 M132 257 L132 578 M29 373 L29 578 M151 373 L151 578" />
          <path className="tower-spire" d="M90 26 L93 2 L96 26 Z" />
          <rect className="tower-foundation" x="20" y="548" width="140" height="34" rx="3" />
          <ellipse className="tower-base-shadow" cx="90" cy="583" rx="72" ry="8" />
        </svg>
      )}
    </div>
  );
}
