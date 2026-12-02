import { describe, it, expect } from 'vitest'
import {
  calculateIQScore,
  getIQLevel,
  calculateIQResult,
  getIQLevelName,
  IQ_LEVELS,
} from '@/lib/iq'

describe('calculateIQScore', () => {
  it('0% foizda minimum IQ 80 qaytaradi', () => {
    expect(calculateIQScore(0)).toBe(80)
  })

  it('100% foizda maksimum IQ 145 qaytaradi', () => {
    expect(calculateIQScore(100)).toBe(145)
  })

  it('50% foizda o‘rtacha IQ 112.5 -> 113 qaytaradi', () => {
    expect(calculateIQScore(50)).toBe(113)
  })

  it('25% foizda 96.25 -> 96 qaytaradi', () => {
    expect(calculateIQScore(25)).toBe(96)
  })

  it('75% foizda 128.75 -> 129 qaytaradi', () => {
    expect(calculateIQScore(75)).toBe(129)
  })

  it('manfiy foiz uchun xato beradi', () => {
    expect(() => calculateIQScore(-1)).toThrow('Percentage must be between 0 and 100')
  })

  it('100 dan katta foiz uchun xato beradi', () => {
    expect(() => calculateIQScore(101)).toThrow('Percentage must be between 0 and 100')
  })
})

describe('getIQLevel', () => {
  it('80-99 oralig‘ida Boshlang‘ich daraja qaytaradi', () => {
    expect(getIQLevel(80).name).toBe('Boshlang‘ich')
    expect(getIQLevel(90).name).toBe('Boshlang‘ich')
    expect(getIQLevel(99).name).toBe('Boshlang‘ich')
  })

  it('100-114 oralig‘ida O‘rtacha daraja qaytaradi', () => {
    expect(getIQLevel(100).name).toBe('O‘rtacha')
    expect(getIQLevel(107).name).toBe('O‘rtacha')
    expect(getIQLevel(114).name).toBe('O‘rtacha')
  })

  it('115-129 oralig‘ida Yuqori daraja qaytaradi', () => {
    expect(getIQLevel(115).name).toBe('Yuqori')
    expect(getIQLevel(122).name).toBe('Yuqori')
    expect(getIQLevel(129).name).toBe('Yuqori')
  })

  it('130-145 oralig‘ida Juda yuqori daraja qaytaradi', () => {
    expect(getIQLevel(130).name).toBe('Juda yuqori')
    expect(getIQLevel(137).name).toBe('Juda yuqori')
    expect(getIQLevel(145).name).toBe('Juda yuqori')
  })

  it('80 dan kichik IQ uchun xato beradi', () => {
    expect(() => getIQLevel(79)).toThrow('IQ score must be between 80 and 145')
  })

  it('145 dan katta IQ uchun xato beradi', () => {
    expect(() => getIQLevel(146)).toThrow('IQ score must be between 80 and 145')
  })

  it('daraja nomi va tavsifini to‘g‘ri qaytaradi', () => {
    const level = getIQLevel(120)
    expect(level.name).toBe('Yuqori')
    expect(level.description).toBe('Yuqori mantiqiy va tahliliy qobiliyatlar')
    expect(level.minScore).toBe(115)
    expect(level.maxScore).toBe(129)
  })
})

describe('calculateIQResult', () => {
  it('foiz va IQ natijasini birgalikda qaytaradi', () => {
    const result = calculateIQResult(100)
    expect(result.score).toBe(145)
    expect(result.level.name).toBe('Juda yuqori')
  })

  it('0% foizda Boshlang‘ich daraja qaytaradi', () => {
    const result = calculateIQResult(0)
    expect(result.score).toBe(80)
    expect(result.level.name).toBe('Boshlang‘ich')
  })

  it('50% foizda O‘rtacha daraja qaytaradi', () => {
    const result = calculateIQResult(50)
    expect(result.score).toBe(113)
    expect(result.level.name).toBe('O‘rtacha')
  })
})

describe('getIQLevelName', () => {
  it('IQ ball bo‘yicha daraja nomini qaytaradi', () => {
    expect(getIQLevelName(80)).toBe('Boshlang‘ich')
    expect(getIQLevelName(100)).toBe('O‘rtacha')
    expect(getIQLevelName(115)).toBe('Yuqori')
    expect(getIQLevelName(130)).toBe('Juda yuqori')
    expect(getIQLevelName(145)).toBe('Juda yuqori')
  })
})

describe('IQ_LEVELS', () => {
  it('4 ta daraja mavjud', () => {
    expect(IQ_LEVELS).toHaveLength(4)
  })

  it('darajalar to‘g‘ri tartiblangan', () => {
    expect(IQ_LEVELS[0].minScore).toBe(80)
    expect(IQ_LEVELS[1].minScore).toBe(100)
    expect(IQ_LEVELS[2].minScore).toBe(115)
    expect(IQ_LEVELS[3].minScore).toBe(130)
  })

  it('har bir darajada nom va tavsif mavjud', () => {
    IQ_LEVELS.forEach((level) => {
      expect(level.name).toBeTruthy()
      expect(level.description).toBeTruthy()
      expect(level.minScore).toBeLessThanOrEqual(level.maxScore)
    })
  })
})