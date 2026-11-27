import { buildTranslater } from "@/string/main";
import { Environment } from "@/environments/backend/main";
import translations from "./namespaces/main";
import { assert } from "@std/assert";
import { test } from "bun:test";

const transater = await buildTranslater({
  translations,
  environment: Environment,
  locale: "fr",
  fallbackLocale: "en",
});

test("Simple test", () => {
  assert(transater.translate("test.language"), "Français");
});
