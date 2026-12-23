import { expect, test, type ElectronApplication, type Page } from '@playwright/test'
import { abrirApp } from './abrir'

let app: ElectronApplication
let pagina: Page
let fallos: string[]

test.beforeAll(async ({}, info) => {
  ;({ app, pagina, fallos } = await abrirApp(info))
  // El ratón de verdad pasa de largo: si cruzara la ventana, cambiaría el resultado.
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setIgnoreMouseEvents(true))
  await pagina.clock.install()
})

test.beforeEach(async () => {
  await pagina.mouse.move(5, 5)
  await pagina.reload()
  await expect(titulo()).toHaveText('Tienda')
})

test.afterAll(async () => {
  await app?.close()
})

const contenido = () => pagina.getByRole('main')
const titulo = () => contenido().getByRole('heading', { level: 2 })
const tarjeta = (nombre: string) => pagina.getByRole('heading', { level: 4, name: nombre }).getByRole('button')
const boton = (nombre: string | RegExp) => contenido().getByRole('button', { name: nombre })
const buscador = () => pagina.getByRole('searchbox', { name: 'Buscar apps' })
const dialogo = (nombre: string) => pagina.getByRole('dialog', { name: nombre })
const destacadas = () => pagina.getByRole('region', { name: 'Apps destacadas' })
const destacada = () => destacadas().locator('article:not([inert])').getByRole('heading', { level: 3 })

async function abrir(nombre: string): Promise<void> {
  await tarjeta(nombre).click()
  await expect(titulo()).toHaveText(nombre)
}

/** Lo que se desplaza en la pantalla que se está viendo, y cuánto. */
const desplazamiento = (hasta?: number) =>
  pagina.evaluate((destino) => {
    const caja = [...document.querySelectorAll('main *')].find((e) => e.checkVisibility() && getComputedStyle(e).overflowY === 'auto')!
    if (destino !== undefined) caja.scrollTop = destino
    return caja.scrollTop
  }, hasta)

test('una app de la Store dice qué hace, para quién es y cómo conseguirla sin tener que bajar', async () => {
  await abrir('Calculadora eléctrica')
  const alto = await pagina.evaluate(() => innerHeight)
  for (const texto of ['Calcula intensidades, consumo y coste', 'Estudiantes de electricidad', 'Se instala desde la Microsoft Store']) {
    const caja = (await contenido().getByText(texto).filter({ visible: true }).boundingBox())!
    expect(caja.y + caja.height).toBeLessThan(alto)
  }
  await expect(contenido()).toContainText('Programa para Windows')
  await expect(contenido()).toContainText('No hace falta para usarla')
  await expect(boton('Obtener en Microsoft Store')).toBeVisible()
})

test('una web avisa de que se abre en el navegador y necesita internet', async () => {
  await abrir('Canalizaciones')
  await expect(boton('Abrir en el navegador')).toBeVisible()
  await expect(contenido()).toContainText('Se abre en tu navegador, sin instalar nada')
  await expect(contenido()).toContainText('Página web')
  await expect(contenido()).toContainText('Hace falta para usarla')
  await expect(boton('Ver el vídeo')).toHaveCount(0)
})

test('una app próxima no tiene botón de acción, y lo que no tiene ninguna app no deja rastro', async () => {
  await abrir('Planner SEA')
  await expect(contenido().getByText('Próximamente', { exact: true }).filter({ visible: true })).toHaveCount(1)
  await expect(boton(/./)).toHaveText(['Volver'])
  await expect(contenido().getByRole('heading', { level: 3 })).toHaveText(['Qué puedes hacer', 'Datos de la app'])
  const vacios = await pagina.evaluate(() =>
    [...document.querySelectorAll('main ul, main dl, main section')].filter((e) => e.checkVisibility() && e.childElementCount === 0).length
  )
  expect(vacios).toBe(0)
})

test('el botón de la app se ve en toda la ficha y no tapa nada', async () => {
  for (const nombre of ['App de ejemplo', 'Canalizaciones']) {
    await abrir(nombre)
    const accion = boton(/Obtener|Abrir/)
    const sitio = await accion.boundingBox()
    for (const hasta of [0, 300, 100_000]) {
      await desplazamiento(hasta)
      expect(await accion.boundingBox()).toEqual(sitio)
      await expect(accion).toBeInViewport({ ratio: 1 })
    }
    expect(await desplazamiento()).toBeGreaterThan(0)
    // Lo que se desplaza empieza por debajo del botón.
    const arriba = await pagina.evaluate(
      () => [...document.querySelectorAll('main *')].find((e) => e.checkVisibility() && getComputedStyle(e).overflowY === 'auto')!.getBoundingClientRect().top
    )
    expect(sitio!.y + sitio!.height).toBeLessThanOrEqual(arriba)
    await boton('Volver a la Tienda').click()
  }
})

test('los botones que aún no funcionan lo dicen, y el aviso se va solo', async () => {
  for (const [nombre, accion, aviso] of [
    ['Calculadora eléctrica', 'Obtener en Microsoft Store', 'Todavía no se puede obtener'],
    ['Canalizaciones', 'Abrir en el navegador', 'Todavía no se puede abrir'],
    ['Calculadora eléctrica', 'Ver el vídeo', 'El vídeo todavía no está listo']
  ] as const) {
    await abrir(nombre)
    await boton(accion).click()
    await expect(contenido().getByText(aviso)).toBeVisible()
    await pagina.clock.runFor(8000)
    await expect(contenido().getByText(aviso)).toHaveCount(0)
    await boton('Volver a la Tienda').click()
  }
  expect(app.windows()).toHaveLength(1)
})

test('las capturas se amplían, se pasan con el teclado y se cierran con Esc', async () => {
  await abrir('App de ejemplo')
  const visor = dialogo('Capturas')
  await boton('Ampliar la captura 2 de 3').press('Enter')
  const grande = (cual: number) => expect(visor.getByRole('img')).toHaveAttribute('alt', `Captura ${cual} de 3`)
  await grande(2)
  const ancho = (await visor.getByRole('img').boundingBox())!.width
  expect(ancho).toBeGreaterThan((await pagina.locator('main img[src$="captura-2.png"]').first().boundingBox())!.width * 2)
  await pagina.keyboard.press('ArrowRight')
  await grande(3)
  await pagina.keyboard.press('ArrowRight')
  await grande(1)
  await pagina.keyboard.press('ArrowLeft')
  await grande(3)
  // Pulsar en la imagen no rompe el teclado.
  await visor.getByRole('img').click()
  await pagina.keyboard.press('ArrowLeft')
  await grande(2)
  await pagina.keyboard.press('Escape')
  await expect(visor).toHaveCount(0)
  await expect(boton('Ampliar la captura 2 de 3')).toBeFocused()
  await expect(titulo()).toHaveText('App de ejemplo')
})

test('las capturas también se pasan y se cierran con el ratón', async () => {
  await abrir('App de ejemplo')
  const visor = dialogo('Capturas')
  await boton('Ampliar la captura 1 de 3').click()
  await visor.getByRole('button', { name: 'Captura anterior' }).click()
  await expect(visor).toContainText('Captura 3 de 3')
  await visor.getByRole('button', { name: 'Cerrar' }).click()
  await expect(visor).toHaveCount(0)
  await boton('Ampliar la captura 1 de 3').click()
  await expect(visor).toBeVisible()
  await pagina.mouse.click(260, 700)
  await expect(visor).toHaveCount(0)
})

test('el sello solo sale en la App de ejemplo, en su tarjeta y en su ficha', async () => {
  await expect(boton('Cálculos comprobados')).toHaveCount(1)
  await expect(pagina.getByRole('article').filter({ hasText: 'Cálculos comprobados' }).getByRole('heading')).toHaveText('App de ejemplo')
  for (const nombre of ['Calculadora eléctrica', 'Canalizaciones', 'Asistente SEA', 'REBT Suite', 'Scratchy SEA', 'Planner SEA']) {
    await abrir(nombre)
    await expect(boton('Cálculos comprobados')).toHaveCount(0)
    await boton('Volver a la Tienda').click()
  }
  await abrir('App de ejemplo')
  await expect(boton('Cálculos comprobados')).toHaveCount(1)
})

test('al pulsar el sello se ve qué se comprobó, con qué, en qué versión y cuándo, sin prometer de más', async () => {
  const detalle = dialogo('Cálculos comprobados: App de ejemplo')
  // En la tarjeta abre el detalle, no la ficha.
  await boton('Cálculos comprobados').click()
  await expect(detalle).toBeVisible()
  await pagina.keyboard.press('Escape')
  await expect(detalle).toHaveCount(0)
  await expect(titulo()).toHaveText('Tienda')

  await abrir('App de ejemplo')
  await boton('Cálculos comprobados').press('Enter')
  for (const texto of ['Ley de Ohm: I = V / R', '1.1.0', '15 de diciembre de 2026', 'No es una certificación oficial', 'revisión de un técnico'])
    await expect(detalle).toContainText(texto)
  await detalle.getByRole('button', { name: 'Entendido' }).press('Enter')
  await expect(detalle).toHaveCount(0)
  await expect(boton('Cálculos comprobados')).toBeFocused()
})

test('un doble clic en el sello lo abre y no lo cierra', async () => {
  await abrir('App de ejemplo')
  // Junto al borde: ahí el segundo clic cae fuera de la ventana del sello, que ya está encima.
  await boton('Cálculos comprobados').dblclick({ position: { x: 8, y: 8 }, delay: 50 })
  await expect(dialogo('Cálculos comprobados: App de ejemplo')).toBeVisible()
  await pagina.mouse.click(8, 300)
  await expect(dialogo('Cálculos comprobados: App de ejemplo')).toHaveCount(0)
})

test('al volver, la Tienda sigue en la misma posición y con el foco en la app', async () => {
  await tarjeta('Scratchy SEA').scrollIntoViewIfNeeded()
  const antes = await desplazamiento()
  expect(antes).toBeGreaterThan(100)
  await tarjeta('Scratchy SEA').press('Enter')
  await expect(titulo()).toHaveText('Scratchy SEA')
  expect(await desplazamiento()).toBe(0)
  await pagina.keyboard.press('Tab')
  await expect(boton('Volver a la Tienda')).toBeFocused()
  await pagina.keyboard.press('Enter')
  await expect(titulo()).toHaveText('Tienda')
  expect(await desplazamiento()).toBe(antes)
  await expect(tarjeta('Scratchy SEA')).toBeFocused()
})

test('al volver, siguen la búsqueda y la categoría, también si se pasa por otra sección', async () => {
  const menu = (nombre: string) => pagina.getByRole('navigation').getByRole('button', { name: nombre }).click()
  await buscador().fill('sea')
  await abrir('Planner SEA')
  await boton('Volver a la Tienda').click()
  await expect(buscador()).toHaveValue('sea')
  await expect(pagina.getByRole('heading', { level: 4 })).toHaveText(['Asistente SEA', 'Scratchy SEA', 'Planner SEA'])

  await buscador().fill('')
  await boton('Estudios').click()
  await abrir('Asistente SEA')
  await menu('Biblioteca')
  await expect(titulo()).toHaveText('Biblioteca')
  await menu('Tienda')
  await expect(titulo()).toHaveText('Tienda')
  await expect(boton('Estudios')).toHaveAttribute('aria-pressed', 'true')
  await expect(pagina.getByRole('heading', { level: 4 })).toHaveText(['Asistente SEA', 'Planner SEA'])
})

test('desde la app destacada se vuelve a la misma, y después sigue cambiando sola', async () => {
  await destacadas().getByRole('button', { name: 'Asistente SEA', exact: true }).click()
  await pagina.clock.runFor(1000)
  await destacadas().locator('article:not([inert])').getByRole('button', { name: 'Ver la app' }).click()
  await expect(titulo()).toHaveText('Asistente SEA')
  await pagina.mouse.move(5, 5)
  await pagina.clock.runFor(30_000)
  await boton('Volver a la Tienda').click()
  await expect(destacada()).toHaveText('Asistente SEA')
  await pagina.mouse.move(5, 5)
  await pagina.clock.runFor(9500)
  await expect(destacada()).toHaveText('REBT Suite')
})

test('una ficha sin nada que pulsar también se puede leer entera solo con el teclado', async () => {
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setContentSize(960, 600))
  await tarjeta('REBT Suite').press('Enter')
  for (let i = 0; i < 3; i++) await pagina.keyboard.press('Tab')
  await pagina.keyboard.press('End')
  await pagina.clock.runFor(1000)
  await expect.poll(() => desplazamiento()).toBeGreaterThan(100)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setContentSize(1280, 720))
})

test('las imágenes de todas las fichas cargan y nada choca con la CSP', async () => {
  for (const nombre of ['Calculadora eléctrica', 'Canalizaciones', 'Asistente SEA', 'REBT Suite', 'Scratchy SEA', 'Planner SEA', 'App de ejemplo']) {
    await abrir(nombre)
    await expect
      .poll(() => pagina.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)))
      .toEqual([])
    await boton('Volver a la Tienda').click()
  }
  expect(fallos).toEqual([])
})
