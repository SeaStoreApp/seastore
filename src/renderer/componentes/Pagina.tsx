import type { ReactNode } from 'react'
import estilos from './Pagina.module.css'

interface Props {
  titulo: string
  /** Lo que va delante del título. */
  antes?: ReactNode
  /** Lo que va en la misma línea que el título. */
  junto?: ReactNode
  children?: ReactNode
}

/** Armazón de cada sección: su título y, debajo, el contenido en todo el espacio que quede. */
export function Pagina({ titulo, antes, junto, children }: Props) {
  return (
    <div className={estilos.pagina}>
      <header className={estilos.cabecera}>
        {antes}
        <h2 className={estilos.titulo}>{titulo}</h2>
        {junto}
      </header>
      {children}
    </div>
  )
}
