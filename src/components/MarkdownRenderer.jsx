import { CheckSquare, Square } from 'lucide-react'

function renderInline(text) {
  if (!text) return null

  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g
  const parts = text.split(tokenRegex)

  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[12px] text-emerald-300"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-100">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-200">
          {part.slice(1, -1)}
        </em>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

function isTableSeparator(line) {
  return /^\s*\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?\s*$/.test(line)
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

export function MarkdownRenderer({ content }) {
  if (!content) return null

  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim()
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      i += 1
      blocks.push(
        <div
          key={`code-${i}`}
          className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950"
        >
          {lang && (
            <div className="border-b border-slate-800/80 bg-slate-900/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {lang}
            </div>
          )}
          <pre className="p-4 font-mono text-xs leading-relaxed text-emerald-300/95">
            <code>{codeLines.join('\n')}</code>
          </pre>
        </div>
      )
      continue
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${i}`} className="my-5 border-slate-800" />)
      i += 1
      continue
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      const headingText = headingMatch[2]
      const classes = {
        1: 'mt-1 mb-3 text-xl font-bold tracking-tight text-white sm:text-2xl',
        2: 'mt-6 mb-2.5 flex items-center gap-2 border-b border-slate-800/80 pb-2 text-base font-semibold text-emerald-400 sm:text-lg',
        3: 'mt-4 mb-2 text-sm font-semibold text-indigo-300 sm:text-base',
        4: 'mt-3 mb-1.5 text-sm font-semibold text-slate-200',
      }
      const Tag = `h${level}`
      blocks.push(
        <Tag key={`h-${i}`} className={classes[level]}>
          {renderInline(headingText)}
        </Tag>
      )
      i += 1
      continue
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-3.5 rounded-r-xl border-l-2 border-indigo-400 bg-indigo-500/10 px-4 py-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
        >
          {quoteLines.map((qLine, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1' : ''}>
              {renderInline(qLine)}
            </p>
          ))}
        </blockquote>
      )
      continue
    }

    // GFM Table
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = parseTableRow(lines[i])
      i += 2
      const rows = []
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(parseTableRow(lines[i]))
        i += 1
      }

      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70"
        >
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/90">
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-300"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-900/50">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 text-slate-300 align-top">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      continue
    }

    // Unordered or task list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = []
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''))
        i += 1
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
          {items.map((item, idx) => {
            const checked = /^\[x\]\s+/i.test(item)
            const unchecked = /^\[\s\]\s+/.test(item)

            if (checked || unchecked) {
              const text = item.replace(/^\[[x\s]\]\s+/i, '')
              return (
                <li key={idx} className="flex items-start gap-2.5">
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  <span>{renderInline(text)}</span>
                </li>
              )
            }

            return (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/90" />
                <span>{renderInline(item)}</span>
              </li>
            )
          })}
        </ul>
      )
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i += 1
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-indigo-500/15 font-mono text-[10px] font-semibold text-indigo-300">
                {idx + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      )
      continue
    }

    // Regular paragraph
    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s+|```|>|[-*+]\s+|\d+\.\s+|(-{3,}|\*{3,}|_{3,})$)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i += 1
    }

    blocks.push(
      <p key={`p-${i}`} className="my-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
        {renderInline(paraLines.join(' '))}
      </p>
    )
  }

  return <div className="space-y-1">{blocks}</div>
}
