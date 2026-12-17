import TopoPagina from '../components/TopoPagina.jsx'
import { FOTOS } from '../content/projeto.js'

export default function Galeria() {
  return (
    <>
      <TopoPagina titulo="Galeria" texto="Pequenos gestos dos nossos encontros" />
      <section aria-label="Fotos" className="conteudo pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FOTOS.map(({ src, alt, legenda }) => (
            <figure key={src}>
              <img src={src} alt={alt} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
              <figcaption className="mt-3 font-semibold text-cafe">{legenda}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 max-w-2xl rounded-3xl bg-areia p-6">Para proteger as crianças e as equipes das casas de acolhimento, não mostramos rostos nem os locais que visitamos.</p>
      </section>
    </>
  )
}
