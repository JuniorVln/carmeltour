# Painel de roteiros (Sanity) — como ativar

O site já está preparado para gerenciar os roteiros por um painel visual (Sanity).
Enquanto os passos abaixo não forem feitos, **o site continua funcionando normalmente**,
exibindo os roteiros do arquivo de fallback (`src/data/packages.ts`). Nada quebra.

O que falta são passos que exigem login numa conta Sanity — precisam ser feitos
por uma pessoa (não dá para automatizar).

## 1. Criar o projeto Sanity

```bash
cd "Carmel Tour/site"
npx sanity login          # abre o navegador — entre com Google/GitHub/e-mail
npx sanity init --env      # criar novo projeto; dataset: "production"; NÃO sobrescrever arquivos
```

O `init` grava o `projectId` no `.env.local`. Confirme que ficou assim:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
NEXT_PUBLIC_SANITY_DATASET=production
```

> Se preferir, crie o projeto pelo site sanity.io/manage e copie o Project ID
> manualmente para o `.env.local`.

## 2. Migrar os 7 roteiros atuais para o painel

Com o projeto criado e logado:

```bash
npx sanity exec scripts/migrate-packages.ts --with-user-token
```

Isso envia os roteiros de hoje (incluindo o upload das imagens de capa) para o
Sanity, de forma idempotente (pode rodar de novo sem duplicar).

## 3. Ver o painel

```bash
npm run dev
```

Abra **http://localhost:3000/studio** — é o painel da Carmel (logo + cores da marca).
Em produção fica em **https://www.carmeltour.com/studio**.

## 4. Configurar na Vercel (produção)

No projeto da Vercel → Settings → Environment Variables, adicionar:

| Variável | Valor |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | o Project ID do passo 1 |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_REVALIDATE_SECRET` | uma senha qualquer (para o webhook, passo 5) |

Depois, um novo deploy. A partir daí o site passa a ler os roteiros do Sanity.

## 5. (Opcional) Atualização instantânea via webhook

Por padrão, edições aparecem no site em até ~60s (revalidação automática).
Para ficar **instantâneo**, criar um webhook no Sanity:

- sanity.io/manage → projeto → API → Webhooks → Create Webhook
- URL: `https://www.carmeltour.com/api/revalidate`
- Trigger: Create, Update, Delete — filtro `_type == "pacote"`
- HTTP header: `x-sanity-secret` = o mesmo valor de `SANITY_REVALIDATE_SECRET`

## Como funciona por dentro

- **Schema** dos roteiros: `src/sanity/schemaTypes/pacote.ts`
- **Studio** (painel) embutido em `/studio`: `src/app/studio/`
- **Busca dos dados** (Sanity → site) com fallback seguro: `src/data/packages.ts` (`getAllPackages`)
- **Consulta GROQ**: `src/sanity/lib/queries.ts`
- **Revalidação**: fetch com `revalidate: 60` + webhook em `src/app/api/revalidate/route.ts`
