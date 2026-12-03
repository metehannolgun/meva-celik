import Image from "next/image";

export function Hero() {
  return (
    <section
      aria-label="Giriş"
      className="relative h-svh min-h-[640px] overflow-hidden bg-steel text-white"
    >
      <Image
        src="/images/hero.jpg"
        alt="Montajı süren üç katlı çelik yapı iskeleti, kırmızı çapraz bağlantılarla"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[30%_50%] md:object-center"
      />
      {/* Scrim: darkens the sky for the header and the road for the headline. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,20,0.55)_0%,rgba(15,17,20,0)_22%,rgba(15,17,20,0)_48%,rgba(15,17,20,0.88)_100%)]"
      />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-24 md:pb-16">
        <h1 className="text-5xl leading-[1.02] font-[850] [font-stretch:66%] md:text-8xl">
          ÇELİK KONSTRÜKSİYON
        </h1>
        <p className="mt-4 max-w-md text-lg text-white/90">
          Gerçek projelerle, kendi atölyemizde.
        </p>
      </div>
    </section>
  );
}
