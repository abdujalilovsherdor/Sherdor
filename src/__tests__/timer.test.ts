import { describe, it, expect } from 'vitest'
import {
  getTimerConfig,
  createTimerState,
  startTimer,
  stopTimer,
  tickTimer,
  formatTime,
  calculateTimeSpent,
  isTimeExpired,
  getUrgencyLevel,
  TIMER_CONFIGS,
} from '@/lib/timer'

describe('getTimerConfig', () => {
  it('IQ bo‘lim uchun 12 daqiqa qaytaradi', () => {
    const config = getTimerConfig('iq')
    expect(config.durationMinutes).toBe(12)
    expect(config.section).toBe('iq')
  })

  it('Mantiq bo‘lim uchun 10 daqiqa qaytaradi', () => {
    const config = getTimerConfig('logic')
    expect(config.durationMinutes).toBe(10)
    expect(config.section).toBe('logic')
  })

  it('Matematika bo‘lim uchun 12 daqiqa qaytaradi', () => {
    const config = getTimerConfig('math')
    expect(config.durationMinutes).toBe(12)
  })

  it('Fizika bo‘lim uchun 12 daqiqa qaytaradi', () => {
    const config = getTimerConfig('physics')
    expect(config.durationMinutes).toBe(12)
  })
})

describe('createTimerState', () => {
  it('boshlang‘ich holat to‘g‘ri yaratiladi', () => {
    const state = createTimerState('iq')
    expect(state.remainingSeconds).toBe(720)
    expect(state.totalSeconds).toBe(720)
    expect(state.isRunning).toBe(false)
    expect(state.isExpired).toBe(false)
  })

  it('logic bo‘lim uchun 600 soniya', () => {
    const state = createTimerState('logic')
    expect(state.remainingSeconds).toBe(600)
  })
})

describe('startTimer', () => {
  it('taymerni ishga tushiradi', () => {
    const state = createTimerState('iq')
    const started = startTimer(state)
    expect(started.isRunning).toBe(true)
  })

  it('boshlang‘ich holatni o‘zgartirmaydi', () => {
    const state = createTimerState('iq')
    const started = startTimer(state)
    expect(started.remainingSeconds).toBe(720)
  })
})

describe('stopTimer', () => {
  it('taymerni to‘xtatadi', () => {
    const state = { ...createTimerState('iq'), isRunning: true }
    const stopped = stopTimer(state)
    expect(stopped.isRunning).toBe(false)
  })

  it('qolgan vaqtni saqlaydi', () => {
    const state = { ...createTimerState('iq'), isRunning: true, remainingSeconds: 500 }
    const stopped = stopTimer(state)
    expect(stopped.remainingSeconds).toBe(500)
  })
})

describe('tickTimer', () => {
  it('ishlayotgan taymerda 1 soniya kamayadi', () => {
    const state = { ...createTimerState('iq'), isRunning: true }
    const ticked = tickTimer(state)
    expect(ticked.remainingSeconds).toBe(719)
    expect(ticked.isRunning).toBe(true)
    expect(ticked.isExpired).toBe(false)
  })

  it('to‘xtagan taymerda o‘zgarmaydi', () => {
    const state = createTimerState('iq')
    const ticked = tickTimer(state)
    expect(ticked.remainingSeconds).toBe(720)
  })

  it('muddati tugagan taymerda o‘zgarmaydi', () => {
    const state = { ...createTimerState('iq'), isRunning: true, isExpired: true }
    const ticked = tickTimer(state)
    expect(ticked.remainingSeconds).toBe(720)
  })

  it('0 ga yetganda isExpired true bo‘ladi', () => {
    const state = { ...createTimerState('iq'), isRunning: true, remainingSeconds: 1 }
    const ticked = tickTimer(state)
    expect(ticked.remainingSeconds).toBe(0)
    expect(ticked.isExpired).toBe(true)
    expect(ticked.isRunning).toBe(false)
  })

  it('0 dan kichik bo‘lmaydi', () => {
    const state = { ...createTimerState('logic'), isRunning: true, remainingSeconds: 1 }
    const ticked = tickTimer(state)
    expect(ticked.remainingSeconds).toBe(0)
  })
})

describe('formatTime', () => {
  it('soniyani MM:SS formatiga o‘tkazadi', () => {
    expect(formatTime(720)).toBe('12:00')
    expect(formatTime(600)).toBe('10:00')
    expect(formatTime(65)).toBe('01:05')
    expect(formatTime(0)).toBe('00:00')
    expect(formatTime(59)).toBe('00:59')
  })

  it('bir xonali soniyalarni to‘ldiradi', () => {
    expect(formatTime(5)).toBe('00:05')
    expect(formatTime(125)).toBe('02:05')
  })
})

describe('calculateTimeSpent', () => {
  it('sarflangan vaqtni hisoblaydi', () => {
    expect(calculateTimeSpent(720, 500)).toBe(220)
    expect(calculateTimeSpent(720, 0)).toBe(720)
    expect(calculateTimeSpent(720, 720)).toBe(0)
  })

  it('manfiy natija qaytarmaydi', () => {
    expect(calculateTimeSpent(720, 800)).toBe(0)
  })
})

describe('isTimeExpired', () => {
  it('isExpired true bo‘lsa true qaytaradi', () => {
    const state = { ...createTimerState('iq'), isExpired: true }
    expect(isTimeExpired(state)).toBe(true)
  })

  it('remainingSeconds 0 bo‘lsa true qaytaradi', () => {
    const state = { ...createTimerState('iq'), remainingSeconds: 0 }
    expect(isTimeExpired(state)).toBe(true)
  })

  it('normal holatda false qaytaradi', () => {
    const state = createTimerState('iq')
    expect(isTimeExpired(state)).toBe(false)
  })
})

describe('getUrgencyLevel', () => {
  it('60 soniya yoki undan kam bo‘lsa critical', () => {
    expect(getUrgencyLevel(60)).toBe('critical')
    expect(getUrgencyLevel(30)).toBe('critical')
    expect(getUrgencyLevel(0)).toBe('critical')
  })

  it('61-120 soniya orasida warning', () => {
    expect(getUrgencyLevel(61)).toBe('warning')
    expect(getUrgencyLevel(90)).toBe('warning')
    expect(getUrgencyLevel(120)).toBe('warning')
  })

  it('120 dan yuqori bo‘lsa normal', () => {
    expect(getUrgencyLevel(121)).toBe('normal')
    expect(getUrgencyLevel(300)).toBe('normal')
  })
})

describe('TIMER_CONFIGS', () => {
  it('barcha bo‘limlar konfiguratsiyasi mavjud', () => {
    expect(TIMER_CONFIGS.iq).toBeDefined()
    expect(TIMER_CONFIGS.logic).toBeDefined()
    expect(TIMER_CONFIGS.math).toBeDefined()
    expect(TIMER_CONFIGS.physics).toBeDefined()
  })

  it('IQ va Matematika/Fizika 12 daqiqa', () => {
    expect(TIMER_CONFIGS.iq.durationMinutes).toBe(12)
    expect(TIMER_CONFIGS.math.durationMinutes).toBe(12)
    expect(TIMER_CONFIGS.physics.durationMinutes).toBe(12)
  })

  it('Mantiq 10 daqiqa', () => {
    expect(TIMER_CONFIGS.logic.durationMinutes).toBe(10)
  })
})