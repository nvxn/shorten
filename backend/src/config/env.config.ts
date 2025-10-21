import { z } from "zod";

const envSchema = z.object({
  PORT: z.string().optional(),
  MONGO_DB_CONNECTION: z.string().min(1, "MONGO_DB_CONNECTION is required"),
  WEB: z.string().min(1, "WEB is required"),
  RATE_LIMIT_WINDOW_MS: z.string().optional(),
  RATE_LIMIT_MAX: z.string().optional(),
});

export const env = envSchema.parse(process.env);
