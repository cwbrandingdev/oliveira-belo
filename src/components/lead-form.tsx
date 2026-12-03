"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { contact } from "@/config/site";
import { createLeadDto } from "@/dtos/lead.dto";
import type { ApiFailure } from "@/types/api";

const fields = [
  { name: "brand", label: "Qual é a sua marca?", type: "text" },
  { name: "activity", label: "Qual o seu ramo de atividade?", type: "text" },
  { name: "name", label: "Nome", type: "text", autoComplete: "name" },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
  {
    name: "phone",
    label: "Telefone com DDD",
    type: "tel",
    autoComplete: "tel",
  },
] as const;

type Errors = Partial<Record<string, string[]>>;
type Status = "idle" | "sending" | "sent" | "failed";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const payload = {
      ...Object.fromEntries(data),
      consent: data.get("consent") === "on",
    };
    const parsed = createLeadDto.safeParse(payload);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        (next[String(issue.path[0])] ??= []).push(issue.message);
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (response.status === 400) {
        const body = (await response.json()) as ApiFailure;
        const details = body.error.details as { fieldErrors?: Errors };
        setErrors(details?.fieldErrors ?? {});
        setStatus("idle");
        return;
      }

      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 py-10">
        <span className="flex size-14 items-center justify-center rounded-full bg-gold text-white">
          <Check />
        </span>
        <h2 className="font-display text-4xl">Pedido recebido</h2>
        <p className="text-muted-foreground">
          Obrigado. Um especialista entrará em contato com você.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {fields.map((field) => {
        const error = errors[field.name]?.[0];

        return (
          <div key={field.name}>
            <Label
              htmlFor={field.name}
              className="text-xs tracking-[0.18em] uppercase"
            >
              {field.label}
            </Label>
            <Input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={
                "autoComplete" in field ? field.autoComplete : "off"
              }
              maxLength={160}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${field.name}-erro` : undefined}
              className="mt-1 h-12 rounded-none border-0 border-b border-foreground/25 bg-transparent px-0 text-base focus-visible:border-gold focus-visible:ring-0 md:text-base"
            />
            {error && (
              <p
                id={`${field.name}-erro`}
                className="mt-2 text-sm text-destructive"
              >
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 size-4 accent-gold"
          />
          Autorizo a Oliveira Belo a usar estes dados para entrar em contato
          sobre o meu pedido.
        </label>
        {errors.consent && (
          <p className="mt-2 text-sm text-destructive">{errors.consent[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gold w-full cursor-pointer disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? "Enviando..." : "Enviar para busca gratuita"}
        <ArrowRight className="size-4" />
      </button>

      {status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          Não foi possível enviar agora.{" "}
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            Fale com a gente pelo WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
