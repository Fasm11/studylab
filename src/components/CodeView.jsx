import { tokenizeLine } from '../engine/highlight'

// Renders code line by line. `{{n}}` markers are handed to renderBlank(n).
// If onLine is given, each line is clickable (find-the-error).
export default function CodeView({ code, lang = 'plain', onLine, selected = [], wrong = [], right = [], renderBlank }) {
  const lines = code.replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n')
  return (
    <pre className="code">
      {lines.map((line, i) => {
        const n = i + 1
        const parts = line.split(/(\{\{\d+\}\})/)
        const cls = ['ln', onLine && 'clickable', selected.includes(n) && 'sel', wrong.includes(n) && 'bad', right.includes(n) && 'good']
          .filter(Boolean)
          .join(' ')
        return (
          <div key={i} className={cls} onClick={onLine ? () => onLine(n) : undefined}>
            <span className="num">{n}</span>
            <span className="txt">
              {parts.map((p, j) => {
                const m = /^\{\{(\d+)\}\}$/.exec(p)
                if (m && renderBlank) return <span key={j}>{renderBlank(Number(m[1]) - 1)}</span>
                return tokenizeLine(lang, p).map((t, k) => (
                  <span key={`${j}-${k}`} className={t.cls}>
                    {t.text}
                  </span>
                ))
              })}
            </span>
          </div>
        )
      })}
    </pre>
  )
}
