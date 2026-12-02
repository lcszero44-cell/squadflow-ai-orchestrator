import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Loader2,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { AGENT_DEFINITIONS } from '../data/scenarios'

const AGENT_ICONS = {
  triage: ScanSearch,
  executor: Wrench,
  qa: ClipboardCheck,
}

const STATUS_BADGE = {
  idle: {
    label: 'Aguardando',
    classes: 'border-slate-800 bg-slate-900 text-slate-400',
  },
  running: {
    label: 'Processando',
    classes: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300',
  },
  done: {
    label: 'Concluído',
    classes: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
  },
  error: {
    label: 'Fallback / Erro',
    classes: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  },
}

export function PipelineStage({
  agentsState,
  selectedAgentId,
  onSelectAgent,
}) {
  const activeAgent = AGENT_DEFINITIONS.find((a) => a.id === selectedAgentId) || AGENT_DEFINITIONS[0]
  const activeState = agentsState[activeAgent.id]

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 shadow-xl shadow-black/20">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-indigo-400" />
          <h2 className="text-sm font-semibold text-slate-100">
            Pipeline Multi-Agente em Tempo Real
          </h2>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Clique em um agente para inspecionar o payload intermediário
        </span>
      </div>

      {/* 3 Connected Agent Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
        {AGENT_DEFINITIONS.map((agent, idx) => {
          const state = agentsState[agent.id]
          const Icon = AGENT_ICONS[agent.id]
          const badge = STATUS_BADGE[state.status] || STATUS_BADGE.idle
          const isSelected = selectedAgentId === agent.id
          const isRunning = state.status === 'running'
          const isDone = state.status === 'done'

          return (
            <div key={agent.id} className="contents">
              <button
                type="button"
                onClick={() => onSelectAgent(agent.id)}
                className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                  isRunning
                    ? 'border-indigo-400/60 bg-indigo-950/25 shadow-lg shadow-indigo-950/40'
                    : isSelected
                    ? 'border-emerald-400/50 bg-slate-950/90 ring-1 ring-emerald-400/20'
                    : isDone
                    ? 'border-emerald-500/30 bg-slate-950/80 hover:border-emerald-400/50'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isDone
                            ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-400'
                            : isRunning
                            ? 'border-indigo-400/40 bg-indigo-500/20 text-indigo-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400'
                        }`}
                      >
                        {isRunning ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : isDone ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Icon className="h-4 w-4" />
                        )}
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        AGENTE {agent.step}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${badge.classes}`}
                    >
                      {state.status === 'done' && agent.id === 'qa' ? 'Aprovado' : badge.label}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-100">{agent.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                    {agent.description}
                  </p>
                </div>

                {/* Progress Bar & Timing */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-400">{state.progress}%</span>
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <Clock className="h-3 w-3 text-slate-500" />
                      {state.durationMs > 0 ? `${state.durationMs} ms` : '—'}
                    </span>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-150 ${
                        isDone
                          ? 'bg-emerald-400'
                          : isRunning
                          ? 'bg-gradient-to-r from-indigo-500 to-emerald-400'
                          : 'bg-slate-700'
                      }`}
                      style={{ width: `${state.progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-0.5 text-[10px] text-slate-500">
                    <span>{agent.role}</span>
                    {state.tokens > 0 && (
                      <span className="font-mono text-indigo-300/80">~{state.tokens} tok</span>
                    )}
                  </div>
                </div>
              </button>

              {idx < AGENT_DEFINITIONS.length - 1 && (
                <div className="hidden items-center justify-center md:flex">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                      isDone
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-400'
                        : isRunning
                        ? 'border-indigo-400/40 bg-indigo-500/10 text-indigo-400 animate-flow'
                        : 'border-slate-800 bg-slate-950 text-slate-600'
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Stage Output Inspector */}
      {activeState?.output && (
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/90 p-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-xs font-semibold text-slate-200">
                Saída Estruturada — {activeAgent.name}
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Latência: <strong className="text-emerald-400">{activeState.durationMs} ms</strong>
            </span>
          </div>

          {activeAgent.id === 'triage' && (
            <div className="space-y-3 text-xs text-slate-300">
              <p className="leading-relaxed text-slate-200">{activeState.output.summary}</p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                    Objetivos Extraídos
                  </div>
                  <ul className="space-y-1.5">
                    {activeState.output.objectives?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                    Requisitos &amp; KPIs
                  </div>
                  <p className="mb-2 text-[11px] text-slate-400">
                    <strong className="text-slate-300">Público-alvo:</strong> {activeState.output.audience}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeState.output.kpis?.map((kpi, i) => (
                      <span
                        key={i}
                        className="rounded-md border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] text-slate-300"
                      >
                        {kpi}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeAgent.id === 'executor' && (
            <div className="space-y-3 text-xs text-slate-300">
              <p className="leading-relaxed text-slate-200">{activeState.output.summary}</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeState.output.highlights?.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3 leading-relaxed"
                  >
                    <span className="mb-1 block font-mono text-[10px] text-emerald-400">
                      DESTAQUE 0{i + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              {activeState.output.investmentSummary && (
                <div className="rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-3 py-2 text-[11px] text-indigo-200">
                  <strong>Resumo Econômico/Operacional:</strong> {activeState.output.investmentSummary}
                </div>
              )}
            </div>
          )}

          {activeAgent.id === 'qa' && (
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="font-semibold text-emerald-300">
                    {activeState.output.verdict}
                  </span>
                </div>
                <span className="rounded-md bg-slate-950 px-2.5 py-1 font-mono text-xs font-bold text-emerald-400">
                  QUALITY SCORE: {activeState.output.score}/100
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                    Gates de Auditoria
                  </div>
                  <ul className="space-y-1.5">
                    {activeState.output.checks?.map((check, i) => (
                      <li key={i} className="flex items-start gap-2">
                        {check.status === 'enhanced' ? (
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                        ) : (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        )}
                        <span>{check.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                    Melhorias Aplicadas pelo QA
                  </div>
                  <ul className="space-y-1.5">
                    {activeState.output.improvementsApplied?.map((imp, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
