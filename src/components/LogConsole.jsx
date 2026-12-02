import { useEffect, useRef } from 'react'
import { Terminal, Trash2 } from 'lucide-react'

const TAG_STYLES = {
  SYS: 'bg-slate-800 text-slate-300 border-slate-700',
  TRIAGE: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
  EXEC: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  QA: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40',
  GEMINI: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  WARN: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
}

export function LogConsole({ logs, isRunning, onClear }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [logs.length])

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/20 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
            Console de Telemetria &amp; Logs Técnicos
          </h2>
          {isRunning && (
            <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              STREAMING
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-slate-500">
            {logs.length} eventos
          </span>
          {logs.length > 0 && !isRunning && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900 px-2 py-1 font-mono text-[10px] text-slate-400 transition hover:border-slate-700 hover:text-slate-200 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              Limpar
            </button>
          )}
        </div>
      </div>

      <div className="h-52 overflow-y-auto bg-slate-950 px-4 py-3 font-mono text-[11px] leading-relaxed">
        {logs.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-slate-600">
            <p>$ squadflow-orchestrator --ready</p>
            <p className="mt-1 text-[11px] text-slate-500">
              Selecione um cenário pronto à esquerda ou digite uma solicitação para iniciar o stream de logs.
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-2 rounded px-1.5 py-0.5 hover:bg-slate-900/70"
              >
                <span className="shrink-0 text-slate-500">{entry.timestamp}</span>
                <span
                  className={`shrink-0 rounded border px-1.5 py-0 text-[10px] font-semibold ${
                    TAG_STYLES[entry.tag] || TAG_STYLES.SYS
                  }`}
                >
                  {entry.tag}
                </span>
                <span className="min-w-0 flex-1 break-words text-slate-300">
                  {entry.message}
                </span>
                {entry.meta && (
                  <span className="shrink-0 text-emerald-400/90">{entry.meta}</span>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>
        )}
      </div>
    </section>
  )
}
