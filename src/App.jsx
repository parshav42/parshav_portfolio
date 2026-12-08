import { useState } from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import AboutPlaceholder from './components/sections/AboutPlaceholder'
import ContactPlaceholder from './components/sections/ContactPlaceholder'
import FeaturedProject from './components/sections/FeaturedProject'
import JourneyPlaceholder from './components/sections/JourneyPlaceholder'
import Travel from './components/sections/Travel'
import RobotAssistant from './components/RobotAssistant'
import EmbeddedProjectViewer from './components/ai-lab/EmbeddedProjectViewer'

export default function App() {
  const [embeddedProject, setEmbeddedProject] = useState(null)

  return (
    <div className="portfolio-site">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProject />
        <JourneyPlaceholder onOpenEmbed={setEmbeddedProject} />
        <AboutPlaceholder />
        <Travel />
        <ContactPlaceholder />
      </main>
      <RobotAssistant />
      <EmbeddedProjectViewer project={embeddedProject} onClose={() => setEmbeddedProject(null)} />
    </div>
  )
}
