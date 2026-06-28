import { useTilt } from '../hooks/useTilt'
import styles from './Hero.module.css'

interface HeroProps { photoSrc?: string }

export default function Hero({ photoSrc }: HeroProps) {
  const tilt = useTilt(4)

  const photoStyle = {
    transform: `perspective(1400px) rotateY(${tilt.rotateY}deg) rotateX(${tilt.rotateX}deg) scale(1.03)`,
    transition: 'transform 0.25s ease-out',
  }

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.scene}>

        {/* FOTO */}
        {photoSrc && (
          <div className={styles.photoBg} style={photoStyle}>
            <img src={photoSrc} alt="" className={styles.photo} />
            <div className={styles.photoOverlayLeft} />
            <div className={styles.photoOverlayRight} />
            <div className={styles.photoOverlayBottom} />
          </div>
        )}

        {/* LETRA GIGANTE de fondo */}
        <div className={styles.bigLetter} aria-hidden>A</div>

        {/* LABEL VERTICAL */}
        <div className={styles.sideLabel} aria-hidden>
          <span>[ AYF · PORTFOLIO ]</span>
        </div>

        {/* CONTENIDO */}
        <div className={styles.content}>

          <div className={styles.heading}>
            <p className={styles.headingSmall}>艺术家 · 工程师</p>
            <h1 className={styles.headingBig}>
              Alejandro<br />
              <em>Yglesia</em>
            </h1>
            <p className={styles.headingDistort}>FLEITAS</p>
          </div>

          <div className={styles.divider}>
            <span>//////</span>
            <span>VFX</span>
            <span className={styles.divIcon}>◉</span>
            <span>→</span>
            <span>DEV / PROFILE</span>
            <span>//////</span>
          </div>

          <div className={styles.bioBlock}>
            <p>
              Ingeniero Informático especializado en la intersección del cine y el código.
              +15 años en rigging, VFX y composición para largometrajes y series.
            </p>
            <p>
              Desarrollador Frontend React con experiencia en producción —
              construyendo interfaces de alto rendimiento desde Madrid, España.
            </p>
          </div>

          <div className={styles.aboutBlock}>
            <span className={styles.aboutOutline}>ABOUT</span>
            <br />
            <span className={styles.aboutSolid}>ME</span>
          </div>

          <div className={styles.slashRow}>
            <span className={styles.slashBig}>/</span>
          </div>

          <div className={styles.bottomRow}>
            <div className={styles.trendingLabel}>
              <span className={styles.trendingDot} />
              DISPONIBLE
            </div>
            <div className={styles.ctas}>
              <a href="#proyectos" className={styles.ctaPrimary}>Ver proyectos →</a>
              <a href="#contacto" className={styles.ctaGhost}>Contactar</a>
            </div>
            <div className={styles.cornerLabel}>MYPORTFOLIO</div>
          </div>

        </div>
      </div>

      <div className={styles.cornerBL} aria-hidden>2025</div>
    </section>
  )
}
