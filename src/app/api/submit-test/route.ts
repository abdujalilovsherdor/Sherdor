import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.section || !['iq', 'logic', 'math', 'physics'].includes(body.section)) {
      return NextResponse.json({ error: 'Invalid section' }, { status: 400 })
    }

    if (!Array.isArray(body.answers)) {
      return NextResponse.json({ error: 'Answers must be an array' }, { status: 400 })
    }

    return NextResponse.json(
      { message: 'Test submitted successfully', section: body.section },
      { status: 200 }
    )
  } catch (error) {
    console.error('Submit error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}