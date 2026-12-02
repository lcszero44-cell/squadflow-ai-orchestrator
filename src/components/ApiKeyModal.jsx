import { useState } from 'react'
import { Eye, EyeOff, KeyRound, ShieldCheck, Sparkles, Trash2, X } from 'lucide-react'

export function ApiKeyModal({ apiKey, onSave, onClear, onClose }) {
  const [draftKey, setDraftKey] = useState(apiKey || '')
  const [showKey, setShowKey] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = draftKey.trim()
    if (!trimmed) {
      onClear()
    } else {
      onSave(trimmed)
    }
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/60">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10">
              <KeyRound className="h-4 w-4 text-indigo-400" />
            </div>
            <div>
              <h2 id="api-modal-title" className="text-sm font-semibold text-slate-100">
                Configurar Gemini API Key (Opcional)
              </h2>
              <p className="text-xs text-slate-400">
                Endpoint: <span className="font-mono text-indigo-300">gemini-2.5-flash</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
            aria-label="Fechar modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3.5 text-xs leading-relaxed text-slate-300">
            <div className="mb-1 flex items-center gap-1.5 font-medium text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Modo Zero Atrito ativo por padrão</span>
            </div>
            Você <strong>não precisa</strong> de API Key para testar o SquadFlow AI. Sem chave, o{' '}
            <strong>Motor Local Inteligente</strong> executa todos os 3 agentes instantaneamente. Ao informar sua chave, o
            squad realiza 3 chamadas encadeadas reais ao endpoint oficial do Google Gemini diretamente do seu navegador.
          </div>

          <div>
            <label htmlFor="gemini-key-input" className="mb-1.5 block text-xs font-medium text-slate-300">
              Google AI Studio API Key
            </label>
            <div className="relative">
              <input
                id="gemini-key-input"
                type={showKey ? 'text' : 'password'}
                value={draftKey}
                onChange={(e) => setDraftKey(e.target.value)}
                placeholder="AIzaSy..."
                autoComplete="off"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 pr-10 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Armazenada apenas na sessão local do navegador (<code className="text-slate-400">sessionStorage</code>). Em caso de erro de cota/chave, o sistema faz fallback automático para o motor local.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-4">
            {apiKey ? (
              <button
                type="button"
                onClick={() => {
                  onClear()
                  onClose()
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remover chave (usar Motor Local)
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                Opcional · 100% client-side
              </span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-950/50 transition hover:bg-indigo-400 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Salvar Configuração
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
