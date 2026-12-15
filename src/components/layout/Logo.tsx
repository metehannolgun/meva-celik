import Image from "next/image";
import { SITE_NAME } from "@/content/site";

export function LogoMark({ className = "h-6 w-auto" }: { className?: string }) {
  return <Image src="/images/logo-mark.png" alt="" width={261} height={221} className={className} />;
}

// The raster logo is dark chrome: `mono` turns it into a white silhouette for use over the dark hero photo.
export function Logo({ mono = false }: { mono?: boolean }) {
  return (
    <Image
      src="/images/logo.png"
      alt={SITE_NAME}
      width={1440}
      height={398}
      priority
      className={`h-9 w-auto lg:h-11 ${mono ? "brightness-0 invert" : ""}`}
    />
  );
}
