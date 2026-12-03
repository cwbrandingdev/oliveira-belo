import "server-only";

import { createLeadDto } from "@/dtos/lead.dto";
import { created } from "@/server/http/api-response";
import { controller } from "@/server/http/controller";
import { parseBody } from "@/server/http/validate";
import { leadService } from "@/server/services/lead.service";

/** Rota pública: qualquer visitante pode pedir a busca gratuita. */
export const createLead = controller(async (request) => {
  const dto = await parseBody(request, createLeadDto);
  await leadService.create(dto);

  return created({ received: true });
});
