import { expect, test, type ElectronApplication, type Page } from '@playwright/test'
import { abrirApp } from './abrir'

let app: ElectronApplication
let pagina: Page
let fallos: string[]

test.beforeAll(async ({}, info) => {
  ;({ app, pagina, fallos } = await abrirApp(info))
  // El ratón de verdad pasa de largo: si cruzara la ventana, cambiaría el resultado.
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]!.setIgnoreMouseEvents(true))
})

test.afterAll(async () => {
  await app?.close()
})

const LARGO = 'Cuaderno de prácticas de instalaciones eléctricas en viviendas y locales'
const contenido = () => pagina.getByRole('main')
const titulo = () => contenido().getByRole('heading', { level: 2 })
const menu = (nombre: string) => pagina.getByRole('navigation').getByRole('button', { name: nombre })
const boton = (nombre: string) => contenido().getByRole('button', { name: nombre, exact: true })
const enLista = (nombre: string) => pagina.getByRole('tab', { name: nombre, exact: true })
const elegida = () => pagina.getByRole('tab', { selected: true })
const detalle = (nombre: string) => pagina.getByRole('tabpanel', { name: nombre })
const buscador = () => pagina.getByRole('searchbox', { name: 'Buscar mis apps' })
const lista = () => pagina.getByRole('tablist', { name: 'Mis apps' })
const bajada = () => lista().evaluate((caja) => caja.scrollTop)

/** Lo mismo que `npm run estado`, sin volver a abrir la app. */
const forzar = (estado: string) => app.evaluate((_electron, valor) => void (process.env['SEASTORE_ESTADO'] = valor), estado)

async function abrirCon(estado: string): Promise<void> {
  await forzar(estado)
  await pagina.reload()
  await menu('Biblioteca').click()
  await expect(titulo()).toHaveText('Biblioteca')
}

test('sin apps, lo cuenta el pulpo y se llega a la Tienda', async () => {
  await abrirCon('biblioteca-0')
  await expect(contenido().getByRole('heading', { name: 'Tu biblioteca está vacía' })).toBeVisible()
  await expect(contenido()).toContainText('Soy el pulpo de la Biblioteca')
  await expect(buscador()).toHaveCount(0)
  await boton('Ir a la Tienda').press('Enter')
  await expect(titulo()).toHaveText('Tienda')
})

test('con una sola app, ya está elegida y no hay buscador', async () => {
  await abrirCon('biblioteca-1')
  await expect(pagina.getByRole('tab')).toHaveCount(1)
  await expect(elegida()).toHaveText('Calculadora eléctrica')
  await expect(detalle('Calculadora eléctrica')).toContainText('Escribes los datos')
  await expect(boton('Abrir')).toBeVisible()
  await expect(buscador()).toHaveCount(0)
})

test('las apps van por orden alfabético, y al elegir una se ve su información', async () => {
  await abrirCon('biblioteca-6')
  await expect(pagina.getByRole('tab')).toHaveCount(6)
  const nombres = await pagina.getByRole('tab').evaluateAll((todas) => todas.map((e) => e.getAttribute('aria-label')))
  expect(nombres).toEqual(['App de ejemplo', 'Asistente SEA', 'Calculadora eléctrica', LARGO, 'Marea', 'Otorrinolaringológicamente'])
  await enLista('Asistente SEA').click()
  await expect(detalle('Asistente SEA')).toContainText('Los apuntes, las tareas y los avisos del curso')
  await expect(detalle('Asistente SEA')).toContainText('1 de diciembre de 2026')
  await expect(pagina.getByRole('tabpanel')).toHaveCount(1)
})

test('la lista es una sola parada del tabulador y se recorre con flechas, Inicio y Fin', async () => {
  // El tamaño con el que se abre la app: la pantalla de GitHub es más pequeña y la encogería.
  await pagina.setViewportSize({ width: 1280, height: 720 })
  await abrirCon('biblioteca-40')
  await buscador().focus()
  await pagina.keyboard.press('Tab')
  await expect(enLista('Ábaco')).toBeFocused()
  await pagina.keyboard.press('ArrowUp')
  await expect(enLista('Ábaco')).toBeFocused()
  await pagina.keyboard.press('ArrowDown')
  await expect(enLista('App de ejemplo')).toBeFocused()
  await expect(detalle('App de ejemplo')).toBeVisible()
  await expect(enLista('App de ejemplo')).toHaveCSS('outline-style', 'solid')
  await pagina.keyboard.press('End')
  await expect(enLista('Zafarrancho')).toBeFocused()
  await expect(enLista('Zafarrancho')).toBeInViewport({ ratio: 1 })
  await pagina.keyboard.press('ArrowDown')
  await expect(elegida()).toHaveText('Zafarrancho')
  await pagina.keyboard.press('Tab')
  await expect(boton('Abrir')).toBeFocused()
  await pagina.keyboard.press('Tab')
  await expect(boton('Ver ficha')).toBeFocused()
})

test('desde la ficha se vuelve al mismo sitio, con la misma app, búsqueda y posición', async () => {
  await abrirCon('biblioteca-40')
  await buscador().fill('de')
  await enLista('Vocabulario técnico en inglés').waitFor({ state: 'detached' })
  await enLista('Regla de tres').click()
  const antes = await bajada()
  expect(antes).toBeGreaterThan(100)
  await boton('Ver ficha').press('Enter')
  await expect(titulo()).toHaveText('Regla de tres')
  await expect(menu('Biblioteca')).toHaveAttribute('aria-current', 'page')
  await boton('Volver a la Biblioteca').press('Enter')
  await expect(titulo()).toHaveText('Biblioteca')
  await expect(elegida()).toHaveText('Regla de tres')
  await expect(buscador()).toHaveValue('de')
  await expect(boton('Ver ficha')).toBeFocused()
  expect(await bajada()).toBe(antes)

  // También si la elegida se había quedado fuera de la vista, o si se pasa por otra sección.
  await lista().evaluate((caja) => (caja.scrollTop = 0))
  await boton('Ver ficha').click()
  await boton('Volver a la Biblioteca').click()
  expect(await bajada()).toBe(0)
  await menu('Descargas').click()
  await menu('Biblioteca').click()
  await expect(elegida()).toHaveText('Regla de tres')
  await expect(buscador()).toHaveValue('de')
})

test('el buscador no necesita tildes, no pierde la app elegida y avisa si no hay ninguna', async () => {
  await abrirCon('biblioteca-40')
  await enLista('Faro').click()
  await buscador().fill('nandu')
  await expect(pagina.getByRole('tab')).toHaveText(['Ñandú corredor'])
  await expect(detalle('Ñandú corredor')).toBeVisible()
  await expect(contenido()).toContainText('1 app')
  await buscador().fill('zzz')
  await expect(contenido().getByRole('heading', { name: 'No está en la estantería' })).toBeVisible()
  await expect(contenido()).toContainText('0 apps')
  await boton('Ver todas mis apps').press('Enter')
  await expect(buscador()).toBeFocused()
  await expect(pagina.getByRole('tab')).toHaveCount(40)
  await expect(elegida()).toHaveText('Faro')
  await expect(elegida()).toBeInViewport({ ratio: 1 })
})

test('Abrir está siempre a la vista, y los nombres largos se ven enteros, en todos los tamaños', async () => {
  await abrirCon('biblioteca-40')
  for (const [ancho, alto] of [[960, 600], [1280, 720], [1920, 1080]] as const) {
    await pagina.setViewportSize({ width: ancho, height: alto })
    for (const nombre of [LARGO, 'Otorrinolaringológicamente', 'Generador de esquemas unifilares para cuadros de mando y protección']) {
      await enLista(nombre).click()
      const mas = detalle(nombre).locator('> div').last()
      const sitio = await boton('Abrir').boundingBox()
      await mas.evaluate((caja) => (caja.scrollTop = 1e5))
      expect(await boton('Abrir').boundingBox()).toEqual(sitio)
      await expect(boton('Abrir')).toBeInViewport({ ratio: 1 })
      await expect(boton('Ver ficha')).toBeInViewport({ ratio: 1 })
      // Lo de debajo tiene sitio para leerse.
      expect(await mas.evaluate((caja) => caja.clientHeight)).toBeGreaterThan(60)
      const cortados = await pagina.evaluate(() =>
        [...document.querySelectorAll('main [role=tab] span, main [role=tabpanel] h3')]
          .filter((e) => e.checkVisibility() && (e.scrollWidth > e.clientWidth + 1 || getComputedStyle(e).textOverflow !== 'clip'))
          .map((e) => e.textContent)
      )
      expect(cortados).toEqual([])
    }
  }
  await pagina.setViewportSize({ width: 1280, height: 720 })
})

test('Abrir dice que aún no funciona, y no abre nada', async () => {
  await abrirCon('')
  await boton('Abrir').press('Enter')
  await expect(contenido().getByText('Todavía no se puede abrir')).toBeVisible()
  expect(app.windows()).toHaveLength(1)
})

test('el aviso de Abrir no sigue ahí al volver de otra sección', async () => {
  await abrirCon('')
  await boton('Abrir').click()
  await expect(contenido().getByText('Todavía no se puede abrir')).toBeVisible()
  await menu('Descargas').click()
  await expect(titulo()).toHaveText('Descargas')
  await menu('Biblioteca').click()
  await expect(boton('Abrir')).toBeVisible()
  await expect(contenido().getByText('Todavía no se puede abrir')).toHaveCount(0)
})

test('mientras se cargan se dice, y si falla se puede reintentar sin perder el foco', async () => {
  await abrirCon('biblioteca-cargando')
  await expect(contenido().getByRole('heading', { name: 'Ordenando tu biblioteca' })).toBeVisible()
  await abrirCon('biblioteca-error')
  await expect(contenido().getByRole('heading', { name: 'La Biblioteca no se ha podido abrir' })).toBeVisible()
  await forzar('')
  await boton('Reintentar').press('Enter')
  await expect(contenido().getByRole('heading', { name: 'Ordenando tu biblioteca' })).toBeVisible()
  await expect(contenido()).toBeFocused()
  await expect(pagina.getByRole('tab')).toHaveCount(3)
})

test('las imágenes cargan y nada choca con la CSP', async () => {
  await abrirCon('biblioteca-40')
  await expect
    .poll(() => pagina.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)))
    .toEqual([])
  expect(fallos).toEqual([])
})
