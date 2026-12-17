import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { PIX_COPIA_E_COLA } from '../content/projeto.js'
import Botao from './Botao.jsx'

export default function Pix() {
  const [resultado, setResultado] = useState('')

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(PIX_COPIA_E_COLA)
      setResultado('copiado')
    } catch {
      setResultado('erro')
    }
  }

  return (
    <section id="pix" className="grid items-center gap-8 rounded-[2rem] bg-areia p-7 md:grid-cols-[1fr_auto] md:p-12">
      <div>
        <h2 className="text-3xl">Doe pelo Pix</h2>
        <p className="mt-3 max-w-lg">Aponte a câmera do aplicativo do seu banco para o QR Code. Se estiver no celular, copie o código e cole na opção “Pix Copia e Cola”.</p>
        <Botao onClick={copiar} className="mt-6">
          {resultado === 'copiado' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          Copiar código Pix
        </Botao>
        <p role="status" className="mt-3 min-h-7 text-base font-medium text-cafe">
          {resultado === 'copiado' && 'Código copiado. Agora é só colar no aplicativo do banco.'}
          {resultado === 'erro' && 'Não foi possível copiar. Use o QR Code ao lado.'}
        </p>
      </div>
      <img src="/qrcode.jpeg" alt="QR Code para doação por Pix" width="220" height="220" className="justify-self-center rounded-2xl bg-white p-3" />
    </section>
  )
}
