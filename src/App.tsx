import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Achievements } from './components/sections/Achievements'
import { AiStrategy } from './components/sections/AiStrategy'
import { Connect } from './components/sections/Connect'
import { Experience } from './components/sections/Experience'
import { Expertise } from './components/sections/Expertise'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'

function App() {
  return (
    <div id="top" className="min-h-svh flex flex-col bg-background text-on-background font-body antialiased">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Expertise />
        <AiStrategy />
        <Projects />
        <Experience />
        <Achievements />
        <Connect />
      </main>
      <Footer />
    </div>
  )
}

export default App
