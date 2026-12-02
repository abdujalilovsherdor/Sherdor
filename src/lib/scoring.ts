import type { Question, UserAnswer, QuestionResult, TestResult, TestSection } from './types'

export function calculatePercentage(correct: number, total: number): number {
  if (total === 0) return 0
  return Math.round((correct / total) * 10000) / 100
}

export function gradeAnswers(
  questions: Question[],
  answers: UserAnswer[]
): QuestionResult[] {
  const answerMap = new Map<string, 'A' | 'B' | 'C' | 'D' | null>()
  answers.forEach((a) => {
    answerMap.set(a.questionId, a.selectedOption)
  })

  return questions.map((q) => {
    const selected = answerMap.get(q.id) ?? null
    return {
      questionId: q.id,
      selectedOption: selected,
      correctOption: q.correctOption,
      isCorrect: selected === q.correctOption,
      explanation: q.explanation,
    }
  })
}

export function calculateTestResult(
  section: TestSection,
  questions: Question[],
  answers: UserAnswer[],
  timeSpentSeconds: number,
  totalTimeSeconds: number
): TestResult {
  const results = gradeAnswers(questions, answers)
  const correctCount = results.filter((r) => r.isCorrect).length
  const incorrectCount = results.filter((r) => !r.isCorrect && r.selectedOption !== null).length
  const unansweredCount = results.filter((r) => r.selectedOption === null).length
  const percentage = calculatePercentage(correctCount, questions.length)

  return {
    section,
    totalQuestions: questions.length,
    correctCount,
    incorrectCount,
    unansweredCount,
    percentage,
    timeSpentSeconds,
    totalTimeSeconds,
    questions: results,
  }
}

export function validateAnswerPayload(
  payload: unknown
): { valid: boolean; error?: string } {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, error: 'Payload must be an object' }
  }

  const p = payload as Record<string, unknown>

  if (!p.section || !['iq', 'logic', 'math', 'physics'].includes(p.section as string)) {
    return { valid: false, error: 'Invalid section' }
  }

  if (!Array.isArray(p.answers)) {
    return { valid: false, error: 'Answers must be an array' }
  }

  for (const a of p.answers) {
    if (!a || typeof a !== 'object') {
      return { valid: false, error: 'Invalid answer object' }
    }
    const ans = a as Record<string, unknown>
    if (!ans.questionId || typeof ans.questionId !== 'string') {
      return { valid: false, error: 'Invalid questionId' }
    }
    if (ans.selectedOption !== null && !['A', 'B', 'C', 'D'].includes(ans.selectedOption as string)) {
      return { valid: false, error: 'Invalid selectedOption' }
    }
  }

  if (typeof p.timeSpentSeconds !== 'number' || p.timeSpentSeconds < 0) {
    return { valid: false, error: 'Invalid timeSpentSeconds' }
  }

  if (typeof p.totalTimeSeconds !== 'number' || p.totalTimeSeconds < 0) {
    return { valid: false, error: 'Invalid totalTimeSeconds' }
  }

  return { valid: true }
}