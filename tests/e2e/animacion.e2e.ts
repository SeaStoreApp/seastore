import { expect, test, type ElectronApplication, type Page } from '@playwright/test'
import { abrirApp } from './abrir'

let app: ElectronApplication
let pagina: Page
let fallos: string[]

test.beforeAll(async ({}, info) => {
  // Con la Biblioteca y Descargas vacías se ven sus escenas enteras, con el pulpo y la grúa.
  ;({ app, pagina, fallos } = await abrirApp(info, { SEASTORE_ESTADO: 'biblioteca-0' }))
  await pagina.waitForLoadState()
})

test.afterAll(async () => {
  await app?.close()
})

const SECCIONES = ['Tienda', 'Biblioteca', 'Descargas']
const ir = (nombre: string) => pagina.getByRole('navigation').getByRole('button', { name: nombre }).click()

/** Lo que muestran ahora mismo los lienzos del menú y de la escena. */
const dibujos = () =>
  pagina.evaluate(() =>
    // La Tienda sigue ahí, escondida, mientras se está en otra sección: no cuenta.
    [...document.querySelectorAll('canvas')].filter((lienzo) => lienzo.checkVisibility()).map((lienzo) => lienzo.toDataURL())
  )

/** Como la opción de Windows. Espera a que la página reciba el aviso, que con el equipo cargado llega tarde. */
async function reducirAnimaciones(): Promise<void> {
  const avisada = pagina.evaluate(
    () =>
      new Promise<void>((listo) => {
        const opcion = matchMedia('(prefers-reduced-motion: reduce)')
        if (opcion.matches) listo()
        else opcion.addEventListener('change', () => listo(), { once: true })
      })
  )
  await pagina.emulateMedia({ reducedMotion: 'reduce' })
  await avisada
}
const esperar = (ms: number) => new Promise((listo) => setTimeout(listo, ms))

/** Cuántos dibujos distintos se ven en cada lienzo en varias miradas seguidas. */
async function distintos(miradas = 6, cada = 250): Promise<number[]> {
  const vistos: string[][] = []
  for (let i = 0; i < miradas; i++) {
    vistos.push(await dibujos())
    await esperar(cada)
  }
  return vistos[0]!.map((_, i) => new Set(vistos.map((lienzos) => lienzos[i])).size)
}

test('el mar del menú y el fondo de cada sección se mueven', async () => {
  for (const seccion of SECCIONES) {
    await ir(seccion)
    await esperar(1000)
    const [menu, escena] = await distintos()
    expect(menu).toBeGreaterThan(3)
    expect(escena).toBeGreaterThan(3)
  }
  expect(fallos).toEqual([])
})

test('la cabecera de una ficha se mueve, y la Tienda escondida detrás no gasta', async () => {
  await ir('Tienda')
  await pagina.getByRole('heading', { level: 4, name: 'Canalizaciones' }).getByRole('button').click()
  await esperar(1000)
  // El menú, el mar de detrás y la cabecera.
  const vivos = await distintos()
  expect(vivos).toHaveLength(3)
  for (const cuantos of vivos) expect(cuantos).toBeGreaterThan(3)
  const escondido = () => pagina.evaluate(() => [...document.querySelectorAll('canvas')].find((lienzo) => !lienzo.checkVisibility())!.toDataURL())
  const antes = await escondido()
  await esperar(500)
  expect(await escondido()).toBe(antes)
  await ir('Tienda')
})

test('con las animaciones reducidas en Windows, la cabecera de una ficha se queda quieta', async () => {
  await reducirAnimaciones()
  await ir('Tienda')
  await pagina.getByRole('heading', { level: 4, name: 'Canalizaciones' }).getByRole('button').click()
  await esperar(1000)
  expect(await distintos()).toEqual([1, 1, 1])
  // No `null`: volvería a lo que diga este Windows, y el de GitHub trae las animaciones apagadas.
  await pagina.emulateMedia({ reducedMotion: 'no-preference' })
  await ir('Tienda')
})

test('los botones del menú no se mueven y se pueden pulsar', async () => {
  const sitios = () =>
    pagina.evaluate(() =>
      [...document.querySelectorAll('nav button')].map((boton) => {
        const { x, y, width, height } = boton.getBoundingClientRect()
        const encima = document.elementFromPoint(x + width / 2, y + height / 2)
        return [x, y, width, height, boton.contains(encima)]
      })
    )
  const primero = await sitios()
  expect(primero.map((sitio) => sitio[4])).toEqual([true, true, true])
  for (let i = 0; i < 5; i++) {
    await esperar(200)
    expect(await sitios()).toEqual(primero)
  }
})

test('cada píxel del dibujo ocupa un número entero de píxeles de la pantalla', async () => {
  const lados = await pagina.evaluate(() =>
    [...document.querySelectorAll('canvas')].filter((lienzo) => lienzo.checkVisibility()).map((lienzo) => {
      const { width, height } = lienzo.getBoundingClientRect()
      return [(width / lienzo.width) * devicePixelRatio, (height / lienzo.height) * devicePixelRatio, getComputedStyle(lienzo).imageRendering]
    })
  )
  for (const [ancho, alto, ampliado] of lados) {
    expect(ancho).toBeCloseTo(Math.round(Number(ancho)), 3)
    expect(alto).toBeCloseTo(Math.round(Number(alto)), 3)
    expect(ampliado).toBe('pixelated')
  }
})

test('con la ventana oculta se para, y al volver sigue', async () => {
  // Playwright hace creer a la página que siempre está a la vista, así que el aviso de Windows se imita.
  const ocultar = (oculta: boolean) =>
    pagina.evaluate((valor) => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: valor })
      document.dispatchEvent(new Event('visibilitychange'))
    }, oculta)
  await ocultar(true)
  expect(await distintos()).toEqual([1, 1])
  await ocultar(false)
  for (const cuantos of await distintos()) expect(cuantos).toBeGreaterThan(3)
})

test('con las animaciones reducidas en Windows se queda quieta, dibujada entera, y siempre igual', async () => {
  await reducirAnimaciones()
  const quietas: string[][] = []
  for (const seccion of [...SECCIONES, ...SECCIONES]) {
    await ir(seccion)
    await esperar(100)
    expect(await distintos(4)).toEqual([1, 1])
    quietas.push(await dibujos())
  }
  expect(quietas.slice(3)).toEqual(quietas.slice(0, 3))
  expect(new Set(quietas.flat()).size).toBe(6)

  await pagina.emulateMedia({ reducedMotion: 'no-preference' })
  await esperar(1000)
  for (const cuantos of await distintos()) expect(cuantos).toBeGreaterThan(3)
  expect(fallos).toEqual([])
})
