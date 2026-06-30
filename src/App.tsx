import ParticleBackground from './components/ParticleBackground'
import Nav from './components/Nav'
import HeroIntro from './components/HeroIntro'
import Hero from './components/Hero'
import ScrollTransition from './components/ScrollTransition'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

const PHOTO = '/foto%20hero.png'

export default function App() {
  return (
    <>
      <HeroIntro />
      <ParticleBackground />
      <Nav />
      <main>
        {/* Hero → Sobre mí */}
        <ScrollTransition
          sectionId="sobre-mi"
          img1={PHOTO}
          img2="/sobremi.png"
          heroContent={<Hero photoSrc={PHOTO} />}
          aboutContent={<About />}
        />

        <Timeline />

        {/* Habilidades → Proyectos */}
        <ScrollTransition
          sectionId="habilidades"
          img1="/habilidades.png"
          img2="/proyecto.png"
          heroContent={<Skills />}
          aboutContent={<Projects />}
        />

        {/* Proyectos → Contacto */}
        <ScrollTransition
          sectionId="contacto"
          compact
          img1="/proyecto.png"
          img2="/contato.png"
          heroContent={null}
          aboutContent={<Contact />}
        />
      </main>
      <Footer />
    </>
  )
}
