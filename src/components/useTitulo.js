import { useEffect } from 'react'

export default function useTitulo(pagina) {
  useEffect(() => {
    document.title = pagina ? `${pagina} | Ação Acolher` : 'Ação Acolher'
  }, [pagina])
}
