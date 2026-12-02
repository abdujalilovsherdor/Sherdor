import { describe, it, expect } from 'vitest'
import {
  calculatePercentage,
  gradeAnswers,
  calculateTestResult,
  validateAnswerPayload,
} from '@/lib/scoring'
import type { Question, UserAnswer } from '@/lib/types'

const mockQuestions: Question[] = [
  {
    id: 'q1',
    section: 'iq',
    text: 'Savol 1?',
    options: { A: '1', B: '2', C: '3', D: '4' },
    correctOption: 'B',
    explanation: 'To‘g‘ri javob B',
  },
  {
    id: 'q2',
    section: 'iq',
    text: 'Savol 2?',
    options: { A: '1', B: '2', C: '3', D: '4' },
    correctOption: 'A',
    explanation: 'To‘g‘ri javob A',
  },
  {
    id: 'q3',
    section: 'iq',
    text: 'Savol 3?',
    options: { A: '1', B: '2', C: '3', D: '4' },
    correctOption: 'C',
    explanation: 'To‘g‘ri javob C',
  },
]

describe('calculatePercentage', () => {
  it('to‘g‘ri foizni hisoblaydi', () => {
    expect(calculatePercentage(7, 10)).toBe(70)
  })

  it('0% qaytaradi agar total 0 bo‘lsa', () => {
    expect(calculatePercentage(0, 0)).toBe(0)
  })

  it('100% qaytaradi agar hammasi to‘g‘ri bo‘lsa', () => {
    expect(calculatePercentage(10, 10)).toBe(100)
  })

  it('kasr foizni to‘g‘ri yaxlitlaydi', () => {
    expect(calculatePercentage(1, 3)).toBe(33.33)
  })

  it('0% qaytaradi agar correct 0 bo‘lsa', () => {
    expect(calculatePercentage(0, 10)).toBe(0)
  })
})

describe('gradeAnswers', () => {
  it('to‘g‘ri javoblarni belgilaydi', () => {
    const answers: UserAnswer[] = [
      { questionId: 'q1', selectedOption: 'B' },
      { questionId: 'q2', selectedOption: 'C' },
      { questionId: 'q3', selectedOption: 'C' },
    ]

    const results = gradeAnswers(mockQuestions, answers)

    expect(results[0].isCorrect).toBe(true)
    expect(results[1].isCorrect).toBe(false)
    expect(results[2].isCorrect).toBe(true)
  })

  it('javob berilmagan savollarni null deb belgilaydi', () => {
    const answers: UserAnswer[] = [{ questionId: 'q1', selectedOption: 'B' }]

    const results = gradeAnswers(mockQuestions, answers)

    expect(results[1].selectedOption).toBeNull()
    expect(results[2].selectedOption).toBeNull()
    expect(results[1].isCorrect).toBe(false)
  })

  it('har bir savol uchun natija qaytaradi', () => {
    const answers: UserAnswer[] = []
    const results = gradeAnswers(mockQuestions, answers)

    expect(results).toHaveLength(3)
    expect(results.every((r) => r.selectedOption === null)).toBe(true)
  })
})

describe('calculateTestResult', () => {
  it('to‘liq natijani hisoblaydi', () => {
    const answers: UserAnswer[] = [
      { questionId: 'q1', selectedOption: 'B' },
      { questionId: 'q2', selectedOption: 'A' },
      { questionId: 'q3', selectedOption: 'C' },
    ]

    const result = calculateTestResult('iq', mockQuestions, answers, 300, 720)

    expect(result.section).toBe('iq')
    expect(result.totalQuestions).toBe(3)
    expect(result.correctCount).toBe(3)
    expect(result.incorrectCount).toBe(0)
    expect(result.unansweredCount).toBe(0)
    expect(result.percentage).toBe(100)
    expect(result.timeSpentSeconds).toBe(300)
    expect(result.totalTimeSeconds).toBe(720)
    expect(result.questions).toHaveLength(3)
  })

  it('aralash javoblar bilan to‘g‘ri ishlaydi', () => {
    const answers: UserAnswer[] = [
      { questionId: 'q1', selectedOption: 'A' },
      { questionId: 'q2', selectedOption: 'A' },
    ]

    const result = calculateTestResult('logic', mockQuestions, answers, 120, 600)

    expect(result.correctCount).toBe(1)
    expect(result.incorrectCount).toBe(1)
    expect(result.unansweredCount).toBe(1)
    expect(result.percentage).toBe(33.33)
  })

  it('bo‘sh javoblar bilan ishlaydi', () => {
    const result = calculateTestResult('math', mockQuestions, [], 0, 720)

    expect(result.correctCount).toBe(0)
    expect(result.incorrectCount).toBe(0)
    expect(result.unansweredCount).toBe(3)
    expect(result.percentage).toBe(0)
  })
})

describe('validateAnswerPayload', () => {
  it('to‘g‘ri payloadni qabul qiladi', () => {
    const payload = {
      section: 'iq',
      answers: [
        { questionId: 'q1', selectedOption: 'A' },
        { questionId: 'q2', selectedOption: null },
      ],
      timeSpentSeconds: 120,
      totalTimeSeconds: 720,
    }

    const result = validateAnswerPayload(payload)
    expect(result.valid).toBe(true)
    expect(result.error).toBeUndefined()
  })

  it('noto‘g‘ri section rad etadi', () => {
    const payload = {
      section: 'invalid',
      answers: [],
      timeSpentSeconds: 0,
      totalTimeSeconds: 0,
    }

    const result = validateAnswerPayload(payload)
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Invalid section')
  })

  it('answers massiv bo‘lmasa rad etadi', () => {
    const payload = {
      section: 'iq',
      answers: 'not-array',
      timeSpentSeconds: 0,
      totalTimeSeconds: 0,
    }

    const result = validateAnswerPayload(payload)
    expect(result.valid).toBe(false)
  })

  it('noto‘g‘ri selectedOption rad etadi', () => {
    const payload = {
      section: 'iq',
      answers: [{ questionId: 'q1', selectedOption: 'E' }],
      timeSpentSeconds: 0,
      totalTimeSeconds: 0,
    }

    const result = validateAnswerPayload(payload)
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Invalid selectedOption')
  })

  it('manfiy vaqt rad etadi', () => {
    const payload = {
      section: 'iq',
      answers: [],
      timeSpentSeconds: -10,
      totalTimeSeconds: 720,
    }

    const result = validateAnswerPayload(payload)
    expect(result.valid).toBe(false)
  })

  it('null yoki undefined rad etadi', () => {
    expect(validateAnswerPayload(null).valid).toBe(false)
    expect(validateAnswerPayload(undefined).valid).toBe(false)
    expect(validateAnswerPayload('string').valid).toBe(false)
  })
})