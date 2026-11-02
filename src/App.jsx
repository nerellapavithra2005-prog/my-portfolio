import { useSmoothScroll } from './hooks/useSmoothScroll'
import GalaxyBackground from './components/GalaxyBackground'
import Cursor from './components/Cursor'
import Hud from './components/Hud'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <GalaxyBackground />
      <Cursor />
      <Hud />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
