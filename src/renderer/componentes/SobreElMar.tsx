import type { ReactNode } from 'react'
import { FondoEscena } from '../animacion'
import estilos from './SobreElMar.module.css'

interface Props {
  /** Al cambiar, el contenido vuelve a empezar por arriba. */
  vista: string
  children: ReactNode
}

/** Contenido que se desplaza por delante del mar, que se queda quieto en su sitio. */
export function SobreElMar({ vista, children }: Props) {
  return (
    <div className={estilos.hueco}>
      <FondoEscena escena="mar" />
      <div key={vista} className={estilos.contenido}>
        {children}
      </div>
    </div>
  )
}
