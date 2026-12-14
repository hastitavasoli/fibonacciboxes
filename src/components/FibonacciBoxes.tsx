import {
  useState,
  useRef,
  useLayoutEffect,
  useCallback,
} from 'react'

import type { PointerEvent } from 'react'

import FibonacciBox from './FibonacciBox'
import BoxCountInput from './BoxCountInput'
import { generateFibonacci } from '../utils/fibonacci'

const MIN_BOXES = 10
const MAX_BOXES = 50
const DEFAULT_BOXES = 30
const SCROLL_TOLERANCE = 2

export default function FibonacciBoxes() {
  const [count, setCount] = useState(DEFAULT_BOXES)
  const [inputValue, setInputValue] = useState(
    String(DEFAULT_BOXES)
  )
  const [activeIndex, setActiveIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)

  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
  })

  const scrollSnapshotRef = useRef({
    scrollLeft: 0,
    wasAtEnd: false,
  })

  const numbers = generateFibonacci(count)

  // Calculate active box based on scroll position
  const handleScroll = useCallback(() => {
    const container = containerRef.current

    if (!container) return

    const maxScrollLeft =
      container.scrollWidth - container.clientWidth

    if (maxScrollLeft <= 0) {
      setActiveIndex(0)
      return
    }

    const progress = Math.max(
      0,
      Math.min(1, container.scrollLeft / maxScrollLeft)
    )

    const index = Math.round(progress * (count - 1))

    setActiveIndex(index)
  }, [count])

  // Handle number of boxes
  const handleCountChange = (value: string) => {
    setInputValue(value)

    const nextCount = Number(value)

    const isValid =
      Number.isInteger(nextCount) &&
      nextCount >= MIN_BOXES &&
      nextCount <= MAX_BOXES

    if (!isValid || nextCount === count) return

    const container = containerRef.current

    // Save scroll position before updating the DOM
    if (container) {
      const maxScrollLeft =
        container.scrollWidth - container.clientWidth

      scrollSnapshotRef.current = {
        scrollLeft: container.scrollLeft,
        wasAtEnd:
          maxScrollLeft > 0 &&
          maxScrollLeft - container.scrollLeft <=
            SCROLL_TOLERANCE,
      }
    }

    setCount(nextCount)
  }

  const handleInputBlur = () => {
    setInputValue(String(count))
  }

  // Start dragging
  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const container = containerRef.current

    if (!container) return

    if (
      event.pointerType !== 'mouse' ||
      event.button !== 0
    ) {
      return
    }

    dragRef.current = {
      isDragging: true,
      startX: event.clientX,
      startScrollLeft: container.scrollLeft,
    }

    setIsDragging(true)

    event.currentTarget.setPointerCapture(
      event.pointerId
    )

    event.preventDefault()
  }

  // Move while dragging
  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const container = containerRef.current

    if (!container || !dragRef.current.isDragging) {
      return
    }

    const distance =
      event.clientX - dragRef.current.startX

    container.scrollLeft =
      dragRef.current.startScrollLeft - distance
  }

  // Stop dragging
  const handlePointerUp = () => {
    dragRef.current.isDragging = false
    setIsDragging(false)
  }

  // Restore scroll position after count changes
  useLayoutEffect(() => {
    const container = containerRef.current

    if (!container) return

    const { scrollLeft, wasAtEnd } =
      scrollSnapshotRef.current

    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    )

    container.scrollLeft = wasAtEnd
      ? maxScrollLeft
      : Math.max(0, Math.min(scrollLeft, maxScrollLeft))

    handleScroll()
  }, [count, handleScroll])

  // Recalculate active box when container resizes
  useLayoutEffect(() => {
    const container = containerRef.current

    if (!container) return

    const observer = new ResizeObserver(handleScroll)

    observer.observe(container)

    return () => observer.disconnect()
  }, [handleScroll])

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
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
          className={`
            flex w-max gap-5 px-7 py-4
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