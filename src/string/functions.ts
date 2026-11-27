import { TranslationString } from "@/string/class";
import { createBuilderFunction } from "@/common/utils";
import type { BuildTranslater } from "@/common/types";

/**
 * Build a TranslationString Instance.
 *
 * @param options Options
 * @returns Instance of TranslationString
 */
export const buildTranslater: BuildTranslater<TranslationString> =
  createBuilderFunction(TranslationString);

/**
 * Securize HTML content
 *
 * @param html HTML to secure
 * @returns Securized HTML
 */
export function secure(html: string): string {
  return html.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
