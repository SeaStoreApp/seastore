import type { ReactNode } from 'react'
import estilos from './Pagina.module.css'

/** Armazón de cada sección: su título y, debajo, el contenido en todo el espacio que quede. */
export function Pagina({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className={estilos.pagina}>
      <h2 className={estilos.titulo}>{titulo}</h2>
      {children}
    </div>
  )
}
