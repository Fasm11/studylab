import { useEffect, useState } from 'react'
import { loadCatalog } from '../engine/library'
import { useLibrary } from '../engine/library'

const KEY = 'learnbit:catalog'

// Enter a catalog address, see its courses, download, update or remove them.
export default function Library({ initialUrl, onBack }) {
  const lib = useLibrary()
  // The published site serves its own packs next to the app, so offer that address first.
  const own = import.meta.env.PROD ? new URL('packs/catalog.json', location.href).href : ''
  const [url, setUrl] = useState(initialUrl || localStorage.getItem(KEY) || own)
  const [catalog, setCatalog] = useState(null)
  const [busy, setBusy] = useState(null) // 'catalog' or a course id
  const [error, setError] = useState('')

  const guard = (what, fn) => async () => {
    setBusy(what)
    setError('')
    try {
      await fn()
    } catch (e) {
      setError(e.message || String(e))
    }
    setBusy(null)
  }

  const load = guard('catalog', async () => {
    const c = await loadCatalog(url)
    setCatalog(c)
    localStorage.setItem(KEY, c.address)
  })
  useEffect(() => {
    if (initialUrl) load()
  }, [])

  const get = (entry) => guard(entry.id, () => lib.add(entry, catalog.address))()
  const getAll = guard('all', async () => {
    for (const e of catalog.courses) if (lib.installed[e.id] !== e.version) await lib.add(e, catalog.address)
  })

  return (
    <main className="wrap">
      <button className="link" onClick={onBack}>
        ← Back
      </button>
      <h1>Add courses</h1>
      <p className="sub">Paste the address of a course catalog. The courses are saved in this browser and work offline.</p>
      <form
        className="urlrow"
        onSubmit={(e) => {
          e.preventDefault()
          load()
        }}
      >
        <input type="url" required placeholder="https://example.com/packs/catalog.json" value={url} onChange={(e) => setUrl(e.target.value)} aria-label="Catalog address" />
        <button className="btn primary" disabled={busy === 'catalog'}>
          {busy === 'catalog' ? 'Loading…' : 'Load'}
        </button>
      </form>
      {error && (
        <p className="problem" role="alert">
          {error}
        </p>
      )}

      {catalog && (
        <>
          <h2>{catalog.name}</h2>
          <div className="rows">
            {catalog.courses.map((e) => {
              const have = lib.installed[e.id]
              const label = have === undefined ? 'Download' : have === e.version ? 'Downloaded' : 'Update'
              return (
                <div key={e.id} className="libraryrow">
                  <span className="cicon">{e.icon}</span>
                  <span>
                    <strong>{e.title}</strong>
                    <small>{e.subtitle}</small>
                  </span>
                  <button className="btn primary" disabled={busy !== null || label === 'Downloaded'} onClick={() => get(e)}>
                    {busy === e.id ? 'Downloading…' : label}
                  </button>
                </div>
              )
            })}
          </div>
          {catalog.courses.some((e) => lib.installed[e.id] !== e.version) && (
            <div className="bar">
              <button className="btn primary" disabled={busy !== null} onClick={getAll}>
                {busy === 'all' ? 'Downloading…' : 'Download all'}
              </button>
            </div>
          )}
        </>
      )}

      <h2>On this device</h2>
      {lib.courses.length === 0 && <p className="sub">Nothing downloaded yet.</p>}
      <div className="rows">
        {lib.courses.map((c) => (
          <div key={c.id} className="libraryrow">
            <span className="cicon">{c.icon}</span>
            <span>
              <strong>{c.title}</strong>
              <small>version {lib.installed[c.id]} · your progress stays if you remove it</small>
            </span>
            <button className="btn" onClick={() => lib.remove(c.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}
