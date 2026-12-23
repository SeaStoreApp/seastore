// Icono de Asistente SEA: un cuaderno abierto, ancho y bajo, con una campanilla que sobresale por arriba.
import { Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'

const [sombra, medio, base, luz] = TONOS['asistente-sea']

export default function icono() {
  const l = new Lienzo(64, 64)

  // Tapas: el lomo queda en el centro y las hojas se abomban a los lados
  const curva = (x) => Math.round(4 * (1 - Math.abs(Math.sin(((x - 32) / 32) * Math.PI)) ** 0.8))
  for (let x = 0; x < 64; x++) {
    const metido = x < 1 || x > 62 ? 1 : 0
    l.rect(x, 24 + metido, 1, 40 - metido * 2, x < 1 ? luz : x > 61 ? sombra : base)
    l.punto(x, 24 + metido, luz)
    l.rect(x, 61, 1, 3 - metido, x > 1 ? sombra : medio)
  }
  l.rect(28, 25, 8, 39, sombra)
  for (let x = 4; x < 60; x++) {
    const y = 22 + curva(x)
    const derecha = x > 31
    l.rect(x, y, 1, 58 - 22, C.agua6)
    l.rect(x, y, 1, 58 - 24, C.blanco)
    l.rect(x, y + 35, 1, 1, C.agua5)
    if (Math.abs(x - 31.5) < 4) l.rect(x, y, 1, 34, C.agua6)
    if (Math.abs(x - 31.5) < 1) l.rect(x, y, 1, 36, C.agua5)
    // Izquierda: lista con casillas. Derecha: líneas de apuntes
    const i = derecha ? x - 37 : x - 8
    for (let f = 0; f < 3; f++) {
      const fy = y + 7 + f * 9
      if (!derecha && i >= 9 && i < (f === 1 ? 16 : 19)) l.rect(x, fy + 2, 1, 2, medio)
      if (derecha && i >= 0 && i < 19 && (f || i < 0)) l.rect(x, fy + 2, 1, 2, i < (f === 2 ? 11 : 19) ? base : C.blanco)
    }
  }
  for (let f = 0; f < 3; f++) {
    const y = 30 + f * 9
    l.rect(8, y, 7, 7, medio)
    l.rect(9, y + 1, 5, 5, f < 2 ? base : C.blanco)
    if (f < 2) l.sprite(9, y, ['.....a', '....aa', 'a..aa.', 'aaaa..', '.aa...'], { a: C.blanco })
  }

  campanilla(l, 46, 0)
  return l
}

function campanilla(l, cx, y) {
  const perfil = [2, 4, 6, 7, 8, 8, 9, 9, 9, 10, 10, 10, 11, 11, 11, 12, 12, 13, 14, 15]
  // Badajo, asa y copa, con un borde oscuro que la separa del papel
  l.elipse(cx, y + 28, 5, 4.4, C.coral0)
  l.elipse(cx - 0.5, y + 27.5, 3.8, 3.4, C.coral3)
  l.elipse(cx, y + 3.5, 3.6, 3.5, C.coral0)
  l.elipse(cx, y + 3.5, 2.4, 2.4, C.coral2)
  perfil.forEach((m, j) => l.rect(cx - m - 1, y + 5 + j, m * 2 + 3, 2, C.coral0))
  perfil.forEach((m, j) => {
    l.rect(cx - m, y + 6 + j, m * 2 + 1, 1, C.coral2)
    l.rect(cx + Math.round(m * 0.45), y + 6 + j, m - Math.round(m * 0.45) + 1, 1, C.coral1)
    if (j > 1 && j < 15) l.rect(cx - Math.round(m * 0.72), y + 6 + j, 3, 1, C.coral3)
  })
  l.rect(cx - 16, y + 23, 33, 4, C.coral0)
  l.rect(cx - 15, y + 23, 31, 3, C.coral2)
  l.rect(cx - 15, y + 23, 20, 1, C.coral3)
  l.rect(cx + 7, y + 24, 9, 2, C.coral1)
}
