import type { ReactNode } from 'react'
import { FondoEscena } from '../animacion'
import estilos from './SobreElMar.module.css'

interface Props {
  /** Al cambiar, el contenido vuelve a empezar por arriba. */
  vista: string
  /** A qué profundidad: en la superficie, a media agua o en el fondo. */
  escena?: 'mar' | 'agua' | 'abismo'
  /** No se desplaza entero: cada parte del contenido lo hace por su cuenta. */
  quieto?: boolean
  children: ReactNode
}

/** Contenido que se desplaza por delante del mar, que se queda quieto en su sitio. */
export function SobreElMar({ vista, escena = 'mar', quieto = false, children }: Props) {
  return (
    <div className={estilos.hueco}>
      <FondoEscena escena={escena} />
      <div key={vista} className={`${estilos.contenido} ${quieto ? estilos.quieto : ''}`}>
        {children}
      </div>
    </div>
  )
}
