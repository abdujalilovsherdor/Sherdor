'use client'

import { useEffect, useState } from 'react'
import { formatTime, getUrgencyLevel } from '@/lib/timer'

interface TimerProps {
  totalSeconds: number
  onExpire: () => void
  isRunning: boolean
}

export default function Timer({ totalSeconds, onExpire, isRunning }: TimerProps) {
  const [remaining, setRemaining] = useState(totalSeconds)

  useEffect(() => {
    setRemaining(totalSeconds)
  }, [totalSeconds])

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          onExpire()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, onExpire])

  const urgency = getUrgencyLevel(remaining)
  const urgencyClass =
    urgency === 'critical'
      ? 'text-red-600 dark:text-red-400 animate-pulse'
      : urgency === 'warning'
      ? 'text-yellow-600 dark:text-yellow-400'
      : 'text-gray-700 dark:text-gray-200'

  return (
    <div className={`font-mono text-2xl font-bold tabular-nums ${urgencyClass}`}>
      {formatTime(remaining)}
    </div>
  )
}