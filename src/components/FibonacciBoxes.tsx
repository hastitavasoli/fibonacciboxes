
import { useState, useRef } from 'react'

import FibonacciBox from './FibonacciBox'
import BoxCountInput from './BoxCountInput'

import { generateFibonacci } from '../utils/fibonacci'
import { useDragScroll } from '../hooks/useDragScroll'
import { useScrollPosition } from '../hooks/useScrollPosition'

const MIN_BOXES = 10
const MAX_BOXES = 50
const DEFAULT_BOXES = 30

export default function FibonacciBoxes() {
  const [count, setCount] = useState(DEFAULT_BOXES)

  const [inputValue, setInputValue] = useState(
    String(DEFAULT_BOXES)
  )

  const containerRef = useRef<HTMLDivElement>(null)

  const numbers = generateFibonacci(count)

  const { isDragging, dragHandlers } =
    useDragScroll(containerRef)

  const {
    activeIndex,
    handleScroll,
    saveScrollPosition,
  } = useScrollPosition(containerRef, count)

  const handleCountChange = (value: string) => {
    setInputValue(value)

    const nextCount = Number(value)

    const isValid =
      Number.isInteger(nextCount) &&
      nextCount >= MIN_BOXES &&
      nextCount <= MAX_BOXES

    if (!isValid || nextCount === count) return

    saveScrollPosition()

    setCount(nextCount)
  }

  const handleInputBlur = () => {
    setInputValue(String(count))
  }

  return (
    <section className="w-full max-w-5xl min-w-0">
      <BoxCountInput
        value={inputValue}
        min={MIN_BOXES}
        max={MAX_BOXES}
        onChange={handleCountChange}
        onBlur={handleInputBlur}
      />

      <div
        ref={containerRef}
        onScroll={handleScroll}
        tabIndex={0}
        role="region"
        aria-label="Fibonacci boxes"
        className="
          fibonacci-scrollbar
          w-fit max-w-full overflow-x-auto
          rounded-xl bg-white shadow-lg mx-auto
        "
      >
        <div
          {...dragHandlers}
          className={`
            flex w-max gap-5 px-7 pt-7 pb-8
            select-none
            ${
              isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
            }
          `}
        >
          {numbers.map((value, index) => (
            <FibonacciBox
              key={index}
              value={value}
              isActive={activeIndex === index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}