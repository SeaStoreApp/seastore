import type { ReactNode } from 'react'
import estilos from './Panel.module.css'

/** Bloque con título para leer con calma por delante del mar. */
export function Panel({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className={estilos.panel}>
      <h3 className={estilos.titulo}>{titulo}</h3>
      {children}
    </section>
  )
}
