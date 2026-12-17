import FormVoluntario from './FormVoluntario.jsx'
import { CoracaoRabisco, Sublinhado } from './Ilustracoes.jsx'

export default function InscricaoVoluntario() {
  return (
    <section aria-labelledby="titulo-inscricao" className="conteudo py-10">
      <div className="grid lg:grid-cols-[0.66fr_1fr]">
        <div className="relative hidden lg:block">
          <img src="/ilustra-lapis.jpg" alt="" loading="lazy" className="absolute inset-0 size-full rounded-[4rem_0_0_5rem/5rem_0_0_4rem] object-cover" />
          <CoracaoRabisco className="absolute top-7 left-8 h-14 -rotate-6 text-papel" />
        </div>
        <div className="relative rounded-[2.25rem] bg-areia p-6 sm:p-9 lg:-ml-7 lg:rounded-[2.5rem_3.5rem_2.5rem_3rem]">
          <div className="grid gap-8 xl:grid-cols-[1fr_9rem]">
            <div>
              <h2 id="titulo-inscricao" className="text-3xl">Inscreva-se como voluntário</h2>
              <p className="mt-2 mb-5 max-w-md">Preencha o formulário abaixo e entraremos em contato para contar mais sobre as próximas ações!</p>
              <FormVoluntario />
            </div>
            <div aria-hidden="true" className="hidden flex-col items-center justify-center text-center xl:flex">
              <CoracaoRabisco className="h-16 rotate-6 text-caramelo" />
              <p className="mt-8 -rotate-6 font-mao text-[1.35rem] leading-relaxed font-medium text-cafe">Sua presença é muito importante!</p>
              <Sublinhado className="mt-1 h-3 w-28 -rotate-6 text-caramelo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
