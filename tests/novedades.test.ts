import { expect, it } from 'vitest'
import type { App } from '../src/compartido'
import { novedadesPorDia } from '../src/renderer/funciones/descargas/novedades'

const app = (nombre: string, ...novedades: [version: string, fecha: string][]) =>
  ({ id: nombre, nombre, novedades: novedades.map(([version, fecha]) => ({ version, fecha, texto: '' })) }) as unknown as App

const resumen = (apps: App[]) =>
  novedadesPorDia(apps).map(({ fecha, novedades }) => [fecha, ...novedades.map((n) => `${n.app.nombre} ${n.version}`)])

it('van de la más reciente a la más antigua, mezclando apps y también al cambiar de mes y de año', () => {
  expect(
    resumen([
      app('Marea', ['2.0', '2026-12-02'], ['1.0', '2025-12-31']),
      app('Faro', ['1.1', '2026-12-10'], ['1.0', '2026-09-30'])
    ])
  ).toEqual([
    ['2026-12-10', 'Faro 1.1'],
    ['2026-12-02', 'Marea 2.0'],
    ['2026-09-30', 'Faro 1.0'],
    ['2025-12-31', 'Marea 1.0']
  ])
})

it('las del mismo día van juntas, por nombre, y las de una misma app, con la última versión delante', () => {
  const dia = '2026-12-01'
  expect(resumen([app('Zafarrancho', ['1.0', dia]), app('Ábaco', ['1.1', dia], ['1.0', dia]), app('Faro', ['1.0', dia])])).toEqual([
    [dia, 'Ábaco 1.1', 'Ábaco 1.0', 'Faro 1.0', 'Zafarrancho 1.0']
  ])
})

it('sin apps, o con apps sin novedades, no hay ningún día', () => {
  expect(resumen([])).toEqual([])
  expect(resumen([app('Marea')])).toEqual([])
})
