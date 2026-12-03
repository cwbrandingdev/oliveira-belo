import "server-only";

import { unstable_rethrow } from "next/navigation";
import type { NextRequest } from "next/server";

import { fail } from "./api-response";

/** Envolve um controller e converte erros em respostas JSON padronizadas. */
export function controller<Context>(
  handle: (request: NextRequest, context: Context) => Promise<Response>,
) {
  return async (request: NextRequest, context: Context) => {
    try {
      return await handle(request, context);
    } catch (error) {
      // Não intercepta os erros internos do Next (redirect, prerender etc.).
      unstable_rethrow(error);
      return fail(error);
    }
  };
}
