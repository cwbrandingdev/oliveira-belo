import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { ApiError } from "./api-error";

z.config(z.locales.pt());

export function validate<Schema extends z.ZodType>(
  schema: Schema,
  input: unknown,
): z.output<Schema> {
  const result = schema.safeParse(input);

  if (!result.success) {
    throw ApiError.badRequest("Dados inválidos.", z.flattenError(result.error));
  }

  return result.data;
}

export async function parseBody<Schema extends z.ZodType>(
  request: NextRequest,
  schema: Schema,
) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    throw ApiError.badRequest("O corpo da requisição não é um JSON válido.");
  }

  return validate(schema, body);
}

export function parseQuery<Schema extends z.ZodType>(
  request: NextRequest,
  schema: Schema,
) {
  return validate(schema, Object.fromEntries(request.nextUrl.searchParams));
}
