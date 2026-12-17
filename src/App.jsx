import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Sobre from './pages/Sobre.jsx'
import Acoes from './pages/Acoes.jsx'
import ComoAjudar from './pages/ComoAjudar.jsx'
import Galeria from './pages/Galeria.jsx'
import Transparencia from './pages/Transparencia.jsx'
import Contato from './pages/Contato.jsx'
import Agenda from './pages/Agenda.jsx'
import Voluntario from './pages/Voluntario.jsx'
import Privacidade from './pages/Privacidade.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="acoes" element={<Acoes />} />
        <Route path="como-ajudar" element={<ComoAjudar />} />
        <Route path="galeria" element={<Galeria />} />
        <Route path="transparencia" element={<Transparencia />} />
        <Route path="contato" element={<Contato />} />
        <Route path="agenda" element={<Agenda />} />
        <Route path="voluntario" element={<Voluntario />} />
        <Route path="privacidade" element={<Privacidade />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}
