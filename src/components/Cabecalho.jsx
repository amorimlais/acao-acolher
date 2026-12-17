import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Heart, Menu, X } from 'lucide-react'
import Botao from './Botao.jsx'
import Marca from './Marca.jsx'

export const PAGINAS = [
  { to: '/', nome: 'Início' },
  { to: '/sobre', nome: 'Sobre' },
  { to: '/acoes', nome: 'Nossas ações' },
  { to: '/como-ajudar', nome: 'Como ajudar' },
  { to: '/galeria', nome: 'Galeria' },
  { to: '/transparencia', nome: 'Transparência' },
  { to: '/contato', nome: 'Contato' },
]

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setAberto(false), [pathname])

  useEffect(() => {
    if (!aberto) return
    const fecharComEsc = (evento) => evento.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', fecharComEsc)
    return () => window.removeEventListener('keydown', fecharComEsc)
  }, [aberto])

  return (
    <header className="sticky top-0 z-20 border-b border-linha/70 bg-creme">
      <div className="conteudo flex items-center justify-between gap-5 py-3">
        <Marca />
        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {PAGINAS.map(({ to, nome }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `border-b-2 py-1 text-[0.9375rem] whitespace-nowrap transition-colors hover:text-marrom ${isActive ? 'border-caramelo font-semibold text-cafe' : 'border-transparent'}`
              }
            >
              {nome}
            </NavLink>
          ))}
        </nav>
        <div className="hidden xl:block"><Botao to="/voluntario" className="whitespace-nowrap"><Heart size={17} fill="currentColor" aria-hidden="true" /> Seja voluntário</Botao></div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-cafe hover:bg-areia lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {aberto && (
        <nav id="menu-celular" aria-label="Principal" className="conteudo max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-linha pt-2 pb-6 lg:hidden">
          {PAGINAS.map(({ to, nome }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setAberto(false)}
              className={({ isActive }) => `block border-b border-linha/60 py-3 ${isActive ? 'font-semibold text-marrom' : 'text-cafe'}`}
            >
              {nome}
            </NavLink>
          ))}
          <Botao to="/voluntario" onClick={() => setAberto(false)} className="mt-5 w-full">
            <Heart size={17} fill="currentColor" aria-hidden="true" /> Seja voluntário
          </Botao>
        </nav>
      )}
    </header>
  )
}
