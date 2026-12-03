import { z } from "zod";

/** ID de documento do Firestore (não pode conter "/"). */
export const idParamDto = z.object({
  id: z
    .string()
    .min(1)
    .max(128)
    .regex(/^[^/]+$/),
});

/** Paginação por cursor: /api/recurso?limit=20&cursor=<id> */
export const paginationQueryDto = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().min(1).optional(),
});

export type IdParamDto = z.infer<typeof idParamDto>;
export type PaginationQueryDto = z.infer<typeof paginationQueryDto>;
