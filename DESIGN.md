# DESIGN.md — Controle de Gastos

Baseado na **Opção 3: Data-Driven** (modo escuro first, foco em visualização de dados, paleta âmbar).

---

## 1. Paleta de cores (60-30-10)

### Modo escuro (padrão / dark-first)

| Papel | Token | Hex | Uso |
|-------|-------|-----|-----|
| Fundo dominante (60%) | `--color-bg` | `#18181B` | Fundo principal da aplicação |
| Superfície secundária (30%) | `--color-surface` | `#27272A` | Cards, cabeçalhos, modais |
| Destaque / Accent (10%) | `--color-accent` | `#F6E05E` | CTAs, elementos interativos, gráficos |
| Texto primário | `--color-text-primary` | `#FAFAFA` | Títulos, rótulos principais |
| Texto secundário | `--color-text-secondary` | `#A1A1AA` | Subtítulos, metadados, legendas |
| Texto inverso (sobre accent) | `--color-text-inverse` | `#18181B` | Texto dentro de botões âmbar |

### Semântica de status (sempre com ícone + texto)

| Estado | Cor (dark) | Uso |
|--------|-----------|-----|
| Sucesso / Confirmação | `#4ADE80` | Gastos dentro do teto, operações concluídas |
| Aviso / Atenção | `#FBBF24` | Próximo ao limite do teto |
| Erro / Destrutivo | `#F87171` | Exclusão, validação inválida |
| Informação neutra | `#93C5FD` | Dicas, alertas leves |

### Modo claro (claro / light-mode)

| Papel | Token | Hex |
|-------|-------|-----|
| Fundo dominante | `--color-bg` | `#F9FAFB` |
| Superfície secundária | `--color-surface` | `#F3F4F6` |
| Destaque / Accent | `--color-accent` | `#C2410C` |
| Texto primário | `--color-text-primary` | `#18181B` |
| Texto secundário | `--color-text-secondary` | `#52525B` |

**Regra dark mode:** não é inversão direta. Elevação mostrada por tons de cinza escuro ligeiramente mais claros (quanto mais "alto" o elemento, mais claro o fundo). Nenhum preto puro `#000000` nem branco puro `#FFFFFF` em excesso.

---

## 2. Tipografia

**Família única:** `Inter` (sem serifa, múltiplos pesos)

| Elemento | Tamanho | Peso | Line-height |
|----------|---------|------|-------------|
| Título de página (h1) | 28px | 600 | 1.2 |
| Título de seção (h2) | 20px | 600 | 1.3 |
| Corpo (p) | 16px | 400 | 1.6 |
| Pequeno / caption | 12px | 400 | 1.4 |
| Rótulos / labels | 14px | 500 | 1.4 |
| Números em tabela | 14px | 400 | 1.4 (`font-variant-numeric: tabular-nums`) |
| Badges | 11px | 600 | 1.2 |

**Regra:** hierarquia por peso e cor, não só tamanho. Texto alinhado à esquerda por padrão. Nunca texto justificado. Números em dashboards/tabelas usam `tabular-nums` para alinhamento vertical.

---

## 3. Espaçamento e layout

**Sistema 8px:** todos os margens, paddings, alturas e distâncias em múltiplos de 8px (8, 16, 24, 32, 48, 64). Ajustes finos entre elementos muito próximos: 4px.

| Contexto | Espaçamento |
|----------|-------------|
| Padding interno de cards | 24px |
| Espaço entre seções | 32px |
| Gap entre elementos relacionados | 8px |
| Gap entre elementos não relacionados | 16px |
| Padding de botões | 12px 24px (y x x) |
| Largura máxima de leitura | 720px (~60-75 caracteres) |

**Layout:**
- Desktop: grid de 12 colunas
- Mobile: 4 colunas
- Alinhamento: esquerda por padrão; centro apenas para títulos curtos e empty states
- Zona do polegar: ações principais na metade inferior mobile

---

## 4. Componentes e hierarquia visual

### Botões
- **Primário (1 por tela):** fundo âmbar (`#F6E05E`), texto escuro, sólido. Rótulo com verbo de ação: "Adicionar gasto", "Definir orçamento".
- **Secundário:** borda âmbar, fundo transparente, texto âmbar.
- **Terciário:** apenas texto/link.
- Área de clique mínima: 44×44px.

### Cards
- Não aninhados. Separação por alinhamento, contraste sutil de fundo e espaçamento — evite bordas excessivas.
- Border-radius: 12px.

### Inputs e formulários
- Labels sempre visíveis (nunca placeholder como substituto).
- Coluna única.
- Botão "Hoje" ao lado do campo de data.
- Validação inline em `on blur` ou submit, nunca enquanto digita.
- Aceita formatos flexíveis (vírgula/ponto em valores).

### Estados da interface
Cada tela deve renderizar: ideal, vazio (empty state), loading, erro, sucesso.

### Toasts
- Canto inferior direito, não bloqueiam botões essenciais.
- Duração proporcional ao tamanho do texto, opção de fechar.

---

## 5. Acessibilidade (A11y)

- Navegação completa por teclado (Tab, Enter, Space, Esc).
- `:focus` visível e contrastante.
- Semântica HTML correta: `<button>`, `<a>`, `<nav>`, `<main>`, hierarquia `<h1>` a `<h6>`.
- `alt` em imagens informativas; `alt=""` em decorativas.
- `prefers-reduced-motion` respeitado.
- Cor nunca sozinha para transmitir significado (ícone + texto).
- Contraste mínimo WCAG 4.5:1 para texto normal, 3:1 para texto grande e ícones UI.

---

## 6. Mobile e responsividade

- Zona do polegar: ações principais na metade inferior.
- Safe areas: `env(safe-area-inset-*)` para notches e barras de gesto.
- Sem scroll horizontal acidental.
- Gestos são atalhos, nunca o único caminho (botão visível ou menu de 3 pontos sempre disponível).

---

## 7. Animação e microinterações

- Durações: microinterações 100–200ms, modais/telas 200–350ms.
- Easing: `ease-out` para entrada, `ease-in` para saída.
- Animar apenas `transform` e `opacity` (60fps).
- Sem saltos de layout (dimensões reservadas para imagens e skeletons).
- Não-triggered motion: apenas uma sequência orquestrada de entrada, nunca hover/card genéricos.

---

## 8. UX Writing (português)

- Sentence case consistente: "Adicionar novo gasto".
- Verbos de ação nos botões: "Guardar alterações", "Apagar gasto".
- Sem jargão técnico: "Palavra-passe incorreta" não "Autenticação falhada".
- Números em algarismos: "3 gastos".
- Mensagens de erro sem culpa, com solução clara.
- Confirmações diretas: "Descartar alterações? [Manter] [Descartar]".

---

## 9. Estrutura de pastas (src/)

```
src/
├── app/
├── components/
│   ├── ui/          # shadcn/ui Base UI
│   └── shared/
├── features/
│   └── expenses/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       └── index.ts
├── hooks/
├── lib/
├── styles/
└── types/
```
