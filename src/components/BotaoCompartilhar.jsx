import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SITE_URL } from '../content/projeto.js'
import Botao from './Botao.jsx'

export default function BotaoCompartilhar() {
  const [aviso, setAviso] = useState('')

  const compartilhar = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Ação Acolher', text: 'Conheça a Ação Acolher e faça parte dessa corrente.', url: SITE_URL })
      } else {
        await navigator.clipboard.writeText(SITE_URL)
        setAviso('Link copiado!')
      }
    } catch (erro) {
      if (erro.name !== 'AbortError') setAviso('Copie o link: acao-acolher.netlify.app')
    }
  }

  return (
    <>
      <Botao onClick={compartilhar}>Compartilhar <ArrowRight size={17} aria-hidden="true" /></Botao>
      <span role="status" className="mt-2 text-sm font-semibold text-cafe empty:hidden">{aviso}</span>
    </>
  )
}
