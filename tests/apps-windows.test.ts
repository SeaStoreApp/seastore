import { beforeEach, expect, it, vi } from 'vitest'
import { abrirDescargasStore, leerInstaladas } from '../src/main/apps-windows'

const electron = vi.hoisted(() => ({
  app: { getApplicationNameForProtocol: vi.fn<(direccion: string) => string>() },
  shell: { openExternal: vi.fn<(direccion: string) => Promise<void>>() }
}))
vi.mock('electron', () => electron)

beforeEach(() => {
  vi.resetAllMocks()
  electron.app.getApplicationNameForProtocol.mockReturnValue('Microsoft Store')
  electron.shell.openExternal.mockResolvedValue()
})

const instaladas = async (forzado?: string) => {
  const resultado = await leerInstaladas(forzado)
  return resultado.estado === 'listo' ? resultado.apps : []
}

it('solo da por instaladas apps de la Store ya publicadas, nunca una web', async () => {
  const apps = await instaladas()
  expect(apps.length).toBeGreaterThan(0)
  for (const { tipo, estado } of apps) expect([tipo, estado]).toEqual(['store', 'publicada'])
})

it.each([0, 1, 6, 40])('se puede forzar una Biblioteca con %i apps, sin repetir ninguna', async (cuantas) => {
  const apps = await instaladas(`biblioteca-${cuantas}`)
  expect(apps).toHaveLength(cuantas)
  expect(new Set(apps.map(({ id }) => id)).size).toBe(cuantas)
})

it('las inventadas nunca llevan el sello', async () => {
  const inventadas = (await instaladas('biblioteca-40')).filter(({ id }) => id.startsWith('inventada-'))
  expect(inventadas).toHaveLength(37)
  for (const { calculosComprobados } of inventadas) expect(calculosComprobados).toBeUndefined()
})

it('se pueden forzar la carga y el error, y los estados de la Tienda no afectan a la Biblioteca', async () => {
  expect(await leerInstaladas('biblioteca-error')).toEqual({ estado: 'error' })
  const espera = new Promise((listo) => setTimeout(listo, 20, 'sigue cargando'))
  expect(await Promise.race([leerInstaladas('biblioteca-cargando'), espera])).toBe('sigue cargando')
  for (const deLaTienda of ['vacio', 'cargando', 'sin-conexion', 'error'])
    expect(await leerInstaladas(deLaTienda)).toEqual(await leerInstaladas())
})

it('abre las descargas de la Microsoft Store y dice que se ha podido', async () => {
  expect(await abrirDescargasStore()).toBe(true)
  expect(electron.shell.openExternal.mock.calls).toEqual([['ms-windows-store://downloadsandupdates']])
})

it('si no hay Microsoft Store, lo dice sin intentar abrir nada', async () => {
  electron.app.getApplicationNameForProtocol.mockReturnValue('')
  expect(await abrirDescargasStore()).toBe(false)
  expect(electron.shell.openExternal).not.toHaveBeenCalled()
})

it('si Windows no deja abrirla, lo dice en vez de fallar', async () => {
  electron.shell.openExternal.mockRejectedValue(new Error('bloqueada'))
  expect(await abrirDescargasStore()).toBe(false)
})
