'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Formula from '@/components/Formula'
import type { TestResult } from '@/lib/types'

const SECTION_NAMES: Record<string, string> = {
  iq: 'IQ Test',
  logic: 'Mantiqiy savollar',
  math: 'Matematika',
  physics: 'Fizika',
}

export default function ResultPage() {
  const router = useRouter()
  const [result, setResult] = useState<TestResult | null>(null)
  const [showAnalysis, setShowAnalysis] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem('testResult')
    if (stored) {
      try {
        setResult(JSON.parse(stored))
      } catch {
        router.push('/')
      }
    } else {
      router.push('/')
    }
  }, [router])

  if (!result) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-gray-500">Yuklanmoqda...</div>
      </div>
    )
  }

  const isIQ = result.section === 'iq'

  return (
    <div className="min-h-screen bg-gray-50 p-4 dark:bg-gray-900">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {SECTION_NAMES[result.section]} — Natija
          </h1>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {result.percentage}%
              </div>
              <div className="mt-1 text-sm text-gray-500">To‘g‘ri javoblar</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {result.correctCount}
              </div>
              <div className="mt-1 text-sm text-gray-500">To‘g‘ri</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">
                {result.incorrectCount}
              </div>
              <div className="mt-1 text-sm text-gray-500">Noto‘g‘ri</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-500">
                {result.unansweredCount}
              </div>
              <div className="mt-1 text-sm text-gray-500">Javobsiz</div>
            </div>
          </div>

          <div className="mt-4 border-t pt-4 text-center text-sm text-gray-500">
            Sarflangan vaqt:{' '}
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {Math.floor(result.timeSpentSeconds / 60)}:
              {String(result.timeSpentSeconds % 60).padStart(2, '0')}
            </span>{' '}
            / Jami:{' '}
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {Math.floor(result.totalTimeSeconds / 60)}:
              {String(result.totalTimeSeconds % 60).padStart(2, '0')}
            </span>
          </div>
        </div>

        {isIQ && result.iqScore !== undefined && (
          <div className="mt-6 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 p-6 text-white shadow-md">
            <div className="text-center">
              <div className="text-5xl font-bold">{result.iqScore}</div>
              <div className="mt-2 text-xl font-semibold">{result.iqLevel}</div>
              <div className="mt-1 text-sm opacity-80">IQ ballingiz</div>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => setShowAnalysis(!showAnalysis)}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
          >
            {showAnalysis ? 'Tahlilni yashirish' : 'Savollar tahlili'}
          </button>
          <button
            onClick={() => {
              sessionStorage.removeItem('testResult')
              router.push('/')
            }}
            className="flex-1 rounded-lg bg-gray-200 px-4 py-3 font-medium text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
          >
            Bosh sahifaga qaytish
          </button>
        </div>

        {showAnalysis && (
          <div className="mt-6 space-y-4">
            {result.questions.map((q, idx) => (
              <div
                key={q.questionId}
                className={`rounded-xl bg-white p-5 shadow-md dark:bg-gray-800 ${
                  q.isCorrect ? 'border-l-4 border-green-500' : 'border-l-4 border-red-500'
                }`}
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-500">
                    {idx + 1}-savol
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      q.isCorrect
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                    }`}
                  >
                    {q.isCorrect ? 'To‘g‘ri' : 'Noto‘g‘ri'}
                  </span>
                </div>
                <div className="mb-2 flex gap-4 text-sm">
                  <span>
                    Sizning javob:{' '}
                    <span
                      className={`font-bold ${
                        q.isCorrect ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {q.selectedOption ?? 'Javob yo‘q'}
                    </span>
                  </span>
                  <span>
                    To‘g‘ri javob:{' '}
                    <span className="font-bold text-green-600">
                      {q.correctOption}
                    </span>
                  </span>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  {q.explanation}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}