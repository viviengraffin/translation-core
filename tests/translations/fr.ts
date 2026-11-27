import type { TranslationType } from "./type";

export default {
  hello: {
    world: "Bonjour le monde",
    people: ({ name }) => `Bonjour ${name}`,
  },
} satisfies TranslationType;
