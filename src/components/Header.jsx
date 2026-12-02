import { Cpu, KeyRound, ShieldCheck, Sparkles, Activity } from 'lucide-react'

export function Header({ hasApiKey, isRunning, onOpenApiModal }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 via-slate-900 to-emerald-500/20 shadow-lg shadow-indigo-950/40">
            <Cpu className="h-5 w-5 text-emerald-400" />
            <span
              className={`absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-950 ${
                isRunning ? 'bg-indigo-400 animate-ping' : 'bg-emerald-400'
              }`}
            />
            {isRunning && (
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-950 bg-indigo-400" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-base font-semibold tracking-tight text-slate-50 sm:text-lg">
                SquadFlow <span className="text-emerald-400">AI</span>
              </h1>
              <span className="hidden rounded-full border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-indigo-400 sm:inline-flex">
                Multi-Agent Ops Hub
              </span>
            </div>
            <p className="truncate text-xs text-slate-400">
              Orquestração executiva em cadeia: Triagem → Execução → QA &amp; Auditoria
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className={`hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium md:flex ${
              hasApiKey
                ? 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300'
                : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
            }`}
          >
            {hasApiKey ? (
              <>
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <span>Gemini 2.5 Flash Live</span>
              </>
            ) : (
              <>
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>Motor Local Inteligente · Zero Atrito</span>
              </>
            )}
          </div>

          {isRunning && (
            <div className="hidden items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1.5 font-mono text-xs text-indigo-300 lg:flex">
              <Activity className="h-3.5 w-3.5 animate-pulse text-indigo-400" />
              <span>PIPELINE ATIVO</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenApiModal}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
              hasApiKey
                ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200 hover:bg-indigo-500/25'
                : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 hover:text-slate-100'
            }`}
          >
            <KeyRound className={`h-3.5 w-3.5 ${hasApiKey ? 'text-indigo-400' : 'text-slate-400'}`} />
            <span className="hidden sm:inline">
              {hasApiKey
                ? 'Gemini API Key Ativa'
                : 'Configurar Gemini API Key (Opcional)'}
            </span>
            <span className="sm:hidden">{hasApiKey ? 'API Ativa' : 'API Key'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
