import { z } from 'zod';

export const LetterCreateRequestSchema = z.object({
    sender: z.string().optional(),
    receiver: z.string().optional(),
    content: z.string().min(1, 'Content is required'),
});

export type LetterCreateRequest = z.infer<typeof LetterCreateRequestSchema>;

export const LetterResponseSchema = z.object({
    id: z.number(),
    sender: z.string().nullable(),
    receiver: z.string().nullable(),
    content: z.string(),
    createdAt: z.string(),
});

export type LetterResponse = z.infer<typeof LetterResponseSchema>;