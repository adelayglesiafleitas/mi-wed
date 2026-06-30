import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import styles from './Contact.module.css'

const links = [
  {
    icon: '✉',
    label: 'Email',
    value: 'adelayglesiafleitas@gmail.com',
    href: 'mailto:adelayglesiafleitas@gmail.com',
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: '/alejandro-de-la-yglesia-fleitas',
    href: 'https://www.linkedin.com/in/alejandro-de-la-yglesia-fleitas-984b491b6',
    external: true,
  },
  {
    icon: '☎',
    label: 'Teléfono',
    value: '+34 666 274 515',
    href: 'tel:+34666274515',
  },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contacto" className={styles.section} ref={ref}>
      {/* Watermark decorativo */}
      <div className={styles.watermark} aria-hidden>◉</div>

      <div className={styles.grid}>
        {/* Columna izquierda — texto */}
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.label}>04 — Contacto</p>

          <h2 className={styles.heading}>
            Hable<span className={styles.headingAccent}>mos</span>
          </h2>

          <div className={styles.divider} />

          <p className={styles.sub}>
            ¿Tenés un proyecto VFX,<br />
            una posición frontend<br />
            o simplemente querés conectar?
          </p>

          <p className={styles.location}>
            <span className={styles.dot} />
            Disponible · Madrid, España
          </p>
        </motion.div>

        {/* Columna derecha — links */}
        <div className={styles.right}>
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              className={styles.card}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
            >
              <span className={styles.cardIcon}>{l.icon}</span>
              <div className={styles.cardText}>
                <span className={styles.cardLabel}>{l.label}</span>
                <span className={styles.cardValue}>{l.value}</span>
              </div>
              <span className={styles.cardArrow}>→</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
