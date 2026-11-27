import type { TranslationObject } from "@/base";

export default {
  hello: {
    world: "Hello World",
  },
} satisfies TranslationObject<string>;
