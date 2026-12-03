import "server-only";

import type { NextRequest } from "next/server";

import { getAdminAuth } from "@/lib/firebase/admin";
import { ApiError } from "@/server/http/api-error";

const INVALID_TOKEN_CODES = [
  "auth/argument-error",
  "auth/id-token-expired",
  "auth/id-token-revoked",
  "auth/user-disabled",
  "auth/user-not-found",
];

/** Exige o cabeçalho "Authorization: Bearer <ID token do Firebase>". */
export async function requireUser(request: NextRequest) {
  const [scheme, token] =
    request.headers.get("authorization")?.split(" ") ?? [];

  if (scheme !== "Bearer" || !token) throw ApiError.unauthorized();

  const auth = getAdminAuth();

  try {
    // O segundo argumento recusa tokens revogados e usuários desativados.
    return await auth.verifyIdToken(token, true);
  } catch (error) {
    const code = (error as { code?: string }).code;

    if (code && INVALID_TOKEN_CODES.includes(code)) {
      throw ApiError.unauthorized("Token inválido ou expirado.");
    }

    throw error;
  }
}
