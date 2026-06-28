import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import styles from './Contact.module.css'

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contacto" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          04 — Contacto
        </motion.div>

        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Hablemos
        </motion.h2>

        <motion.p
          className={styles.sub}
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          ¿Tenés un proyecto VFX, una posición frontend o simplemente querés conectar?<br />
          Estoy disponible para nuevas oportunidades desde Madrid.
        </motion.p>

        <motion.div
          className={styles.links}
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a href="mailto:adelayglesiafleitas@gmail.com" className={styles.link}>
            <span className={styles.linkIcon}>✉</span>
            <span>adelayglesiafleitas@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/alejandro-de-la-yglesia-fleitas-984b491b6"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span className={styles.linkIcon}>in</span>
            <span>LinkedIn</span>
          </a>
          <a href="tel:+34666274515" className={styles.link}>
            <span className={styles.linkIcon}>☎</span>
            <span>+34 666 274 515</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
