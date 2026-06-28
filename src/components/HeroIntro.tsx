import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './HeroIntro.module.css'

export default function HeroIntro() {
  const [visible, setVisible] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const fallback = setTimeout(hide, 8000)
    v.addEventListener('ended', () => { clearTimeout(fallback); hide() })
    return () => clearTimeout(fallback)
  }, [])

  const hide = () => setVisible(false)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.overlay}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <video
            ref={videoRef}
            className={styles.video}
            src="/hero-video.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
          />
          <div className={styles.videoOverlay} />

          <motion.div
            className={styles.videoText}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            <span className={styles.videoName}>Alejandro</span>
            <span className={styles.videoSub}>Yglesia Fleitas</span>
          </motion.div>

          <motion.button
            className={styles.skip}
            onClick={hide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Saltar intro ↓
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
