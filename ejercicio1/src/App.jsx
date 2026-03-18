import Navbar   from './components/Navbar'
import Inicio   from './components/Inicio'
import SobreMi  from './components/SobreMi'
import Notas    from './components/Notas'
import Recursos from './components/Recursos'
import Contacto from './components/Contacto'
import Footer   from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />    {/* 1 — Navbar        */}
      <Inicio />    {/* 2 Alert 3 Badge 4 Button */}
      <SobreMi />   {/* 5 Card 6 List Group 7 Progress */}
      <Notas />     {/* 8 Cards 9 Pagination 10 Accordion */}
      <Recursos />  {/* 11 Tabs 12 Table   */}
      <Contacto />  {/* 13–19: Form, Input, Select, Checkbox, Radio, Spinner, Toast */}
      <Footer />    {/* 20 — Button Group  */}
    </>
  )
}
