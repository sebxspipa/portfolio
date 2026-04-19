"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Panel from "./Panel";

const NAV_ITEMS = [
  { id: "work", num: "01", word: "work" },
  { id: "about", num: "02", word: "about" },
  { id: "skills", num: "03", word: "skills" },
  { id: "contact", num: "04", word: "contact" },
] as const;

const BG_SHIFT: Record<string, string> = {
  work: "rgba(30, 40, 80, 0.15)",
  about: "rgba(60, 40, 80, 0.15)",
  skills: "rgba(20, 50, 40, 0.12)",
  contact: "rgba(80, 60, 20, 0.12)",
};

const BG_NULL = "rgba(0,0,0,0)";

function applyBgShift(id: string | null) {
  const value = id ? (BG_SHIFT[id] ?? BG_NULL) : BG_NULL;
  document.documentElement.style.setProperty("--bg-shift", value);
}

export default function NavCore() {
  const [active, setActive] = useState<string | null>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  const reset = useCallback(() => {
    setActive(null);
    applyBgShift(null);
  }, []);

  const activate = useCallback((id: string) => {
    setActive(id);
    applyBgShift(id);
  }, []);

  useEffect(() => {
    return () => {
      document.documentElement.style.setProperty("--bg-shift", BG_NULL);
    };
  }, []);

  /** Clic / toque fuera del bloque nav+panel, o Escape — sin onMouseLeave (evita parpadeos al mover el cursor) */
  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!active) return;
      const shell = shellRef.current;
      const target = e.target;
      if (!shell || !(target instanceof Node)) return;
      if (!shell.contains(target)) reset();
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") reset();
    }
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, reset]);

  return (
    <div className="relative z-10 flex min-h-0 w-full flex-1 items-center justify-start">
      <div
        ref={shellRef}
        className="flex w-full max-w-[min(1040px,100%)] flex-row items-center justify-start gap-30 md:gap-28 lg:gap-60"
      >
        <nav
          className="flex shrink-0 flex-col gap-1.5"
          aria-label="Portfolio sections"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                aria-current={isActive ? "true" : undefined}
                onMouseEnter={() => activate(item.id)}
                onFocus={() => activate(item.id)}
                onClick={() => activate(item.id)}
                className="group flex min-h-[44px] w-full min-w-0 items-baseline gap-2.5 rounded-sm py-1 text-left outline-none transition-colors duration-200 ease-out touch-manipulation focus-visible:ring-1 focus-visible:ring-[#333]"
              >
                <span
                  className={`w-6 shrink-0 font-mono text-[10px] tabular-nums transition-colors duration-200 ease-out ${
                    isActive
                      ? "text-[#c8f542]"
                      : "text-[#333] group-hover:text-[#c8f542]"
                  }`}
                >
                  {item.num}
                </span>
                <span
                  className={`font-sans text-[26px] font-light tracking-[-0.02em] transition-colors duration-200 ease-out md:text-[40px] ${
                    isActive
                      ? "text-[#e8e8e8]"
                      : "text-[#2a2a2a] group-hover:text-[#e8e8e8]"
                  }`}
                >
                  {item.word}
                </span>
              </button>
            );
          })}
        </nav>

        <Panel active={active} />
      </div>
    </div>
  );
}
