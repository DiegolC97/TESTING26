/**
 * Environment configuration.
 * Only infrastructure is allowed to read process.env.
 */
export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "TEST2",
  nodeEnv: process.env.NODE_ENV ?? "development",
} as const;
