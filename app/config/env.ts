import { z } from 'zod';

/**
 * [10-08-2025 23:35:18]
 * Validates and exports typed environment variables from import.meta.env (Vite).
 * Throws during app start in development/test/build if validation fails.
 */
const EnvSchema = z.object({
  VITE_API_BASE_URL: z.string().url().optional(),
  VITE_SENTRY_DSN: z.string().url().optional(),
  VITE_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
});

export type AppEnv = z.infer<typeof EnvSchema>;

let cached: AppEnv | null = null;

/**
 * [10-08-2025 23:35:18]
 * Parses and caches validated environment configuration.
 * @returns {AppEnv} Typed environment configuration
 */
export function getAppEnv(): AppEnv {
  if (cached) return cached;
  const parsed = EnvSchema.safeParse(import.meta.env);
  if (!parsed.success) {
    const message = parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ');
    throw new Error(`Invalid environment configuration: ${message}`);
  }
  cached = parsed.data;
  return cached;
}
