import { Link } from 'react-router'

const ESTILOS = {
  principal: 'bg-marrom text-white hover:bg-marrom-escuro',
  contorno: 'border border-marrom/40 text-marrom hover:border-marrom hover:bg-areia',
}

// Use `to` para páginas do site, `href` para links externos e `onClick` para ações.
export default function Botao({ to, href, estilo = 'principal', className = '', children, ...resto }) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition-colors ${ESTILOS[estilo]} ${className}`
  if (to) return <Link to={to} className={classes} {...resto}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={classes} {...resto}>{children}</a>
  return <button type="button" className={classes} {...resto}>{children}</button>
}
