# SquadFlow AI — Multi-Agent Operations Hub

**Acesse a demonstração ao vivo (Zero Atrito — sem login ou API Key):**
👉 **[https://lcszero44-cell.github.io/squadflow-ai-orchestrator/](https://lcszero44-cell.github.io/squadflow-ai-orchestrator/)**

---

## Visão Geral & Problema Resolvido

Equipes comerciais, operacionais e de engenharia frequentemente dependem de prompts isolados e desestruturados em ferramentas genéricas de IA, gerando entregas inconsistentes, sem auditoria de qualidade, sem métricas de negócio e com alto retrabalho humano.

O **SquadFlow AI** resolve esse gargalo apresentando uma **Central Visual Executiva de Orquestração Multi-Agente**, onde recrutadores, líderes e empresas testam **3 agentes especializados de IA trabalhando em cadeia em tempo real**, com observabilidade completa de latência (`ms`), logs técnicos, inspeção de payload intermediário e geração de entregáveis executivos em Markdown prontos para uso.

### Experiência Zero Atrito
- Funciona imediatamente ao abrir o link público, **sem exigir cadastro, backend ou API Key**.
- Conta com **3 cenários corporativos prontos (Teste em 1 Clique)**:
  1. **Proposta Comercial — Clínica de Estética & Saúde**
  2. **Auditoria de Atendimento — E-commerce com Atrasos**
  3. **Plano de Automação — Operação Financeira & Pix**
- Suporta qualquer **pedido personalizado** via **Motor Local Inteligente** com análise semântica/heurística de domínio e métricas.
- Inclui integração opcional direta no navegador com **Google Gemini 2.5 Flash** (`gemini-2.5-flash:generateContent`) via modal discreto no cabeçalho, com fallback automático para o motor local em caso de erro ou ausência de chave.

---

## Arquitetura Multi-Agente em Cadeia

```text
[Briefing / Cenário 1 Clique]
             │
             ▼
┌──────────────────────────────────────┐
│  01 · Agente Triagem & Escopo        │  Extrai objetivos, público-alvo,
│       (Scope Architect)              │  requisitos, restrições e KPIs.
└──────────────────────────────────────┘
             │ Payload estruturado (JSON)
             ▼
┌──────────────────────────────────────┐
│  02 · Agente Executor Especialista   │  Elabora proposta comercial, auditoria
│       (Domain Strategist)            │  ou plano de automação com ROI e roadmap.
└──────────────────────────────────────┘
             │ Rascunho técnico (Markdown)
             ▼
┌──────────────────────────────────────┐
│  03 · Agente QA & Auditor            │  Valida consistência, riscos e LGPD,
│       (Quality & Risk Gate)          │  aplica refinamentos e aprova a entrega.
└──────────────────────────────────────┘
             │
             ▼
[Entrega Final Consolidada (.md) · Copiar · Baixar Relatório]
```

### Observabilidade & Controle
- **Pipeline Visual Animado:** progresso em tempo real (`0% → 100%`), tempo de execução individual e total em milissegundos (`ms`) e inspeção do output estruturado de cada agente.
- **Console de Logs Técnicos:** stream de telemetria em tempo real com timestamps precisos (`HH:MM:SS.mmm`) e tags por agente (`[SYS]`, `[TRIAGE]`, `[EXEC]`, `[QA]`, `[GEMINI]`).
- **Exportação Executiva:** alternância entre *Preview Renderizado* e *Markdown Bruto*, cópia com 1 clique e download direto em `.md`.

---

## Tecnologias Utilizadas

- **React 19** + **Vite 8** (SPA rápida e otimizada para GitHub Pages)
- **Tailwind CSS v4** (`@tailwindcss/vite`) com tema **SaaS Enterprise Dark Mode** (`slate-950`, `slate-800`, `emerald-400`, `indigo-400`)
- **Lucide React** para iconografia executiva
- **Gemini REST API (`gemini-2.5-flash:generateContent`)** para execução live opcional 100% client-side
- **GitHub Actions + GitHub Pages** para CI/CD automático a cada push na branch `main`

---

## Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/lcszero44-cell/squadflow-ai-orchestrator.git
cd squadflow-ai-orchestrator

# 2. Instale as dependências
npm ci

# 3. Execute o servidor de desenvolvimento
npm run dev

# 4. Gere o build de produção
npm run build
```

---

## Estrutura do Projeto

```text
squadflow-ai-orchestrator/
├── .github/workflows/deploy.yml   # CI/CD automático para GitHub Pages
├── public/favicon.svg             # Ícone SVG da aplicação
├── src/
│   ├── components/
│   │   ├── ApiKeyModal.jsx        # Modal opcional para Gemini API Key
│   │   ├── DeliverablePanel.jsx   # Preview/Raw Markdown + Copiar e Baixar .md
│   │   ├── Header.jsx             # Cabeçalho executivo e indicador de motor
│   │   ├── LogConsole.jsx         # Console de telemetria e logs em tempo real
│   │   ├── MarkdownRenderer.jsx   # Renderizador Markdown seguro em React
│   │   ├── PipelineStage.jsx      # Fluxo animado dos 3 agentes e inspetor
│   │   └── Sidebar.jsx            # 3 Cenários 1-Clique, topologia e histórico
│   ├── data/scenarios.js          # Definição dos agentes e 3 cenários prontos
│   ├── engine/
│   │   ├── geminiEngine.js        # Orquestração encadeada na API Gemini 2.5 Flash
│   │   └── localEngine.js         # Motor local inteligente (Zero Atrito)
│   ├── App.jsx                    # Orquestrador central da aplicação
│   └── index.css                  # Estilos globais e tema Enterprise Dark
└── vite.config.js                 # Configuração Vite com base para GitHub Pages
```
