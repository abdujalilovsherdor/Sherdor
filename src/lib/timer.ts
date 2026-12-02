import type { TestSection, TimerConfig, TimerState } from './types'

const TIMER_CONFIGS: Record<TestSection, TimerConfig> = {
  iq: { section: 'iq', durationMinutes: 12 },
  logic: { section: 'logic', durationMinutes: 10 },
  math: { section: 'math', durationMinutes: 12 },
  physics: { section: 'physics', durationMinutes: 12 },
}

export function getTimerConfig(section: TestSection): TimerConfig {
  return TIMER_CONFIGS[section]
}

export function createTimerState(section: TestSection): TimerState {
  const config = getTimerConfig(section)
  const totalSeconds = config.durationMinutes * 60
  return {
    remainingSeconds: totalSeconds,
    totalSeconds,
    isRunning: false,
    isExpired: false,
  }
}

export function startTimer(state: TimerState): TimerState {
  return { ...state, isRunning: true }
}

export function stopTimer(state: TimerState): TimerState {
  return { ...state, isRunning: false }
}

export function tickTimer(state: TimerState): TimerState {
  if (!state.isRunning || state.isExpired) {
    return state
  }

  const newRemaining = Math.max(0, state.remainingSeconds - 1)
  const isExpired = newRemaining === 0

  return {
    ...state,
    remainingSeconds: newRemaining,
    isRunning: !isExpired,
    isExpired,
  }
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

export function calculateTimeSpent(totalSeconds: number, remainingSeconds: number): number {
  return Math.max(0, totalSeconds - remainingSeconds)
}

export function isTimeExpired(state: TimerState): boolean {
  return state.isExpired || state.remainingSeconds === 0
}

export function getUrgencyLevel(remainingSeconds: number): 'normal' | 'warning' | 'critical' {
  if (remainingSeconds <= 60) return 'critical'
  if (remainingSeconds <= 120) return 'warning'
  return 'normal'
}

export { TIMER_CONFIGS }