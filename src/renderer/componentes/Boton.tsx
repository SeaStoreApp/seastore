import type { ReactNode } from 'react'
import estilos from './Boton.module.css'

interface Props {
  /** `principal` para lo que se espera que haga la persona; como mucho, uno por pantalla. */
  tipo?: 'principal' | 'secundario'
  alPulsar: () => void
  children: ReactNode
}

export function Boton({ tipo = 'principal', alPulsar, children }: Props) {
  return (
    <button type="button" className={`${estilos.boton} ${estilos[tipo]}`} onClick={alPulsar}>
      {children}
    </button>
  )
}
