import InscricaoVoluntario from '../components/InscricaoVoluntario.jsx'
import { MaosLevantadas } from '../components/Ilustracoes.jsx'
import TopoPagina from '../components/TopoPagina.jsx'

export default function Voluntario() {
  return (
    <>
      <TopoPagina titulo="Seja voluntário" texto="Sua presença pode transformar a vida de muitas crianças!" />
      <InscricaoVoluntario />
      <div className="conteudo grid items-end gap-8 pt-6 md:grid-cols-2">
        <div className="self-center">
          <h2 className="text-3xl">O que acontece depois?</h2>
          <p className="mt-3 max-w-md">A equipe analisa cada inscrição e entra em contato. O envio não confirma a participação em uma visita: os participantes são escolhidos pela equipe a cada ação.</p>
        </div>
        <MaosLevantadas className="-mb-4 w-full max-w-md justify-self-center" />
      </div>
    </>
  )
}
