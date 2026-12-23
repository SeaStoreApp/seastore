import type { CSSProperties, KeyboardEvent } from 'react'
import { textos } from '../textos'
import estilos from './MenuLateral.module.css'

/** De la superficie al fondo: el orden es también la profundidad de cada una. */
const SECCIONES = ['tienda', 'biblioteca', 'descargas'] as const

export type Seccion = (typeof SECCIONES)[number]

interface Props {
  activa: Seccion
  alElegir: (seccion: Seccion) => void
}

export function MenuLateral({ activa, alElegir }: Props) {
  const profundidad = { '--profundidad': SECCIONES.indexOf(activa) } as CSSProperties

  return (
    <div className={estilos.columna}>
      <header className={estilos.marca}>
        <span className={estilos.logo} />
        <h1 className={estilos.nombre}>SeaStore</h1>
      </header>
      <nav className={estilos.mar} style={profundidad} aria-label={textos.menu.nombre}>
        <span className={estilos.cable}>
          <span className={estilos.luz} />
        </span>
        <ul className={estilos.lista} onKeyDown={moverConFlechas}>
          {SECCIONES.map((seccion) => (
            <li key={seccion}>
              <button
                type="button"
                className={estilos.opcion}
                aria-current={seccion === activa ? 'page' : undefined}
                onClick={() => alElegir(seccion)}
              >
                <span className={estilos.parada}>
                  <span className={`${estilos.icono} ${estilos[seccion]}`} />
                </span>
                {textos.menu[seccion]}
              </button>
            </li>
          ))}
        </ul>
        <span className={estilos.campana} />
      </nav>
    </div>
  )
}

/** Las flechas pasan de una opción a otra, además del tabulador. */
function moverConFlechas(evento: KeyboardEvent<HTMLUListElement>): void {
  const paso = { ArrowDown: 1, ArrowUp: -1 }[evento.key]
  if (paso === undefined) return
  evento.preventDefault()
  const botones = [...evento.currentTarget.querySelectorAll('button')]
  const actual = botones.findIndex((boton) => boton === document.activeElement)
  botones[actual + paso]?.focus()
}
