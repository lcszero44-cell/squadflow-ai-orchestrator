import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Activity,
  CheckCircle2,
  Clock,
  Cpu,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Square,
} from 'lucide-react'
import { Header } from './components/Header'
import { ApiKeyModal } from './components/ApiKeyModal'
import { Sidebar } from './components/Sidebar'
import { PipelineStage } from './components/PipelineStage'
import { LogConsole } from './components/LogConsole'
import { DeliverablePanel } from './components/DeliverablePanel'
import { PRESET_SCENARIOS } from './data/scenarios'
import { buildLocalExecutionPlan } from './engine/localEngine'
import {
  runGeminiExecutor,
  runGeminiQA,
  runGeminiTriage,
} from './engine/geminiEngine'

const SESSION_KEY_STORAGE = 'squadflow_gemini_api_key'

function createInitialAgentsState() {
  return {
    triage: { status: 'idle', progress: 0, durationMs: 0, tokens: 0, output: null },
    executor: { status: 'idle', progress: 0, durationMs: 0, tokens: 0, output: null },
    qa: { status: 'idle', progress: 0, durationMs: 0, tokens: 0, output: null },
  }
}

function formatTimeMs() {
  const now = new Date()
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const ss = String(now.getSeconds()).padStart(2, '0')
  const ms = String(now.getMilliseconds()).padStart(3, '0')
  return `${hh}:${mm}:${ss}.${ms}`
}

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true }
    )
  })
}

export default function App() {
  const [apiKey, setApiKey] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY_STORAGE) || ''
    } catch {
      return ''
    }
  })
  const [isApiModalOpen, setIsApiModalOpen] = useState(false)

  const [prompt, setPrompt] = useState(PRESET_SCENARIOS[0].prompt)
  const [activeScenarioId, setActiveScenarioId] = useState(PRESET_SCENARIOS[0].id)
  const [isRunning, setIsRunning] = useState(false)
  const [agentsState, setAgentsState] = useState(createInitialAgentsState)
  const [selectedAgentId, setSelectedAgentId] = useState('triage')
  const [logs, setLogs] = useState([])
  const [deliverable, setDeliverable] = useState(null)
  const [history, setHistory] = useState([])
  const [activeRunId, setActiveRunId] = useState(null)

  const abortRef = useRef(null)
  const logSeqRef = useRef(1)

  const appendLog = useCallback((tag, message, meta = '') => {
    const entry = {
      id: `log-${logSeqRef.current++}`,
      timestamp: formatTimeMs(),
      tag,
      message,
      meta,
    }
    setLogs((prev) => [...prev, entry])
  }, [])

  const updateAgent = useCallback((agentId, patch) => {
    setAgentsState((prev) => ({
      ...prev,
      [agentId]: {
        ...prev[agentId],
        ...patch,
      },
    }))
  }, [])

  const handleSaveApiKey = (newKey) => {
    setApiKey(newKey)
    try {
      sessionStorage.setItem(SESSION_KEY_STORAGE, newKey)
    } catch {
      // ignore storage errors
    }
    appendLog(
      'GEMINI',
      'Gemini API Key configurada na sessão. Próximas execuções usarão gemini-2.5-flash em cadeia.',
      'LIVE MODE'
    )
  }

  const handleClearApiKey = () => {
    setApiKey('')
    try {
      sessionStorage.removeItem(SESSION_KEY_STORAGE)
    } catch {
      // ignore storage errors
    }
    appendLog(
      'SYS',
      'API Key removida. Motor Local Inteligente restaurado como padrão automático.',
      'LOCAL MODE'
    )
  }

  const animateLocalStage = useCallback(
    async ({ agentId, tag, steps, totalMs, output, tokens, signal }) => {
      const startedAt = performance.now()
      setSelectedAgentId(agentId)
      updateAgent(agentId, { status: 'running', progress: 8, durationMs: 0 })

      const stepInterval = Math.round(totalMs / steps.length)

      for (let idx = 0; idx < steps.length; idx += 1) {
        const step = steps[idx]
        appendLog(tag, step.message, step.meta || '')
        const progress = Math.min(94, Math.round(((idx + 1) / steps.length) * 92))
        await sleep(stepInterval, signal)
        updateAgent(agentId, {
          progress,
          durationMs: Math.round(performance.now() - startedAt),
        })
      }

      const finalDuration = Math.max(120, Math.round(performance.now() - startedAt))
      updateAgent(agentId, {
        status: 'done',
        progress: 100,
        durationMs: finalDuration,
        tokens,
        output,
      })

      return finalDuration
    },
    [appendLog, updateAgent]
  )

  const runLiveStageWithPulse = useCallback(
    async ({ agentId, tag, startMsg, fn }) => {
      const startedAt = performance.now()
      setSelectedAgentId(agentId)
      updateAgent(agentId, { status: 'running', progress: 12, durationMs: 0 })
      appendLog(tag, startMsg, 'HTTP POST')

      let progressVal = 12
      const pulseTimer = setInterval(() => {
        progressVal = Math.min(92, progressVal + 6)
        updateAgent(agentId, {
          progress: progressVal,
          durationMs: Math.round(performance.now() - startedAt),
        })
      }, 260)

      try {
        const result = await fn()
        clearInterval(pulseTimer)
        updateAgent(agentId, {
          status: 'done',
          progress: 100,
          durationMs: result.durationMs,
          tokens: result.tokens,
        })
        return result
      } catch (err) {
        clearInterval(pulseTimer)
        throw err
      }
    },
    [appendLog, updateAgent]
  )

  const executeSquad = useCallback(
    async (inputPrompt, scenarioId = null) => {
      const cleanPrompt = (inputPrompt || '').trim()
      if (!cleanPrompt || isRunning) return

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      const { signal } = controller

      setIsRunning(true)
      setDeliverable(null)
      setAgentsState(createInitialAgentsState())
      setLogs([])

      const runId = `run-${Date.now()}`
      const pipelineStart = performance.now()
      const useGemini = Boolean(apiKey.trim())

      appendLog(
        'SYS',
        `Inicializando SquadFlow Orchestrator (${cleanPrompt.length} chars de contexto).`,
        useGemini ? 'GEMINI-2.5' : 'LOCAL-AI'
      )

      try {
        let finalAgentsSnapshot = createInitialAgentsState()
        let finalMarkdown = ''
        let qaScore = 97
        let title = cleanPrompt.slice(0, 68)
        let filenameSlug = 'relatorio-squadflow'
        let engineMode = useGemini ? 'gemini' : 'local'

        if (useGemini) {
          try {
            appendLog(
              'GEMINI',
              'Conectando ao endpoint generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
              'TLS 1.3'
            )

            // Stage 1 — Triage
            const triageRes = await runLiveStageWithPulse({
              agentId: 'triage',
              tag: 'TRIAGE',
              startMsg: 'Agente Triagem & Escopo analisando objetivos, público-alvo e requisitos via Gemini...',
              fn: () => runGeminiTriage({ apiKey, prompt: cleanPrompt, signal }),
              signal,
            })
            updateAgent('triage', { output: triageRes.triageOutput })
            finalAgentsSnapshot.triage = {
              status: 'done',
              progress: 100,
              durationMs: triageRes.durationMs,
              tokens: triageRes.tokens,
              output: triageRes.triageOutput,
            }
            appendLog(
              'TRIAGE',
              `Escopo estruturado com sucesso (${triageRes.triageOutput.objectives.length} objetivos, ${triageRes.triageOutput.kpis.length} KPIs).`,
              `${triageRes.durationMs} ms`
            )

            // Stage 2 — Executor
            const execRes = await runLiveStageWithPulse({
              agentId: 'executor',
              tag: 'EXEC',
              startMsg: 'Agente Executor Especialista redigindo proposta/plano técnico completo...',
              fn: () =>
                runGeminiExecutor({
                  apiKey,
                  prompt: cleanPrompt,
                  triageJson: JSON.stringify(triageRes.triageOutput, null, 2),
                  signal,
                }),
              signal,
            })
            updateAgent('executor', { output: execRes.executorOutput })
            finalAgentsSnapshot.executor = {
              status: 'done',
              progress: 100,
              durationMs: execRes.durationMs,
              tokens: execRes.tokens,
              output: execRes.executorOutput,
            }
            appendLog(
              'EXEC',
              `Entrega especialista gerada (${execRes.draftMarkdown.length} caracteres em Markdown).`,
              `${execRes.durationMs} ms`
            )

            // Stage 3 — QA & Auditor
            const qaRes = await runLiveStageWithPulse({
              agentId: 'qa',
              tag: 'QA',
              startMsg: 'Agente QA & Auditor validando consistência, riscos, LGPD e refinamentos...',
              fn: () =>
                runGeminiQA({
                  apiKey,
                  prompt: cleanPrompt,
                  draftMarkdown: execRes.draftMarkdown,
                  signal,
                }),
              signal,
            })
            updateAgent('qa', { output: qaRes.qaOutput })
            finalAgentsSnapshot.qa = {
              status: 'done',
              progress: 100,
              durationMs: qaRes.durationMs,
              tokens: qaRes.tokens,
              output: qaRes.qaOutput,
            }
            appendLog(
              'QA',
              `Auditoria concluída: ${qaRes.qaOutput.verdict} (Score ${qaRes.qaOutput.score}/100).`,
              `${qaRes.durationMs} ms`
            )

            finalMarkdown = qaRes.finalMarkdown
            qaScore = qaRes.qaOutput.score
            filenameSlug = qaRes.filenameSlug
            const presetMatch = PRESET_SCENARIOS.find((s) => s.id === scenarioId)
            title = presetMatch ? presetMatch.title : `${cleanPrompt.slice(0, 64)}...`
          } catch (geminiErr) {
            if (geminiErr?.name === 'AbortError') throw geminiErr
            appendLog(
              'WARN',
              `Falha na chamada Gemini (${geminiErr.message}). Ativando fallback automático para Motor Local Inteligente.`,
              'FALLBACK'
            )
            engineMode = 'local'
            setAgentsState(createInitialAgentsState())
          }
        }

        if (engineMode === 'local') {
          const plan = buildLocalExecutionPlan(cleanPrompt, scenarioId)
          title = plan.title
          filenameSlug = plan.filenameSlug
          finalMarkdown = plan.finalMarkdown
          qaScore = plan.qaOutput.score

          // Stage 1 — Triage
          const triageMs = await animateLocalStage({
            agentId: 'triage',
            tag: 'TRIAGE',
            totalMs: 760,
            output: plan.triageOutput,
            tokens: plan.estimatedTokens.triage,
            signal,
            steps: [
              { message: 'Tokenizando briefing e classificando domínio estratégico...', meta: 'PARSE' },
              { message: `Domínio detectado: ${plan.sector}. Extraindo objetivos e stakeholders...`, meta: 'SCOPE' },
              { message: `Mapeados ${plan.triageOutput.objectives.length} objetivos e ${plan.triageOutput.kpis.length} KPIs críticos.`, meta: 'READY' },
            ],
          })
          finalAgentsSnapshot.triage = {
            status: 'done',
            progress: 100,
            durationMs: triageMs,
            tokens: plan.estimatedTokens.triage,
            output: plan.triageOutput,
          }
          appendLog('TRIAGE', 'Payload de escopo transferido para o Agente Executor.', `${triageMs} ms`)

          // Stage 2 — Executor
          const execMs = await animateLocalStage({
            agentId: 'executor',
            tag: 'EXEC',
            totalMs: 1120,
            output: plan.executorOutput,
            tokens: plan.estimatedTokens.executor,
            signal,
            steps: [
              { message: 'Carregando playbook setorial e estruturando pilares da solução...', meta: 'ARCH' },
              { message: 'Modelando cronograma em sprints, tabelas executivas e projeção de ROI...', meta: 'BUILD' },
              { message: 'Consolidando documento Markdown estruturado para revisão de qualidade...', meta: 'DRAFT' },
            ],
          })
          finalAgentsSnapshot.executor = {
            status: 'done',
            progress: 100,
            durationMs: execMs,
            tokens: plan.estimatedTokens.executor,
            output: plan.executorOutput,
          }
          appendLog('EXEC', 'Rascunho executivo encaminhado para o Gate de QA & Auditoria.', `${execMs} ms`)

          // Stage 3 — QA & Auditor
          const qaMs = await animateLocalStage({
            agentId: 'qa',
            tag: 'QA',
            totalMs: 840,
            output: plan.qaOutput,
            tokens: plan.estimatedTokens.qa,
            signal,
            steps: [
              { message: 'Executando auditoria de consistência estratégica, SLA e conformidade LGPD...', meta: 'AUDIT' },
              { message: `Aplicando ${plan.qaOutput.improvementsApplied.length} melhorias de governança e mitigação de risco...`, meta: 'PATCH' },
              { message: `Veredito emitido: ${plan.qaOutput.verdict} (Score ${plan.qaOutput.score}/100).`, meta: 'APPROVED' },
            ],
          })
          finalAgentsSnapshot.qa = {
            status: 'done',
            progress: 100,
            durationMs: qaMs,
            tokens: plan.estimatedTokens.qa,
            output: plan.qaOutput,
          }
          appendLog('QA', 'Entrega final aprovada e liberada para exportação (.md).', `${qaMs} ms`)
        }

        const totalDurationMs = Math.max(1, Math.round(performance.now() - pipelineStart))
        appendLog(
          'SYS',
          `Pipeline multi-agente finalizado com 100% de sucesso. Relatório pronto.`,
          `TOTAL ${totalDurationMs} ms`
        )

        const newDeliverable = {
          id: runId,
          title,
          filenameSlug,
          markdown: finalMarkdown,
          qaScore,
          totalDurationMs,
          engineMode,
        }

        setDeliverable(newDeliverable)
        setActiveRunId(runId)
        setHistory((prev) => [
          {
            id: runId,
            title,
            prompt: cleanPrompt,
            scenarioId,
            qaScore,
            totalDurationMs,
            engineMode,
            agentsState: finalAgentsSnapshot,
            deliverable: newDeliverable,
          },
          ...prev.slice(0, 7),
        ])
      } catch (err) {
        if (err?.name === 'AbortError') {
          appendLog('WARN', 'Execução interrompida manualmente pelo operador.', 'ABORTED')
        } else {
          appendLog('WARN', `Erro inesperado no orquestrador: ${err.message}`, 'ERROR')
        }
      } finally {
        setIsRunning(false)
      }
    },
    [animateLocalStage, apiKey, appendLog, isRunning, runLiveStageWithPulse, updateAgent]
  )

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const handleSelectScenario = (scenario) => {
    setActiveScenarioId(scenario.id)
    setPrompt(scenario.prompt)
    executeSquad(scenario.prompt, scenario.id)
  }

  const handleSubmitPrompt = (e) => {
    e.preventDefault()
    if (!prompt.trim()) return
    const matchingScenario = PRESET_SCENARIOS.find(
      (s) => s.prompt.trim() === prompt.trim()
    )
    setActiveScenarioId(matchingScenario ? matchingScenario.id : null)
    executeSquad(prompt, matchingScenario ? matchingScenario.id : null)
  }

  const handleAbort = () => {
    abortRef.current?.abort()
  }

  const handleReset = () => {
    abortRef.current?.abort()
    setIsRunning(false)
    setAgentsState(createInitialAgentsState())
    setDeliverable(null)
    setLogs([])
    setActiveRunId(null)
  }

  const handleSelectHistoryRun = (run) => {
    setPrompt(run.prompt)
    setActiveScenarioId(run.scenarioId)
    setAgentsState(run.agentsState)
    setDeliverable(run.deliverable)
    setActiveRunId(run.id)
    setSelectedAgentId('qa')
    appendLog('SYS', `Execução restaurada do histórico: "${run.title}".`, `${run.totalDurationMs} ms`)
  }

  const completedAgents = Object.values(agentsState).filter((a) => a.status === 'done').length
  const totalElapsedMs =
    deliverable?.totalDurationMs ||
    agentsState.triage.durationMs + agentsState.executor.durationMs + agentsState.qa.durationMs

  return (
    <div className="min-h-screen bg-slate-950 bg-enterprise-grid text-slate-100 flex flex-col">
      <Header
        hasApiKey={Boolean(apiKey.trim())}
        isRunning={isRunning}
        onOpenApiModal={() => setIsApiModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-5 sm:px-6 lg:py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[330px_1fr]">
          {/* Left Sidebar: 1-Click Presets & Architecture */}
          <Sidebar
            activeScenarioId={activeScenarioId}
            isRunning={isRunning}
            onSelectScenario={handleSelectScenario}
            history={history}
            activeRunId={activeRunId}
            onSelectHistoryRun={handleSelectHistoryRun}
          />

          {/* Main Operations Workspace */}
          <div className="min-w-0 space-y-5">
            {/* Executive Telemetry Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Agentes Concluídos</span>
                  <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-slate-100">
                  {completedAgents}
                  <span className="text-slate-500">/3</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Tempo Total</span>
                  <Clock className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-400">
                  {totalElapsedMs > 0 ? `${totalElapsedMs} ms` : '0 ms'}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Score QA &amp; Auditor</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-slate-100">
                  {deliverable ? `${deliverable.qaScore}/100` : '—'}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Motor Ativo</span>
                  <Activity className="h-3.5 w-3.5 text-indigo-400" />
                </div>
                <div className="mt-1 truncate font-mono text-sm font-semibold text-indigo-300 pt-0.5">
                  {apiKey.trim() ? 'Gemini 2.5 Flash' : 'Local Engine v2'}
                </div>
              </div>
            </div>

            {/* Command / Briefing Input Panel */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 shadow-xl shadow-black/20">
              <form onSubmit={handleSubmitPrompt} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-emerald-400" />
                    <label
                      htmlFor="squad-prompt"
                      className="text-sm font-semibold text-slate-100"
                    >
                      Briefing da Operação (Pedido Personalizado ou Cenário)
                    </label>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">
                    {prompt.trim().length} caracteres
                  </span>
                </div>

                <textarea
                  id="squad-prompt"
                  rows={3}
                  value={prompt}
                  disabled={isRunning}
                  onChange={(e) => {
                    setPrompt(e.target.value)
                    setActiveScenarioId(null)
                  }}
                  placeholder="Descreva o desafio da empresa, objetivo comercial, gargalo operacional ou processo que deseja automatizar..."
                  className="w-full resize-y rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    Executa os 3 agentes em sequência sem login ou servidor.{' '}
                    <span className="text-emerald-400">Pronto para demonstração imediata.</span>
                  </p>

                  <div className="flex items-center gap-2">
                    {(deliverable || logs.length > 0) && !isRunning && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Resetar
                      </button>
                    )}

                    {isRunning ? (
                      <button
                        type="button"
                        onClick={handleAbort}
                        className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25 cursor-pointer"
                      >
                        <Square className="h-3.5 w-3.5 fill-current" />
                        Interromper Squad
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={!prompt.trim()}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-indigo-950/50 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Executar Squad</span>
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </section>

            {/* 3-Agent Pipeline Visualization */}
            <PipelineStage
              agentsState={agentsState}
              selectedAgentId={selectedAgentId}
              onSelectAgent={setSelectedAgentId}
            />

            {/* Technical Real-Time Console */}
            <LogConsole
              logs={logs}
              isRunning={isRunning}
              onClear={() => setLogs([])}
            />

            {/* Final Consolidated Markdown Deliverable */}
            <DeliverablePanel deliverable={deliverable} isRunning={isRunning} />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-4 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <span>
            <strong className="text-slate-300">SquadFlow AI</strong> — Multi-Agent Operations Hub
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            React · Vite · Tailwind CSS · Multi-Agent Pipeline · Optional Gemini 2.5 Flash
          </span>
        </div>
      </footer>

      {isApiModalOpen && (
        <ApiKeyModal
          apiKey={apiKey}
          onSave={handleSaveApiKey}
          onClear={handleClearApiKey}
          onClose={() => setIsApiModalOpen(false)}
        />
      )}
    </div>
  )
}
