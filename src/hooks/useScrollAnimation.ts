import { useInView } from 'motion/react'
import { useRef } from 'react'

export function useScrollAnimation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return { ref, isInView }
}