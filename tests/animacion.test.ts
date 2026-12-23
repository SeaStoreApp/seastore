import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AJUSTES } from '../src/renderer/animacion/ajustes'
import { Boya } from '../src/renderer/animacion/boya'
import { Muelle, redondeo, ruido } from '../src/renderer/animacion/calculo'
import { alturaOla } from '../src/renderer/animacion/olas'

// El mar cambia en cada sesión. Aquí se fija uno para que la prueba dé siempre lo mismo.
vi.hoisted(() => {
  Math.random = () => Number(process.env['AZAR'] ?? 0.5)
})

const DT = 1 / AJUSTES.fotogramas
const CAMPANAS = [35, 75, 115]

/** Diez minutos de boya. Devuelve lo que se ve en cada fotograma. */
function flotar(campana: number, segundos = 600) {
  const boya = new Boya()
  return Array.from({ length: segundos / DT }, (_, i) => {
    const tiempo = i * DT
    const viveza = Math.min(1, tiempo / AJUSTES.arranque)
    boya.avanzar(DT, tiempo, viveza, campana - 12, false)
    const agua = alturaOla(22.5 + boya.lado, tiempo, viveza)
    return { tiempo, agua, altura: boya.altura, lado: boya.lado, postura: boya.postura, cuerda: boya.cuerda(campana) }
  })
}

const media = (valores: number[]) => valores.reduce((a, b) => a + b, 0) / valores.length
function parecido(a: number[], b: number[]): number {
  const [ma, mb] = [media(a), media(b)]
  const suma = (f: (i: number) => number) => a.reduce((total, _, i) => total + f(i), 0)
  return suma((i) => (a[i]! - ma) * (b[i]! - mb)) / Math.sqrt(suma((i) => (a[i]! - ma) ** 2) * suma((i) => (b[i]! - mb) ** 2))
}

describe('la boya', () => {
  let vista: ReturnType<typeof flotar>
  beforeEach(() => (vista = flotar(35)))

  it('se mueve siempre en píxeles y fotogramas enteros, dentro de lo dibujado', () => {
    for (const { altura, lado, postura } of vista) {
      expect([altura, lado, postura].every(Number.isInteger)).toBe(true)
      expect(postura).toBeGreaterThanOrEqual(0)
      expect(postura).toBeLessThanOrEqual(6)
      expect(Math.abs(lado)).toBeLessThanOrEqual(AJUSTES.boya.deriva + 1)
      // Más arriba taparía el logotipo.
      expect(altura).toBeGreaterThanOrEqual(-7)
    }
  })

  it('usa todas las inclinaciones y deriva hacia los dos lados', () => {
    expect(new Set(vista.map(({ postura }) => postura)).size).toBe(7)
    expect(Math.min(...vista.map(({ lado }) => lado))).toBeLessThan(0)
    expect(Math.max(...vista.map(({ lado }) => lado))).toBeGreaterThan(0)
  })

  it('sigue a la ola, pero con retraso', () => {
    const retrasos = Array.from({ length: 16 }, (_, pasos) => {
      const util = vista.slice(100, -20)
      return parecido(util.map(({ agua }) => agua), vista.slice(100 + pasos, 100 + pasos + util.length).map(({ altura }) => altura))
    })
    const mejor = retrasos.indexOf(Math.max(...retrasos))
    expect(retrasos[mejor]).toBeGreaterThan(0.8)
    expect(mejor * DT).toBeGreaterThan(0.1)
    expect(mejor * DT).toBeLessThan(0.8)
  })

  it('no repite un bucle', () => {
    const alturas = vista.map(({ altura }) => altura)
    const tramo = alturas.slice(100, 1000)
    for (let salto = 75; salto < 7000; salto += 3) expect(parecido(tramo, alturas.slice(100 + salto, 1000 + salto))).toBeLessThan(0.93)
  })
})

it.each(CAMPANAS)('la cuerda llega entera de la boya a la campana (fila %d)', (campana) => {
  let combada = false
  let tensa = false
  for (const { altura, lado, cuerda } of flotar(campana, 300)) {
    const { arriba, columnas } = cuerda
    expect([arriba, columnas[0]]).toEqual([12 + altura, 22 + lado])
    expect([arriba + columnas.length - 1, columnas.at(-1)]).toEqual([campana, 22])
    // Un solo `expect` por fotograma: uno por píxel son cientos de miles y la prueba roza su tiempo máximo.
    expect(Math.max(...columnas.slice(1).map((x, i) => Math.abs(x - columnas[i]!)))).toBeLessThanOrEqual(1)
    const recta = (i: number) => 22 + lado * (1 - i / (columnas.length - 1))
    const comba = Math.max(...columnas.map((x, i) => Math.abs(x - recta(i))))
    combada ||= comba >= 3
    tensa ||= comba <= 0.5
  }
  expect({ combada, tensa }).toEqual({ combada: true, tensa: true })
})

it('un muelle no se descontrola aunque la pantalla vaya a tirones', () => {
  const muelle = new Muelle(0, 1.9, 0.3)
  for (let i = 0; i < 500; i++) muelle.seguir(i % 7 === 0 ? 5 : -5, 0.1)
  expect(Math.abs(muelle.valor)).toBeLessThan(15)
})

it('el redondeo no tiembla cuando el valor ronda la mitad', () => {
  const entero = redondeo()
  entero(1)
  expect([1.45, 1.55, 1.48, 1.6].map(entero)).toEqual([1, 1, 1, 1])
  expect(entero(1.7)).toBe(2)
})

it('el ruido es continuo y no se sale de su rango', () => {
  for (let t = 0; t < 50; t += 0.01) {
    expect(Math.abs(ruido(t, 4))).toBeLessThanOrEqual(1)
    expect(Math.abs(ruido(t + 0.01, 4) - ruido(t, 4))).toBeLessThan(0.05)
  }
})
