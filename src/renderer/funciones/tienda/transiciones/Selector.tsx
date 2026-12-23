import { createPortal } from 'react-dom'
import { textos } from '../../../textos'
import type { Efecto } from '.'
import estilos from './Selector.module.css'

interface Props {
  elegido: Efecto
  alElegir: (efecto: Efecto) => void
}

/** Botones de prueba para comparar las transiciones, en la franja de arriba de la ventana. */
export function Selector({ elegido, alElegir }: Props) {
  const { titulo, ...nombres } = textos.tienda.pruebaTransicion
  return createPortal(
    <div className={estilos.selector} role="group" aria-label={titulo}>
      {titulo}
      {(Object.keys(nombres) as Efecto[]).map((efecto) => (
        <button key={efecto} type="button" aria-pressed={efecto === elegido} onClick={() => alElegir(efecto)}>
          {nombres[efecto]}
        </button>
      ))}
    </div>,
    document.body
  )
}
