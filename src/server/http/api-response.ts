import "server-only";

import type { ApiFailure, ApiSuccess } from "@/types/api";

import { ApiError } from "./api-error";

export function ok<T>(data: T, status = 200) {
  return Response.json({ data } satisfies ApiSuccess<T>, { status });
}

export function created<T>(data: T) {
  return ok(data, 201);
}

export function noContent() {
  return new Response(null, { status: 204 });
}

export function fail(error: unknown) {
  if (error instanceof ApiError) {
    const { status, code, message, details } = error;
    return Response.json(
      { error: { code, message, details } } satisfies ApiFailure,
      { status },
    );
  }

  // Erros inesperados ficam só no log do servidor, sem expor detalhes.
  console.error(error);
  return Response.json(
    {
      error: { code: "INTERNAL_ERROR", message: "Erro interno do servidor." },
    } satisfies ApiFailure,
    { status: 500 },
  );
}
