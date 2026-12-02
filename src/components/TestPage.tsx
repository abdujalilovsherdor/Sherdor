'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Timer from '@/components/Timer'
import Formula from '@/components/Formula'
import type { Question, QuestionOption, UserAnswer, TestSection } from '@/lib/types'
import { getTimerConfig } from '@/lib/timer'

interface TestPageProps {
  section: TestSection
}

const SECTION_NAMES: Record<TestSection, string> = {
  iq: 'IQ Test',
  logic: 'Mantiqiy savollar',
  math: 'Matematika',
  physics: 'Fizika',
}

export default function TestPage({ section }: TestPageProps) {
  const router = useRouter()
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, QuestionOption | null>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [timeSpent, setTimeSpent] = useState(0)
  const [startTime] = useState(Date.now())

  const timerConfig = getTimerConfig(section)

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch(`/api/questions?section=${section}`)
        if (!res.ok) throw new Error('Savollarni yuklashda xato')
        const data = await res.json()
        setQuestions(data.questions)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Noma’lum xato')
      } finally {
        setLoading(false)
      }
    }
    fetchQuestions()
  }, [section])

  const handleExpire = useCallback(async () => {
    if (submitting) return
    setSubmitting(true)
    const spent = Math.round((Date.now() - startTime) / 1000)
    await submitTest(spent, timerConfig.durationMinutes * 60)
  }, [submitting, startTime, timerConfig.durationMinutes])

  async function submitTest(spent: number, total: number) {
    const userAnswers: UserAnswer[] = questions.map((q) => ({
      questionId: q.id,
      selectedOption: answers[q.id] ?? null,
    }))

    try {
      const res = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section,
          answers: userAnswers,
          timeSpentSeconds: spent,
          totalTimeSeconds: total,
        }),
      })

      if (!res.ok) throw new Error('Baholashda xato')
      const result = await res.json()

      sessionStorage.setItem('testResult', JSON.stringify(result))
      router.push('/result')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xato yuz berdi')
      setSubmitting(false)
    }
  }

  function handleSelect(option: QuestionOption) {
    if (!questions[currentIndex]) return
    setAnswers((prev) => ({
      ...prev,
      [questions[currentIndex].id]: option,
    }))
  }

  function handlePrev() {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1)
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) setCurrentIndex((i) => i + 1)
  }

  async function handleFinish() {
    if (submitting) return
    setSubmitting(true)
    const spent = Math.round((Date.now() - startTime) / 1000)
    await submitTest(spent, timerConfig.durationMinutes * 60)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-gray-500">Yuklanmoqda...</div>
      </div>
    )
  }

  if (error && questions.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <div className="text-red-500">{error}</div>
        <button
          onClick={() => router.push('/')}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Bosh sahifaga qaytish
        </button>
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]
  if (!currentQuestion) return null

  const answeredCount = Object.values(answers).filter((a) => a !== null).length

  return (
    <div className="min-h-screen bg-gray-50 p-4 dark:bg-gray-900">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            {SECTION_NAMES[section]}
          </h1>
          <Timer
            totalSeconds={timerConfig.durationMinutes * 60}
            onExpire={handleExpire}
            isRunning={!submitting}
          />
        </div>

        <div className="mb-4">
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-2 rounded-full bg-blue-600 transition-all"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {currentIndex + 1} / {questions.length} savol
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            {currentQuestion.text}
          </h2>

          {currentQuestion.formula && (
            <Formula formula={currentQuestion.formula} />
          )}

          <div className="mt-4 space-y-3">
            {(Object.keys(currentQuestion.options) as QuestionOption[]).map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect(opt)}
                className={`flex w-full items-center gap-3 rounded-lg border-2 p-4 text-left transition-all ${
                  answers[currentQuestion.id] === opt
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                    : 'border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${
                    answers[currentQuestion.id] === opt
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                  }`}
                >
                  {opt}
                </span>
                <span className="text-gray-800 dark:text-gray-200">
                  {currentQuestion.options[opt]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="rounded-lg bg-gray-200 px-4 py-2 font-medium text-gray-700 disabled:opacity-40 dark:bg-gray-700 dark:text-gray-200"
          >
            ← Oldinga
          </button>

          <div className="text-sm text-gray-500">
            {answeredCount} / {questions.length} javob berildi
          </div>

          {currentIndex < questions.length - 1 ? (
            <button
              onClick={handleNext}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              Keyingi →
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={submitting}
              className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50"
            >
              {submitting ? 'Yakunlanmoqda...' : 'Testni yakunlash'}
            </button>
          )}
        </div>

        {currentIndex < questions.length - 1 && (
          <div className="mt-4 text-center">
            <button
              onClick={handleFinish}
              disabled={submitting}
              className="text-sm text-gray-500 underline hover:text-gray-700 disabled:opacity-50 dark:hover:text-gray-300"
            >
              Testni hozir yakunlash
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-8 w-8 rounded-full text-xs font-medium transition-all ${
                idx === currentIndex
                  ? 'bg-blue-600 text-white'
                  : answers[q.id]
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                  : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}