import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './Nav.module.css'

const links = [
  { label: 'Sobre mí', target: 'sobre-mi' },
  { label: 'Habilidades', target: 'habilidades' },
  { label: 'Experiencia', target: 'timeline' },
  { label: 'Contacto', target: 'contacto' },
]

function scrollToContainer(sectionId: string, progress: number) {
  const container = document.querySelector(`[data-scroll-container="${sectionId}"]`) as HTMLElement | null
  if (container) {
    const scrollable = container.offsetHeight - window.innerHeight
    const top = container.offsetTop + scrollable * progress
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

function scrollToSection(target: string) {
  if (target === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  if (target === 'sobre-mi') {
    scrollToContainer('sobre-mi', 0.88)
    return
  }
  if (target === 'habilidades') {
    scrollToContainer('habilidades', 0.05)
    return
  }
  if (target === 'timeline') {
    const el = document.getElementById('timeline')
    if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
    return
  }
  if (target === 'contacto') {
    scrollToContainer('contacto', 0.88)
    return
  }
  const el = document.getElementById(target)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <button
        className={styles.logo}
        onClick={() => scrollToSection('inicio')}
        aria-label="Ir al inicio"
      >
        <span className={styles.logoAccent}>A</span>YF
      </button>

      <nav className={styles.links}>
        {links.map(l => (
          <button
            key={l.target}
            className={styles.link}
            onClick={() => scrollToSection(l.target)}
          >
            {l.label}
          </button>
        ))}
      </nav>

      <button className={styles.burger} onClick={() => setOpen(o => !o)} aria-label="Menú">
        <span className={open ? styles.burgerOpen : ''} />
        <span className={open ? styles.burgerOpen : ''} />
        <span className={open ? styles.burgerOpen : ''} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobile}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {links.map(l => (
              <button
                key={l.target}
                className={styles.mobileLink}
                onClick={() => { scrollToSection(l.target); setOpen(false) }}
              >
                {l.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
