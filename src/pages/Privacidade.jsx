import TopoPagina from '../components/TopoPagina.jsx'
import { INSTAGRAM } from '../content/projeto.js'

const TOPICOS = [
  ['Quais dados pedimos', 'Nome completo, e-mail, WhatsApp, forma de contribuição e, se você quiser contar, o motivo para participar. O envio também registra dados técnicos, como o endereço IP e o navegador usado. Não informe dados de saúde, documentos ou informações sobre as crianças.'],
  ['Para que usamos', 'Para analisar sua inscrição, falar com você e organizar as atividades do projeto. Não vendemos seus dados nem os usamos para publicidade.'],
  ['Quem tem acesso', 'Somente a equipe da Ação Acolher. As inscrições ficam guardadas no Netlify, serviço que hospeda este site e que pode armazenar dados fora do Brasil.'],
  ['Por quanto tempo', 'Enquanto forem necessários para a sua participação ou até você pedir a exclusão.'],
]

export default function Privacidade() {
  return (
    <>
      <TopoPagina titulo="Privacidade" texto="Como cuidamos dos dados de quem se inscreve" />
      <section className="conteudo pb-16">
        <div className="max-w-2xl space-y-7">
          {TOPICOS.map(([titulo, texto]) => (
            <div key={titulo}>
              <h2 className="text-2xl">{titulo}</h2>
              <p className="mt-1.5">{texto}</p>
            </div>
          ))}
          <div>
            <h2 className="text-2xl">Seus direitos</h2>
            <p className="mt-1.5">Pela Lei Geral de Proteção de Dados (LGPD), você pode consultar, corrigir ou excluir seus dados e retirar seu consentimento. Fale com a gente pelo Instagram <a href={INSTAGRAM.url} target="_blank" rel="noreferrer" className="font-semibold text-marrom underline">{INSTAGRAM.usuario}</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
