import { _electron, expect, test, type ElectronApplication, type Page } from '@playwright/test'

let app: ElectronApplication
let pagina: Page
const fallos: string[] = []

test.beforeAll(async ({}, info) => {
  app = await _electron.launch({ args: ['.', `--user-data-dir=${info.outputPath('datos')}`] })
  // La CSP y los archivos que no cargan se avisan por la consola.
  app.on('window', (ventana) => ventana.on('console', (mensaje) => mensaje.type() === 'error' && fallos.push(mensaje.text())))
  pagina = await app.firstWindow()
  await pagina.waitForLoadState()
})

test.afterAll(async () => {
  await app?.close()
})

const menu = () => pagina.getByRole('navigation', { name: 'Secciones' })
const opcion = (nombre: string) => menu().getByRole('button', { name: nombre })

async function esperarSeccion(nombre: string): Promise<void> {
  await expect(pagina.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(nombre)
  await expect(menu().locator('[aria-current=page]')).toHaveText(nombre)
}

test('empieza en la Tienda y se recorre con el ratón', async () => {
  await esperarSeccion('Tienda')
  for (const nombre of ['Biblioteca', 'Descargas', 'Tienda']) {
    await opcion(nombre).click()
    await esperarSeccion(nombre)
  }
})

test('se recorre solo con el teclado, con tabulador y con flechas', async () => {
  await pagina.reload()
  await pagina.keyboard.press('Tab')
  await expect(opcion('Tienda')).toBeFocused()
  await pagina.keyboard.press('Tab')
  await expect(opcion('Biblioteca')).toBeFocused()
  await pagina.keyboard.press('Enter')
  await esperarSeccion('Biblioteca')
  await pagina.keyboard.press('ArrowDown')
  await expect(opcion('Descargas')).toBeFocused()
  await pagina.keyboard.press('ArrowDown')
  await expect(opcion('Descargas')).toBeFocused()
  await pagina.keyboard.press('Space')
  await esperarSeccion('Descargas')
  await expect(opcion('Descargas')).toHaveCSS('outline-style', 'solid')
})

test('los botones de las pantallas vacías llevan a otra sección sin perder el foco', async () => {
  await opcion('Descargas').click()
  await pagina.getByRole('button', { name: 'Ver la Biblioteca' }).press('Enter')
  await esperarSeccion('Biblioteca')
  await expect(pagina.getByRole('main')).toBeFocused()
  await pagina.keyboard.press('Tab')
  await expect(pagina.getByRole('button', { name: 'Ir a la Tienda' })).toBeFocused()
  await pagina.keyboard.press('Enter')
  await esperarSeccion('Tienda')
})

test('las letras van dentro de la app y tienen todas las tildes', async () => {
  const letras = await pagina.evaluate(async () => {
    await document.fonts.ready
    const lienzo = document.createElement('canvas').getContext('2d')!
    // Si a la letra le falta un signo, el navegador lo toma de la de reserva: con dos reservas de
    // anchura distinta, el ancho cambia.
    const falta = (letra: string, signo: string) => {
      const anchos = ['monospace', 'serif'].map((reserva) => {
        lienzo.font = `100px "${letra}", ${reserva}`
        return lienzo.measureText(signo).width
      })
      return anchos[0] !== anchos[1]
    }
    return {
      cargadas: [...document.fonts].map(({ family, status }) => `${family.replaceAll('"', '')}: ${status}`).sort(),
      faltan: ['Jersey 10', 'Jersey 15', 'Inter'].flatMap((letra) =>
        [...'áéíóúüñÁÉÍÓÚÜÑ¿¡'].filter((signo) => falta(letra, signo)).map((signo) => `${letra} ${signo}`)
      ),
      controlDetecta: falta('Letra inexistente', 'i')
    }
  })
  expect(letras).toEqual({
    cargadas: ['Inter: loaded', 'Jersey 10: loaded', 'Jersey 15: loaded'],
    faltan: [],
    controlDetecta: true
  })
})

test('con las animaciones reducidas en Windows, la campana no se desliza', async () => {
  const duracion = () =>
    pagina.evaluate(() =>
      Math.max(...document.getAnimations().map((animacion) => Number(animacion.effect?.getComputedTiming().duration)), 0)
    )
  await opcion('Tienda').click()
  await expect.poll(duracion).toBe(0)
  await opcion('Descargas').click()
  expect(await duracion()).toBeGreaterThan(0)

  await pagina.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(duracion).toBe(0)
  await opcion('Tienda').click()
  expect(await duracion()).toBe(0)
  await pagina.emulateMedia({ reducedMotion: null })
})

test('ningún archivo falla al cargar ni choca con la CSP', async () => {
  const rotas = await pagina.evaluate(async () => {
    const direcciones = [...document.styleSheets].flatMap((hoja) =>
      [...hoja.cssRules].flatMap((regla) =>
        [...regla.cssText.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(([, ruta]) => new URL(ruta!, hoja.href ?? location.href).href)
      )
    )
    const cargar = (direccion: string) =>
      new Promise<string | null>((listo) => {
        const imagen = new Image()
        imagen.onload = () => listo(null)
        imagen.onerror = () => listo(direccion)
        imagen.src = direccion
      })
    const imagenes = direcciones.filter((direccion) => !direccion.endsWith('.woff2'))
    return { cuantas: imagenes.length, rotas: (await Promise.all(imagenes.map(cargar))).filter(Boolean) }
  })
  expect(rotas.cuantas).toBeGreaterThanOrEqual(16)
  expect(rotas.rotas).toEqual([])
  expect(fallos).toEqual([])
})
