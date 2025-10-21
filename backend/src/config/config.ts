import { env } from "./env.config";

export const config = {
  port: Number(env.PORT ?? 3001),
  mongoUri: env.MONGO_DB_CONNECTION,
  webUrl: env.WEB,
  rateLimitWindowMs: Number(env.RATE_LIMIT_WINDOW_MS ?? 60_000),
  rateLimitMax: Number(env.RATE_LIMIT_MAX ?? 100),
};
