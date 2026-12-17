import { Info } from 'lucide-react'
import ListaVisitas from '../components/ListaVisitas.jsx'
import TopoPagina from '../components/TopoPagina.jsx'
import { proximasVisitas } from '../content/visitas.js'

export default function Agenda() {
  return (
    <>
      <TopoPagina titulo="Próximas ações" texto="Participe das nossas visitas quinzenais" />
      <section aria-label="Agenda de visitas" className="conteudo pb-20">
        <div className="rounded-[2rem] border border-pessego/70 bg-areia/70 p-6 sm:p-8">
          <ListaVisitas visitas={proximasVisitas()} />
        </div>
        <div className="mt-8 flex gap-4 rounded-3xl bg-areia p-6">
          <Info className="mt-0.5 shrink-0 text-marrom" aria-hidden="true" />
          <p>Demonstrar interesse não garante a vaga. A equipe confirma os participantes de cada visita. Por segurança, não divulgamos o endereço das casas de acolhimento.</p>
        </div>
      </section>
    </>
  )
}
