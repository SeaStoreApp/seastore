import datos from './imagenes/plano.json'

const rutas = import.meta.glob<string>('./imagenes/*.png', { eager: true, query: '?url', import: 'default' })

const imagenes = new Map(
  Object.entries(rutas).map(([ruta, direccion]) => {
    const imagen = new Image()
    imagen.src = direccion
    return [ruta.replace('./imagenes/', '').replace('.png', ''), imagen]
  })
)

/** Se cumple cuando se puede dibujar cualquiera de ellas. */
export const imagenesListas = Promise.all([...imagenes.values()].map((imagen) => imagen.decode()))

export function imagen(nombre: string): HTMLImageElement {
  const encontrada = imagenes.get(nombre)
  if (encontrada === undefined) throw new Error(`Falta la imagen ${nombre}.png en animacion/imagenes/`)
  return encontrada
}

type Celda = (ctx: CanvasRenderingContext2D, columna: number, fila: number, x: number, y: number) => void

/** Hoja de fotogramas del mismo tamaño. */
export function hoja(nombre: string, ancho: number, alto: number): Celda {
  const origen = imagen(nombre)
  return (ctx, columna, fila, x, y) => ctx.drawImage(origen, columna * ancho, fila * alto, ancho, alto, x, y, ancho, alto)
}

/** Anchura de los fondos, que se repiten en horizontal. */
export const ANCHO_FONDO = 480

/** Repite un fondo a lo ancho, apoyado abajo. Con `fila` dibuja solo esa postura de una hoja. */
export function fondo(ctx: CanvasRenderingContext2D, nombre: string, ancho: number, alto: number, altoFila?: number, fila = 0): void {
  const origen = imagen(nombre)
  const h = altoFila ?? origen.height
  for (let x = 0; x < ancho; x += origen.width) ctx.drawImage(origen, 0, fila * h, origen.width, h, x, alto - h, origen.width, h)
}

/** Dónde va cada cosa que se mueve. Lo escribe `npm run dibujos`. */
export const plano = datos

/** Color del tema, por su nombre en tema.css. */
export const color = (nombre: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${nombre}`).trim()

/** Alturas del fondo que quedan detrás del mensaje, contadas desde abajo. Ahí casi no se mueve nada. */
export const TEXTO = { derecha: 225, abajo: 118, arriba: 234 }
