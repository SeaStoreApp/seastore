import type { ReactNode } from 'react'
import type { App } from '../../compartido'
import { FondoHorizonte } from '../animacion'
import estilos from './HorizonteApp.module.css'
import { Marco } from './Marco'

/** Cabecera de una app: su icono en el horizonte, el mar con su color y, a la izquierda, lo que se quiera contar. */
export function HorizonteApp({ app, children }: { app: App; children: ReactNode }) {
  return (
    <div className={estilos.horizonte}>
      <Marco>
        <FondoHorizonte color={app.color} icono={app.icono} />
        <div className={estilos.texto}>{children}</div>
      </Marco>
    </div>
  )
}
