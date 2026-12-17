import { Link } from 'react-router'

export default function Marca({ clara = false }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Ação Acolher, página inicial">
      <span className={`relative block h-13 w-11 overflow-hidden ${clara ? 'brightness-0 invert' : ''}`}>
        {/* Recorta as margens vazias do arquivo da logo */}
        <img src="/ursologo.png" alt="" className="absolute -top-[25px] -left-[39px] w-[120px] max-w-none" />
      </span>
      <span className={`text-[1.3rem] leading-[1.02] font-bold ${clara ? 'text-white' : 'text-cafe'}`}>
        Ação<br />Acolher
      </span>
    </Link>
  )
}
