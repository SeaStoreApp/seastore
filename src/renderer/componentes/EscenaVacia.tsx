import type { ReactNode } from 'react'
import { FondoEscena } from '../animacion'
import { DibujoEstado, type NombreDibujo } from './DibujoEstado'
import estilos from './EscenaVacia.module.css'

interface Props {
  escena: 'tienda' | 'biblioteca' | 'descargas'
  titulo: string
  texto: string
  /** Dibujo pequeño encima del título, cuando la escena no basta para contar qué pasa. */
  dibujo?: NombreDibujo
  children?: ReactNode
}

/** Pantalla sin contenido: qué pasa, qué se puede hacer y una escena de fondo. */
export function EscenaVacia({ escena, titulo, texto, dibujo, children }: Props) {
  return (
    <section className={estilos.marco}>
      <FondoEscena escena={escena} />
      <div className={estilos.mensaje} role="status">
        {dibujo && <DibujoEstado nombre={dibujo} />}
        <h3 className={estilos.titulo}>{titulo}</h3>
        <p className={estilos.texto}>{texto}</p>
        {children}
      </div>
    </section>
  )
}
