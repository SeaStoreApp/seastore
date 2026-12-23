import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { CATEGORIAS } from '../src/compartido'
import { leerCatalogo } from '../src/main/catalogo'

const resultado = await leerCatalogo()
const apps = resultado.estado === 'listo' ? resultado.apps : []

it('trae las seis apps del apartado 8, cada una con su propio identificador', () => {
  expect(apps).toHaveLength(6)
  expect(new Set(apps.map(({ id }) => id)).size).toBe(6)
  expect(apps.filter(({ estado }) => estado === 'proximamente').map(({ id }) => id)).toEqual(['scratchy-sea', 'planner-sea'])
})

it('hay al menos una app de cada categoría', () => {
  for (const categoria of CATEGORIAS) expect(apps.some((app) => app.categoria === categoria)).toBe(true)
})

it.each(apps)('las imágenes de $nombre existen con su tamaño final', ({ icono, portada }) => {
  // El ancho y el alto de un PNG están en los bytes 16 a 23.
  const medidas = (ruta: string) => {
    const png = readFileSync(`src/renderer/public/${ruta}`)
    return [png.readUInt32BE(16), png.readUInt32BE(20)]
  }
  expect(medidas(icono)).toEqual([64, 64])
  expect(medidas(portada)).toEqual([480, 270])
})

it('se puede forzar cada estado para mirarlo', async () => {
  expect(await leerCatalogo('vacio')).toEqual({ estado: 'listo', apps: [] })
  expect(await leerCatalogo('sin-conexion')).toEqual({ estado: 'sin-conexion' })
  expect(await leerCatalogo('error')).toEqual({ estado: 'error' })
  const espera = new Promise((listo) => setTimeout(listo, 20, 'sigue cargando'))
  expect(await Promise.race([leerCatalogo('cargando'), espera])).toBe('sigue cargando')
})
