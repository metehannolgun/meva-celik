export const INTRO_TEXT =
  "Meva Çelik sanayi yapılarının çelik iskeletini çiziyor, İzmit Sanayi Sitesi’ndeki kendi atölyesinde üretiyor ve sahada kuruyor. Projeniz başından sonuna tek bir ekibin sorumluluğunda kalıyor.";

// Qualitative facts only (no figures): everything here is already stated elsewhere on the site.
export const INTRO_FACTS = [
  { title: "İzmit’te atölye", text: "İzmit Sanayi Sitesi’nde kendi imalat atölyemiz" },
  { title: "Tek ekip", text: "Tasarım, imalat ve montaj aynı elde" },
  { title: "Sahada montaj", text: "Hazır parçalar vinçle yerinde kurulur" },
  { title: "Vinç kiralama", text: "Çelik işlerinin yanında ayrı hizmet" },
] as const;

export const FACILITY = {
  title: "Kendi atölyemizde üretiyoruz",
  text: "İzmit Sanayi Sitesi’ndeki atölyemizde kesim, kaynak ve boya işlerini kendimiz yapıyoruz. Termin ve kalite tek ekibin elinde kalıyor.",
  cta: "Hakkımızda",
  imageAlt: "Atölye zemininde üretimi süren çelik I profiller",
} as const;

export const QUOTE = {
  title: "Projenizi anlatın",
  text: "Yapının yaklaşık ölçülerini ve yerini yazın, size dönelim.",
  whatsappNote: "Çizim veya fotoğraf gönderebilirsiniz",
  craneNote: "Vinç işleri için doğrudan arayın",
} as const;

export const HERO = {
  title: "ÇELİK KONSTRÜKSİYON",
  text: "Fabrika binaları, depolar ve çok katlı çelik yapılar. Tasarım, kendi atölyemizde imalat ve sahada montaj tek ekipten.",
  primaryCta: "Teklif iste",
  secondaryCta: { label: "Projeleri gör", href: "/projeler" },
  // Symbolic labels on the drawn dimension lines.
  // TODO(content): use the real length and height once the company confirms them (no invented numbers).
  dimensions: { length: "L", height: "H" },
} as const;
