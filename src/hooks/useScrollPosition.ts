
import {
  useState,
  useRef,
  useCallback,
  useLayoutEffect,
} from 'react'

import type { RefObject } from 'react'

const SCROLL_TOLERANCE = 2

interface ScrollSnapshot {
  scrollLeft: number
  wasAtEnd: boolean
}

export function useScrollPosition(
  containerRef: RefObject<HTMLElement | null>,
  itemCount: number
) {
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollSnapshotRef =
    useRef<ScrollSnapshot | null>(null)

  // Calculate active index
  const handleScroll = useCallback(() => {
    const container = containerRef.current

    if (!container) return

    const maxScrollLeft =
      container.scrollWidth - container.clientWidth

    if (maxScrollLeft <= 0 || itemCount <= 1) {
      setActiveIndex(0)
      return
    }

    const progress = Math.max(
      0,
      Math.min(1, container.scrollLeft / maxScrollLeft)
    )

    const index = Math.round(
      progress * (itemCount - 1)
    )

    setActiveIndex(index)
  }, [containerRef, itemCount])

  // Capture scroll position before content changes
  const saveScrollPosition = useCallback(() => {
    const container = containerRef.current

    if (!container) return

    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    )

    scrollSnapshotRef.current = {
      scrollLeft: container.scrollLeft,
      wasAtEnd:
        maxScrollLeft > 0 &&
        maxScrollLeft - container.scrollLeft <=
          SCROLL_TOLERANCE,
    }
  }, [containerRef])

  // Restore position after content changes
  useLayoutEffect(() => {
    const container = containerRef.current

    if (!container) return

    const snapshot = scrollSnapshotRef.current

    if (snapshot) {
      const maxScrollLeft = Math.max(
        0,
        container.scrollWidth - container.clientWidth
      )

      container.scrollLeft = snapshot.wasAtEnd
        ? maxScrollLeft
        : Math.max(
            0,
            Math.min(
              snapshot.scrollLeft,
              maxScrollLeft
            )
          )

      scrollSnapshotRef.current = null
    }

    handleScroll()
  }, [containerRef, itemCount, handleScroll])

  // Observe viewport resizing
  useLayoutEffect(() => {
    const container = containerRef.current

    if (!container) return

    const observer = new ResizeObserver(handleScroll)

    observer.observe(container)

    return () => observer.disconnect()
  }, [containerRef, handleScroll])

  return {
    activeIndex,
    handleScroll,
    saveScrollPosition,
  }
}