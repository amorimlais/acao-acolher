import { ArrowRight } from 'lucide-react'
import Botao from './Botao.jsx'
import { Brilho, TracoCoracao } from './Ilustracoes.jsx'

export default function ChamadaFinal() {
  return (
    <section className="conteudo pt-6 pb-14">
      <div className="flex flex-col items-start gap-6 rounded-[2.5rem_2rem_3rem_2.25rem] bg-pessego px-7 py-8 md:flex-row md:items-center md:px-10">
        <TracoCoracao className="hidden w-44 shrink-0 text-marrom lg:block" />
        <div className="flex-1">
          <h2 className="text-2xl text-marrom-escuro md:text-[1.75rem]">Juntos, podemos fazer ainda mais!</h2>
          <p className="mt-1.5 text-cafe">A Ação Acolher acredita no poder da solidariedade e no impacto de pequenos gestos.</p>
        </div>
        <div className="flex items-center gap-3">
          <Botao to="/voluntario">Seja voluntário <ArrowRight size={17} aria-hidden="true" /></Botao>
          <Brilho className="h-9 -scale-x-100 text-caramelo" />
        </div>
      </div>
    </section>
  )
}
