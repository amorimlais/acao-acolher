import Botao from '../components/Botao.jsx'
import { Urso } from '../components/Ilustracoes.jsx'
import useTitulo from '../components/useTitulo.js'

export default function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <section className="conteudo flex flex-col items-center py-20 text-center">
      <Urso className="h-44" />
      <h1 className="mt-8 text-4xl">Página não encontrada</h1>
      <p className="mt-3">O endereço pode ter mudado ou sido digitado incorretamente.</p>
      <Botao to="/" className="mt-6">Voltar ao início</Botao>
    </section>
  )
}
