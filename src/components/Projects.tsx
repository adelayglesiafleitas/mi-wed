import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'REMACHEstudio — Portal Web',
    desc: 'Portal oficial del estudio VFX REMACHEstudio. Interfaz rápida y responsive con galerías de proyectos audiovisuales, blog y contacto. Lazy loading, React Player y despliegue en Vercel con dominio propio.',
    tags: ['React', 'TypeScript', 'CSS3', 'React Player', 'Vercel'],
    url: 'https://www.remachestudio.com/',
    type: 'Web',
  },
  {
    title: 'Idalo El Bar — Menú interactivo',
    desc: 'Plataforma web interactiva para exploración de menús gastronómicos. Optimizada para móviles y escritorio con animaciones fluidas.',
    tags: ['React', 'TypeScript', 'Framer Motion'],
    url: 'https://idalo-bar.vercel.app/',
    type: 'Web',
  },
  {
    title: 'Lionel — Largometraje (2025)',
    desc: 'Artista VFX en producción activa. Rigging de personajes, composición y efectos visuales para largometraje en LALIVINGSTON PRODUCCIONES SL.',
    tags: ['Maya', 'Nuke', 'Rigging', 'VFX', 'Composición'],
    url: null,
    type: 'VFX',
  },
  {
    title: 'Awakening to Life — Inmersive Experience',
    desc: 'Exhibición inmersiva "Ancient Egypt" (Córdoba, 2025). Efectos visuales y animación 3D para instalación de gran formato.',
    tags: ['VFX', 'Animación 3D', 'Maya', 'After Effects'],
    url: null,
    type: 'VFX',
  },
  {
    title: 'Todo App con React',
    desc: 'Aplicación de gestión de tareas con React. Reto de Frontend Mentor con tema claro/oscuro, drag & drop y persistencia local.',
    tags: ['React', 'CSS3'],
    url: 'https://todo-react-app-steel.vercel.app/',
    type: 'Web',
  },
  {
    title: 'Todo List — LitElement',
    desc: 'Aplicación de gestión de tareas construida con LitElement y Vite. Exploración de Web Components modernos.',
    tags: ['LitElement', 'Vite', 'TypeScript'],
    url: 'https://todo-lit.vercel.app/',
    type: 'Web',
  },
]

export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section id="proyectos" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          03 — Proyectos
        </motion.div>

        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Trabajo seleccionado
        </motion.h2>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className={styles.card}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
            >
              <div className={styles.cardTop}>
                <span className={`${styles.badge} ${p.type === 'VFX' ? styles.badgeVfx : styles.badgeWeb}`}>
                  {p.type}
                </span>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
                    ↗
                  </a>
                )}
              </div>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.desc}</p>
              <div className={styles.tags}>
                {p.tags.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
