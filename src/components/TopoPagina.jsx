import { CoracaoRabisco, Sublinhado, TracoCoracao } from './Ilustracoes.jsx'
import useTitulo from './useTitulo.js'

export default function TopoPagina({ titulo, texto }) {
  useTitulo(titulo)
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute -top-16 -right-20 hidden h-64 w-[34rem] rounded-[46%_54%_38%_62%/58%_42%_60%_40%] bg-areia md:block" />
      <TracoCoracao className="absolute top-14 -right-4 hidden w-80 text-caramelo md:block" />
      <div className="conteudo relative py-12 md:py-16">
        <div className="flex items-start gap-5">
          <div>
            <h1 className="text-4xl md:text-5xl">{titulo}</h1>
            <Sublinhado className="mt-1 h-3 w-full text-caramelo" />
          </div>
          <CoracaoRabisco className="mt-1 h-10 shrink-0 rotate-12 text-caramelo" />
        </div>
        <p className="mt-4 max-w-xl text-lg md:text-xl">{texto}</p>
      </div>
    </div>
  )
}
