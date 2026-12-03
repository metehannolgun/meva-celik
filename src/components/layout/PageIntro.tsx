export function PageIntro({ title, text }: { title: string; text?: string }) {
  return (
    <section className="bg-surface pt-28 pb-12 md:pt-40 md:pb-16">
      <div className="mx-auto max-w-7xl px-5">
        <h1 className="text-5xl font-extrabold [font-stretch:66%] md:text-7xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>}
      </div>
    </section>
  );
}
