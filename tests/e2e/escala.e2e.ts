import { expect, test, type ElectronApplication, type Page } from '@playwright/test'
import { abrirApp } from './abrir'

let app: ElectronApplication
let pagina: Page

// Windows al 125 %: es la escala que más agranda el dibujo y la que menos sitio deja en la ventana más pequeña.
test.beforeAll(async ({}, info) => {
  ;({ app, pagina } = await abrirApp(info, { SEASTORE_ESTADO: 'biblioteca-40' }, ['--force-device-scale-factor=1.25']))
  await app.evaluate(({ BrowserWindow }) => {
    const ventana = BrowserWindow.getAllWindows()[0]!
    ventana.setIgnoreMouseEvents(true)
    ventana.setContentSize(960, 600)
  })
})

test.afterAll(async () => {
  await app?.close()
})

test('con Windows al 125 % y la ventana más pequeña, Abrir y Ver ficha caben y queda sitio para lo demás', async () => {
  expect(await pagina.evaluate(() => devicePixelRatio)).toBe(1.25)
  await pagina.getByRole('navigation').getByRole('button', { name: 'Biblioteca' }).click()
  for (const nombre of ['Calculadora eléctrica', 'Cuaderno de prácticas de instalaciones eléctricas en viviendas y locales']) {
    await pagina.getByRole('tab', { name: nombre, exact: true }).click()
    const detalle = pagina.getByRole('tabpanel', { name: nombre })
    for (const boton of ['Abrir', 'Ver ficha'])
      await expect(detalle.getByRole('button', { name: boton, exact: true })).toBeInViewport({ ratio: 1 })
    expect(await detalle.locator('> div').last().evaluate((caja) => caja.clientHeight)).toBeGreaterThan(60)
  }
})
