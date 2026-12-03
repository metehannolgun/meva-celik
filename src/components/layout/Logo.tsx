import { SITE_NAME } from "@/content/site";

// PLACEHOLDER: replace the body with the real logo when the SVG arrives.
// Keep the component name and props so Header does not need to change.
export function LogoMark({ className = "size-[22px]" }: { className?: string }) {
  return (
    <i
      aria-hidden="true"
      className={`block bg-current [clip-path:polygon(0_0,100%_0,100%_22%,61%_22%,61%_78%,100%_78%,100%_100%,0_100%,0_78%,39%_78%,39%_22%,0_22%)] ${className}`}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-[17px] min-[380px]:text-[19px] font-black tracking-[0.01em] [font-stretch:118%]">
      <LogoMark />
      {SITE_NAME}
    </span>
  );
}
