import styles from './LogoCarousel.module.css'

const logos = [
  { name: 'React',        file: 'react' },
  { name: 'TypeScript',   file: 'typescript' },
  { name: 'JavaScript',   file: 'javascript' },
  { name: 'HTML5',        file: 'html5' },
  { name: 'CSS3',         file: 'css3' },
  { name: 'SASS',         file: 'sass' },
  { name: 'Framer',       file: 'framer' },
  { name: 'Redux',        file: 'redux' },
  { name: 'Vite',         file: 'vite' },
  { name: 'Next.js',      file: 'nextjs' },
  { name: 'Python',       file: 'python' },
  { name: 'Node.js',      file: 'nodejs' },
  { name: 'Git',          file: 'git' },
  { name: 'GitHub',       file: 'github' },
  { name: 'Maya',         file: 'maya' },
  { name: 'Houdini',      file: 'houdini' },
  { name: 'Nuke',         file: 'nuke' },
  { name: 'After Effects',file: 'aftereffects' },
  { name: 'Photoshop',    file: 'photoshop' },
  { name: 'Vercel',       file: 'vercel' },
  { name: 'Webpack',      file: 'webpack' },
  { name: 'Cypress',      file: 'cypress' },
  { name: 'ESLint',       file: 'eslint' },
  { name: 'Prettier',     file: 'prettier' },
  { name: 'Linux',        file: 'linux' },
]

const track = [...logos, ...logos]

function Row({ reverse }: { reverse?: boolean }) {
  return (
    <div className={`${styles.track} ${reverse ? styles.trackReverse : ''}`}>
      {track.map((logo, i) => (
        <div key={i} className={styles.item}>
          <img
            src={`/logos/${logo.file}.svg`}
            alt={logo.name}
            className={styles.logo}
          />
          <span className={styles.name}>{logo.name}</span>
        </div>
      ))}
    </div>
  )
}

export default function LogoCarousel() {
  return (
    <div className={styles.wrapper} aria-hidden>
      <Row />
      <Row reverse />
      <Row />
    </div>
  )
}
