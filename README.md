# Finanças — Controle de Gastos

**Site publicado:** https://financas-supra.web.app

Aplicação web para controle de gastos pessoais: **teto mensal**, registro de despesas com datas, visualização por dia/categoria e histórico mensal. Interface em **português (pt-BR)**, modo escuro como padrão (Data-Driven) e foco em acessibilidade.

## Features

- **Teto de gastos mensal** configurável por mês (definição/alteração a qualquer momento).
- **Registro de despesas** com descrição, valor, data e categoria.
- **Botão "Hoje"** no campo de data para preencher rapidamente a data atual.
- **Resumo do mês**: total gasto, orçamento definido, percentual utilizado, restante e diferença para o teto.
- **Gráfico de gastos por dia** (barras SVG, série única) com tooltip nativo e eixo limpo.
- **Detalhamento por categoria** com barras horizontais e valores (formato BRL, tabular).
- **Listagem de despesas** com edição e exclusão.
- **Exclusão reversível (Undo)**: toast de "Desfazer" por 8 segundos após remover um gasto.
- **Navegação por mês**: setas para mês anterior/seguinte.
- **Persistência local** em `localStorage` (despesas e tetos por mês).
- **Estados de interface**: vazio (empty state com CTA), ideal, sucesso (toast), erro de validação.
- **Validação inline** de descrição/valor, sem culpar o utilizador.
- **Atalhos/áreas de toque**: alvo mínimo 44×44px, foco visível.
- **Acessibilidade**: HTML semântico, `aria-live` nos toasts, ícones com `aria-hidden`, `prefers-reduced-motion` respeitado.
- **Tema escuro** com paleta âmbar, tokens de cor em CSS/Tailwind v4.

## Stack

- **React 19** + **TypeScript strict**
- **Vite 8**
- **Tailwind CSS v4** (configuração por CSS com `@theme` e `@custom-variant dark`)
- **Base UI (`@base-ui/react`)** para Dialog/Select acessíveis (estilo shadcn/ui)
- **lucide-react** para ícones
- **framer-motion** disponível para microinterações
- **ESLint 10** (flat config) + `typescript-eslint`
- **clsx** + **tailwind-merge** para composição de classes

## Design System

Ver [`DESIGN.md`](./DESIGN.md). Resumo:

- **Paleta (60-30-10)**: fundo `#18181B` (60%), superfícies `#27272A` (30%), destaque âmbar `#F6E05E` (10%).
- **Status**: sucesso `#4ADE80`, aviso `#FBBF24`, erro `#F87171`, info `#93C5FD` — sempre acompanhados de ícone + texto.
- **Gráfico**: cor validada `#D97706` (`--color-chart`) contra a superfície escura usando o validador de paleta do dataviz (contraste ≥ 3:1, luminosidade na banda correta).
- **Tipografia**: Inter, única família; escala 12–28px; números tabulares em listas/valores; line-height 1.6 no corpo.
- **Espaçamento**: sistema de 8px.
- **Dark mode**: elevação por tons de cinza, sem preto/branco puros, cores desaturadas.

## Estrutura do projeto

```
src/
├── app/                      # App: providers + composição da tela
├── components/
│   ├── ui/                   # Button, Input, Card, Dialog, Select, Toast, Skeleton...
│   └── shared/               # AppHeader, EmptyState
├── features/
│   └── expenses/
│       ├── components/       # AddExpenseDialog, EditExpenseDialog, BudgetDialog,
│       │                     # SummaryCards, DailyChart, CategoryBreakdown, ExpenseList...
│       └── hooks/            # ExpensesProvider (+useExpenses), BudgetsProvider (+useBudget)
├── lib/                      # formatação de moeda/datas e utilitários
├── styles/                   # globals.css (tokens Tailwind v4)
└── types/                    # tipos e categorias
```

## Como rodar localmente

```bash
npm install
npm run dev       # http://localhost:5173
```

### Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o Vite em desenvolvimento |
| `npm run build` | Typecheck + build de produção (gera `dist/`) |
| `npm run typecheck` | `tsc --noEmit` (src e vite.config.ts) |
| `npm run lint` | ESLint flat config |

## Deploy no Firebase Hosting

O projeto Firebase `joaopedro-dev` possui sites existentes que **não devem ser alterados**. Este projeto publica em um **site dedicado novo** (`financas-supra`):

```bash
npm run build
firebase deploy --only hosting:financas-supra --project joaopedro-dev
```

O `firebase.json` aponta `site` para `financas-supra`, portanto o deploy não toca nos demais sites do projeto (`joaopedro-dev` e `player-musica-39d0a`).

## Acessibilidade e qualidade

- Navegação por teclado em todos os controls; `:focus-visible` com contorno âmbar.
- `aria-label` em botões de ícone e gráfico (`role="img"`).
- Toasts com `role="status"` / `aria-live="polite"`.
- `prefers-reduced-motion` desliga animações/transições.
- Validação de valores em centavos (evita erros de ponto flutuante).
- Typecheck e lint passam no CI local (`npm run typecheck && npm run lint && npm run build`).
