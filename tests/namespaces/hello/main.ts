import type { TranslationObjectByLocale } from "@/base";

export default {
  fr: async () => (await import("./fr")).default,
  en: async () => (await import("./en")).default,
} satisfies TranslationObjectByLocale<string>;
