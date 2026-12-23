import { expect, it } from 'vitest'
import { conGuiones } from '../src/renderer/textos'

it.each([
  ['Otorrinolaringológicamente', 'Oto-rri-no-la-rin-go-ló-gi-ca-mente'],
  ['Electromagnetismo', 'Elec-tro-mag-ne-tismo'],
  ['Desaprovechamiento', 'De-sa-pro-ve-cha-miento']
])('«%s» solo se puede partir entre sílabas', (palabra, partida) => {
  expect(conGuiones(palabra).replaceAll('\u00AD', '-')).toBe(partida)
})

it('las palabras de largo normal no se tocan', () => {
  const nombre = 'Cuaderno de prácticas de instalaciones eléctricas'
  expect(conGuiones(nombre)).toBe(nombre)
})
