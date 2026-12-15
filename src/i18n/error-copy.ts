import type { Locale } from "./config";

// Error boundaries are client components and cannot await the dictionaries, so this tiny copy lives here.
export const errorCopy: Record<Locale, { title: string; text: string; retry: string; home: string }> = {
  tr: {
    title: "Bir şeyler ters gitti",
    text: "Sayfa yüklenirken beklenmedik bir hata oluştu. Tekrar deneyebilir ya da bizi arayabilirsiniz.",
    retry: "Tekrar dene",
    home: "Ana sayfaya dön",
  },
  en: {
    title: "Something went wrong",
    text: "An unexpected error occurred while loading the page. You can try again or give us a call.",
    retry: "Try again",
    home: "Back to home",
  },
  ar: {
    title: "حدث خطأ ما",
    text: "حدث خطأ غير متوقع أثناء تحميل الصفحة. يمكنك المحاولة مرة أخرى أو الاتصال بنا.",
    retry: "حاول مرة أخرى",
    home: "العودة إلى الصفحة الرئيسية",
  },
};
