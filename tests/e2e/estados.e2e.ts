import { _electron, expect, test, type ElectronApplication, type Page } from '@playwright/test'

let app: ElectronApplication
let pagina: Page

test.beforeAll(async ({}, info) => {
  app = await _electron.launch({ args: ['.', `--user-data-dir=${info.outputPath('datos')}`] })
  pagina = await app.firstWindow()
  await pagina.waitForLoadState()
})

test.afterAll(async () => {
  await app?.close()
})

/** Lo mismo que `npm run estado`, sin volver a abrir la app. */
async function forzar(estado: string): Promise<void> {
  await app.evaluate(({ app }, valor) => {
    void app
    process.env['SEASTORE_ESTADO'] = valor
  }, estado)
}

async function abrirEn(estado: string): Promise<void> {
  await forzar(estado)
  await pagina.reload()
}

const mensaje = (titulo: string) => pagina.getByRole('main').getByRole('heading', { name: titulo })
const tiendaAbierta = () => expect(pagina.getByRole('region', { name: 'Apps destacadas' })).toBeVisible()

for (const [estado, titulo, accion] of [
  ['vacio', 'Todavía no hay apps', 'Volver a mirar'],
  ['sin-conexion', 'No hay conexión', 'Reintentar'],
  ['error', 'La Tienda no se ha podido abrir', 'Reintentar']
] as const) {
  test(`${estado}: lo explica, y al reintentar se ve la carga y se recupera`, async () => {
    await abrirEn(estado)
    await expect(mensaje(titulo)).toBeVisible()
    await forzar('')
    await pagina.getByRole('button', { name: accion }).press('Enter')
    await expect(mensaje('Cargando la Tienda')).toBeVisible()
    await expect(pagina.getByRole('main')).toBeFocused()
    await tiendaAbierta()
  })
}

const enLaBiblioteca = (nombre: string) => pagina.getByRole('tab', { name: nombre })

test('cargando: se avisa si tarda, y las demás secciones siguen a mano', async () => {
  await abrirEn('cargando')
  await expect(mensaje('Cargando la Tienda')).toBeVisible()
  await pagina.getByRole('navigation').getByRole('button', { name: 'Biblioteca' }).click()
  await expect(enLaBiblioteca('Calculadora eléctrica')).toBeVisible()
})

test('sin conexión: se puede ir a la Biblioteca, y las apps instaladas siguen ahí', async () => {
  await abrirEn('sin-conexion')
  await pagina.getByRole('button', { name: 'Ir a la Biblioteca' }).click()
  await expect(enLaBiblioteca('Calculadora eléctrica')).toBeVisible()
})

test('si el catálogo llega enseguida, la pantalla de carga no parpadea', async () => {
  await forzar('')
  await pagina.addInitScript(() => {
    const vistos = ((globalThis as Record<string, unknown>)['vistos'] = [] as string[])
    new MutationObserver(() => {
      const titulo = document.querySelector('main h3')?.textContent
      if (titulo) vistos.push(titulo)
    }).observe(document, { childList: true, subtree: true })
  })
  await pagina.reload()
  await tiendaAbierta()
  const vistos = await pagina.evaluate(() => (globalThis as Record<string, unknown>)['vistos'])
  expect(vistos).not.toContain('Cargando la Tienda')
})
