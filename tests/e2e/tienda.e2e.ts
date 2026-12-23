import { expect, test, type ElectronApplication, type Page } from '@playwright/test'
import { abrirApp } from './abrir'

let app: ElectronApplication
let pagina: Page
let fallos: string[]

test.beforeAll(async ({}, info) => {
  ;({ app, pagina, fallos } = await abrirApp(info))
  // El ratón de verdad pasa de largo: si cruzara la ventana, la app destacada volvería a girar a mitad de una prueba.
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setIgnoreMouseEvents(true))
  // Reloj de mentira: las esperas de la app destacada se adelantan en vez de esperarlas.
  await pagina.clock.install()
})

test.beforeEach(async () => {
  await pagina.mouse.move(5, 5)
  await pagina.reload()
  await expect(destacada()).toHaveText('Calculadora eléctrica')
})

test.afterAll(async () => {
  await app?.close()
})

const destacadas = () => pagina.getByRole('region', { name: 'Apps destacadas' })
// La que acaba de salir sigue debajo un momento, desactivada: no cuenta.
const enPantalla = () => destacadas().locator('article:not([inert])')
const destacada = () => enPantalla().getByRole('heading', { level: 3 })
const boton = (nombre: string) => destacadas().getByRole('button', { name: nombre, exact: true })
const tarjetas = () => pagina.getByRole('listitem').filter({ has: pagina.getByRole('heading', { level: 4 }) })
const nombres = () => pagina.getByRole('heading', { level: 4 })
const buscador = () => pagina.getByRole('searchbox', { name: 'Buscar apps' })
const categoria = (nombre: string) => pagina.getByRole('group', { name: 'Categorías' }).getByRole('button', { name: nombre })
const UNA_ESPERA = 9500

test('la app destacada se ve entera y antes que las tarjetas', async () => {
  const marco = (await destacadas().boundingBox())!
  const primera = (await tarjetas().first().boundingBox())!
  const alto = await pagina.evaluate(() => innerHeight)
  expect(marco.y + marco.height).toBeLessThan(primera.y)
  expect(marco.y + marco.height).toBeLessThan(alto)
  expect(primera.y).toBeLessThan(alto)
})

test('la destacada cambia sola, sin prisa, y vuelve a empezar', async () => {
  await pagina.clock.runFor(7000)
  await expect(destacada()).toHaveText('Calculadora eléctrica')
  for (const nombre of ['Canalizaciones', 'Asistente SEA', 'REBT Suite', 'App de ejemplo', 'Calculadora eléctrica']) {
    await pagina.clock.runFor(nombre === 'Canalizaciones' ? 2500 : 9000)
    await expect(destacada()).toHaveText(nombre)
  }
})

test('se detiene con el ratón encima y sigue al quitarlo', async () => {
  await destacada().hover()
  await pagina.clock.runFor(UNA_ESPERA * 3)
  await expect(destacada()).toHaveText('Calculadora eléctrica')
  await pagina.mouse.move(5, 5)
  await pagina.clock.runFor(UNA_ESPERA)
  await expect(destacada()).toHaveText('Canalizaciones')
})

test('se detiene al llegar con el teclado y se cambia con las flechas', async () => {
  await buscador().focus()
  await pagina.keyboard.press('Tab')
  await expect(enPantalla().getByRole('button', { name: 'Ver la app' })).toBeFocused()
  await pagina.clock.runFor(UNA_ESPERA * 3)
  await expect(destacada()).toHaveText('Calculadora eléctrica')
  await pagina.keyboard.press('Tab')
  await pagina.keyboard.press('ArrowRight')
  await expect(destacada()).toHaveText('Canalizaciones')
  await pagina.keyboard.press('ArrowLeft')
  await pagina.keyboard.press('ArrowLeft')
  await expect(destacada()).toHaveText('App de ejemplo')
})

test('al cambiar de app desde su botón, el foco pasa al de la nueva y no se pierde', async () => {
  await buscador().focus()
  await pagina.keyboard.press('Tab')
  for (const nombre of ['Canalizaciones', 'Asistente SEA']) {
    await pagina.keyboard.press('ArrowRight')
    await expect(destacada()).toHaveText(nombre)
    await expect(enPantalla().getByRole('button', { name: 'Ver la app' })).toBeFocused()
  }
  await pagina.clock.runFor(UNA_ESPERA * 3)
  await expect(destacada()).toHaveText('Asistente SEA')
})

test('se pasa a mano con los botones y los puntos, y luego sigue sola', async () => {
  await boton('App anterior').click()
  await expect(destacada()).toHaveText('App de ejemplo')
  await boton('App siguiente').click()
  await expect(destacada()).toHaveText('Calculadora eléctrica')
  await boton('Asistente SEA').click()
  await expect(destacada()).toHaveText('Asistente SEA')
  await expect(boton('Asistente SEA')).toHaveAttribute('aria-current', 'true')
  await pagina.mouse.move(5, 5)
  await pagina.clock.runFor(UNA_ESPERA)
  await expect(destacada()).toHaveText('REBT Suite')
})

test('con las animaciones reducidas en Windows no cambia sola, pero sí a mano', async () => {
  await pagina.emulateMedia({ reducedMotion: 'reduce' })
  await pagina.clock.runFor(UNA_ESPERA * 2)
  await expect(destacada()).toHaveText('Calculadora eléctrica')
  await boton('App siguiente').click()
  await expect(destacada()).toHaveText('Canalizaciones')
  await pagina.emulateMedia({ reducedMotion: 'no-preference' })
})

test('las burbujas tardan menos de un segundo, atienden a varias pulsaciones y no mueven el marco', async () => {
  const aLaVista = () => destacadas().locator('article').evaluateAll((apps) => apps.filter((app) => app.checkVisibility({ visibilityProperty: true })).length)
  const marco = () => destacadas().boundingBox()
  const quieto = await marco()

  // Cinco pulsaciones seguidas sin esperar a que acabe: ni se pierde ninguna ni vuelve a empezar.
  for (const app of ['Canalizaciones', 'Asistente SEA', 'REBT Suite', 'App de ejemplo', 'Calculadora eléctrica']) {
    await boton('App siguiente').click()
    await expect(destacada()).toHaveText(app)
    expect(await marco()).toEqual(quieto)
    if (app === 'Asistente SEA') expect(await aLaVista()).toBe(2)
  }
  await pagina.clock.runFor(1000)
  expect(await aLaVista()).toBe(1)
  await expect(destacada()).toHaveText('Calculadora eléctrica')
  expect(await marco()).toEqual(quieto)
})

test('con las animaciones reducidas cambia sin efecto', async () => {
  await pagina.emulateMedia({ reducedMotion: 'reduce' })
  await boton('App siguiente').click()
  await expect(destacadas().locator('article:visible')).toHaveCount(1)
  await expect(destacada()).toHaveText('Canalizaciones')
  await pagina.emulateMedia({ reducedMotion: 'no-preference' })
})

test('cada tarjeta dice qué es, su categoría, si es web o de la Store y si aún no ha salido', async () => {
  await expect(tarjetas()).toHaveCount(7)
  const calculadora = tarjetas().filter({ hasText: 'Calculadora eléctrica' })
  await expect(calculadora).toContainText('Calcula intensidades')
  await expect(calculadora).toContainText('Electricidad')
  await expect(calculadora).toContainText('Microsoft Store')
  await expect(calculadora).not.toContainText('Próximamente')
  await expect(tarjetas().filter({ hasText: 'Canalizaciones' })).toContainText('Web')
  await expect(tarjetas().filter({ hasText: 'Próximamente' }).getByRole('heading')).toHaveText(['Scratchy SEA', 'Planner SEA'])
  // La destacada solo enseña apps ya publicadas.
  await expect(destacadas()).not.toContainText('Scratchy SEA')
})

test('las categorías filtran y dejan de mostrar la destacada', async () => {
  for (const [nombre, apps] of [
    ['Electricidad', ['Calculadora eléctrica', 'Canalizaciones', 'REBT Suite', 'App de ejemplo']],
    ['Estudios', ['Asistente SEA', 'Planner SEA']],
    ['Juegos', ['Scratchy SEA']]
  ] as const) {
    await categoria(nombre).click()
    await expect(nombres()).toHaveText([...apps])
    await expect(categoria(nombre)).toHaveAttribute('aria-pressed', 'true')
    await expect(destacadas()).toHaveCount(0)
  }
  await categoria('Todas').click()
  await expect(nombres()).toHaveCount(7)
  await expect(destacadas()).toBeVisible()
})

test('el buscador no necesita tildes, mira en todas las categorías y se vacía con Escape', async () => {
  await categoria('Juegos').click()
  await buscador().fill('electrica')
  await expect(nombres()).toHaveText(['Calculadora eléctrica'])
  await buscador().press('Escape')
  await expect(nombres()).toHaveCount(7)
})

test('elegir una categoría borra la búsqueda y enseña todas sus apps', async () => {
  await buscador().fill('electrica')
  await expect(nombres()).toHaveText(['Calculadora eléctrica'])
  await categoria('Juegos').click()
  await expect(buscador()).toHaveValue('')
  await expect(nombres()).toHaveText(['Scratchy SEA'])
})

test('si no hay resultados lo dice, y se vuelve a ver todo con el teclado', async () => {
  await buscador().fill('zapato')
  await expect(pagina.getByRole('heading', { name: 'La red ha salido vacía' })).toBeVisible()
  await pagina.keyboard.press('Tab')
  await expect(pagina.getByRole('button', { name: 'Ver todas las apps' })).toBeFocused()
  await pagina.keyboard.press('Enter')
  await expect(nombres()).toHaveCount(7)
  await expect(buscador()).toBeFocused()
})

test('las tarjetas se recorren con el teclado y el foco se ve', async () => {
  await buscador().fill('sea')
  for (const nombre of ['Asistente SEA', 'Scratchy SEA', 'Planner SEA']) {
    await pagina.keyboard.press('Tab')
    await expect(pagina.getByRole('button', { name: nombre })).toBeFocused()
    await expect(pagina.getByRole('article').filter({ hasText: nombre })).toHaveCSS('outline-style', 'solid')
  }
  await pagina.keyboard.press('Enter')
  await expect(pagina.getByRole('heading', { level: 2, name: 'Planner SEA' })).toBeVisible()
})

test('con un tema de contraste de Windows se sigue viendo todo igual', async () => {
  const colores = () =>
    pagina.evaluate(() =>
      [...document.querySelectorAll('main *')].map((e) => {
        const { color, backgroundColor, boxShadow } = getComputedStyle(e)
        return [color, backgroundColor, boxShadow].join()
      })
    )
  await pagina.emulateMedia({ reducedMotion: 'reduce' })
  const antes = await colores()
  await pagina.emulateMedia({ forcedColors: 'active' })
  expect(await pagina.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true)
  expect(await colores()).toEqual(antes)
  await pagina.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' })
})

test('todas las imágenes cargan y nada choca con la CSP', async () => {
  const rotas = await pagina.evaluate(() => [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.src))
  expect(rotas).toEqual([])
  expect(fallos).toEqual([])
})
