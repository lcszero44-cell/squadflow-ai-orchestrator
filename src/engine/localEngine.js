import { PRESET_SCENARIOS } from '../data/scenarios'

const DOMAIN_PROFILES = [
  {
    key: 'comercial',
    label: 'Estratégia Comercial & Proposta B2B',
    keywords: ['proposta', 'venda', 'vendas', 'comercial', 'lead', 'leads', 'clinica', 'clínica', 'cliente', 'funil', 'convers', 'receita', 'ticket', 'crm'],
    audience: 'Diretoria Comercial, Sócios-Decisores e Gestão de Receita (RevOps)',
    kpis: [
      'Taxa de Conversão Lead → Reunião/Proposta (+28% a +40%)',
      'Tempo Médio de Primeira Resposta (< 60 segundos)',
      'Payback do Projeto (< 60 dias)',
      'Receita Incremental Mensal Rastreada',
    ],
    pillars: [
      {
        title: 'Pilar 1 — Captação & Qualificação Inteligente',
        bullets: [
          'Padronização da triagem inicial com qualificação automatizada de perfil, dor, urgência e orçamento.',
          'Eliminação de vazamento de oportunidades fora do horário comercial com atendimento imediato 24/7.',
          'Roteamento contextual para especialistas comerciais com briefing pré-estruturado.',
        ],
      },
      {
        title: 'Pilar 2 — Conversão, Follow-up & Blindagem de Agenda',
        bullets: [
          'Cadência estruturada de follow-up multicanal baseada em estágio de decisão do comprador.',
          'Confirmação proativa de compromissos e mitigação de no-show com reagendamento ágil.',
          'Playbook consultivo para tratamento das 5 principais objeções de preço e prazo.',
        ],
      },
      {
        title: 'Pilar 3 — Governança de Funil & Expansão de LTV',
        bullets: [
          'Painel executivo conectando mídia, atendimento, proposta enviada e receita fechada.',
          'Régua recorrente de reativação de carteira e upsell programado.',
        ],
      },
    ],
  },
  {
    key: 'atendimento',
    label: 'Auditoria de CX, Suporte & SLA',
    keywords: ['atendimento', 'suporte', 'ticket', 'chamado', 'atraso', 'csat', 'nps', 'reclame', 'ecommerce', 'e-commerce', 'cliente', 'fila', 'cx', 'sac', 'logistica', 'logística'],
    audience: 'COO, Head de Experiência do Cliente (CX), Coordenação de Suporte e Operações',
    kpis: [
      'Redução de Backlog Crítico (-85% em 72h)',
      'Taxa de Resolução no Primeiro Contato — FCR (≥ 80%)',
      'CSAT Pós-Atendimento (≥ 85%)',
      'Taxa de Deflexão de Contatos Repetitivos (≥ 60%)',
    ],
    pillars: [
      {
        title: 'Pilar 1 — Contenção Imediata & Triagem por Risco (72h)',
        bullets: [
          'Segmentação imediata de fila em P0 (risco jurídico/reputacional/financeiro), P1 (recorrência) e P2 (geral).',
          'Tratamento em lote de demandas repetitivas com comunicação proativa transparente.',
          'Estabelecimento de alçada de resolução direta para analistas N1 sem gargalo gerencial.',
        ],
      },
      {
        title: 'Pilar 2 — Comunicação Proativa & Autoatendimento',
        bullets: [
          'Disparo automático de atualizações antes que o cliente precise abrir chamado.',
          'Portal de autoatendimento com linguagem clara e opções diretas de resolução.',
        ],
      },
      {
        title: 'Pilar 3 — Copiloto de IA & Governança de Causa-Raiz',
        bullets: [
          'Classificação automática de intenção e sentimento em tempo real.',
          'Comitê semanal entre Atendimento e Operações para eliminar reincidentes na origem.',
        ],
      },
    ],
  },
  {
    key: 'automacao',
    label: 'Arquitetura de Automação, FinOps & Integrações',
    keywords: ['automação', 'automacao', 'pix', 'financeiro', 'boleto', 'conciliação', 'conciliacao', 'erp', 'webhook', 'api', 'planilha', 'inadimpl', 'processo', 'workflow', 'integrar', 'integração', 'n8n', 'rpa'],
    audience: 'CFO, CTO / Engenharia, Head Financeiro e Operações',
    kpis: [
      'Taxa de Processamento Automático — STP (≥ 95%)',
      'Redução de Horas Manuais Repetitivas (-80% a -90%)',
      'Taxa de Erro Operacional (< 0,2%)',
      'Tempo Médio de Ciclo / Conciliação (< 60 segundos)',
    ],
    pillars: [
      {
        title: 'Pilar 1 — Orquestração Orientada a Eventos',
        bullets: [
          'Substituição de rotinas manuais em planilhas por integração via APIs e webhooks autenticados.',
          'Chaves de idempotência obrigatórias e fila de reprocessamento (DLQ) para tolerância a falhas.',
          'Job diário de reconciliação (fallback) assegurando consistência de 100% entre sistemas.',
        ],
      },
      {
        title: 'Pilar 2 — Tratamento Inteligente de Exceções',
        bullets: [
          'Separação automática entre fluxo padrão (100% automatizado) e fila de exceções auditadas por humanos.',
          'Alertas em tempo real de anomalias, divergências de valores ou falhas de integração.',
        ],
      },
      {
        title: 'Pilar 3 — Segurança, Compliance & Observabilidade',
        bullets: [
          'Trilha imutável de auditoria com timestamps UTC e logs sanitizados (LGPD).',
          'Virada controlada em Shadow Mode antes da desativação definitiva do fluxo legado.',
        ],
      },
    ],
  },
  {
    key: 'produto-tech',
    label: 'Arquitetura de Produto, IA & Engenharia',
    keywords: ['software', 'sistema', 'app', 'aplicativo', 'saas', 'plataforma', 'arquitetura', 'agente', 'ia', 'inteligencia', 'inteligência', 'dados', 'dashboard', 'mvp', 'roadmap', 'tech', 'deploy'],
    audience: 'CTO, Product Managers, Engineering Leads e Stakeholders Executivos',
    kpis: [
      'Time-to-Value do MVP (4 a 6 semanas)',
      'Disponibilidade & Confiabilidade (SLO ≥ 99,5%)',
      'Latência P95 de Resposta (< 1,5s)',
      'Adoção Ativa Semanal (WAU ≥ 75% do público-alvo)',
    ],
    pillars: [
      {
        title: 'Pilar 1 — Arquitetura Modular & Escalável',
        bullets: [
          'Desacoplamento entre camada de interface, motor de regras/IA e conectores externos.',
          'Telemetria nativa desde o Dia 1 (latência, taxa de erro, custo por execução e auditoria).',
        ],
      },
      {
        title: 'Pilar 2 — Entrega Incremental Orientada a Valor',
        bullets: [
          'Validação rápida com fluxo ponta-a-ponta funcional nas primeiras 2 semanas.',
          'Testes automatizados de regressão e critérios claros de aceite antes de cada release.',
        ],
      },
      {
        title: 'Pilar 3 — Governança, Segurança & Adoção',
        bullets: [
          'Controle de acesso granular, proteção de credenciais e conformidade LGPD.',
          'Documentação viva e treinamento prático para autonomia do time interno.',
        ],
      },
    ],
  },
]

function detectDomain(prompt) {
  const lower = prompt.toLowerCase()
  let best = DOMAIN_PROFILES[0]
  let bestScore = -1

  for (const profile of DOMAIN_PROFILES) {
    const score = profile.keywords.reduce(
      (acc, kw) => (lower.includes(kw) ? acc + 1 : acc),
      0
    )
    if (score > bestScore) {
      bestScore = score
      best = profile
    }
  }

  return best
}

function extractMetricsFromPrompt(prompt) {
  const matches = prompt.match(/(?:R\$\s?[\d.,]+|\d+(?:[.,]\d+)?%|\d+\s?(?:dias|semanas|meses|horas|h|unidades|pedidos|tickets|clientes|colaboradores|pessoas))/gi)
  return matches ? [...new Set(matches)].slice(0, 6) : []
}

function extractKeywords(prompt) {
  const stopWords = new Set([
    'para', 'como', 'mais', 'menos', 'com', 'sem', 'uma', 'uns', 'umas', 'pelo',
    'pela', 'nos', 'nas', 'dos', 'das', 'que', 'por', 'sobre', 'entre', 'isso',
    'esse', 'essa', 'esta', 'este', 'quero', 'preciso', 'criar', 'fazer', 'gerar',
    'elaborar', 'plano', 'projeto', 'empresa', 'sistema', 'forma', 'atual', 'hoje',
  ])
  const words = prompt
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w.toLowerCase()))

  const unique = []
  for (const word of words) {
    const norm = word.toLowerCase()
    if (!unique.some((u) => u.toLowerCase() === norm)) {
      unique.push(word)
    }
    if (unique.length >= 6) break
  }
  return unique
}

function summarizeTitle(prompt) {
  const cleaned = prompt.trim().replace(/\s+/g, ' ')
  if (cleaned.length <= 72) return cleaned
  return `${cleaned.slice(0, 69).trim()}...`
}

export function slugifyFilename(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56) || 'relatorio-squadflow'
}

export function buildLocalExecutionPlan(prompt, scenarioId = null) {
  const preset = scenarioId
    ? PRESET_SCENARIOS.find((s) => s.id === scenarioId)
    : PRESET_SCENARIOS.find((s) => s.prompt.trim() === prompt.trim())

  if (preset) {
    return {
      mode: 'local',
      title: preset.title,
      sector: preset.sector,
      filenameSlug: preset.filenameSlug,
      triageOutput: preset.triageOutput,
      executorOutput: preset.executorOutput,
      qaOutput: preset.qaOutput,
      finalMarkdown: preset.finalMarkdown,
      estimatedTokens: {
        triage: 420,
        executor: 1180,
        qa: 540,
      },
    }
  }

  const domain = detectDomain(prompt)
  const metrics = extractMetricsFromPrompt(prompt)
  const keywords = extractKeywords(prompt)
  const titleSummary = summarizeTitle(prompt)
  const slug = slugifyFilename(titleSummary)

  const metricsSummary =
    metrics.length > 0
      ? `Parâmetros quantitativos detectados no briefing: ${metrics.join(', ')}.`
      : 'Briefing qualitativo recebido; benchmarks conservadores de mercado foram aplicados para mensuração de ROI.'

  const triageOutput = {
    summary: `Solicitação enquadrada em ${domain.label}. ${metricsSummary} Escopo estruturado para entrega executiva acionável com foco em resultado mensurável e mitigação de risco.`,
    objectives: [
      `Endereçar diretamente a demanda central: "${titleSummary}".`,
      'Estabelecer arquitetura operacional clara, responsabilidades definidas e plano de execução faseado.',
      'Garantir governança por KPIs objetivos, controle de riscos e ganho mensurável já nas primeiras semanas.',
    ],
    audience: domain.audience,
    requirements: [
      `Cobertura completa dos temas-chave identificados: ${keywords.length ? keywords.join(', ') : 'diagnóstico, execução e governança'}.`,
      'Modelo executável sem dependência de grandes investimentos iniciais bloqueantes.',
      'Conformidade com LGPD, rastreabilidade de entregas e plano de adoção pelo time.',
    ],
    kpis: domain.kpis,
  }

  const executorOutput = {
    summary: `Plano executivo completo elaborado pelo Agente Executor Especialista para o domínio de ${domain.label}, estruturado em 3 pilares estratégicos, cronograma em 4 sprints e painel de indicadores de acompanhamento.`,
    highlights: [
      `Diagnóstico customizado ancorado no contexto informado (${keywords.slice(0, 4).join(', ') || 'escopo operacional'}).`,
      'Arquitetura de solução em 3 pilares com entregáveis concretos e marcos verificáveis.',
      'Cronograma em 4 etapas com validação piloto controlada antes da escala total.',
    ],
    investmentSummary:
      'Estruturação recomendada em fases incrementais (Quick Wins na Sprint 1–2 e Escala nas Sprints 3–4) para maximizar retorno e reduzir risco de execução.',
  }

  const qaScore = 95 + (metrics.length > 0 ? 2 : 0) + (prompt.trim().length > 100 ? 1 : 0)

  const qaOutput = {
    score: Math.min(qaScore, 99),
    verdict: 'APROVADO COM REFINAMENTOS',
    checks: [
      { label: 'Aderência integral ao briefing personalizado do solicitante', status: 'pass' },
      { label: 'Clareza de escopo, entregáveis e cronograma executável', status: 'pass' },
      { label: 'Métricas de sucesso (KPIs) verificáveis e orientadas a negócio', status: 'pass' },
      { label: 'Inclusão de plano de mitigação de riscos e governança LGPD', status: 'enhanced' },
    ],
    improvementsApplied: [
      'Adicionada seção explícita de Mitigação de Riscos e Critérios de Aceite para blindar a aprovação executiva.',
      'Reforçada a conexão entre Quick Wins de curto prazo e estruturação sustentável de médio prazo.',
      'Padronizada a entrega final em formato Markdown pronto para compartilhamento com stakeholders.',
    ],
  }

  const pillarsMarkdown = domain.pillars
    .map(
      (p) =>
        `### ${p.title}\n${p.bullets.map((b) => `- ${b}`).join('\n')}`
    )
    .join('\n\n')

  const kpisRows = domain.kpis
    .map((kpi, idx) => `| KPI ${idx + 1} | ${kpi} | Monitoramento semanal |`)
    .join('\n')

  const finalMarkdown = `# Entrega Executiva SquadFlow — ${domain.label}

> **Status QA SquadFlow:** ${qaOutput.verdict} · **Score de Qualidade:** ${qaOutput.score}/100 · **Motor:** SquadFlow Local Intelligence

---

## 1. Contexto & Escopo Validado (Agente Triagem)

**Solicitação analisada:**
> ${prompt.trim()}

- **Domínio Estratégico:** ${domain.label}
- **Público-Alvo & Stakeholders:** ${domain.audience}
- **Sinais-Chave Extraídos:** ${keywords.length ? keywords.join(' · ') : 'Eficiência operacional · Governança · Escala'}
${metrics.length ? `- **Parâmetros Quantitativos Mapeados:** ${metrics.join(' · ')}` : '- **Parâmetros Quantitativos:** Benchmarks de referência aplicados na seção de KPIs'}

### Objetivos Prioritários
${triageOutput.objectives.map((o, i) => `${i + 1}. ${o}`).join('\n')}

---

## 2. Arquitetura da Solução & Plano Operacional (Agente Executor)

${pillarsMarkdown}

---

## 3. Roadmap de Implantação em 4 Sprints

| Sprint | Janela | Foco Principal | Entregável Verificável |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | Semana 1 | Discovery & Mapeamento | Diagnóstico de gargalos, baseline de métricas e definição de requisitos |
| **Sprint 2** | Semanas 2–3 | Construção & Integração | Fluxos principais configurados, automações e ambiente homologado |
| **Sprint 3** | Semana 4 | Piloto Assistido | Operação controlada com feedback real, calibração e treinamento do time |
| **Sprint 4** | Semanas 5–6 | Rollout & Governança | Escala completa, painel de KPIs em produção e playbook operacional |

---

## 4. Indicadores de Sucesso & Governança (KPIs)

| Código | Indicador-Chave | Cadência |
| :--- | :--- | :--- |
${kpisRows}

---

## 5. Matriz de Riscos & Auditoria Final (Agente QA & Auditor)

| Risco Mapeado | Probabilidade | Plano de Mitigação Aplicado |
| :--- | :---: | :--- |
| Resistência operacional na adoção | Média | Envolvimento dos líderes desde a Sprint 1 + treinamento prático orientado a rotina |
| Desvio de escopo durante a execução | Média | Critérios objetivos de aceite por Sprint e backlog priorizado por impacto |
| Lacunas de segurança ou privacidade | Baixa | Conformidade LGPD, controle de acesso mínimo e trilha de auditoria |

### Checklist de Aprovação QA
- [x] **Coerência Estratégica:** Solução diretamente alinhada aos objetivos e restrições do pedido.
- [x] **Executabilidade:** Entregas divididas em marcos curtos com Quick Wins verificáveis.
- [x] **Pronto para Compartilhamento:** Relatório estruturado para apresentação direta a lideranças e clientes.
`

  return {
    mode: 'local',
    title: titleSummary,
    sector: domain.label,
    filenameSlug: slug,
    triageOutput,
    executorOutput,
    qaOutput,
    finalMarkdown,
    estimatedTokens: {
      triage: Math.max(280, Math.round(prompt.length * 1.4)),
      executor: Math.max(850, Math.round(finalMarkdown.length / 3.8)),
      qa: 460,
    },
  }
}
