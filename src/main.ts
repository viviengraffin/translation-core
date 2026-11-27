/**
 * @module
 * This entrypoint detect the environment
 */

import isBrowserEnvironment from "@/environments/frontend/isBrowserEnvironment";
import type { Environment as EnvironmentBase } from "@/common/environment";

export const Environment: typeof EnvironmentBase = isBrowserEnvironment(
  globalThis,
)
  ? (await import("@/environments/frontend/environment")).Environment
  : (await import("@/environments/backend/environment")).Environment;

export * from "@/base";
