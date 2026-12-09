// Helpers over a course object. The courses themselves come from engine/library.jsx.
export const isQuestion = (s) => s.type !== 'concept'

export const questionsOf = (course) =>
  course.lessons.flatMap((l) => l.steps.filter(isQuestion).map((q) => ({ ...q, lessonId: l.id })))

export const findQuestion = (course, qid) => questionsOf(course).find((q) => q.id === qid)
