import { expect, it } from 'vitest'
import type { App } from '../src/compartido'
import { filtrar } from '../src/renderer/funciones/tienda/filtrar'

const app = (id: string, datos: Partial<App>): App => ({
  id,
  nombre: id,
  tipo: 'web',
  estado: 'publicada',
  categoria: 'estudios',
  resumen: '',
  color: '',
  icono: '',
  portada: '',
  paraQuien: '',
  descripcion: '',
  necesitaInternet: false,
  edadRecomendada: null,
  capturas: [],
  funciones: [],
  novedades: [],
  ...datos
})
const APPS = [
  app('juego', { nombre: 'Rasca y gana', categoria: 'juegos', estado: 'proximamente' }),
  app('calculadora', { nombre: 'Calculadora eléctrica', resumen: 'Consumo y coste', categoria: 'electricidad' }),
  app('agenda', { nombre: 'Agenda', resumen: 'Apuntes del año' })
]
const NOMBRES = { electricidad: 'Electricidad', estudios: 'Estudios', juegos: 'Juegos' }
const ids = (busqueda: string, categoria: App['categoria'] | 'todas' = 'todas') =>
  filtrar(APPS, categoria, busqueda, NOMBRES).map(({ id }) => id)

it('sin buscar nada salen todas, y las próximas al final', () => {
  expect(ids('')).toEqual(['calculadora', 'agenda', 'juego'])
  expect(ids('   ')).toEqual(['calculadora', 'agenda', 'juego'])
})

it.each([
  ['electrica', ['calculadora']],
  ['ELÉCTRICA', ['calculadora']],
  ['  coste   calculadora ', ['calculadora']],
  ['ano', ['agenda']],
  ['juegos', ['juego']],
  ['calculadora agenda', []],
  ['(.*', []]
])('buscar «%s» da %j', (busqueda, esperadas) => {
  expect(ids(busqueda)).toEqual(esperadas)
})

it('filtra por categoría, sola o con la búsqueda', () => {
  expect(ids('', 'electricidad')).toEqual(['calculadora'])
  expect(ids('agenda', 'electricidad')).toEqual([])
})
