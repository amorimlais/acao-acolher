import { Link } from 'react-router'
import { INSTAGRAM } from '../content/projeto.js'
import { PAGINAS } from './Cabecalho.jsx'
import { CoracaoRabisco, Folhas, IconeInstagram, Onda } from './Ilustracoes.jsx'
import Marca from './Marca.jsx'

const LINKS = [...PAGINAS, { to: '/agenda', nome: 'Agenda' }, { to: '/privacidade', nome: 'Privacidade' }]

export default function Rodape() {
  return (
    <footer>
      <Onda className="-mb-px block h-9 w-full text-marrom-escuro md:h-14" />
      <div className="relative overflow-hidden bg-marrom-escuro text-areia">
        <Folhas className="absolute -bottom-4 -left-5 hidden h-40 rotate-12 text-caramelo/35 xl:block" />
        <Folhas className="absolute -right-5 -bottom-4 hidden h-40 -scale-x-100 -rotate-12 text-caramelo/35 xl:block" />
        <div className="conteudo relative grid items-center gap-9 pt-6 pb-10 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
          <div>
            <Marca clara />
            <p className="mt-3 max-w-52 text-base">Um pouco de carinho pode fazer a diferença.</p>
          </div>
          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-x-7 text-base sm:flex sm:flex-wrap lg:justify-center lg:border-x lg:border-areia/40 lg:px-8">
            {LINKS.map(({ to, nome }) => (
              <Link key={to} to={to} className="py-1.5 hover:text-white hover:underline">{nome}</Link>
            ))}
          </nav>
          <a href={INSTAGRAM.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-base hover:text-white">
            <IconeInstagram size={34} />
            <span>Siga nosso trabalho<br /><strong className="font-semibold underline">{INSTAGRAM.usuario}</strong></span>
            <CoracaoRabisco className="h-9 rotate-12 text-caramelo" />
          </a>
        </div>
        <p className="relative px-5 pb-7 text-center text-sm">Ação Acolher • Solidariedade que transforma • {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
