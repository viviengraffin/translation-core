import type { TranslationObject } from "@/base";

export default {
  hello: {
    world: "Bonjour le monde",
  },
} satisfies TranslationObject<string>;
