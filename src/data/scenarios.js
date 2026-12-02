export const AGENT_DEFINITIONS = [
  {
    id: 'triage',
    step: '01',
    name: 'Agente Triagem & Escopo',
    shortName: 'Triagem & Escopo',
    role: 'Scope Architect',
    badge: 'TRIAGE',
    accent: 'indigo',
    description:
      'Analisa a solicitação, extrai objetivos de negócio, público-alvo, requisitos funcionais, riscos e critérios de sucesso.',
    capabilities: ['Extração de Escopo', 'Mapeamento de KPIs', 'Matriz de Restrições'],
  },
  {
    id: 'executor',
    step: '02',
    name: 'Agente Executor Especialista',
    shortName: 'Executor Especialista',
    role: 'Domain Strategist',
    badge: 'EXEC',
    accent: 'emerald',
    description:
      'Constrói a proposta comercial, auditoria técnica ou plano operacional completo com arquitetura, cronograma e ROI estimado.',
    capabilities: ['Arquitetura da Solução', 'Cronograma Executivo', 'Modelagem de ROI'],
  },
  {
    id: 'qa',
    step: '03',
    name: 'Agente QA & Auditor',
    shortName: 'QA & Auditor',
    role: 'Quality & Risk Gate',
    badge: 'QA',
    accent: 'indigo',
    description:
      'Audita consistência estratégica, valida lacunas de risco e LGPD, aplica refinamentos críticos e emite aprovação final.',
    capabilities: ['Auditoria de Consistência', 'Score de Qualidade', 'Aprovação Executiva'],
  },
]

export const PRESET_SCENARIOS = [
  {
    id: 'clinica-estetica',
    title: 'Proposta Comercial — Clínica de Estética & Saúde',
    shortTag: 'Comercial & Vendas',
    sector: 'Saúde & Estética Premium',
    estimatedImpact: '+34% conversão em agendamentos',
    filenameSlug: 'proposta-comercial-clinica-estetica-saude',
    prompt:
      'Elaborar uma proposta comercial executiva para uma rede de clínicas de estética avançada e saúde integrativa (3 unidades, ticket médio R$ 1.850) que sofre com 42% de perda de leads no WhatsApp fora do horário comercial e taxa de no-show de 24%. Objetivo: implantar atendimento automatizado com IA, qualificação de pacientes, confirmação inteligente e reativação de base em 45 dias.',
    triageOutput: {
      summary:
        'Demanda classificada como Proposta Comercial B2B de Automação de Receita para o segmento Health & Beauty (multi-unidade). Dor primária ligada a vazamento de funil em WhatsApp e ociosidade de agenda.',
      objectives: [
        'Reduzir a perda de leads fora do horário comercial de 42% para menos de 8% em 30 dias.',
        'Diminuir a taxa de no-show de 24% para abaixo de 9% via confirmação ativa e pré-agendamento com sinal.',
        'Ativar receita recorrente com régua inteligente de retorno para procedimentos a cada 60–90 dias.',
      ],
      audience:
        'Diretoria clínica, sócios-proprietários e coordenação comercial/recepção das 3 unidades.',
      requirements: [
        'Integração WhatsApp Business API oficial + CRM/agenda clínica.',
        'Fluxo de triagem humanizada com coleta de interesse, unidade preferida e disponibilidade.',
        'Adequação rigorosa à LGPD e normas éticas de comunicação em saúde (CFM/ANVISA).',
        'Implantação completa em janela máxima de 45 dias sem paralisar a recepção atual.',
      ],
      kpis: [
        'Tempo médio de primeira resposta (SLA < 45s 24/7)',
        'Taxa de conversão Lead → Avaliação Agendada',
        'Taxa de Comparecimento (Show-up Rate)',
        'Payback do investimento (< 60 dias)',
      ],
    },
    executorOutput: {
      summary:
        'Estruturada proposta executiva em 3 pilares (Captação 24/7, Blindagem de Agenda e Reativação de Carteira), com plano de entrega em 4 sprints (45 dias), modelagem financeira conservadora e matriz de investimento.',
      highlights: [
        'Receita recuperável estimada: R$ 48.100/mês considerando apenas 26 novos atendimentos convertidos/mês nas 3 unidades.',
        'Arquitetura em 4 camadas: WhatsApp API → Orquestrador IA → Agenda/CRM → Painel Gerencial.',
        'Cronograma de 45 dias com Go-Live assistido na unidade piloto na Semana 4 e rollout nas 3 unidades até a Semana 6.',
      ],
      investmentSummary:
        'Setup único de R$ 14.500 + sustentação/evolução de R$ 3.400/mês (Payback projetado em 37 dias).',
    },
    qaOutput: {
      score: 97,
      verdict: 'APROVADO COM REFINAMENTOS',
      checks: [
        { label: 'Alinhamento com dor financeira (42% perda + 24% no-show)', status: 'pass' },
        { label: 'Conformidade LGPD & ética clínica (sem promessa de resultado estético)', status: 'pass' },
        { label: 'Viabilidade do prazo de 45 dias para 3 unidades', status: 'pass' },
        { label: 'Inclusão de cláusula de fallback humano imediato (hand-off)', status: 'enhanced' },
      ],
      improvementsApplied: [
        'Adicionada salvaguarda de compliance clínico: o agente não realiza diagnósticos nem garante resultados médicos, direcionando dúvidas técnicas à avaliação presencial.',
        'Incluída cláusula de hand-off humano em 1 clique para casos de urgência pós-procedimento ou objeções de alto valor.',
        'Reforçado comparativo financeiro conservador vs. realista para facilitar aprovação da diretoria.',
      ],
    },
    finalMarkdown: `# Proposta Comercial Executiva — Aceleração Comercial & IA para Clínica de Estética & Saúde

> **Status QA SquadFlow:** Aprovado para envio executivo · **Score de Qualidade:** 97/100 · **Prazo de Implantação:** 45 dias · **Escopo:** 3 Unidades

---

## 1. Sumário Executivo & Diagnóstico

Redes de estética avançada e saúde integrativa com ticket médio de **R$ 1.850** enfrentam dois vazamentos silenciosos de margem:

1. **Perda de 42% dos leads fora do horário comercial** no WhatsApp, gerando alto desperdício de verba de tráfego pago (CAC inflado).
2. **Taxa de no-show de 24%**, que gera ociosidade direta de salas, profissionais especialistas e equipamentos de alto custo.

Esta proposta apresenta a implantação de um **Ecossistema Inteligente de Atendimento, Qualificação e Blindagem de Agenda**, operando **24/7 nas 3 unidades**, com integração direta ao fluxo de recepção e conformidade integral com a **LGPD**.

---

## 2. Arquitetura da Solução (3 Pilares Operacionais)

### Pilar 1 — Concierge Digital 24/7 (WhatsApp Oficial)
- Resposta imediata em **< 45 segundos** com tom consultivo alinhado à marca premium da clínica.
- Qualificação estruturada: procedimento de interesse, unidade desejada, histórico prévio e janela de agenda.
- **Hand-off Humano Inteligente:** transferência imediata com resumo completo para a recepção em casos VIP, negociação personalizada ou dúvidas clínicas pós-procedimento.

### Pilar 2 — Blindagem de Agenda & Redução de No-Show
- Confirmação automatizada inteligente em **D-2 (48h)** e **D-0 (4h antes)** com reagendamento em 1 toque.
- Lista de espera dinâmica: ao detectar cancelamento, o sistema aciona automaticamente pacientes compatíveis na fila prioritária.
- Fluxo opcional de pré-confirmação via Pix para procedimentos de alta procura.

### Pilar 3 — Motor de Reativação & LTV
- Segmentação automática de pacientes inativos há 60, 90 e 180 dias por categoria de protocolo (harmonização, laser, dermatologia, protocolos corporais).
- Campanhas consultivas de retorno e manutenção com rastreamento de receita gerada por unidade.

---

## 3. Projeção de Impacto & ROI (Cenário Conservador)

| Indicador Operacional | Cenário Atual | Meta Pós-Implantação (60 dias) | Ganho Projetado |
| :--- | :---: | :---: | :---: |
| Perda de leads fora do horário | 42% | < 8% | -34 p.p. |
| Tempo médio de 1ª resposta | 3h 40min | < 45 segundos | 99% mais rápido |
| Taxa de No-Show | 24% | < 9% | -15 p.p. |
| Novos atendimentos recuperados/mês | — | +26 avaliações/protocolos | **+R$ 48.100/mês** |

- **Payback estimado:** **37 dias** após o Go-Live completo.
- **ROI projetado em 6 meses:** **8,4x** sobre o investimento total do projeto.

---

## 4. Cronograma de Implantação (45 Dias)

| Fase | Período | Entregáveis Principais |
| :--- | :--- | :--- |
| **Sprint 1 — Discovery & Compliance** | Dias 1–10 | Mapeamento de scripts das 3 unidades, base de conhecimento validada, políticas LGPD e desenho dos fluxos. |
| **Sprint 2 — Integração & Orquestração** | Dias 11–24 | Configuração WhatsApp Business API, motor de triagem IA, conexão com CRM/agenda e painel de métricas. |
| **Sprint 3 — Piloto Controlado (Unidade 1)** | Dias 25–35 | Testes assistidos em produção, calibração de objeções, treinamento da recepção e ajuste de hand-off. |
| **Sprint 4 — Rollout Multi-Unidade & Escala** | Dias 36–45 | Expansão para Unidades 2 e 3, ativação da régua de reativação de base e entrega do playbook executivo. |

---

## 5. Modelo de Investimento

| Item | Escopo | Investimento |
| :--- | :--- | :---: |
| **Setup & Engenharia (Pagamento Único)** | Arquitetura, integrações, treinamento das 3 unidades, base clínica e dashboards | **R$ 14.500** |
| **Sustentação & Otimização Contínua** | Monitoramento 24/7, ajustes de prompts, governança de API e reunião mensal de ROI | **R$ 3.400 / mês** |

---

## 6. Validação do Agente QA & Salvaguardas Clínicas

- [x] **Compliance Saúde & LGPD:** O assistente não realiza diagnóstico médico, não prescreve condutas e não promete resultados estéticos; todo conteúdo é auditável com consentimento registrado.
- [x] **Continuidade Operacional:** Implantação em paralelo sem derrubar o atendimento atual da recepção.
- [x] **Próximo Passo Recomendado:** Reunião de kick-off técnico de 45 minutos para homologação da agenda atual e seleção da unidade piloto.
`,
  },
  {
    id: 'auditoria-ecommerce',
    title: 'Auditoria de Atendimento — E-commerce com Atrasos',
    shortTag: 'CX & Operações',
    sector: 'Varejo Digital & Logística',
    estimatedImpact: '-61% tickets "Cadê meu pedido?"',
    filenameSlug: 'auditoria-atendimento-ecommerce-atrasos',
    prompt:
      'Conduzir uma auditoria operacional completa de atendimento ao cliente para um e-commerce nacional de moda e acessórios (18.000 pedidos/mês) enfrentando pico de atrasos logísticos: CSAT caiu de 86% para 61%, fila de 1.900 tickets acumulados (72% são "onde está meu pedido?"), aumento de 3,1x em reclamações no Reclame Aqui e risco de chargeback. Entregar diagnóstico de causa-raiz, plano emergencial 72h e reestruturação em 30 dias.',
    triageOutput: {
      summary:
        'Crise operacional severa de Pós-Venda e Experiência do Cliente (CX) em e-commerce de médio-grande porte (18k pedidos/mês). Colapso gerado por combinação de ruptura logística + ausência de comunicação proativa + atendimento reativo sem autoatendimento de rastreio.',
      objectives: [
        'Zerar o backlog crítico de 1.900 tickets em até 72 horas priorizando pedidos com risco de chargeback e Reclame Aqui.',
        'Defletir 65% dos contatos repetitivos de status logístico ("WISMO — Where Is My Order") via notificação proativa.',
        'Recuperar o CSAT de 61% para ≥ 84% e conter a escalada no Reclame Aqui em 30 dias.',
      ],
      audience:
        'COO, Head de CX/Atendimento, Gerência de Logística e Diretoria de E-commerce.',
      requirements: [
        'Triagem imediata por severidade (P0: chargeback/Reclame Aqui/atraso > 10 dias; P1: atraso 3–9 dias; P2: dúvidas gerais).',
        'Integração de eventos de rastreio das transportadoras com disparo proativo em WhatsApp/e-mail.',
        'Protocolo unificado de compensação (cupom, frete grátis ou reenvio expresso) com alçada pré-aprovada para agentes.',
      ],
      kpis: [
        'Backlog ativo (< 150 tickets em D+3)',
        'Taxa de Deflexão WISMO (meta ≥ 65%)',
        'CSAT pós-atendimento (meta ≥ 84%)',
        'Índice de Chargeback sobre GMV (< 0,4%)',
      ],
    },
    executorOutput: {
      summary:
        'Elaborada auditoria forense de atendimento com matriz de causa-raiz (Logística × Comunicação × Processos), Sala de Guerra de 72 horas para contenção imediata, matriz de autonomia de compensação e roadmap estrutural de 30 dias.',
      highlights: [
        '72% do backlog (~1.368 tickets) pode ser tratado em lote via atualização proativa cruzada com status real da transportadora.',
        'Criação de 3 filas especializadas: Blindagem Reclame Aqui/Procon, Resolução em Lote WISMO e Trocas/Reembolsos.',
        'Redução estimada de 61% no volume recorrente de tickets após ativação de gatilhos proativos de atraso antes do cliente reclamar.',
      ],
      investmentSummary:
        'Plano de contenção sem CAPEX imediato usando stack atual + automação de webhooks de rastreio em 10 dias.',
    },
    qaOutput: {
      score: 98,
      verdict: 'APROVADO PARA EXECUÇÃO IMEDIATA',
      checks: [
        { label: 'Separação clara entre contenção emergencial (72h) e correção estrutural (30d)', status: 'pass' },
        { label: 'Mitigação objetiva de chargeback e dano reputacional (Reclame Aqui)', status: 'pass' },
        { label: 'Matriz de alçada financeira para evitar gargalo de aprovação gerencial', status: 'enhanced' },
        { label: 'Consistência matemática sobre base de 18.000 pedidos/mês e 1.900 tickets', status: 'pass' },
      ],
      improvementsApplied: [
        'Incluída regra de "Silêncio Zero": nunca disparar mensagem genérica sem nova previsão de entrega ou ação concreta (reembolso/reenvio).',
        'Adicionada tabela de alçada de compensação direta para analistas N1 resolverem até R$ 250 sem escalar para supervisão.',
        'Incluído indicador diário de Taxa de Reincidência (FCR — First Contact Resolution) para evitar falsa sensação de limpeza da fila.',
      ],
    },
    finalMarkdown: `# Auditoria Operacional de Atendimento & Plano de Contenção — E-commerce Nacional

> **Status QA SquadFlow:** Aprovado para Sala de Guerra · **Score de Qualidade:** 98/100 · **Volume Base:** 18.000 pedidos/mês · **Backlog Crítico:** 1.900 tickets

---

## 1. Diagnóstico Executivo de Causa-Raiz

O colapso atual (**CSAT de 86% → 61%**, **3,1x mais reclamações no Reclame Aqui** e fila de **1.900 tickets**) não é um problema exclusivo de falta de atendentes — trata-se de uma **falha sistêmica de visibilidade e comunicação proativa**.

| Dimensão Auditada | Sintoma Observado | Causa-Raiz Identificada | Severidade |
| :--- | :--- | :--- | :---: |
| **Volume de Contatos** | 72% dos tickets são *"Onde está meu pedido?"* (1.368 chamados) | Ausência de gatilhos automáticos quando o pedido estoura o SLA da transportadora | **CRÍTICA** |
| **Priorização de Fila** | Clientes com atraso > 10 dias aguardam na mesma fila que dúvidas simples | Fila FIFO única sem classificação por risco de chargeback ou Reclame Aqui | **CRÍTICA** |
| **Autonomia do Time N1** | Múltiplas interações sem solução definitiva | Analistas dependem de aprovação manual da logística para reenvio ou estorno | **ALTA** |
| **Reputação & Financeiro** | Aumento de 3,1x no Reclame Aqui e risco de chargeback | Falta de oferta clara de resolução (novo prazo real, vale ou estorno ágil) | **CRÍTICA** |

---

## 2. Plano Emergencial — Sala de Guerra (Primeiras 72 Horas)

### Hora 0 a 12 — Triagem Automatizada & Segmentação do Backlog
1. **Exportar e cruzar** os 1.900 tickets com o ERP/Gateway de Frete em 3 clusters:
   - **P0 — Risco Imediato (~220 tickets):** Reclame Aqui, ameaça de Procon/chargeback ou atraso > 10 dias úteis.
   - **P1 — Atraso Ativo WISMO (~1.150 tickets):** Pedidos em trânsito com atraso entre 2 e 9 dias.
   - **P2 — Operacional Padrão (~530 tickets):** Trocas, tamanhos, dúvidas pré-venda e notas fiscais.
2. **Congelar respostas genéricas:** proibir mensagens do tipo *"estamos verificando com a transportadora"* sem data de retorno ou opção objetiva ao cliente.

### Hora 12 a 48 — Mutirão de Resolução em Lote
- **Disparo Proativo Segmentado (P1):** envio automatizado via WhatsApp/e-mail com status atualizado, link de rastreio limpo, novo prazo realista e botão de escolha: *Aguardar com cupom de 15%* ou *Solicitar estorno imediato*.
- **Força-Tarefa P0:** alocar os 4 analistas mais experientes exclusivamente para Reclame Aqui e P0 com meta de resposta < 4 horas e resolução no primeiro contato.

### Hora 48 a 72 — Normalização de SLA & Auditoria de Reincidência
- Zerar P0, reduzir backlog total abaixo de **150 tickets** e instaurar daily de 15 minutos entre CX + Logística às 09h.

---

## 3. Matriz de Alçada de Compensação (Fim do Gargalo Gerencial)

| Faixa de Atraso | Ação Pré-Aprovada para Analista N1 (Sem Escalar) | Limite de Alçada |
| :--- | :--- | :---: |
| **2 a 4 dias úteis** | Atualização transparente + cupom de 10% ou frete grátis na próxima compra | Automático |
| **5 a 9 dias úteis** | Cupom de 15% + abertura de protocolo prioritário na transportadora | Até R$ 250 |
| **> 10 dias ou Extravio** | Escolha imediata do cliente: reenvio via frete expresso ou estorno integral via Pix em 24h | Até R$ 450 |

---

## 4. Reestruturação Estrutural (Roadmap de 30 Dias)

| Semana | Frente de Trabalho | Entregável Concreto |
| :--- | :--- | :--- |
| **Semana 1** | Comunicação Proativa | Webhooks de rastreio disparando alerta automático ao cliente 24h *antes* de estourar o prazo. |
| **Semana 2** | Portal de Autoatendimento | Página *"Rastreie & Resolva"* autenticada por CPF + pedido com status em linguagem humana. |
| **Semana 3** | Governança de Transportadoras | Ranking semanal de SLA por praça + regra de bloqueio automático de rotas críticas no checkout. |
| **Semana 4** | Automação Assistida por IA | Copiloto de triagem classificando intenção/sentimento e sugerindo resposta com dados do ERP. |

---

## 5. Metas de Recuperação & Parecer QA

| KPI | Atual | Meta D+7 | Meta D+30 |
| :--- | :---: | :---: | :---: |
| Backlog de Tickets | 1.900 | < 150 | < 40 |
| Volume de Tickets WISMO | 72% | 45% | **≤ 28%** |
| CSAT | 61% | 74% | **≥ 85%** |
| First Contact Resolution (FCR) | 41% | 68% | **≥ 82%** |

### Checklist de Aprovação QA & Auditor
- [x] **Prevenção de Chargeback:** Estorno ágil via Pix para atrasos > 10 dias elimina disputas de cartão (economia direta de taxas e preservação da adquirente).
- [x] **Regra de Silêncio Zero:** Toda comunicação entrega dado real ou escolha imediata.
- [x] **Governança Integrada:** Integração de dados entre Logística e CX elimina o desalinhamento de prazos no checkout.
`,
  },
  {
    id: 'automacao-financeiro-pix',
    title: 'Plano de Automação — Operação Financeira & Pix',
    shortTag: 'FinOps & Automação',
    sector: 'Serviços Financeiros & B2B',
    estimatedImpact: '-88% tempo de conciliação manual',
    filenameSlug: 'plano-automacao-operacao-financeira-pix',
    prompt:
      'Desenhar um plano completo de automação para a operação financeira de uma empresa B2B de serviços recorrentes que processa 4.200 cobranças mensais via Pix e boleto. Hoje 3 analistas gastam 5h/dia em conciliação manual em planilhas, há 6,8% de erro de baixa, atraso de 48h na liberação de acessos e inadimplência de 11,4%. Definir arquitetura orientada a eventos, webhooks Pix, régua de cobrança, segurança e plano de implantação em 6 semanas.',
    triageOutput: {
      summary:
        'Projeto de transformação FinOps e Automação de Contas a Receber para operação B2B recorrente (4.200 cobranças/mês). Alto custo operacional oculto (315 horas humanas/mês em tarefas repetitivas), risco de receita por erro de baixa (6,8%) e atrito no cliente por liberação lenta (48h).',
      objectives: [
        'Automatizar ≥ 95% da conciliação de Pix e boletos em tempo real (baixa < 60 segundos após liquidação).',
        'Reduzir a taxa de erro de baixa de 6,8% para < 0,2% utilizando chaves de idempotência e txid único.',
        'Diminuir a inadimplência de 11,4% para ≤ 6,5% via régua inteligente multicanal com link Pix Copia e Cola.',
      ],
      audience:
        'CFO, Head Financeiro, Tech Lead / Engenharia de Integrações e Controladoria.',
      requirements: [
        'Emissão de cobranças Pix dinâmicas (QR Code + Copia e Cola) vinculadas a txid único por fatura.',
        'Consumo seguro de webhooks bancários/PSP com validação mTLS/assinatura HMAC e fila de reprocessamento (DLQ).',
        'Conciliação automática no ERP + liberação imediata de acesso no sistema do cliente.',
        'Trilha completa de auditoria imutável para fechamento contábil e compliance.',
      ],
      kpis: [
        'Taxa de Conciliação Automática (STP — Straight-Through Processing ≥ 95%)',
        'Tempo médio entre Pagamento → Baixa & Liberação (< 1 min)',
        'Horas economizadas do time financeiro (meta: ≥ 270h/mês)',
        'Taxa de Inadimplência D+15 (meta: ≤ 6,5%)',
      ],
    },
    executorOutput: {
      summary:
        'Projetada arquitetura Event-Driven FinOps com emissão dinâmica via Pix API (txid), ingestão idempotente de webhooks com validação criptográfica, motor de conciliação automática com tratamento de exceções (pagamentos parciais/duplicados) e régua de cobrança inteligente em 6 semanas.',
      highlights: [
        'Economia direta de ~277 horas/mês do time financeiro (liberação de 2,5 FTEs para análise estratégica e FP&A).',
        'Arquitetura resiliente: PSP/Banco → Webhook Gateway (mTLS + HMAC) → Fila Idempotente → Motor de Conciliação → ERP + Provisionamento.',
        'Job noturno de reconciliação D+1 (fallback) garante 100% de consistência mesmo em quedas temporárias de webhook.',
      ],
      investmentSummary:
        'Implantação em 6 semanas com ROI estimado em 45 dias pela redução de inadimplência e eliminação de retrabalho manual.',
    },
    qaOutput: {
      score: 99,
      verdict: 'APROVADO — PADRÃO ENTERPRISE',
      checks: [
        { label: 'Idempotência via txid/endToEndId para evitar baixa duplicada', status: 'pass' },
        { label: 'Fallback de reconciliação D+1 caso webhook do banco falhe', status: 'pass' },
        { label: 'Tratamento explícito de exceções (pagamento a menor, fora do prazo, estorno MED)', status: 'enhanced' },
        { label: 'Segregação de ambientes, criptografia e logs imutáveis de auditoria', status: 'pass' },
      ],
      improvementsApplied: [
        'Adicionada camada dedicada de Tratamento de Exceções Financeiras (fila humana apenas para divergências de centavos, pagamento parcial ou devolução/MED).',
        'Incluída validação cruzada de valor líquido + data de vencimento + CNPJ/CPF pagador antes da baixa automática no ERP.',
        'Definido plano de cutover em Shadow Mode na Semana 4 (rodar conciliação automática em paralelo com planilhas por 5 dias úteis antes da virada oficial).',
      ],
    },
    finalMarkdown: `# Plano de Automação FinOps — Operação Financeira, Conciliação & Pix

> **Status QA SquadFlow:** Aprovado Padrão Enterprise · **Score de Qualidade:** 99/100 · **Escopo:** 4.200 cobranças/mês · **Prazo:** 6 Semanas

---

## 1. Diagnóstico do Cenário Atual & Custo Oculto

A operação atual de cobrança recorrente B2B (**4.200 títulos/mês**) apresenta gargalos estruturais que impactam caixa, margem e satisfação do cliente:

- **315 horas/mês desperdiçadas** (3 analistas × 5h/dia) em exportação de extratos, cruzamento manual em planilhas e baixa no ERP.
- **6,8% de taxa de erro de baixa** (~285 faturas/mês com cobrança indevida ou desbloqueio incorreto).
- **48 horas de atraso médio** para liberar o acesso após pagamento, gerando tickets desnecessários no suporte.
- **11,4% de inadimplência**, agravada pela ausência de lembretes proativos com Pix pronto para pagamento.

---

## 2. Arquitetura Orientada a Eventos (Event-Driven FinOps)

\`\`\`text
[ERP / Faturamento]
        │  1. Gera fatura + txid único
        ▼
[API Pix / PSP Bancário] ──► Envia QR Code + Pix Copia e Cola (WhatsApp / E-mail)
        │
        │  2. Webhook Liquidação (mTLS + Assinatura HMAC)
        ▼
[Webhook Gateway + Fila Idempotente (Redis/SQS)]
        │  3. Deduplicação por endToEndId + txid
        ▼
[Motor de Conciliação & Validação de Regras]
   ├── Match 100% ──► Baixa Automática no ERP + Liberação de Acesso (< 60s)
   └── Divergência ──► Fila de Exceções (Pagamento parcial, valor divergente, MED)
        │
        ▼
[Job Reconciliador D+1 (Fallback)] ──► Varre extrato bancário às 06h para garantir 0% de perda
\`\`\`

---

## 3. Regras de Ouro de Segurança, Idempotência & Auditoria

| Controle Crítico | Implementação Técnica | Risco Mitigado |
| :--- | :--- | :--- |
| **Idempotência Estrita** | Chave composta \`(txid + endToEndId)\` com trava transacional no banco | Impede baixa duplicada em reenvios de webhook |
| **Autenticidade de Webhook** | mTLS obrigatório + validação de assinatura HMAC-SHA256 + allowlist de IP | Bloqueia falsificação de confirmação de pagamento |
| **Reconciliação Fallback D+1** | Job diário comparando extrato OFX/API vs. baixas registradas no ERP | Elimina perda de eventos por instabilidade bancária |
| **Trilha Imutável (Audit Log)** | Log append-only com timestamp UTC, payload sanitizado e ID do título | Conformidade contábil e auditoria externa |

---

## 4. Régua Inteligente de Cobrança & Redução de Inadimplência

| Marco Temporal | Canal Prioritário | Ação Automatizada |
| :--- | :--- | :--- |
| **D-3 (Pré-vencimento)** | E-mail + WhatsApp | Lembrete cordial com PDF da NF-e + código **Pix Copia e Cola** em 1 toque |
| **D0 (Dia do Vencimento)** | WhatsApp | Aviso matinal (09h) com link direto para pagamento instantâneo |
| **D+2 (Atraso Inicial)** | WhatsApp + E-mail | Cobrança automatizada atualizada com juros/multa calculados dinamicamente |
| **D+7 (Risco Moderado)** | WhatsApp + Tarefa CRM | Notificação de aviso prévio de restrição + opção de renegociação assistida |
| **D+15 (Inadimplência Crítica)** | Automação + Analista | Suspensão controlada de acesso + escalonamento para recuperação ativa |

---

## 5. Roadmap de Implantação Seguro (6 Semanas)

| Semana | Fase | Marcos & Critério de Saída |
| :--- | :--- | :--- |
| **Semanas 1–2** | Fundação & API Pix | Homologação do PSP/banco, emissão de Pix dinâmico com \`txid\` e cofre de segredos. |
| **Semana 3** | Motor de Webhooks & ERP | Ingestão idempotente, baixa automática no ERP e disparo de liberação de acesso. |
| **Semana 4** | **Shadow Mode (Validação)** | Operação em paralelo por 5 dias úteis comparando 100% das baixas automáticas vs. conferência humana. |
| **Semana 5** | Go-Live & Régua Inteligente | Virada oficial da conciliação automática + ativação dos fluxos D-3 a D+15. |
| **Semana 6** | Observabilidade & Handover | Painel executivo de DSO/inadimplência, alertas de DLQ e capacitação da controladoria. |

---

## 6. Projeção de Ganhos & Validação QA

| Métrica FinOps | Atual | Pós-Automação (60 dias) | Impacto |
| :--- | :---: | :---: | :---: |
| Conciliação Automática (STP) | 0% | **≥ 96%** | **-88% tempo manual** |
| Erro de Baixa | 6,8% | **< 0,2%** | -97% retrabalho |
| Tempo de Liberação de Acesso | 48 horas | **< 60 segundos** | Experiência instantânea |
| Inadimplência (D+15) | 11,4% | **≤ 6,5%** | **+4,9 p.p. em fluxo de caixa** |

### Checklist de Aprovação QA & Auditor
- [x] **Zero Risco na Virada:** Shadow Mode obrigatório na Semana 4 antes de desligar planilhas.
- [x] **Exceções Isoladas:** Pagamentos parciais, divergências de centavos e solicitações de devolução (MED) são roteados automaticamente para revisão assistida.
- [x] **Escalabilidade Comprovada:** Arquitetura preparada para crescer de 4.200 para 50.000+ cobranças/mês sem aumentar headcount.
`,
  },
]
