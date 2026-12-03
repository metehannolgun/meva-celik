"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo, LogoMark } from "./Logo";
import { NAV_ITEMS, QUOTE_HREF } from "@/content/site";
import { localeMeta, localePath, locales, splitLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

type HeaderProps = { locale: Locale; t: Dictionary["nav"] };

export function Header({ locale, t }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  // The browser path carries the language prefix (`/en/hizmetler`); routes are compared without it.
  const { path } = splitLocale(pathname);

  // Only the home page has a dark full-bleed hero; every other route starts solid.
  const solid = scrolled || path !== "/";

  // Solid after ~60% of the first viewport (the hero).
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Lock page scroll while the panel is open (html has scrollbar-gutter: stable).
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Close the panel whenever the route changes (back/forward, hash links).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  const languageSwitcher = (className: string) => (
    <ul aria-label={t.language} className={`flex items-center gap-1 ${className}`}>
      {locales.map((code) => (
        <li key={code}>
          <Link
            href={localePath(code, path)}
            lang={code}
            hrefLang={code}
            aria-label={localeMeta[code].label}
            aria-current={code === locale ? "true" : undefined}
            className="grid min-h-9 min-w-9 place-items-center rounded-full px-2 text-[13px] font-semibold uppercase opacity-80 hover:opacity-100 aria-[current=true]:bg-current/15 aria-[current=true]:opacity-100"
          >
            {code}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 motion-reduce:transition-none ${
        solid
          ? "bg-white/95 text-steel shadow-[0_1px_0_var(--color-hairline)] backdrop-blur"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 md:h-[76px]">
        <Link href={localePath(locale, "/")} aria-label={t.home}>
          <Logo />
        </Link>

        <nav aria-label={t.main} className="ms-auto hidden items-center gap-7 text-[15px] font-medium md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              aria-current={path === item.href || path.startsWith(`${item.href}/`) ? "page" : undefined}
              className="opacity-90 underline-offset-8 hover:underline hover:opacity-100 aria-[current=page]:underline aria-[current=page]:opacity-100"
            >
              {t.items[item.key]}
            </Link>
          ))}
        </nav>

        {languageSwitcher("hidden md:flex")}

        <Link
          href={localePath(locale, QUOTE_HREF)}
          className={`hidden rounded-full px-5 py-[11px] text-[15px] font-semibold md:block ${
            solid
              ? "bg-primer text-white hover:bg-primer-dark"
              : "bg-white text-steel hover:bg-surface"
          }`}
        >
          {t.quote}
        </Link>

        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-menu"
          className="ms-auto flex min-h-11 items-center gap-3 px-2 text-[15px] font-medium md:hidden"
        >
          {t.menu}
          <span aria-hidden="true">
            <span className="block h-0.5 w-6 bg-current" />
            <span className="mt-[6px] block h-0.5 w-6 bg-current" />
          </span>
        </button>
      </div>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label={t.dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
        className="fixed inset-y-0 end-0 start-auto m-0 h-dvh max-h-none w-[min(480px,100%)] max-w-none bg-surface p-0 text-steel backdrop:bg-steel/45 open:animate-panel-in rtl:open:animate-panel-in-rtl motion-reduce:animate-none md:rounded-s-media"
      >
        <div className="flex h-full flex-col px-6 py-5 md:px-10">
          <button
            type="button"
            onClick={closeMenu}
            className="ms-auto rounded-full px-4 py-2 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primer"
          >
            {t.close}
          </button>

          <ul className="mt-8 space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  onClick={closeMenu}
                  className="block py-3 text-4xl font-semibold [font-stretch:66%] transition-colors duration-300 hover:text-primer"
                >
                  {t.items[item.key]}
                </Link>
              </li>
            ))}
          </ul>

          {languageSwitcher("mt-6")}

          <Link
            href={localePath(locale, QUOTE_HREF)}
            onClick={closeMenu}
            className="mt-auto rounded-full bg-primer py-3.5 text-center font-medium text-white transition-colors duration-300 hover:bg-primer-dark"
          >
            {t.quote}
          </Link>
        </div>

        {/* Corporate tag on the panel edge. Text is a placeholder descriptor. */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 end-0 flex -translate-y-1/2 flex-col items-center gap-5 rounded-s-xl bg-white px-3 py-5"
        >
          <LogoMark className="size-5" />
          <span className="rotate-180 text-xs font-medium tracking-wide [writing-mode:vertical-rl]">
            {t.tag}
          </span>
        </div>
      </dialog>
    </header>
  );
}
