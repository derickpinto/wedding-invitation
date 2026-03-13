import { useState } from 'react'
import EnvelopeAnimation from './components/EnvelopeAnimation'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Story from './components/Story'
import Events from './components/Events'
import Gallery from './components/Gallery'
import RSVP from './components/RSVP'
import Location from './components/Location'
import config from './wedding.config.json'

function Footer() {
  return (
    <footer
      className="py-9 sm:py-12 px-4 text-center"
      style={{
        background: '#0d0005',
        borderTop: '1px solid rgba(160,30,55,0.18)',
      }}
    >
      <p className="font-script text-white/60 mb-1" style={{ fontSize: 'clamp(26px, 8vw, 32px)' }}>
        {config.bride} &amp; {config.groom}
      </p>
      <p className="font-serif italic text-gold/50 text-[13px] sm:text-sm">{config.displayDate}</p>
      <div className="flex items-center gap-3 justify-center mt-4">
        <span className="h-px w-10 bg-gold/20" />
        <span className="text-crimson text-sm">🪷</span>
        <span className="h-px w-10 bg-gold/20" />
      </div>
    </footer>
  )
}

export default function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  return (
    <>
      {/* Home screen always rendered — envelope overlays it via fixed z-50 */}
      <Navbar />
      <main>
        <Hero />
        <Countdown />
        <Story />
        <Events />
        <Gallery />
        <RSVP />
        <Location />
      </main>
      <Footer />

      {/* Envelope overlay — unmounts once panels have slid away */}
      {!envelopeOpened && (
        <EnvelopeAnimation onOpen={() => setEnvelopeOpened(true)} />
      )}
    </>
  )
}


