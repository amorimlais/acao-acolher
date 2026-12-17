import Botao from '../components/Botao.jsx'
import { IconeInstagram, Urso } from '../components/Ilustracoes.jsx'
import TopoPagina from '../components/TopoPagina.jsx'
import { INSTAGRAM } from '../content/projeto.js'

export default function Contato() {
  return (
    <>
      <TopoPagina titulo="Contato" texto="Quer saber mais ou participar? Fale com a gente" />
      <section className="conteudo pb-20">
        <div className="grid items-center gap-8 rounded-[2rem] bg-areia p-7 md:grid-cols-[1fr_auto] md:px-14 md:py-10">
          <div>
            <h2 className="text-3xl md:text-4xl">{INSTAGRAM.usuario}</h2>
            <p className="mt-3 max-w-lg">Nosso atendimento é pelo Instagram. Mande uma mensagem para tirar dúvidas, combinar doações ou propor uma parceria.</p>
            <Botao href={INSTAGRAM.url} className="mt-6"><IconeInstagram /> Abrir Instagram</Botao>
          </div>
          <Urso className="h-52 justify-self-center" />
        </div>
      </section>
    </>
  )
}
