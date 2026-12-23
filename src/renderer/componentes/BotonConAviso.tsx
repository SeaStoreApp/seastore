import type { ReactNode } from 'react'
import { Boton } from './Boton'
import estilos from './BotonConAviso.module.css'
import { usarAviso } from './usarAviso'

interface Props {
  /** Lo que se cuenta al pulsarlo, durante unos segundos y justo debajo, sin mover nada. */
  aviso: string
  /** Con qué lado del botón se alinea el aviso. */
  lado?: 'izquierda' | 'derecha'
  children: ReactNode
}

/** Botón de algo que todavía no funciona: al pulsarlo, lo dice. */
export function BotonConAviso({ aviso, lado = 'derecha', children }: Props) {
  const [avisado, avisar] = usarAviso()
  return (
    <div className={estilos.hueco}>
      <Boton alPulsar={avisar}>{children}</Boton>
      <p className={`${estilos.aviso} ${estilos[lado]}`} role="status">
        {avisado && aviso}
      </p>
    </div>
  )
}
