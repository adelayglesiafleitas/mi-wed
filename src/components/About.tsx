import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import styles from './About.module.css'

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="sobre-mi" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          01 — Sobre mí
        </motion.div>

        <div className={styles.grid}>
          <motion.div
            className={styles.text}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className={styles.heading}>
              Donde el arte<br />y el código se unen
            </h2>
            <p>
              Soy Ingeniero Informático especializado en la intersección del desarrollo frontend y
              los efectos visuales. Con más de 15 años de experiencia, he trabajado en
              largometrajes, series de TV, videojuegos y experiencias inmersivas, siempre
              combinando rigor técnico con visión artística.
            </p>
            <p>
              Actualmente en <strong>LALIVINGSTON PRODUCCIONES SL</strong> (Madrid), donde
              participo como Artista VFX en producciones como <em>Lionel</em> (2025) y
              exhibiciones inmersivas internacionales, mientras mantengo mi trabajo como
              desarrollador React.
            </p>
            <p>
              Mi mayor diferencial es entender tanto el pipeline de producción audiovisual como
              el ciclo de desarrollo web — lo que me permite crear soluciones que conectan ambos
              mundos.
            </p>
          </motion.div>

          <motion.div
            className={styles.cards}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {[
              { num: '15+', desc: 'años en VFX & Rigging' },
              { num: '5+', desc: 'años en Frontend React' },
              { num: '20+', desc: 'producciones audiovisuales' },
              { num: '3', desc: 'países: Cuba · España · SD' },
            ].map(item => (
              <div key={item.num} className={styles.card}>
                <span className={styles.cardNum}>{item.num}</span>
                <span className={styles.cardDesc}>{item.desc}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
