import { useEffect, useRef, useState } from 'react'

interface Tilt { rotateX: number; rotateY: number; x: number; y: number }

export function useTilt(strength = 12) {
  const [tilt, setTilt] = useState<Tilt>({ rotateX: 0, rotateY: 0, x: 0, y: 0 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        const cx = window.innerWidth / 2
        const cy = window.innerHeight / 2
        const dx = (e.clientX - cx) / cx   // -1 a 1
        const dy = (e.clientY - cy) / cy   // -1 a 1

        setTilt({
          rotateY: dx * strength,
          rotateX: -dy * (strength * 0.6),
          x: dx,
          y: dy,
        })
      })
    }

    const onLeave = () => {
      cancelAnimationFrame(rafRef.current)
      // vuelve al centro suavemente via CSS transition
      setTilt({ rotateX: 0, rotateY: 0, x: 0, y: 0 })
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafRef.current)
    }
  }, [strength])

  return tilt
}
