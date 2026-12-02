'use client'

import { useEffect, useRef } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface FormulaProps {
  formula: string
  displayMode?: boolean
}

export default function Formula({ formula, displayMode = true }: FormulaProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current && formula) {
      try {
        katex.render(formula, containerRef.current, {
          displayMode,
          throwOnError: false,
        })
      } catch (error) {
        if (containerRef.current) {
          containerRef.current.textContent = formula
        }
      }
    }
  }, [formula, displayMode])

  return <div ref={containerRef} className="my-2" />
}