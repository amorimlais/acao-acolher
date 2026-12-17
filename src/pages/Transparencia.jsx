import Botao from '../components/Botao.jsx'
import TopoPagina from '../components/TopoPagina.jsx'
import { INSTAGRAM } from '../content/projeto.js'

export default function Transparencia() {
  return (
    <>
      <TopoPagina titulo="Transparência" texto="O caminho de cada doação, de quem doa até quem recebe" />
      <section className="conteudo pb-20">
        <div className="max-w-3xl rounded-[2rem] border border-linha bg-papel p-7 md:p-10">
          <h2 className="text-3xl">Prestação de contas</h2>
          <p className="mt-3">Ainda não há relatórios publicados aqui. Este espaço vai reunir as campanhas realizadas, os itens arrecadados e o destino das doações.</p>
          <p className="mt-3">Se você doou ou quer saber mais antes de contribuir, fale com a equipe pelo Instagram.</p>
          <Botao href={INSTAGRAM.url} className="mt-6">Perguntar no Instagram</Botao>
        </div>
      </section>
    </>
  )
}
