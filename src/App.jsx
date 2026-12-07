import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Launch from './components/Launch.jsx'
import Lore from './components/Lore.jsx'
import Tokenomics from './components/Tokenomics.jsx'
import Roadmap from './components/Roadmap.jsx'
import Community from './components/Community.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <Hero />
      <Launch />
      <Lore />
      <Tokenomics />
      <Roadmap />
      <Community />
      <Footer />
    </>
  )
}
