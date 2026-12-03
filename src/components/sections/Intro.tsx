import { INTRO_TEXT } from "@/content/home";

export function Intro() {
  return (
    <section
      aria-label="Kısaca biz"
      className="pt-[clamp(80px,12vw,150px)] pb-[clamp(60px,8vw,100px)]"
    >
      <div className="mx-auto max-w-7xl px-5">
        <p className="max-w-[24em] text-[length:clamp(26px,3.2vw,42px)] leading-[1.22] tracking-[-0.01em] text-steel">
          {INTRO_TEXT}
        </p>
      </div>
    </section>
  );
}
