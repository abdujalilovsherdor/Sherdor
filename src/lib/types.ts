export type TestSection = 'iq' | 'logic' | 'math' | 'physics'

export type QuestionOption = 'A' | 'B' | 'C' | 'D'

export interface Question {
  id: string
  section: TestSection
  text: string
  formula?: string
  options: Record<QuestionOption, string>
  correctOption: QuestionOption
  explanation: string
}

export interface UserAnswer {
  questionId: string
  selectedOption: QuestionOption | null
}

export interface TestSubmission {
  section: TestSection
  answers: UserAnswer[]
  timeSpentSeconds: number
  totalTimeSeconds: number
}

export interface QuestionResult {
  questionId: string
  selectedOption: QuestionOption | null
  correctOption: QuestionOption
  isCorrect: boolean
  explanation: string
}

export interface TestResult {
  section: TestSection
  totalQuestions: number
  correctCount: number
  incorrectCount: number
  unansweredCount: number
  percentage: number
  timeSpentSeconds: number
  totalTimeSeconds: number
  questions: QuestionResult[]
  iqScore?: number
  iqLevel?: string
}

export interface IQLevel {
  name: string
  minScore: number
  maxScore: number
  description: string
}

export interface TimerConfig {
  section: TestSection
  durationMinutes: number
}

export interface TimerState {
  remainingSeconds: number
  totalSeconds: number
  isRunning: boolean
  isExpired: boolean
}