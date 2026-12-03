"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Flag } from "@/components/ui/Flag";
import { localeMeta, localePath, locales, type Locale } from "@/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
  /** Current route without the language prefix, so the visitor stays on the same page. */
  path: string;
  /** Accessible name of the control (e.g. "Dil"). */
  label: string;
  /** `bar`: compact pill for the header. `panel`: full-width row for the mobile menu. */
  variant?: "bar" | "panel";
};

export function LanguageSwitcher({ locale, path, label, variant = "bar" }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const isPanel = variant === "panel";

  // Close on outside press and on Escape (focus goes back to the button).
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const focusItem = (index: number) => {
    const items = rootRef.current?.querySelectorAll<HTMLAnchorElement>("[data-lang-item]");
    items?.[(index + (items?.length ?? 0)) % (items?.length ?? 1)]?.focus();
  };

  // Arrow keys move through the options; Tab leaving the control closes it.
  const onListKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(rootRef.current?.querySelectorAll("[data-lang-item]") ?? []);
    const current = items.indexOf(document.activeElement as Element);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusItem(current + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusItem(current - 1);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`relative ${isPanel ? "w-full" : ""}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            requestAnimationFrame(() => focusItem(0));
          }
        }}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${localeMeta[locale].label}`}
        className={`flex min-h-10 items-center gap-2.5 rounded-full border border-current/25 text-[14px] font-semibold transition-colors hover:bg-current/10 aria-expanded:bg-current/10 ${
          isPanel ? "w-full justify-between px-4" : "ps-3 pe-2.5"
        }`}
      >
        <span className="flex items-center gap-2.5">
          <Flag locale={locale} />
          <span lang={locale}>{isPanel ? localeMeta[locale].label : locale.toUpperCase()}</span>
        </span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`size-3 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul
          id={listId}
          onKeyDown={onListKeyDown}
          className={`absolute top-full z-50 mt-2 animate-menu-in rounded-2xl bg-white p-1.5 text-steel shadow-[0_12px_32px_-8px_rgba(27,31,35,0.28)] ring-1 ring-hairline motion-reduce:animate-none ${
            isPanel ? "inset-x-0" : "end-0 w-48"
          }`}
        >
          {locales.map((code) => {
            const current = code === locale;
            return (
              <li key={code}>
                <Link
                  data-lang-item
                  href={localePath(code, path)}
                  lang={code}
                  hrefLang={code}
                  aria-current={current ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors hover:bg-surface aria-[current=true]:bg-surface"
                >
                  <Flag locale={code} />
                  <span className="flex-1">{localeMeta[code].label}</span>
                  {current && (
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0 text-primer">
                      <path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
