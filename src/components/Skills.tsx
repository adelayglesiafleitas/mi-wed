import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import LogoCarousel from './LogoCarousel'
import styles from './Skills.module.css'

const groups = [
  {
    category: 'Frontend',
    items: ['React 18+', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'SASS', 'Framer Motion', 'Redux Toolkit', 'Vite / Webpack', 'Next.js'],
  },
  {
    category: 'VFX & 3D',
    items: ['Maya (Rigging avanzado)', 'Nuke (Composición)', 'Houdini', 'ZBrush', 'After Effects', 'Rotoscopía & Tracking'],
  },
  {
    category: 'Programación',
    items: ['Python', 'MEL', 'Node.js', 'RESTful APIs', 'Git / GitHub', 'Cypress / Jest'],
  },
  {
    category: 'Herramientas',
    items: ['Vercel', 'Adobe Photoshop', 'ESLint / Prettier', 'Scrum / Agile', 'Linux / Windows'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="habilidades" className={styles.section} ref={ref}>
      <LogoCarousel />
      <div className={styles.container}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          02 — Habilidades
        </motion.div>

        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Stack técnico
        </motion.h2>

        <div className={styles.grid}>
          {groups.map((group, gi) => (
            <motion.div
              key={group.category}
              className={styles.group}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + gi * 0.1 }}
            >
              <h3 className={styles.groupTitle}>{group.category}</h3>
              <div className={styles.tags}>
                {group.items.map(item => (
                  <span key={item} className={styles.tag}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
