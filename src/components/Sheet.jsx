import CodeView from './CodeView'
import Rich from './Rich'

// One page with every concept card of a course, in lesson order.
export default function Sheet({ course, onBack }) {
  return (
    <main className="wrap sheet" style={{ '--c': course.color }}>
      <div className="noprint">
        <button className="link" onClick={onBack}>
          ← Back
        </button>
        <button className="link" onClick={() => window.print()}>
          Print
        </button>
      </div>
      <h1>
        {course.icon} {course.title}: cheat sheet
      </h1>
      {course.lessons.map((l) => (
        <section key={l.id}>
          <h2>{l.title}</h2>
          {l.steps
            .filter((s) => s.type === 'concept')
            .map((s, i) => (
              <div key={i} className="sheetcard">
                <h3>{s.title}</h3>
                {s.body.map((p, j) => (
                  <p key={j}>
                    <Rich text={p} />
                  </p>
                ))}
                {s.code && <CodeView code={s.code.text} lang={s.code.lang} />}
                {s.img && <img className="slide" src={s.img.src} alt={s.img.alt} />}
              </div>
            ))}
        </section>
      ))}
    </main>
  )
}
