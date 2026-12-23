// Piezas que comparten los dibujos de las apps.
import { C } from './paleta.mjs'

/** Oscurece una portada hacia la izquierda, donde va el texto, hasta el color del panel. */
export const velo = (l, desde, hasta) =>
  l.trama(0, 0, hasta, l.alto, C.agua1, (x) => (x <= desde ? 1 : ((hasta - x) / (hasta - desde)) ** 1.3))

/** Rectángulo con las esquinas redondeadas a píxeles: `corte` dice cuánto se mete cada fila, de fuera adentro. */
export function placa(l, x, y, ancho, alto, color, corte = [2, 1]) {
  for (let j = 0; j < alto; j++) {
    const c = corte[Math.min(j, alto - 1 - j)] ?? 0
    l.rect(x + c, y + j, ancho - 2 * c, 1, color)
  }
}
