import { Camera, ClipboardList, Megaphone, Package, Users } from 'lucide-react'
import Botao from '../components/Botao.jsx'
import Pix from '../components/Pix.jsx'
import TopoPagina from '../components/TopoPagina.jsx'
import { INSTAGRAM } from '../content/projeto.js'

const FORMAS = [
  { icone: Users, nome: 'Voluntariado', texto: 'Participe das visitas e das atividades com as crianças.' },
  { icone: Package, nome: 'Doações', texto: 'Contribua pelo Pix ou combine com a equipe a entrega de brinquedos e materiais.' },
  { icone: Megaphone, nome: 'Campanhas', texto: 'Ajude a arrecadar e convide outras pessoas para participar.' },
  { icone: ClipboardList, nome: 'Organização', texto: 'Apoie o planejamento e os preparativos de cada ação.' },
  { icone: Camera, nome: 'Comunicação', texto: 'Colabore com a divulgação e a produção de conteúdo.' },
]

export default function ComoAjudar() {
  return (
    <>
      <TopoPagina titulo="Como ajudar" texto="Existe um jeito de participar que combina com você" />
      <section aria-label="Formas de ajudar" className="conteudo pb-14">
        <ul className="divide-y divide-linha border-y border-linha">
          {FORMAS.map(({ icone: Icone, nome, texto }) => (
            <li key={nome} className="grid grid-cols-[auto_1fr] items-center gap-x-5 py-5 md:grid-cols-[auto_14rem_1fr]">
              <span className="row-span-2 grid size-14 place-items-center rounded-full bg-areia text-marrom md:row-span-1"><Icone aria-hidden="true" /></span>
              <h2 className="text-2xl">{nome}</h2>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Botao to="/voluntario">Seja um voluntário</Botao>
          <Botao href={INSTAGRAM.url} estilo="contorno">Combinar pelo Instagram</Botao>
        </div>
      </section>
      <div className="conteudo pb-20"><Pix /></div>
    </>
  )
}
