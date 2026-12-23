import { useCallback, useEffect, useRef, useState } from 'react'
import type { Esperando, Puente } from '../compartido'

declare global {
  interface Window {
    seastore: Puente
  }
}

/** Si la respuesta llega antes, no se enseña la pantalla de carga: sería solo un parpadeo. */
const AVISAR_A_LOS = 300
/** Al reintentar, la carga se ve al menos este tiempo. Si no, parecería que el botón no hace nada. */
const REINTENTO_MINIMO = 700

const esperar = (ms: number) => new Promise((listo) => window.setTimeout(listo, ms))

/** Pide algo al abrir la app: en qué estado está y cómo volver a pedirlo. `leer` tiene que ser siempre la misma. */
export function usarLectura<Resultado>(leer: () => Promise<Resultado>) {
  const [lectura, setLectura] = useState<Resultado | Esperando | { estado: 'error' }>({ estado: 'abriendo' })
  const ultima = useRef(0)

  const pedir = useCallback(
    async (reintento: boolean) => {
      const peticion = ++ultima.current
      // Si mientras tanto se ha hecho otra petición, la respuesta de esta ya no vale.
      const poner = (nueva: typeof lectura) => peticion === ultima.current && setLectura(nueva)

      const respuesta = leer().catch(() => ({ estado: 'error' as const }))
      const aviso = window.setTimeout(() => poner({ estado: 'cargando' }), reintento ? 0 : AVISAR_A_LOS)
      const [resultado] = await Promise.all([respuesta, reintento ? esperar(REINTENTO_MINIMO) : undefined])
      window.clearTimeout(aviso)
      poner(resultado)
    },
    [leer]
  )

  useEffect(() => void pedir(false), [pedir])
  return [lectura, () => void pedir(true)] as const
}
