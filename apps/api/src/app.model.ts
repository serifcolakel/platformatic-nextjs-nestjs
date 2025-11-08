import { z } from 'zod';

// Time Models
export const TimeModel = z.object({
    time: z.date().transform((date) => date.toISOString()),
});
export const TimeResponseModel = z.object({
    data: TimeModel,
    status: z.number().default(200),
    message: z.string().optional(),
});
export type Time = z.infer<typeof TimeModel>;
export type TimeResponse = z.infer<typeof TimeResponseModel>;

// Hello Models
export const HelloModel = z.object({
    message: z.string(),
});
export const HelloResponseModel = z.object({
    data: HelloModel,
    status: z.number().default(200),
    message: z.string().optional(),
});
export type Hello = z.infer<typeof HelloModel>;
export type HelloResponse = z.infer<typeof HelloResponseModel>;

// Health Check Models
export const HealthCheckModel = z.object({
    status: z.enum(['ok', 'error']),
});
export const HealthCheckResponseModel = z.object({
    data: HealthCheckModel,
    status: z.number().default(200),
    message: z.string().optional(),
});
export type HealthCheck = z.infer<typeof HealthCheckModel>;
export type HealthCheckResponse = z.infer<typeof HealthCheckResponseModel>;