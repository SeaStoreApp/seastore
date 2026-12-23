import type { ReactNode } from 'react'
import estilos from './Miniatura.module.css'

/** Imagen apaisada que se pulsa para verla en grande o reproducirla. Al pasar por encima toma `--color-app`. */
export function Miniatura({ etiqueta, alPulsar, children }: { etiqueta: string; alPulsar: () => void; children: ReactNode }) {
  return (
    <button type="button" className={estilos.miniatura} aria-label={etiqueta} onClick={alPulsar}>
      {children}
    </button>
  )
}
