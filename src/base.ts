export { default as TranslationBuilder } from "@/common/builder";

export { default as IntlFacade } from "@/common/intl/facade";

export { default as getIntlFacade } from "@/common/intlFacades";

export { default as Locale } from "@/common/locale";

export {
  default as TranslationNamespaces,
  type TranslationNamespacesObject,
} from "@/common/namespaces";

export { TranslationBase } from "@/common/translationClass";

export {
  DEFAULT_FALLBACK_LOCALE,
  DEFAULT_LOCALE_FORMAT,
  DEFAULT_SEPARATOR,
  type ENVIRONMENT_IDENTIFIER,
} from "@/common/const";

export type * from "@/common/types.ts";

export { toLocalArray, toUniqueArray } from "@/common/utils";

export { Environment as EnvironmentBase } from "@/common/environment";
