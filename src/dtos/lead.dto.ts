import { z } from "zod";

const requiredText = (label: string) =>
  z
    .string()
    .trim()
    .min(2, `Informe ${label}.`)
    .max(120, "Use no máximo 120 caracteres.");

/** Pedido de busca prévia gratuita ("Faça seu registro"). */
export const createLeadDto = z.object({
  brand: requiredText("a sua marca"),
  activity: requiredText("o ramo de atividade"),
  name: requiredText("o seu nome"),
  email: z.string().trim().max(160).pipe(z.email("Informe um e-mail válido.")),
  phone: z
    .string()
    .trim()
    .max(30, "Telefone muito longo.")
    .refine(
      (value) => /^\d{10,13}$/.test(value.replace(/\D/g, "")),
      "Informe o telefone com DDD.",
    ),
  consent: z.literal(true, "É preciso autorizar o contato."),
  /** Campo-armadilha: pessoas não veem; robôs costumam preencher. */
  website: z.string().max(200).optional(),
});

export type CreateLeadDto = z.infer<typeof createLeadDto>;
