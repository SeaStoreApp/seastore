import { app, shell } from 'electron'
import type { ResultadoInstaladas } from '../../compartido'
import { leerCatalogo } from '../catalogo'
import { INVENTADAS } from './datos'

/**
 * Las apps de la Microsoft Store que hay en este ordenador. Provisional: hasta la fase 4 no se mira en
 * Windows, y se dan por instaladas las publicadas del catálogo inventado. `forzado` sirve para ver a
 * propósito cada estado (`npm run estado`): biblioteca-cargando, biblioteca-error o, con un número, cuántas hay.
 */
export async function leerInstaladas(forzado = ''): Promise<ResultadoInstaladas> {
  if (forzado === 'biblioteca-cargando') return new Promise(() => undefined)
  if (forzado === 'biblioteca-error') return { estado: 'error' }

  const catalogo = await leerCatalogo()
  if (catalogo.estado !== 'listo') return { estado: 'error' }
  const apps = catalogo.apps.filter(({ tipo, estado }) => tipo === 'store' && estado === 'publicada')
  const cuantas = /^biblioteca-(\d+)$/.exec(forzado)?.[1]
  return { estado: 'listo', apps: cuantas === undefined ? apps : [...apps, ...INVENTADAS].slice(0, Number(cuantas)) }
}

// https://learn.microsoft.com/en-us/windows/apps/develop/launch/launch-store-app
const DESCARGAS = 'ms-windows-store://downloadsandupdates'

/** Abre «Descargas y actualizaciones» de la Microsoft Store. Dice si se ha podido. */
export async function abrirDescargasStore(forzado?: string): Promise<boolean> {
  if (forzado === 'sin-store') return false
  // Se pregunta antes: sin ninguna app para ese enlace, Windows podría abrir su propio aviso en vez de dar error.
  if (app.getApplicationNameForProtocol(DESCARGAS) === '') return false
  try {
    await shell.openExternal(DESCARGAS)
    return true
  } catch {
    return false
  }
}
