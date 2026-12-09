// Downloaded courses live in IndexedDB (they are bigger than localStorage allows) so they work offline.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { MAX_COURSE_BYTES, MAX_IMAGE_BYTES, catalogProblem, courseProblem, normalize, safePath } from './pack'

const DB = 'learnbit-library'
const open = () =>
  new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => r.result.createObjectStore('courses', { keyPath: 'id' })
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
const tx = async (mode, fn) => {
  const db = await open()
  return new Promise((resolve, reject) => {
    const req = fn(db.transaction('courses', mode).objectStore('courses'))
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

const httpUrl = (text, base) => {
  const u = new URL(text, base)
  if (u.protocol !== 'https:' && u.protocol !== 'http:') throw new Error('Only http and https addresses work')
  return u
}

async function getJson(url, limit) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url.pathname} answered ${res.status}`)
  const text = await res.text()
  if (text.length > limit) throw new Error('The file is too big')
  try {
    return JSON.parse(text)
  } catch {
    throw new Error('That address does not hold JSON')
  }
}

const toDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })

// Fetch and check a catalog. Entry urls are made absolute so the screen can use them directly.
export async function loadCatalog(address) {
  const base = httpUrl(address.trim())
  const cat = await getJson(base, 500_000)
  const bad = catalogProblem(cat)
  if (bad) throw new Error(bad)
  return { name: isName(cat.name) ? cat.name : base.host, address: base.href, courses: cat.courses.map((e) => ({ ...e, url: httpUrl(e.url, base).href })) }
}
const isName = (n) => typeof n === 'string' && n.length < 80

// Download one course, check it, and cache its pictures inside it as data URLs.
export async function downloadCourse(entry, source) {
  const url = httpUrl(entry.url)
  const course = await getJson(url, MAX_COURSE_BYTES)
  const bad = courseProblem(course)
  if (bad) throw new Error(`${entry.title}: ${bad}`)
  if (course.id !== entry.id) throw new Error(`${entry.title}: the catalog id and the course id differ`)
  const walk = async (o) => {
    if (Array.isArray(o)) for (const x of o) await walk(x)
    else if (o && typeof o === 'object') {
      if (o.img?.src && safePath(o.img.src)) {
        const res = await fetch(new URL(o.img.src, url))
        const blob = await res.blob()
        if (!res.ok || !/^image\/(png|jpeg|gif|webp)$/.test(blob.type) || blob.size > MAX_IMAGE_BYTES) throw new Error(`${entry.title}: picture ${o.img.src} is missing or not a small png, jpeg, gif or webp`)
        o.img.src = await toDataUrl(blob)
      }
      for (const v of Object.values(o)) await walk(v)
    }
  }
  await walk(course)
  await tx('readwrite', (s) => s.put({ id: course.id, version: course.version, source, course }))
  return course.id
}

const Ctx = createContext(null)

export function LibraryProvider({ children }) {
  const [rows, setRows] = useState(null) // null while loading

  const refresh = useCallback(async () => {
    try {
      setRows(await tx('readonly', (s) => s.getAll()))
    } catch {
      setRows([]) // IndexedDB blocked (private mode): the app still works, nothing is kept
    }
  }, [])
  useEffect(() => {
    refresh()
  }, [])

  const value = useMemo(
    () => ({
      ready: rows !== null,
      installed: Object.fromEntries((rows || []).map((r) => [r.id, r.version])),
      courses: (rows || []).filter((r) => !courseProblem(r.course)).map((r) => normalize(r.course)).sort((a, b) => a.order - b.order),
      add: async (entry, source) => {
        await downloadCourse(entry, source)
        await refresh()
      },
      remove: async (id) => {
        await tx('readwrite', (s) => s.delete(id))
        await refresh()
      },
    }),
    [rows],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLibrary = () => useContext(Ctx)
