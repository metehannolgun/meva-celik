"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { company } from "@/content/company";
import { QUOTE_CTA } from "@/content/site";
import { whatsappHref } from "@/lib/contact";

const item =
  "flex flex-1 items-center justify-center rounded-full py-3 text-[15px] font-semibold";

/** Sticky bottom bar on phones: call / WhatsApp / quote (quote is dropped on the contact page itself). */
export function MobileBar() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-hairline bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a href={`tel:${company.phone}`} className={`${item} bg-surface text-steel`}>
        Ara
      </a>
      <a
        href={whatsappHref(company.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} bg-surface text-steel`}
      >
        WhatsApp
      </a>
      {pathname !== "/iletisim" && (
        <Link href={QUOTE_CTA.href} className={`${item} bg-primer text-white`}>
          {QUOTE_CTA.label}
        </Link>
      )}
    </div>
  );
}
