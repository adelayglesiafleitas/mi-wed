import { useEffect, useRef, useState } from 'react'
import { useTilt } from '../hooks/useTilt'
import styles from './ScrollTransition.module.css'

interface Props {
  img1: string
  img2: string
  heroContent: React.ReactNode
  aboutContent: React.ReactNode
  sectionId?: string
  /** Si es true, no hay fase hero — va directo a la transición (para Contact) */
  compact?: boolean
}

export default function ScrollTransition({ img1, img2, heroContent, aboutContent, sectionId, compact }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  const tilt = useTilt(3)

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      const scrolled = -rect.top
      setP(Math.min(1, Math.max(0, scrolled / total)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const tiltTransform = `perspective(1200px) rotateY(${tilt.rotateY}deg) rotateX(${tilt.rotateX}deg)`

  let heroOpacity: number
  let zoom1: number, scale1: number, opacity1: number
  let zoom2: number, scale2: number, opacity2: number
  let aboutOpacity: number, aboutY: number

  if (compact) {
    // Sin fase hero — zoom arranca desde el principio
    heroOpacity = 0
    zoom1 = Math.min(1, p / 0.5)
    scale1 = 1 + zoom1 * 6
    opacity1 = zoom1 < 0.55 ? 1 : 1 - (zoom1 - 0.55) / 0.45
    zoom2 = Math.min(1, Math.max(0, (p - 0.45) / 0.45))
    scale2 = 2.8 - zoom2 * 1.8
    opacity2 = Math.min(1, zoom2 * 2)
    aboutOpacity = Math.min(1, Math.max(0, (p - 0.65) / 0.25))
    aboutY = (1 - aboutOpacity) * 35
  } else {
    // hero (0→0.15) → zoom img1 (0.15→0.5) → img2 (0.45→0.72) → about (0.6→0.8) → hold (0.8→1)
    heroOpacity = p < 0.15 ? 1 : Math.max(0, 1 - (p - 0.15) / 0.15)
    zoom1 = Math.min(1, Math.max(0, (p - 0.15) / 0.35))
    scale1 = 1 + zoom1 * 6
    opacity1 = zoom1 < 0.55 ? 1 : 1 - (zoom1 - 0.55) / 0.45
    zoom2 = Math.min(1, Math.max(0, (p - 0.45) / 0.35))
    scale2 = 2.8 - zoom2 * 1.8
    opacity2 = Math.min(1, zoom2 * 2)
    aboutOpacity = Math.min(1, Math.max(0, (p - 0.6) / 0.2))
    aboutY = (1 - aboutOpacity) * 35
  }

  return (
    <div
      ref={containerRef}
      className={compact ? styles.containerCompact : styles.container}
      data-scroll-container={sectionId ?? 'default'}
    >
      <div className={styles.sticky}>

        {/* IMG 1 — con tilt de ratón */}
        <div
          className={styles.layer}
          style={{
            transform: `${tiltTransform} scale(${scale1})`,
            opacity: opacity1,
            zIndex: 1,
          }}
        >
          <img src={img1} alt="" className={styles.img} style={{ objectPosition: '38% center' }} />
          <div className={styles.overlayHero} />
        </div>

        {/* IMG 2 — con tilt de ratón */}
        <div
          className={styles.layer}
          style={{
            transform: `${tiltTransform} scale(${scale2})`,
            opacity: opacity2,
            zIndex: 2,
          }}
        >
          <img src={img2} alt="" className={styles.img} />
          <div className={styles.overlayAbout} />
        </div>

        {/* HERO CONTENT */}
        {!compact && (
          <div className={styles.heroContent} style={{ opacity: heroOpacity, zIndex: 5, pointerEvents: heroOpacity > 0.1 ? 'auto' : 'none' }}>
            {heroContent}
          </div>
        )}

        {/* ABOUT / SECTION CONTENT */}
        <div className={styles.aboutContent} style={{ opacity: aboutOpacity, transform: `translateY(${aboutY}px)`, zIndex: 6, pointerEvents: aboutOpacity > 0.5 ? 'auto' : 'none' }}>
          {aboutContent}
        </div>

      </div>
    </div>
  )
}
