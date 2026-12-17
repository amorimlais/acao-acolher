// Desenhos decorativos do site. Todos ficam ocultos para leitores de tela.

const CORACAO = 'M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7.5-10 13Z'

export function Urso({ className }) {
  return (
    <svg viewBox="180 118 214 262" className={className} aria-hidden="true" fill="none" stroke="#6b3a1e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <g fill="#e9bd8c">
        <path d="M246 236c-32 14-54 48-52 76 1 18 13 29 30 27l20-44Z" />
        <path d="M328 236c32 14 54 48 52 76-1 18-13 29-30 27l-20-44Z" />
        <circle cx="231" cy="159" r="31" />
        <circle cx="345" cy="167" r="31" />
        <path d="M247 232c-14 34-18 76-8 106h97c10-30 6-72-8-106Z" />
        <ellipse cx="286" cy="188" rx="64" ry="60" />
      </g>
      <path d="M223 157c4-5 9-7 15-7M340 157c7 1 13 5 16 12" />
      <ellipse cx="290" cy="222" rx="31" ry="25" fill="#fbead6" />
      <g fill="#43271a" stroke="none">
        <ellipse cx="265" cy="196" rx="4.5" ry="6" />
        <ellipse cx="309" cy="194" rx="4.5" ry="6" />
        <path d="M281 214c3-4 18-4 21 0 1 6-6 14-10 15-5-1-12-9-11-15Z" />
      </g>
      <path d="M292 229v8" />
      <path d={CORACAO} transform="translate(269 258) scale(1.4)" fill="#b5602f" stroke="none" />
      <g fill="#f3d3ac">
        <ellipse cx="256" cy="336" rx="36" ry="38" />
        <ellipse cx="326" cy="336" rx="35" ry="38" />
      </g>
      <path d="M239 311c10-7 24-7 34 0M309 311c10-7 24-7 34 0" />
    </svg>
  )
}

export function Folhas({ className }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true" fill="currentColor">
      <path d="M58 150C60 105 66 60 84 14" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M84 16c-16 8-20 24-14 38 14-6 20-22 14-38Z" />
      <path d="M72 50c16-12 32-10 42-2-10 14-28 16-42 2Z" />
      <path d="M66 74C54 58 38 54 26 58c4 18 22 26 40 16Z" />
      <path d="M62 96c16-14 34-12 44-4-10 16-30 18-44 4Z" />
      <path d="M59 122C46 102 26 98 12 104c6 20 28 30 47 18Z" />
    </svg>
  )
}

export function TracoCoracao({ className }) {
  return (
    <svg viewBox="0 0 340 120" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M4 104c70 8 118-2 150-22 16-10 24-20 24-32 0-16-22-18-25-2-5-15-27-11-25 6 2 14 18 26 34 33 54 22 108-4 174-62" />
    </svg>
  )
}

function Mao({ x, y, escala = 1, giro = 0, cor }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
      <g stroke={cor} strokeLinecap="round" fill="none">
        <path d="M0 14v300" strokeWidth="30" />
        <path d="M-15-12-22-54M-5-18-7-70M6-18 9-68M16-10 25-50" strokeWidth="10.5" />
        <path d="M14 14C28 8 34-4 38-16" strokeWidth="11" />
      </g>
      <rect x="-21" y="-26" width="42" height="54" rx="18" fill={cor} />
      <path d={CORACAO} transform="translate(-10 -10) scale(.83)" fill="#fdf0e0" />
    </g>
  )
}

export function MaosLevantadas({ className }) {
  return (
    <svg viewBox="0 0 460 280" className={className} aria-hidden="true">
      <path d="M0 280v-46c70-34 130-20 210-30s150-44 250-8v84Z" fill="#f8e6d2" />
      <Mao x={50} y={140} escala={0.95} giro={-5} cor="#d79a68" />
      <Mao x={214} y={102} escala={1.1} cor="#a86a42" />
      <Mao x={132} y={176} escala={0.9} giro={-2} cor="#c07a3e" />
      <Mao x={382} y={138} escala={0.95} giro={6} cor="#7c4627" />
      <Mao x={300} y={172} escala={0.9} giro={3} cor="#e0ae80" />
    </svg>
  )
}

export function CoracaoRabisco({ className }) {
  return (
    <svg viewBox="0 0 60 66" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M41 62C24 48 5 34 5 18 5 6 19 5 27 23 30 8 45-1 52 8c9 13-6 36-19 53" />
    </svg>
  )
}

// Três tracinhos de destaque. Use -scale-x-100 para espelhar.
export function Brilho({ className }) {
  return (
    <svg viewBox="0 0 34 40" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M14 4l12 11M3 20l17 3M8 36l13-4" />
    </svg>
  )
}

export function Sublinhado({ className }) {
  return (
    <svg viewBox="0 0 200 16" preserveAspectRatio="none" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M3 13C60 6 130 3 197 4" />
    </svg>
  )
}

export function ArvoreNatal({ className }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
      <path d="M52 124h16v20H52Z" fill="#a8623a" />
      <g fill="#7b7a4a" stroke="#5e5c35" strokeWidth="2" strokeLinejoin="round">
        <path d="M60 66 14 122c18 9 32 2 46 7 14-5 28 2 46-7Z" />
        <path d="M60 40 24 90c14 7 24 2 36 6 12-4 22 1 36-6Z" />
        <path d="M60 16 34 60c10 5 18 2 26 5 8-3 16 0 26-5Z" />
      </g>
      <path d="M42 54c12 4 24 2 34-6M33 84c18 5 36 1 52-10M24 115c24 5 50 0 70-12" fill="none" stroke="#f5cfa9" strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#c9713a"><circle cx="50" cy="72" r="4" /><circle cx="72" cy="62" r="3.5" /><circle cx="44" cy="102" r="4" /><circle cx="76" cy="96" r="4" /><circle cx="62" cy="118" r="3.5" /></g>
      <path d="m60 2 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#f0b45c" />
    </svg>
  )
}

// Recorta uma foto em formato orgânico. O contorno usa as medidas da própria imagem.
export function FotoOrganica({ src, alt, largura, altura, contorno, id, className }) {
  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : 'true'}>
      <defs><clipPath id={id}><path d={contorno} /></clipPath></defs>
      <image href={src} width={largura} height={altura} clipPath={`url(#${id})`} />
    </svg>
  )
}

export function Onda({ className }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={className} aria-hidden="true" fill="currentColor">
      <path d="M0 90V52c180-50 360-46 620-8s520 34 820-22v68Z" />
    </svg>
  )
}

export function IconeInstagram({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
    </svg>
  )
}
