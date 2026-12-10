import { useEffect, useState } from 'react'
import Embers from './components/Embers.jsx'
import Cursor from './components/Cursor.jsx'
import Flashlight from './components/Flashlight.jsx'
import Dock from './components/Dock.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import Cards from './components/Cards.jsx'
import Table from './components/Table.jsx'
import Oath from './components/Oath.jsx'
import Archives from './components/Archives.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useAmbience from './hooks/useAmbience.js'

export default function App() {
  const [world, setWorld] = useState(null)
  const [full, setFull] = useState(true) // empieza con la luz completa; se puede apagar
  const [found, setFound] = useState([])
  const ambience = useAmbience(world)

  useEffect(() => {
    if (world) document.body.dataset.w = world
    else delete document.body.dataset.w
  }, [world])
  useEffect(() => { document.body.classList.toggle('full', full) }, [full])

  const find = (id) => setFound((prev) => (prev.includes(id) ? prev : [...prev, id]))

  return (
    <>
      <Embers />
      <Flashlight />
      <Cursor />
      <Dock sound={ambience.on} onSound={ambience.toggle} full={full} onFull={() => setFull((f) => !f)} />
      <main>
        <Hero found={found} onFind={find} />
        <Ticker />
        <Cards world={world} onWorld={setWorld} found={found} onFind={find} />
        <Table />
        <Oath />
        <Archives found={found} onFind={find} />
        <Ticker reverse />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
