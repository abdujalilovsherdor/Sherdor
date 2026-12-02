import { NextRequest, NextResponse } from 'next/server'
import { calculateTestResult, validateAnswerPayload } from '@/lib/scoring'
import { calculateIQResult } from '@/lib/iq'
import { getQuestionsBySection } from '@/lib/questions'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateAnswerPayload(body)
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error ?? 'Invalid payload' },
        { status: 400 }
      )
    }

    const { section, answers, timeSpentSeconds, totalTimeSeconds } = body
    const questions = getQuestionsBySection(section)

    if (questions.length === 0) {
      return NextResponse.json(
        { error: 'Section not found' },
        { status: 404 }
      )
    }

    const result = calculateTestResult(
      section,
      questions,
      answers,
      timeSpentSeconds,
      totalTimeSeconds
    )

    if (section === 'iq') {
      const iqResult = calculateIQResult(result.percentage)
      result.iqScore = iqResult.score
      result.iqLevel = iqResult.level.name
    }

    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error('Grade error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}