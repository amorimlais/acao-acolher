import { CalendarHeart, Cookie, Megaphone, Package, Palette, PartyPopper } from 'lucide-react'
import Botao from '../components/Botao.jsx'
import TopoPagina from '../components/TopoPagina.jsx'

const ACOES = [
  { icone: CalendarHeart, nome: 'Visitas quinzenais', texto: 'Presença, conversa e escuta nas casas de acolhimento.', cor: 'bg-pessego' },
  { icone: Palette, nome: 'Brincadeiras e atividades', texto: 'Pintura e outras atividades lúdicas em grupo.', cor: 'bg-[#eed9bf]' },
  { icone: Megaphone, nome: 'Campanhas solidárias', texto: 'Mobilização de pessoas em torno de uma causa.', cor: 'bg-[#e8c3a3]' },
  { icone: Package, nome: 'Arrecadação de doações', texto: 'Itens úteis para as casas e para as crianças.', cor: 'bg-[#eed9bf]' },
  { icone: PartyPopper, nome: 'Datas comemorativas', texto: 'Celebrações para marcar momentos especiais.', cor: 'bg-[#e8c3a3]' },
  { icone: Cookie, nome: 'Lanches e convivência', texto: 'Uma mesa compartilhada com carinho.', cor: 'bg-pessego' },
]

export default function Acoes() {
  return (
    <>
      <TopoPagina titulo="Nossas ações" texto="O que fazemos para fazer a diferença" />
      <section aria-label="Tipos de ação" className="conteudo pb-12">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACOES.map(({ icone: Icone, nome, texto, cor }) => (
            <li key={nome} className="overflow-hidden rounded-3xl border border-linha bg-papel">
              <div className={`relative grid h-40 place-items-center overflow-hidden text-marrom-escuro ${cor}`}>
                <span aria-hidden="true" className="absolute size-44 rounded-[58%_42%_38%_62%/46%_58%_42%_54%] bg-creme/60" />
                <Icone size={60} strokeWidth={1.3} className="relative" aria-hidden="true" />
              </div>
              <div className="p-6">
                <h3 className="text-xl">{nome}</h3>
                <p className="mt-1.5">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <Botao to="/agenda" className="mt-10">Ver próximas ações</Botao>
      </section>
    </>
  )
}
