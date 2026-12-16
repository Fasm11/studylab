// Small builders for the Technical Reports course. A question is a multiple-choice step; the app shuffles the choices.
export const concept = (title, ...body) => ({ type: 'concept', title, body })
// The passage is shown in a code box that does not wrap, so break each paragraph into short lines.
const wrap = (text, width = 54) =>
  text.split('\n').flatMap((para) => {
    const lines = []
    let line = ''
    for (const w of para.split(' ')) {
      if (line && (line + ' ' + w).length > width) { lines.push(line); line = w } else line = line ? line + ' ' + w : w
    }
    return [...lines, line]
  }).join('\n')
export const q = (id, prompt, answer, wrong, explain, passage) => ({
  type: 'mcq', id, prompt, answer, wrong, explain, ...(passage && { code: { text: wrap(passage), lang: 'text' } }),
})
export const lesson = (id, title, ...steps) => ({ id, title, steps })
export const part = (key, title, subtitle, icon, color, ...lessons) => ({ key, title, subtitle, icon, color, lessons })
export const questions = (p) => p.lessons.flatMap((l) => l.steps).filter((s) => s.type !== 'concept')
