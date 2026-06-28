import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.name}>Alejandro Yglesia Fleitas</span>
        <span className={styles.copy}>Madrid, España · {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
