# BioLab 2.0 — Expedição Molecular

Trilha interativa de Introdução à Biologia Molecular e Bioinformática: 9 módulos, 32 aulas e 32 laboratórios (minigames), com glossário/tooltips, progresso, XP e revisão.

## Como rodar
Requer Node.js 20+.

```bash
npm ci            # instala dependências exatas (ou npm install)
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera a pasta dist/ (site estático)
npm run preview   # serve o dist/ localmente
npx playwright install chromium && npm test   # testes E2E Playwright
```

## Rodar com Docker
Não precisa ter Node instalado, só o Docker.

```bash
# produção (build + Nginx) -> http://localhost:8080
docker compose up --build

# desenvolvimento com hot reload -> http://localhost:5173
docker compose --profile dev up dev

# sem compose
docker build -t biolab .
docker run --rm -p 8080:80 biolab
```

## Estrutura
```
index.html            marcação base da plataforma
src/main.js           lógica, conteúdo das aulas e laboratórios (ainda em um único arquivo)
src/styles/tailwind.css   entrada do Tailwind v4 (fontes do tema)
src/styles/app.css        tema e componentes próprios (claro/escuro, minigames, tooltips)
tests/smoke.spec.js   testes Playwright (32 aulas, 32 labs, minigame, HUD/sidebar, portão DNA, tema e reset)
Dockerfile, nginx.conf, docker-compose.yml   execução em contêiner
legacy/               versão original em arquivo único (v2.9), para referência
```

## Publicação
O `npm run build` gera um site estático. O workflow em `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main` (ative Pages com fonte "GitHub Actions").

## Próximos passos sugeridos
1. Dividir `src/main.js` em módulos: `content/` (aulas e quizzes em JSON), `engine/` (minigame, glossário, estado) e `ui/` (renderização).
2. Migrar para TypeScript aos poucos (`// @ts-check` + JSDoc, depois `.ts`).
3. Contas e sincronização de progresso (opcional): Supabase (login + tabela `progress` com o estado em JSON + Row Level Security), mantendo o localStorage como cache offline.
4. Painel do professor (leitura agregada do progresso) e validação de notas no servidor.
