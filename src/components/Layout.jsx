import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import Cabecalho from './Cabecalho.jsx'
import Rodape from './Rodape.jsx'

export default function Layout() {
  const { pathname, hash, key } = useLocation()
  const principal = useRef(null)
  const primeiraVisita = useRef(pathname)

  // Ao trocar de página, volta ao topo (ou à seção do link) e leva o foco ao conteúdo.
  useEffect(() => {
    const secao = hash && document.getElementById(hash.slice(1))
    if (secao) {
      secao.scrollIntoView()
    } else if (primeiraVisita.current !== pathname) {
      window.scrollTo(0, 0)
      principal.current?.focus({ preventScroll: true })
    }
    primeiraVisita.current = null
  }, [pathname, hash, key])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#conteudo" className="sr-only z-30 rounded-full bg-marrom px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" ref={principal} tabIndex={-1} className="flex-1 overflow-x-clip">
        <Outlet />
      </main>
      <Rodape />
    </div>
  )
}
