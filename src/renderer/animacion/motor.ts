import { AJUSTES } from './ajustes'
import { imagenesListas } from './imagenes'

export interface Medidas {
  /** Tamaño del lienzo en píxeles del dibujo. */
  ancho: number
  alto: number
  /** Distancia del motivo al borde derecho. La fija el CSS. */
  margen: number
  /** Filas que asoman por encima del hueco. También las fija el CSS. */
  sobra: number
}

/** Un dibujo que se mueve. Recién creado tiene que verse como la imagen quieta. */
export interface Pieza {
  avanzar(dt: number): void
  pintar(ctx: CanvasRenderingContext2D, medidas: Medidas): void
  /** Mientras sea verdadero se dibuja en cada fotograma de la pantalla. */
  veloz?: boolean
}

interface Montada {
  pieza: Pieza
  reiniciar(): void
  repintar(): void
}

const quietud = window.matchMedia('(prefers-reduced-motion: reduce)')
const montadas = new Set<Montada>()
let espera = 0
let cuadro = 0
let ultimo = 0

/** Verdadero si Windows tiene reducidas las animaciones. */
export const enCalma = () => quietud.matches

/** Un solo reloj para toda la app. Con la ventana oculta o las animaciones reducidas, no hay reloj. */
function programar(): void {
  window.clearTimeout(espera)
  window.cancelAnimationFrame(cuadro)
  if (quietud.matches || document.hidden || montadas.size === 0) {
    ultimo = 0
    return
  }
  const pedirCuadro = () => (cuadro = window.requestAnimationFrame(paso))
  if ([...montadas].some(({ pieza }) => pieza.veloz)) pedirCuadro()
  else espera = window.setTimeout(pedirCuadro, 1000 / AJUSTES.fotogramas - 8)
}

function paso(ahora: number): void {
  // Al volver de una pausa sigue por donde iba, sin saltos.
  const dt = ultimo === 0 ? 0 : Math.min((ahora - ultimo) / 1000, 0.1)
  ultimo = ahora
  for (const montada of montadas) {
    montada.pieza.avanzar(dt)
    montada.repintar()
  }
  programar()
}

/** Dibuja ya un cambio que no puede esperar al reloj, que quizá esté parado. */
export function refrescar(): void {
  for (const montada of montadas) montada.repintar()
  programar()
}

document.addEventListener('visibilitychange', programar)
quietud.addEventListener('change', () => {
  for (const montada of montadas) montada.reiniciar()
  refrescar()
})

/** Pone una pieza en un lienzo, que se ajusta al hueco de su contenedor. Devuelve cómo quitarla. */
export function montar(lienzo: HTMLCanvasElement, crear: () => Pieza): () => void {
  const hueco = lienzo.parentElement
  const ctx = lienzo.getContext('2d')
  if (hueco === null || ctx === null) return () => undefined

  const medidas: Medidas = { ancho: 0, alto: 0, margen: 0, sobra: 0 }
  let listas = false
  const montada: Montada = {
    pieza: crear(),
    reiniciar: () => (montada.pieza = crear()),
    repintar() {
      if (!listas || medidas.ancho === 0) return
      ctx.clearRect(0, 0, medidas.ancho, medidas.alto)
      montada.pieza.pintar(ctx, medidas)
    }
  }
  montadas.add(montada)

  const medir = () => {
    const estilo = getComputedStyle(lienzo)
    const lado = parseFloat(estilo.getPropertyValue('--lado-pixel'))
    medidas.sobra = parseFloat(estilo.getPropertyValue('--sobra-arriba')) || 0
    // El 0,01 evita una fila de más cuando la división no sale redonda.
    medidas.ancho = Math.ceil(hueco.clientWidth / lado - 0.01)
    medidas.alto = Math.ceil(hueco.clientHeight / lado - 0.01) + medidas.sobra
    medidas.margen = parseFloat(estilo.getPropertyValue('--margen-motivo')) || 0
    lienzo.width = medidas.ancho
    lienzo.height = medidas.alto
    lienzo.style.width = `${medidas.ancho * lado}px`
    lienzo.style.height = `${medidas.alto * lado}px`
    montada.repintar()
  }
  const vigia = new ResizeObserver(medir)
  vigia.observe(hueco)

  void imagenesListas.then(() => {
    listas = true
    montada.repintar()
  })
  programar()

  return () => {
    vigia.disconnect()
    montadas.delete(montada)
    programar()
  }
}
