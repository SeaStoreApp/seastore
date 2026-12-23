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

/** Rellena la figura que encierran los puntos, unidos por líneas rectas. */
export function figura(l, puntos, color) {
  const ys = puntos.map(([, y]) => y)
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cortes = []
    puntos.forEach(([x0, y0], i) => {
      const [x1, y1] = puntos[(i + 1) % puntos.length]
      if (y0 <= y !== y1 <= y) cortes.push(x0 + ((y - y0) * (x1 - x0)) / (y1 - y0))
    })
    cortes.sort((a, b) => a - b)
    for (let i = 0; i + 1 < cortes.length; i += 2) for (let x = Math.round(cortes[i]); x < cortes[i + 1]; x++) l.punto(x, y, color)
  }
}
