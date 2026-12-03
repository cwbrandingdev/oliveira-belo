# Oliveira Belo — Landing page

Base do projeto em Next.js full stack (App Router), React, TypeScript, Tailwind CSS,
Firebase Authentication e Cloud Firestore. Interface com shadcn/ui, Magic UI e Motion.

## Requisitos

- Node.js 24 (ver `.nvmrc`)
- npm

## Como rodar

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra http://localhost:3000.

## Scripts

| Comando                | O que faz                       |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento     |
| `npm run build`        | Build de produção               |
| `npm start`            | Roda o build de produção        |
| `npm run lint`         | ESLint                          |
| `npm run typecheck`    | Checagem de tipos               |
| `npm run format`       | Formata o código com Prettier   |
| `npm run format:check` | Verifica a formatação           |
| `npm run check`        | Lint, tipos e formatação juntos |

## Estrutura

```
public/
  fonts/        Fontes locais
  images/       Imagens estáticas
src/
  app/          Rotas, layouts e estilos globais
  components/
    ui/         Componentes básicos reutilizáveis (botão, input...)
    layout/     Cabeçalho, rodapé, container
    sections/   Seções da landing page
  config/       Dados e configurações do site
  dtos/         Schemas Zod de entrada e saída da API
  server/       Código que só roda no servidor
    auth/         Verificação do usuário
    controllers/  Recebem a requisição, validam e respondem
    http/         Erros, respostas e validação
    repositories/ Acesso ao Firestore
    services/     Regras de negócio
  hooks/        Hooks React
  lib/          Funções utilitárias e integrações
    firebase/   client.ts (navegador) e admin.ts (servidor)
  types/        Tipos TypeScript compartilhados
```

Importe a partir de `src/` com o alias `@/`, por exemplo `@/components/ui/...`.

## Firebase

1. Crie o projeto no [console do Firebase](https://console.firebase.google.com).
2. Ative o **Authentication** (escolha os provedores de login) e o **Firestore**.
3. Registre um app Web e gere uma chave de conta de serviço.
4. Preencha o `.env.local` com os valores (veja o `.env.example`).

| Arquivo                 | Onde usar                                 | Exporta                        |
| ----------------------- | ----------------------------------------- | ------------------------------ |
| `@/lib/firebase/client` | Client Components                         | `getClientAuth`, `getClientDb` |
| `@/lib/firebase/admin`  | Server Components, Server Actions e rotas | `getAdminAuth`, `getAdminDb`   |

As regras em `firestore.rules` bloqueiam todo acesso direto do navegador. O Admin SDK
ignora essas regras, então cada operação no servidor precisa validar quem é o usuário.
Para publicar as regras: `npx firebase-tools deploy --only firestore:rules --project <id-do-projeto>`.

Nunca envie o `.env.local` ou o JSON da conta de serviço para o Git.

## API

Fluxo de uma requisição:

```
app/api/.../route.ts -> controller -> service -> repository -> Firestore
                           |
                          DTO (validação)
```

Respostas seguem sempre um destes formatos (tipos em `@/types/api`):

```json
{ "data": {} }
{ "error": { "code": "BAD_REQUEST", "message": "...", "details": {} } }
```

`GET /api/health` é a rota de exemplo.

### Criando um recurso

Exemplo ilustrativo com um recurso `items`:

```ts
// src/dtos/item.dto.ts
import { z } from "zod";

export const createItemDto = z.object({
  name: z.string().trim().min(2).max(100),
});

export type CreateItemDto = z.infer<typeof createItemDto>;
```

```ts
// src/server/controllers/item.controller.ts
import "server-only";

import { createItemDto } from "@/dtos/item.dto";
import { requireUser } from "@/server/auth/require-user";
import { created } from "@/server/http/api-response";
import { controller } from "@/server/http/controller";
import { parseBody } from "@/server/http/validate";
import { itemService } from "@/server/services/item.service";

export const createItem = controller(async (request) => {
  const user = await requireUser(request);
  const dto = await parseBody(request, createItemDto);

  return created(await itemService.create(dto, user.uid));
});
```

```ts
// src/app/api/items/route.ts
export { createItem as POST } from "@/server/controllers/item.controller";
```

Em rotas com parâmetro, tipe o contexto e valide o `id`:

```ts
export const getItem = controller(
  async (_request, context: RouteContext<"/api/items/[id]">) => {
    const { id } = validate(idParamDto, await context.params);
    return ok(await itemService.findById(id));
  },
);
```

Rotas são públicas por padrão: chame `requireUser` em toda rota que precise de login.

## Interface

- Conteúdo do site (textos, contatos, serviços, parceiros): `src/config/site.ts`
- Seções da página: `src/components/sections/`
- Imagens: sempre em WebP, em `public/images/` (créditos em `CREDITOS-IMAGENS.md`)
- Cores e fontes da marca: `src/app/globals.css` e `src/app/layout.tsx`
- Novo componente shadcn/ui: `npx shadcn@latest add <nome>`
- Componente animado do Magic UI: `npx shadcn@latest add @magicui/<nome>`

## Páginas

| Endereço          | Conteúdo                       |
| ----------------- | ------------------------------ |
| `/`               | Página inicial                 |
| `/empresa`        | A empresa                      |
| `/servicos`       | Lista dos serviços             |
| `/servico/<slug>` | Texto completo de cada serviço |
| `/como-funciona`  | Etapas do processo             |
| `/contato`        | Faça seu registro (formulário) |

Os endereços repetem os do site anterior. Os textos dos serviços ficam em
`src/content/services.json`.

O formulário envia para `POST /api/leads`, que grava na coleção `leads` do Firestore
com o status `novo`. Precisa das credenciais do Firebase Admin no `.env.local`.
