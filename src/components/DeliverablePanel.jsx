import { useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  FileText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { MarkdownRenderer } from './MarkdownRenderer'

export function DeliverablePanel({ deliverable, isRunning }) {
  const [viewMode, setViewMode] = useState('preview')
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!deliverable?.markdown) return
    try {
      await navigator.clipboard.writeText(deliverable.markdown)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = deliverable.markdown
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleDownload = () => {
    if (!deliverable?.markdown) return
    const dateStamp = new Date().toISOString().slice(0, 10)
    const filename = `${deliverable.filenameSlug || 'entrega-squadflow'}-${dateStamp}.md`
    const blob = new Blob([deliverable.markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/20 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
            <FileText className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-slate-100">
                Entrega Final Consolidada (Markdown)
              </h2>
              {deliverable && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  QA {deliverable.qaScore}/100
                </span>
              )}
            </div>
            <p className="truncate text-xs text-slate-400">
              {deliverable
                ? `Aprovada em ${deliverable.totalDurationMs} ms via ${
                    deliverable.engineMode === 'gemini'
                      ? 'Gemini 2.5 Flash Live'
                      : 'Motor Local Inteligente'
                  }`
                : 'A entrega executiva auditada aparecerá aqui ao final da cadeia dos 3 agentes.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {deliverable && (
            <>
              <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('preview')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    viewMode === 'preview'
                      ? 'bg-slate-800 text-emerald-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('raw')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    viewMode === 'raw'
                      ? 'bg-slate-800 text-indigo-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Markdown
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400/50 hover:text-emerald-300 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar Entrega</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-400 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Baixar Relatório (.md)</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {isRunning ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/10">
              <Sparkles className="h-6 w-6 animate-pulse text-indigo-400" />
            </div>
            <p className="text-sm font-medium text-slate-200">
              Squad em execução — compilando entrega auditada...
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              Os agentes estão encadeando escopo, plano especialista e validação de QA em tempo real.
            </p>
          </div>
        ) : !deliverable ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-950/50 py-14 px-4 text-center">
            <FileText className="mb-3 h-9 w-9 text-slate-700" />
            <p className="text-sm font-medium text-slate-300">
              Nenhuma entrega gerada ainda
            </p>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              Escolha um dos 3 cenários prontos em 1 clique no menu lateral ou escreva seu próprio desafio acima e clique em{' '}
              <strong className="text-slate-300">Executar Squad</strong>.
            </p>
          </div>
        ) : viewMode === 'raw' ? (
          <pre className="max-h-[640px] overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
            {deliverable.markdown}
          </pre>
        ) : (
          <article className="max-w-none">
            <MarkdownRenderer content={deliverable.markdown} />
          </article>
        )}
      </div>
    </section>
  )
}
