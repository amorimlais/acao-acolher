import { useState } from 'react'
import { Link } from 'react-router'
import { Send } from 'lucide-react'
import { FORMULARIO_URL } from '../content/projeto.js'

const FORMAS = ['Visitas e atividades', 'Doações', 'Campanhas', 'Organização das ações', 'Comunicação e conteúdo']

// Na prévia local não existe servidor para receber a inscrição.
const PREVIA_LOCAL = ['localhost', '127.0.0.1'].includes(window.location.hostname)

const CAMPO = 'block w-full bg-transparent pt-0.5 text-base text-cafe outline-none'

function Campo({ rotulo, obrigatorio, className = '', children }) {
  return (
    <label className={`block rounded-2xl border border-linha bg-papel px-4 py-2 focus-within:border-marrom focus-within:ring-2 focus-within:ring-marrom/30 ${className}`}>
      <span className="text-sm font-medium">{rotulo} {obrigatorio ? <span className="text-marrom" aria-hidden="true">*</span> : '(opcional)'}</span>
      {children}
    </label>
  )
}

export default function FormVoluntario() {
  const [estado, setEstado] = useState('')

  const enviar = async (evento) => {
    evento.preventDefault()
    if (PREVIA_LOCAL) return setEstado('previa')
    const corpo = new URLSearchParams(new FormData(evento.currentTarget)).toString()
    setEstado('enviando')
    try {
      const resposta = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: corpo,
      })
      setEstado(resposta.ok ? 'enviado' : 'erro')
    } catch {
      setEstado('erro')
    }
  }

  if (estado === 'enviado') {
    return (
      <div role="status" className="rounded-3xl bg-papel p-7">
        <p className="text-xl font-bold text-cafe">Recebemos sua inscrição!</p>
        <p className="mt-2">Nossa equipe vai analisar os dados e falar com você. A inscrição ainda não confirma a participação em uma visita.</p>
      </div>
    )
  }

  return (
    <form name="voluntario" onSubmit={enviar} className="grid gap-3 sm:grid-cols-2">
      <input type="hidden" name="form-name" value="voluntario" />
      {/* Campo isca contra robôs */}
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Campo rotulo="Nome completo" obrigatorio>
        <input name="nome" required maxLength={120} autoComplete="name" className={CAMPO} />
      </Campo>
      <Campo rotulo="E-mail" obrigatorio>
        <input name="email" type="email" required maxLength={160} autoComplete="email" className={CAMPO} />
      </Campo>
      <Campo rotulo="WhatsApp com DDD" obrigatorio>
        <input name="whatsapp" type="tel" required pattern="[\d\s\(\)+\-]{10,20}" title="Informe o número com DDD" autoComplete="tel-national" className={CAMPO} />
      </Campo>
      <Campo rotulo="Como deseja contribuir?" obrigatorio>
        <select name="contribuicao" required defaultValue="" className={CAMPO}>
          <option value="" disabled>Selecione</option>
          {FORMAS.map((forma) => <option key={forma}>{forma}</option>)}
        </select>
      </Campo>
      <Campo rotulo="Por que você deseja participar?" className="sm:col-span-2">
        <textarea name="motivo" rows={2} maxLength={1000} className={`${CAMPO} resize-y`} />
      </Campo>
      <label className="flex items-start gap-3 py-1 text-base sm:col-span-2">
        <input type="checkbox" name="privacidade" value="aceito" required className="mt-1 size-5 shrink-0 accent-marrom" />
        <span>Li e aceito o <Link to="/privacidade" target="_blank" className="font-semibold text-marrom underline">aviso de privacidade</Link>.</span>
      </label>
      <button type="submit" disabled={estado === 'enviando'} className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-marrom px-6 font-semibold text-white transition-colors hover:bg-marrom-escuro disabled:opacity-70 sm:col-span-2">
        <Send size={18} aria-hidden="true" /> {estado === 'enviando' ? 'Enviando...' : 'Enviar inscrição'}
      </button>
      <p role="status" className="text-base font-medium text-cafe empty:hidden sm:col-span-2">
        {estado === 'previa' && 'Esta é uma prévia: o envio só funciona no site publicado. Nenhum dado foi enviado.'}
        {estado === 'erro' && (
          <>Não foi possível enviar. Tente de novo ou use o <a href={FORMULARIO_URL} target="_blank" rel="noreferrer" className="text-marrom underline">formulário do Google</a>.</>
        )}
      </p>
    </form>
  )
}
