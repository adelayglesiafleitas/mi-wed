import { useInView } from '../hooks/useInView'
import styles from './Timeline.module.css'

const items = [
  {
    year: '2025',
    period: 'Jul 2025 — Actualidad',
    role: 'Artista de Efectos Visuales',
    company: 'LALIVINGSTON PRODUCCIONES SL',
    location: 'Madrid, España',
    type: 'vfx',
    highlights: [
      'Largometrajes: Lionel (2025)',
      'Series de TV: That Night, La Coleccionista, La Ruta Vol.2: Ibiza, Nails',
      'Exhibiciones inmersivas: Awakening to Life (Córdoba), History of Money (Madrid), Eduardo Chillida VR (San Diego)',
    ],
  },
  {
    year: '2025',
    period: 'Abr 2025 — May 2025',
    role: 'Desarrollador Front-End',
    company: 'Punto Dev',
    location: 'Madrid, España · Híbrido',
    type: 'dev',
    highlights: [
      'Desarrollo front-end dentro del ecosistema de la empresa con React y diseño responsivo.',
    ],
  },
  {
    year: '2022',
    period: 'Feb 2022 — Ago 2024',
    role: 'Ingeniero Informático & Artista de VFX',
    company: 'REMACHEstudio',
    location: 'La Habana, Cuba',
    type: 'both',
    highlights: [
      'Pipeline de rigging, simulación y VFX para personajes y escenarios',
      'Plugins personalizados en MEL y Python sobre Maya para automatizar producción',
      'Sitio web oficial con React + React Router: remachestudio.vercel.app',
      'Modelado 3D, animación y composición VFX para largometrajes y videoclips',
      'Largometrajes: Fenómenos Naturales (2024), Una Noche con los Rolling Stones (2023), Aislados (2022), La Mujer Salvaje (2022)',
    ],
  },
  {
    year: '2019',
    period: 'Dic 2019 — Jul 2022',
    role: 'Ingeniero Informático & Artista de VFX',
    company: 'RTV Comercial',
    location: 'La Habana, Cuba',
    type: 'both',
    highlights: [
      'Pipeline de rigging y setup de personajes y escenarios para producciones audiovisuales',
      'Plugins en MEL y Python para automatizar procesos de producción',
      'Soluciones de diseño 3D y renderizado para largometrajes',
      'Sitio web promocional para Historia de dos Amantes (musical de Silvio Rodríguez)',
    ],
  },
  {
    year: '2010',
    period: 'Jun 2010 — 2018',
    role: 'Ingeniero Informático & Artista de VFX',
    company: 'ICAIC — Instituto Cubano del Arte e Industria Cinematográficos',
    location: 'La Habana, Cuba',
    type: 'vfx',
    highlights: [
      'Especialista en Rigging y Simulación; pipeline de personajes y escenarios',
      'Plugins en MEL y Python para automatizar flujos de trabajo en producción',
      'Largometrajes: Meñique ★ Premio Coral (Fest. Cine La Habana 2014), Omega 3 (Dir. Eduardo del Llano)',
      'Cortometrajes ★ Premio Coral: La Luna en el Jardín, Juan Quinquín, Mundo Sumergido, El Viaje, Los Dos Príncipes',
      'Videojuegos: Sagua: La Aldea Embrujada, La Superclaria, La Chivichana, Aventuras en la Manigua (Dir. Técnico), Cuba Kart',
    ],
  },
]

const typeLabel: Record<string, string> = {
  vfx: 'VFX',
  dev: 'DEV',
  both: 'VFX + DEV',
}

function TimelineItem({ item, index }: { item: typeof items[0]; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`${styles.item} ${isLeft ? styles.itemLeft : styles.itemRight} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.card}>
        <div className={styles.cardTop}>
          <span className={`${styles.badge} ${styles[`badge_${item.type}`]}`}>
            {typeLabel[item.type]}
          </span>
          <span className={styles.period}>{item.period}</span>
        </div>
        <h3 className={styles.role}>{item.role}</h3>
        <p className={styles.company}>{item.company} · <span className={styles.location}>{item.location}</span></p>
        <ul className={styles.highlights}>
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>
      <div className={styles.dot} />
      <div className={styles.yearLabel}>{item.year}</div>
    </div>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className={styles.section}>
      <div className={styles.container}>
        <p className={styles.label}>03 — Trayectoria</p>
        <h2 className={styles.heading}>Experiencia profesional</h2>

        <div className={styles.track}>
          <div className={styles.line} />
          {items.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
