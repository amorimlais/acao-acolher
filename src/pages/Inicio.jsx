import { Link } from 'react-router'
import { ArrowRight, CalendarDays, Gift, Heart, Image, Megaphone, Share2, UsersRound } from 'lucide-react'
import Botao from '../components/Botao.jsx'
import BotaoCompartilhar from '../components/BotaoCompartilhar.jsx'
import ChamadaFinal from '../components/ChamadaFinal.jsx'
import { Brilho, CoracaoRabisco, FotoOrganica, Sublinhado, Urso } from '../components/Ilustracoes.jsx'
import InscricaoVoluntario from '../components/InscricaoVoluntario.jsx'
import ListaVisitas from '../components/ListaVisitas.jsx'
import Pix from '../components/Pix.jsx'
import useTitulo from '../components/useTitulo.js'
import { FOTOS, INSTAGRAM } from '../content/projeto.js'
import { proximasVisitas } from '../content/visitas.js'

const CONTORNO_MAOS =
  'M252 68c78-25 166-27 246-20 102 10 192 13 284-6 78-16 176-17 244-6 78 18 146 78 153 170 3 84-36 164-48 244-4 68-8 136-56 177-68 34-196 27-304 7-120-25-210-40-331-42-110-2-240 4-307-12C66 562 24 518 30 452c6-70 51-130 76-220 25-78 58-137 146-164Z'

const seta = <ArrowRight size={17} aria-hidden="true" />

const AJUDAS = [
  { icone: UsersRound, nome: 'Seja voluntário', texto: 'Participe das visitas, brincadeiras e atividades com as crianças.', acao: <Botao to="/voluntario">Quero me inscrever {seta}</Botao> },
  { icone: Gift, nome: 'Faça uma doação', texto: 'Contribua pelo Pix ou com brinquedos e materiais.', acao: <Botao to="/#pix">Quero doar {seta}</Botao> },
  { icone: Megaphone, nome: 'Ajude nas campanhas', texto: 'Colabore com nossas campanhas e ajude a espalhar essa causa.', acao: <Botao href={INSTAGRAM.url}>Quero apoiar {seta}</Botao> },
  { icone: Share2, nome: 'Compartilhe', texto: 'Divulgue o projeto e nos ajude a alcançar mais pessoas.', acao: <BotaoCompartilhar /> },
]

function TituloPainel({ icone: Icone, titulo, texto }) {
  return (
    <div className="mb-6 flex gap-4">
      <Icone size={38} strokeWidth={1.6} className="mt-0.5 shrink-0 text-marrom" aria-hidden="true" />
      <div>
        <h2 className="text-2xl">{titulo}</h2>
        <p className="text-base">{texto}</p>
      </div>
    </div>
  )
}

export default function Inicio() {
  useTitulo()
  return (
    <>
      <section className="relative">
        <div aria-hidden="true" className="absolute -top-24 -right-40 hidden h-[34rem] w-[58rem] rounded-[52%_48%_40%_60%/55%_45%_58%_42%] bg-areia md:block" />
        <div aria-hidden="true" className="absolute -bottom-10 -left-40 hidden h-40 w-96 rounded-[50%] bg-areia/70 md:block" />
        <div className="conteudo relative grid items-center gap-8 py-10 md:grid-cols-[0.72fr_1fr] md:py-12">
          <div>
            <Brilho className="mb-1 -ml-1 h-9 rotate-[70deg] text-[#eda94c]" />
            <h1 className="-rotate-2 text-[2.6rem] sm:text-5xl md:text-[2.75rem] lg:text-[3.4rem]">
              Faça parte dessa <span className="relative inline-block text-marrom">corrente!<Sublinhado className="absolute -bottom-2 left-0 h-3 w-full text-caramelo" /></span>
            </h1>
            <p className="mt-7 max-w-sm text-lg md:text-xl">Toda ajuda faz a diferença. Escolha a forma de contribuir e ajude a transformar vidas.</p>
            <Botao to="/voluntario" className="mt-6 min-h-12"><Heart size={18} fill="currentColor" aria-hidden="true" /> Quero ser voluntário {seta}</Botao>
          </div>
          <div className="relative">
            <CoracaoRabisco className="absolute -top-3 -left-4 hidden h-16 -rotate-6 text-caramelo md:block" />
            <FotoOrganica src="/ilustra-maos.jpg" alt="Várias mãos unidas, umas sobre as outras" largura={1208} altura={680} id="contorno-maos" contorno={CONTORNO_MAOS} className="w-full md:w-[112%]" />
          </div>
        </div>
      </section>

      <section className="conteudo pt-6 pb-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <Brilho className="h-9 shrink-0 text-caramelo" />
            <h2 className="text-3xl md:text-4xl">Como você pode ajudar?</h2>
            <Brilho className="h-9 shrink-0 -scale-x-100 text-caramelo" />
          </div>
          <p className="mt-2 text-lg">Existem várias formas de fazer parte da Ação Acolher:</p>
        </div>
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AJUDAS.map(({ icone: Icone, nome, texto, acao }) => (
            <li key={nome} className="flex flex-col items-center rounded-[1.75rem] border border-pessego/70 bg-areia px-4 py-7 text-center">
              <Icone size={58} strokeWidth={1.4} className="text-marrom" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">{nome}</h3>
              <p className="mt-1.5 mb-5 flex-1">{texto}</p>
              {acao}
            </li>
          ))}
        </ul>
      </section>

      <div className="conteudo pt-4"><Pix /></div>

      <InscricaoVoluntario />

      <section className="conteudo grid gap-6 py-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-pessego/70 bg-areia/70 p-6 sm:p-8">
          <TituloPainel icone={CalendarDays} titulo="Próximas ações" texto="Fique por dentro das nossas próximas visitas e campanhas!" />
          <ListaVisitas visitas={proximasVisitas().slice(0, 1)} />
          <Link to="/agenda" className="mt-5 inline-flex items-center gap-1.5 py-1 font-semibold text-marrom hover:underline">Ver agenda {seta}</Link>
        </div>
        <div className="rounded-[2rem] border border-pessego/70 bg-areia/70 p-6 sm:p-8">
          <TituloPainel icone={Image} titulo="Galeria de momentos" texto="Confira um pouco do que já vivemos juntos!" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FOTOS.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />)}
            <div className="grid aspect-square place-items-center rounded-2xl bg-pessego"><Urso className="w-3/5" /></div>
          </div>
          <Botao to="/galeria" estilo="contorno" className="mt-5">Ver galeria {seta}</Botao>
        </div>
      </section>

      <ChamadaFinal />
    </>
  )
}
