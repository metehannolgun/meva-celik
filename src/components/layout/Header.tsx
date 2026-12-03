"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo, LogoMark } from "./Logo";
import { NAV_ITEMS, QUOTE_CTA } from "@/content/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // Only the home page has a dark full-bleed hero; every other route starts solid.
  const solid = scrolled || pathname !== "/";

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 motion-reduce:transition-none ${
        solid
          ? "bg-white/95 text-steel shadow-[0_1px_0_var(--color-hairline)] backdrop-blur"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 md:h-[76px]">
        <Link href="/" aria-label="Meva Çelik, ana sayfa">
          <Logo />
        </Link>

        <nav aria-label="Ana menü" className="ml-auto hidden items-center gap-7 text-[15px] font-medium md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
              className="opacity-90 underline-offset-8 hover:underline hover:opacity-100 aria-[current=page]:underline aria-[current=page]:opacity-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={QUOTE_CTA.href}
          className={`hidden rounded-full px-5 py-[11px] text-[15px] font-semibold md:block ${
            solid
              ? "bg-primer text-white hover:bg-primer-dark"
              : "bg-white text-steel hover:bg-surface"
          }`}
        >
          {QUOTE_CTA.label}
        </Link>

        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-menu"
          className="ml-auto flex min-h-11 items-center gap-3 px-2 text-[15px] font-medium md:hidden"
        >
          Menü
          <span aria-hidden="true">
            <span className="block h-0.5 w-6 bg-current" />
            <span className="mt-[6px] block h-0.5 w-6 bg-current" />
          </span>
        </button>
      </div>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Site menüsü"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(480px,100%)] max-w-none bg-surface p-0 text-steel backdrop:bg-steel/45 open:animate-panel-in motion-reduce:animate-none md:rounded-l-media"
      >
        <div className="flex h-full flex-col px-6 py-5 md:px-10">
          <button
            type="button"
            onClick={closeMenu}
            className="ml-auto rounded-full px-4 py-2 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primer"
          >
            Kapat ✕
          </button>

          <ul className="mt-8 space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className="block py-3 text-4xl font-semibold [font-stretch:66%] transition-colors duration-300 hover:text-primer"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href={QUOTE_CTA.href}
            onClick={closeMenu}
            className="mt-auto rounded-full bg-primer py-3.5 text-center font-medium text-white transition-colors duration-300 hover:bg-primer-dark"
          >
            {QUOTE_CTA.label}
          </Link>
        </div>

        {/* Corporate tag on the panel edge. Text is a placeholder descriptor. */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-0 flex -translate-y-1/2 flex-col items-center gap-5 rounded-l-xl bg-white px-3 py-5"
        >
          <LogoMark className="size-5" />
          <span className="rotate-180 text-xs font-medium tracking-wide [writing-mode:vertical-rl]">
            Çelik konstrüksiyon
          </span>
        </div>
      </dialog>
    </header>
  );
}
