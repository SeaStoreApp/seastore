import { _electron, expect, test, type ElectronApplication, type Locator, type Page } from '@playwright/test'

let app: ElectronApplication
let pagina: Page
const fallos: string[] = []

test.beforeAll(async ({}, info) => {
  app = await _electron.launch({ args: ['.', `--user-data-dir=${info.outputPath('datos')}`] })
  app.on('window', (ventana) => {
    ventana.on('console', (mensaje) => mensaje.type() === 'error' && fallos.push(mensaje.text()))
    ventana.on('pageerror', (error) => fallos.push(String(error)))
  })
  pagina = await app.firstWindow()
  // En las pruebas no se abre la Microsoft Store de verdad: solo se apunta qué se le ha pedido a Windows.
  await app.evaluate(({ app, BrowserWindow, shell }) => {
    BrowserWindow.getAllWindows()[0]!.setIgnoreMouseEvents(true)
    const abiertas = ((globalThis as Record<string, unknown>)['abiertas'] = [] as string[])
    shell.openExternal = (direccion) => {
      if (process.env['SEASTORE_FALLA'] === 'si') return Promise.reject(new Error('No se puede abrir'))
      abiertas.push(direccion)
      return Promise.resolve()
    }
    // El Windows de GitHub no trae la Microsoft Store. Donde sí está, se le pregunta de verdad.
    if (app.getApplicationNameForProtocol('ms-windows-store:') === '') app.getApplicationNameForProtocol = () => 'Microsoft Store'
  })
})

test.afterAll(async () => {
  await app?.close()
})

const contenido = () => pagina.getByRole('main')
const titulo = () => contenido().getByRole('heading', { level: 2 })
const menu = (nombre: string) => pagina.getByRole('navigation').getByRole('button', { name: nombre })
const boton = (nombre: string) => contenido().getByRole('button', { name: nombre, exact: true })
const abiertas = () => app.evaluate(() => (globalThis as Record<string, unknown>)['abiertas'])
const poner = (variable: string, valor: string) =>
  app.evaluate((_electron, [nombre, nuevo]) => void (process.env[nombre!] = nuevo), [variable, valor])

async function abrirCon(estado: string): Promise<void> {
  await poner('SEASTORE_ESTADO', estado)
  await pagina.reload()
  await menu('Descargas').click()
  await expect(titulo()).toHaveText('Descargas')
}

test('las novedades van de la más reciente a la más antigua', async () => {
  await abrirCon('')
  await expect(contenido().getByRole('heading', { level: 3 })).toHaveText([
    '15 de diciembre de 2026',
    '1 de diciembre de 2026',
    '30 de noviembre de 2026'
  ])
  await expect(contenido().getByRole('heading', { level: 4 })).toHaveText([
    'App de ejemplo',
    'Asistente SEA',
    'Calculadora eléctrica',
    'App de ejemplo'
  ])
  await expect(contenido().getByRole('listitem').first()).toContainText('Versión 1.1.0')
})

test('dice quién descarga, y no enseña progresos ni estados que no puede saber', async () => {
  for (const estado of ['', 'biblioteca-0', 'biblioteca-40', 'biblioteca-cargando', 'biblioteca-error']) {
    await abrirCon(estado)
    await expect(contenido()).toContainText('De descargar y actualizar tus apps se encarga la Microsoft Store.')
    await expect(boton('Abrir Microsoft Store')).toBeInViewport({ ratio: 1 })
    await expect(contenido().getByRole('progressbar')).toHaveCount(0)
    await expect(contenido()).not.toContainText(/descargando|instalando|pendiente|actualizad[ao]|al día|\d\s?%/i)
  }
})

test('el botón abre las descargas de la Microsoft Store', async () => {
  await abrirCon('')
  await boton('Abrir Microsoft Store').press('Enter')
  await expect.poll(abiertas).toEqual(['ms-windows-store://downloadsandupdates'])
  await expect(pagina.getByRole('dialog')).toHaveCount(0)
})

test('si la Microsoft Store no se puede abrir, lo explica, y se cierra con el teclado', async () => {
  const aviso = pagina.getByRole('dialog', { name: 'La Microsoft Store no se ha podido abrir' })
  await poner('SEASTORE_FALLA', 'si')
  await boton('Abrir Microsoft Store').press('Enter')
  await expect(aviso).toContainText('Ábrela tú desde el menú Inicio de Windows')
  await expect(aviso.getByRole('button', { name: 'Entendido' })).toBeFocused()
  await pagina.keyboard.press('Enter')
  await expect(aviso).toHaveCount(0)
  await expect(boton('Abrir Microsoft Store')).toBeFocused()

  // Se puede volver a intentar, y sale otra vez.
  await pagina.keyboard.press('Enter')
  await expect(aviso).toBeVisible()
  await pagina.keyboard.press('Escape')
  await expect(aviso).toHaveCount(0)
  await poner('SEASTORE_FALLA', 'no')

  // Lo mismo con el estado forzado, que es como se puede ver a mano.
  await abrirCon('sin-store')
  await boton('Abrir Microsoft Store').click()
  await expect(aviso).toBeVisible()
  await pagina.keyboard.press('Escape')
})

test('sin novedades lo dice, y se llega a la Biblioteca', async () => {
  await abrirCon('biblioteca-0')
  await expect(contenido().getByRole('heading', { name: 'No hay novedades' })).toBeVisible()
  await boton('Ver la Biblioteca').press('Enter')
  await expect(titulo()).toHaveText('Biblioteca')
})

test('mientras se cargan se dice, y si fallan se puede reintentar', async () => {
  await abrirCon('biblioteca-cargando')
  await expect(contenido().getByRole('heading', { name: 'Buscando novedades' })).toBeVisible()
  await abrirCon('biblioteca-error')
  await expect(contenido().getByRole('heading', { name: 'Las novedades no han llegado' })).toBeVisible()
  await poner('SEASTORE_ESTADO', '')
  await boton('Reintentar').press('Enter')
  await expect(contenido().getByRole('heading', { name: 'Buscando novedades' })).toBeVisible()
  await expect(contenido()).toBeFocused()
  await expect(contenido().getByRole('heading', { name: '15 de diciembre de 2026' })).toBeVisible()
})

test('con muchas, se leen todas solo con el teclado y ningún nombre se corta', async () => {
  await abrirCon('biblioteca-40')
  for (const [ancho, alto] of [[960, 600], [1280, 720], [1920, 1080]] as const) {
    await pagina.setViewportSize({ width: ancho, height: alto })
    const cortados = await pagina.evaluate(() =>
      [...document.querySelectorAll('main h4')].filter((e) => e.checkVisibility() && e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)
    )
    expect(cortados).toEqual([])
  }
  await pagina.setViewportSize({ width: 1280, height: 720 })
  await boton('Abrir Microsoft Store').focus()
  await pagina.keyboard.press('Tab')
  await pagina.keyboard.press('End')
  await expect(contenido().getByRole('listitem').last()).toBeInViewport({ ratio: 1 })
})

test('se recorren las cuatro secciones seguidas: Tienda, ficha, Biblioteca y Descargas', async () => {
  await poner('SEASTORE_ESTADO', '')
  await pagina.reload()
  // Una vuelta con el ratón y otra con el teclado.
  for (const pulsar of [(sitio: Locator) => sitio.click(), (sitio: Locator) => sitio.press('Enter')]) {
    await pulsar(menu('Tienda'))
    await expect(titulo()).toHaveText('Tienda')
    await expect(pagina.getByRole('region', { name: 'Apps destacadas' })).toBeVisible()
    await pulsar(pagina.getByRole('heading', { level: 4, name: 'Calculadora eléctrica' }).getByRole('button'))
    await expect(titulo()).toHaveText('Calculadora eléctrica')
    await expect(boton('Volver a la Tienda')).toBeVisible()

    await pulsar(menu('Biblioteca'))
    await expect(titulo()).toHaveText('Biblioteca')
    await pulsar(pagina.getByRole('tab', { name: 'Asistente SEA' }))
    await pulsar(boton('Ver ficha'))
    await expect(titulo()).toHaveText('Asistente SEA')
    await expect(boton('Volver a la Biblioteca')).toBeVisible()

    await pulsar(menu('Descargas'))
    await expect(titulo()).toHaveText('Descargas')
    await expect(contenido().getByRole('heading', { name: '15 de diciembre de 2026' })).toBeVisible()
  }
  expect(fallos).toEqual([])
})
