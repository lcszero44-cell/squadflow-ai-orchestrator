import {
  Zap,
  Stethoscope,
  ShoppingBag,
  Landmark,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Layers,
} from 'lucide-react'
import { AGENT_DEFINITIONS, PRESET_SCENARIOS } from '../data/scenarios'

const SCENARIO_ICONS = {
  'clinica-estetica': Stethoscope,
  'auditoria-ecommerce': ShoppingBag,
  'automacao-financeiro-pix': Landmark,
}

export function Sidebar({
  activeScenarioId,
  isRunning,
  onSelectScenario,
  history,
  activeRunId,
  onSelectHistoryRun,
}) {
  return (
    <aside className="flex flex-col gap-5 lg:sticky lg:top-20 lg:self-start">
      {/* 1-Click Presets */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl shadow-black/20">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-emerald-400" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Cenários Prontos (Teste em 1 Clique)
            </h2>
          </div>
          <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
            3 PRESETS
          </span>
        </div>

        <p className="mb-3.5 text-xs leading-relaxed text-slate-400">
          Clique em qualquer cenário corporativo para disparar automaticamente os 3 agentes em cadeia.
        </p>

        <div className="space-y-2.5">
          {PRESET_SCENARIOS.map((scenario) => {
            const Icon = SCENARIO_ICONS[scenario.id] || Zap
            const isActive = activeScenarioId === scenario.id

            return (
              <button
                key={scenario.id}
                type="button"
                disabled={isRunning}
                onClick={() => onSelectScenario(scenario)}
                className={`group w-full rounded-xl border p-3.5 text-left transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                  isActive
                    ? 'border-emerald-400/50 bg-emerald-500/10 shadow-md shadow-emerald-950/30'
                    : 'border-slate-800 bg-slate-950/80 hover:border-indigo-400/40 hover:bg-slate-900'
                }`}
              >
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-400'
                          : 'border-slate-800 bg-slate-900 text-indigo-400 group-hover:border-indigo-400/30'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      {scenario.shortTag}
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                </div>

                <div className="text-xs font-semibold leading-snug text-slate-100 group-hover:text-white">
                  {scenario.title}
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                  <span className="truncate text-slate-500">{scenario.sector}</span>
                  <span className="shrink-0 font-mono text-[10px] text-emerald-400/90">
                    {scenario.estimatedImpact}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Squad Architecture Overview */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Layers className="h-4 w-4 text-indigo-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Topologia do Squad
          </h3>
        </div>
        <div className="space-y-2.5">
          {AGENT_DEFINITIONS.map((agent) => (
            <div
              key={agent.id}
              className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-2.5"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-semibold ${
                  agent.accent === 'emerald'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-indigo-500/15 text-indigo-400'
                }`}
              >
                {agent.step}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-200">{agent.name}</div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                  {agent.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Session Run History */}
      {history.length > 0 && (
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Histórico da Sessão
              </h3>
            </div>
            <span className="font-mono text-[10px] text-slate-500">{history.length}</span>
          </div>

          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {history.map((run) => {
              const selected = run.id === activeRunId
              return (
                <button
                  key={run.id}
                  type="button"
                  disabled={isRunning}
                  onClick={() => onSelectHistoryRun(run)}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left transition cursor-pointer disabled:opacity-50 ${
                    selected
                      ? 'border-indigo-400/40 bg-indigo-500/10'
                      : 'border-slate-800/70 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-medium text-slate-200">
                      {run.title}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  </div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-slate-500">
                    <span>{run.totalDurationMs} ms</span>
                    <span className="text-emerald-400/90">QA {run.qaScore}/100</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}
    </aside>
  )
}
