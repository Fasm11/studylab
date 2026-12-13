// Shared by the chapter files in this folder.
export const text = (t) => ({ text: t, lang: 'text' })
export const img = (name, alt) => ({ src: `img/${name}.png`, alt })
export const concept = (title, body, extra = {}) => ({ type: 'concept', title, body, ...extra })

// A tutorial question. Choices keep the printed order; `right` is the index of the correct one.
export function q(num, prompt, options, right, explain, figure) {
  return {
    type: 'mcq',
    id: 't' + num.replace(/[.-]/g, '_'),
    prompt,
    options,
    answer: options[right],
    wrong: options.filter((_, i) => i !== right),
    explain,
    ...(figure && { img: figure }),
  }
}

// Picks questions from a chapter's table by number.
export const picker = (Q) => (...nums) => nums.map((n) => {
  if (!Q[n]) throw new Error(`no question ${n}`)
  return Q[n]
})
// n[i] copies of from + i.
export const expand = (counts, from) => counts.flatMap((n, i) => Array.from({ length: n }, () => from + i))
