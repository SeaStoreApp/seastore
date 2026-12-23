import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { CATEGORIAS, selloVigente, type App } from '../src/compartido'
import { leerCatalogo } from '../src/main/catalogo'

const resultado = await leerCatalogo()
const apps = resultado.estado === 'listo' ? resultado.apps : []

it('trae las seis apps del apartado 8 y la de ejemplo, cada una con su propio identificador', () => {
  expect(apps).toHaveLength(7)
  expect(new Set(apps.map(({ id }) => id)).size).toBe(7)
  expect(apps.at(-1)?.id).toBe('app-de-ejemplo')
  expect(apps.filter(({ estado }) => estado === 'proximamente').map(({ id }) => id)).toEqual(['scratchy-sea', 'planner-sea'])
})

it('hay al menos una app de cada categoría', () => {
  for (const categoria of CATEGORIAS) expect(apps.some((app) => app.categoria === categoria)).toBe(true)
})

it.each(apps)('las imágenes de $nombre existen con su tamaño final', ({ icono, portada, capturas }) => {
  // El ancho y el alto de un PNG están en los bytes 16 a 23.
  const medidas = (ruta: string) => {
    const png = readFileSync(`src/renderer/public/${ruta}`)
    return [png.readUInt32BE(16), png.readUInt32BE(20)]
  }
  expect(medidas(icono)).toEqual([64, 64])
  expect(medidas(portada)).toEqual([480, 270])
  for (const captura of capturas) expect(medidas(captura)).toEqual([1280, 720])
})

// Si esta prueba falla, alguien ha puesto el sello a otra app. Solo se cambia cuando quien lleva el proyecto
// confirma que ha revisado los casos a mano (docs/SPEC.md, apartado 5).
it('el sello solo lo lleva la App de ejemplo', () => {
  expect(apps.filter((app) => app.calculosComprobados !== undefined).map(({ id }) => id)).toEqual(['app-de-ejemplo'])
})

it('el sello vale para una sola versión: con otra, desaparece', () => {
  const ejemplo = apps.at(-1)!
  const conVersion = (version?: string): App => ({ ...ejemplo, version })
  expect(selloVigente(ejemplo)).toBe(ejemplo.calculosComprobados)
  expect(selloVigente(conVersion('1.1.1'))).toBeUndefined()
  expect(selloVigente(conVersion())).toBeUndefined()
  expect(selloVigente(apps[0]!)).toBeUndefined()
})

it('las apps próximas no tienen versión ni novedades, y las web avisan de que hace falta internet', () => {
  for (const { estado, version, novedades } of apps) {
    expect(version === undefined).toBe(estado === 'proximamente')
    if (estado === 'proximamente') expect(novedades).toEqual([])
  }
  for (const app of apps) if (app.tipo === 'web') expect(app.necesitaInternet).toBe(true)
})

it('se puede forzar cada estado para mirarlo', async () => {
  expect(await leerCatalogo('vacio')).toEqual({ estado: 'listo', apps: [] })
  expect(await leerCatalogo('sin-conexion')).toEqual({ estado: 'sin-conexion' })
  expect(await leerCatalogo('error')).toEqual({ estado: 'error' })
  const espera = new Promise((listo) => setTimeout(listo, 20, 'sigue cargando'))
  expect(await Promise.race([leerCatalogo('cargando'), espera])).toBe('sigue cargando')
})
