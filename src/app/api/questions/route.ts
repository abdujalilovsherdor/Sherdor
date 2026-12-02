import { NextRequest, NextResponse } from 'next/server'
import { getQuestionsBySection } from '@/lib/questions'

export async function GET(request: NextRequest) {
  const section = request.nextUrl.searchParams.get('section')

  if (!section || !['iq', 'logic', 'math', 'physics'].includes(section)) {
    return NextResponse.json(
      { error: 'Invalid section. Use: iq, logic, math, physics' },
      { status: 400 }
    )
  }

  const questions = getQuestionsBySection(section)

  if (questions.length === 0) {
    return NextResponse.json(
      { error: 'No questions found for this section' },
      { status: 404 }
    )
  }

  const safeQuestions = questions.map((q) => ({
    id: q.id,
    section: q.section,
    text: q.text,
    formula: q.formula ?? null,
    options: q.options,
  }))

  return NextResponse.json(
    { section, questions: safeQuestions, total: safeQuestions.length },
    { status: 200 }
  )
}