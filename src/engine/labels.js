// Interface words. A course can bring its own (for example in Arabic) in its `labels`; missing ones stay English.
import { createContext, useContext } from 'react'

export const defaults = {
  allCourses: '← All courses',
  questions: '{n} questions',
  review: 'Review mistakes',
  reviewNone: 'Nothing to review yet',
  reviewWaiting: '{n} waiting',
  exam: 'Exam mode',
  examSub: '{n} random questions · type your answers · no hints',
  lessons: 'lessons',
  part: 'Part',
  cheat: 'Cheat sheet',
  cheatSub: 'Every rule of this lecture on one page',
  kindMcq: 'Concept check',
  kindOutput: 'What does it print?',
  kindFill: 'Fill the blank',
  kindError: 'Find the error',
  check: 'Check',
  correct: 'Correct!',
  notQuite: 'Not quite',
  next: 'Continue',
  gotIt: 'Got it',
  tryAbove: 'Try it above to continue',
  done: 'Lesson complete',
  examDone: 'Exam done',
  outOfHearts: 'Out of hearts',
  tryAgain: 'Try the lesson again. Wrong answers will be waiting in Review.',
  summary: '{right} right, {wrong} missed on the way.',
  score: 'Score: {right} / {asked} ({pct}%)',
  scoreMarks: 'Score: {got} / {marks} marks',
  reviewThese: 'Review these',
  secondTry: ' · second try',
  examTag: ' · exam',
  answerLine: 'Answer: ',
}

export const LabelsContext = createContext(defaults)

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, k) => values[k])

// Same words for a course that is not open yet (the home page lists several).
export const label = (course, key, values = {}) => fill(course.labels?.[key] ?? defaults[key], values)

// t('questions', { n: 5 }) -> "5 questions"
export const useLabels = () => {
  const L = useContext(LabelsContext)
  return (key, values = {}) => fill(L[key] ?? defaults[key], values)
}
