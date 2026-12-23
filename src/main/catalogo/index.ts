import type { ResultadoCatalogo } from '../../compartido'
import { APPS } from './datos'

/**
 * Lee el catálogo. `forzado` sirve para ver a propósito cada estado de la Tienda (`npm run estado`):
 * vacio, cargando, sin-conexion o error.
 */
export function leerCatalogo(forzado?: string): Promise<ResultadoCatalogo> {
  switch (forzado) {
    case 'cargando':
      return new Promise(() => undefined)
    case 'vacio':
      return Promise.resolve({ estado: 'listo', apps: [] })
    case 'sin-conexion':
    case 'error':
      return Promise.resolve({ estado: forzado })
    default:
      return Promise.resolve({ estado: 'listo', apps: APPS })
  }
}
