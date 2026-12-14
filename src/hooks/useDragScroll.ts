
import { useState, useRef } from 'react'
import type { RefObject, PointerEvent } from 'react'

interface DragState {
  pointerId: number
  startX: number
  startScrollLeft: number
}

export function useDragScroll(
  containerRef: RefObject<HTMLElement | null>
) {
  const [isDragging, setIsDragging] = useState(false)

  const dragRef = useRef<DragState | null>(null)

  const handlePointerDown = (
    event: PointerEvent<HTMLElement>
  ) => {
    const container = containerRef.current

    if (
      !container ||
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      dragRef.current
    ) {
      return
    }

    if (container.scrollWidth <= container.clientWidth) {
      return
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: container.scrollLeft,
    }

    event.currentTarget.setPointerCapture(
      event.pointerId
    )

    setIsDragging(true)

    event.preventDefault()
  }

  const handlePointerMove = (
    event: PointerEvent<HTMLElement>
  ) => {
    const container = containerRef.current
    const drag = dragRef.current

    if (
      !container ||
      !drag ||
      drag.pointerId !== event.pointerId
    ) {
      return
    }

    const distance = event.clientX - drag.startX

    container.scrollLeft =
      drag.startScrollLeft - distance
  }

  const handlePointerEnd = (
    event: PointerEvent<HTMLElement>
  ) => {
    if (
      dragRef.current?.pointerId !== event.pointerId
    ) {
      return
    }

    dragRef.current = null
    setIsDragging(false)

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      )
    }
  }

  return {
    isDragging,
    dragHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onLostPointerCapture: handlePointerEnd,
    },
  }
}