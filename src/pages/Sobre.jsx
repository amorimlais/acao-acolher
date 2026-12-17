import { Heart, Star, Users } from 'lucide-react'
import ChamadaFinal from '../components/ChamadaFinal.jsx'
import { Urso } from '../components/Ilustracoes.jsx'
import TopoPagina from '../components/TopoPagina.jsx'

const PILARES = [
  { icone: Heart, nome: 'Missão', texto: 'Promover o acolhimento e a solidariedade' },
  { icone: Star, nome: 'Valores', texto: 'Empatia, respeito e união' },
  { icone: Users, nome: 'Juntos', texto: 'Podemos fazer a diferença' },
]

export default function Sobre() {
  return (
    <>
      <TopoPagina titulo="Sobre nós" texto="Conheça nossa história e propósito" />
      <section className="conteudo grid items-center gap-10 pb-16 md:grid-cols-[0.8fr_1fr] md:gap-16">
        <div className="grid aspect-square w-full max-w-sm place-items-center justify-self-center rounded-[2.5rem] bg-pessego">
          <Urso className="h-4/5" />
        </div>
        <div>
          <h2 className="text-3xl">Nossa história</h2>
          <p className="mt-3">A Ação Acolher nasceu do desejo de levar amor, cuidado e alegria para crianças que vivem em casas de acolhimento, por meio de visitas, brincadeiras e ações solidárias.</p>
          <p className="mt-3">Somos um projeto social formado por voluntários. Realizamos atividades recreativas e arrecadamos doações para as casas que visitamos.</p>
          <h2 className="mt-9 text-3xl">Nosso propósito</h2>
          <p className="mt-3">Transformar pequenos gestos em grandes lembranças, contribuindo para um futuro mais acolhedor e cheio de esperança.</p>
        </div>
      </section>
      <section aria-label="Missão e valores" className="conteudo pb-20">
        <ul className="grid gap-8 rounded-[2rem] bg-areia px-6 py-10 text-center md:grid-cols-3 md:gap-0 md:divide-x md:divide-pessego">
          {PILARES.map(({ icone: Icone, nome, texto }) => (
            <li key={nome} className="px-6">
              <Icone size={34} strokeWidth={1.6} className="mx-auto text-marrom" aria-hidden="true" />
              <h3 className="mt-3 text-xl">{nome}</h3>
              <p className="mx-auto mt-1 max-w-52">{texto}</p>
            </li>
          ))}
        </ul>
      </section>
      <ChamadaFinal />
    </>
  )
}
