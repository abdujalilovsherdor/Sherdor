import type { IQLevel } from './types'

const IQ_LEVELS: IQLevel[] = [
  {
    name: 'Boshlang‘ich',
    minScore: 80,
    maxScore: 99,
    description: 'Mantiqiy fikrlash asoslarini o‘zlashtirish kerak',
  },
  {
 name: 'O‘rtacha',
    minScore: 100,
    maxScore: 114,
    description: 'O‘rtacha aqliy rivojlanish darajasi',
  },
  {
    name: 'Yuqori',
    minScore: 115,
    maxScore: 129,
    description: 'Yuqori mantiqiy va tahliliy qobiliyatlar',
  },
  {
    name: 'Juda yuqori',
    minScore: 130,
    maxScore: 145,
    description: 'Ajoyib aqliy salohiyat va tezkor tahlil',
  },
]

export function calculateIQScore(percentage: number): number {
  if (percentage < 0 || percentage > 100) {
    throw new Error('Percentage must be between 0 and 100')
  }

  const minIQ = 80
  const maxIQ = 145
  const iq = Math.round(minIQ + (percentage / 100) * (maxIQ - minIQ))
  return Math.min(Math.max(iq, minIQ), maxIQ)
}

export function getIQLevel(iqScore: number): IQLevel {
  if (iqScore < 80 || iqScore > 145) {
    throw new Error('IQ score must be between 80 and 145')
  }

  const level = IQ_LEVELS.find(
    (l) => iqScore >= l.minScore && iqScore <= l.maxScore
  )

  if (!level) {
    return IQ_LEVELS[0]
  }

  return level
}

export function calculateIQResult(percentage: number): { score: number; level: IQLevel } {
  const score = calculateIQScore(percentage)
  const level = getIQLevel(score)
  return { score, level }
}

export function getIQLevelName(iqScore: number): string {
  return getIQLevel(iqScore).name
}

export { IQ_LEVELS }