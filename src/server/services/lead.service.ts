import "server-only";

import type { CreateLeadDto } from "@/dtos/lead.dto";
import { leadRepository } from "@/server/repositories/lead.repository";

export const leadService = {
  async create({ website, ...lead }: CreateLeadDto) {
    // Robô detectado: responde como sucesso, mas não grava nada.
    if (website) return;

    await leadRepository.create(lead);
  },
};
