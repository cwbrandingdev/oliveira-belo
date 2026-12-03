import "server-only";

import { connection } from "next/server";

import type { HealthResponseDto } from "@/dtos/health.dto";
import { ok } from "@/server/http/api-response";
import { controller } from "@/server/http/controller";

export const getHealth = controller(async () => {
  // Garante que a resposta seja gerada a cada requisição, e não no build.
  await connection();

  return ok<HealthResponseDto>({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});
