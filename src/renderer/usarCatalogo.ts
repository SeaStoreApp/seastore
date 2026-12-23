import { useCallback, useEffect, useRef, useState } from 'react'
import type { EstadoCatalogo, Puente } from '../compartido'

declare global {
  interface Window {
    seastore: Puente
  }
}

/** Si el catálogo llega antes, no se enseña la pantalla de carga: sería solo un parpadeo. */
const AVISAR_A_LOS = 300
/** Al reintentar, la carga se ve al menos este tiempo. Si no, parecería que el botón no hace nada. */
const REINTENTO_MINIMO = 700

const esperar = (ms: number) => new Promise((listo) => window.setTimeout(listo, ms))

/** El catálogo para todas las secciones, y cómo volver a pedirlo. */
export function usarCatalogo(): { catalogo: EstadoCatalogo; reintentar: () => void } {
  const [catalogo, setCatalogo] = useState<EstadoCatalogo>({ estado: 'abriendo' })
  const ultima = useRef(0)

  const pedir = useCallback(async (reintento: boolean) => {
    const peticion = ++ultima.current
    // Si mientras tanto se ha hecho otra petición, la respuesta de esta ya no vale.
    const poner = (nuevo: EstadoCatalogo) => peticion === ultima.current && setCatalogo(nuevo)

    const lectura = window.seastore.leerCatalogo().catch(() => ({ estado: 'error' as const }))
    const aviso = window.setTimeout(() => poner({ estado: 'cargando' }), reintento ? 0 : AVISAR_A_LOS)
    const [resultado] = await Promise.all([lectura, reintento ? esperar(REINTENTO_MINIMO) : undefined])
    window.clearTimeout(aviso)
    poner(resultado)
  }, [])

  useEffect(() => void pedir(false), [pedir])
  return { catalogo, reintentar: () => void pedir(true) }
}
