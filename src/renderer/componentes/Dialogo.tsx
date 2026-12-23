import { useLayoutEffect, useRef, type ReactNode } from 'react'
import estilos from './Dialogo.module.css'

interface Props {
  etiqueta: string
  /** Se llama al pulsar Esc, al pulsar fuera y al cerrarlo de cualquier otra forma. */
  alCerrar: () => void
  /** Ocupa la ventana entera, para ver algo en grande. */
  entero?: boolean
  children: ReactNode
}

/** Ventana por encima de todo. Mientras está abierta, el foco no sale de ella; al cerrarla, vuelve a su sitio. */
export function Dialogo({ etiqueta, alCerrar, entero = false, children }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const abierto = dialogo.current!
    abierto.showModal()
    return () => abierto.close()
  }, [])

  return (
    <dialog
      ref={dialogo}
      className={`${estilos.dialogo} ${entero ? estilos.entero : ''}`}
      aria-label={etiqueta}
      // En desarrollo, React lo cierra y lo vuelve a abrir al montarlo: ese aviso no cuenta.
      onClose={() => !dialogo.current?.open && alCerrar()}
      // El segundo clic de un doble clic no cuenta: el primero es el que lo ha abierto.
      onClick={(evento) => evento.target === evento.currentTarget && evento.detail < 2 && alCerrar()}
    >
      {children}
    </dialog>
  )
}
