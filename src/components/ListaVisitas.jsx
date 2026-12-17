import { INSTAGRAM } from '../content/projeto.js'
import Botao from './Botao.jsx'
import { ArvoreNatal } from './Ilustracoes.jsx'

const STATUS = {
  'a-confirmar': { nome: 'Data a confirmar', cor: 'bg-pessego text-marrom-escuro' },
  abertas: { nome: 'Inscrições abertas', cor: 'bg-[#e6edcf] text-[#46561b]' },
  'em-breve': { nome: 'Inscrições em breve', cor: 'bg-pessego text-marrom-escuro' },
  cancelada: { nome: 'Cancelada', cor: 'bg-linha text-cafe' },
}

function Data({ data }) {
  const dia = new Date(`${data}T12:00:00`)
  const mes = dia.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
  return (
    <time dateTime={data} className="grid size-20 shrink-0 place-content-center rounded-2xl bg-papel text-center shadow-[0_3px_10px_rgb(140_74_34/0.12)]">
      <span className="text-3xl leading-none font-bold text-cafe">{dia.getDate()}</span>
      <span className="mt-1 leading-none font-semibold text-marrom capitalize">{mes}</span>
    </time>
  )
}

export default function ListaVisitas({ visitas }) {
  if (visitas.length === 0) {
    return (
      <div>
        <h3 className="text-lg">Próxima data em breve</h3>
        <p className="mt-1">As visitas acontecem a cada 15 dias. Acompanhe o projeto pelo Instagram.</p>
        <Botao href={INSTAGRAM.url} estilo="contorno" className="mt-4">Abrir Instagram</Botao>
      </div>
    )
  }

  return (
    <ul className="space-y-6">
      {visitas.map(({ data, horario, titulo, descricao, status, tema }) => (
        <li key={data + titulo} className="flex flex-wrap items-center gap-5">
          <Data data={data} />
          <div className="min-w-44 flex-1">
            <h3 className="text-lg">{titulo}</h3>
            <p>{descricao}</p>
            {horario && <p className="font-semibold text-cafe">Horário: {horario}</p>}
            {status && <span className={`mt-2 inline-block rounded-lg px-3 py-1 text-sm font-semibold ${STATUS[status].cor}`}>{STATUS[status].nome}</span>}
          </div>
          {tema === 'natal' && <ArvoreNatal className="hidden h-32 shrink-0 sm:block" />}
          {status === 'abertas' && <Botao href={INSTAGRAM.url}>Tenho interesse</Botao>}
        </li>
      ))}
    </ul>
  )
}
