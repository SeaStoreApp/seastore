import type { CSSProperties, KeyboardEvent, Ref } from 'react'
import type { App } from '../../../compartido'
import { conGuiones, textos } from '../../textos'
import estilos from './Lista.module.css'

interface Props {
  ref: Ref<HTMLDivElement>
  apps: App[]
  elegida: App
  alElegir: (id: string) => void
}

/** Para el tabulador, la lista entera es una sola parada: dentro se elige con las flechas, Inicio y Fin. */
export function Lista({ ref, apps, elegida, alElegir }: Props) {
  const mover = (evento: KeyboardEvent<HTMLDivElement>) => {
    const actual = apps.indexOf(elegida)
    const destino = { ArrowDown: actual + 1, ArrowUp: actual - 1, Home: 0, End: apps.length - 1 }[evento.key]
    if (destino === undefined) return
    evento.preventDefault()
    const app = apps[destino]
    if (app === undefined) return
    alElegir(app.id)
    evento.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')[destino]?.focus()
  }

  return (
    <div
      ref={ref}
      role="tablist"
      aria-orientation="vertical"
      aria-label={textos.biblioteca.lista}
      className={estilos.lista}
      onKeyDown={mover}
    >
      {apps.map((app) => (
        <button
          key={app.id}
          type="button"
          role="tab"
          aria-label={app.nombre}
          aria-selected={app === elegida}
          tabIndex={app === elegida ? 0 : -1}
          className={estilos.app}
          style={{ '--color-app': app.color } as CSSProperties}
          onClick={() => alElegir(app.id)}
        >
          <img className={estilos.icono} src={app.icono} alt="" draggable={false} />
          <span className={estilos.nombre}>{conGuiones(app.nombre)}</span>
        </button>
      ))}
    </div>
  )
}
