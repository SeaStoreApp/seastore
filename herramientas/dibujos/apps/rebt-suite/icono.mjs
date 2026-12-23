// Icono de REBT Suite: un cuadro eléctrico con la puerta abierta hacia la izquierda y el cableado en orden.
import { Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { placa } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['rebt-suite']

export default function icono() {
  const l = new Lienzo(64, 64)

  // Puerta: al abrirse hacia fuera se ve más alta por el lado de la izquierda
  for (let x = 0; x < 19; x++) {
    const arriba = Math.round((x * 6) / 18)
    l.rect(x, arriba, 1, 64 - arriba * 2, x < 1 ? luz : x > 16 ? medio : base)
    l.punto(x, arriba, luz)
    l.rect(x, 62 - arriba, 1, 2, sombra)
    if (x > 2 && x < 15) l.rect(x, arriba + 5, 1, 54 - arriba * 2, x === 3 ? sombra : medio)
    // Funda con el esquema del cuadro
    if (x > 4 && x < 13) {
      l.rect(x, arriba + 12, 1, 24 - arriba, C.blanco)
      if (x > 5 && x < 12) for (const y of [16, 21, 26]) l.punto(x, y + Math.round(arriba * 0.6), C.agua5)
    }
  }
  for (const y of [14, 46]) l.rect(17, y, 4, 5, sombra)

  // Caja, con el canto en sombra
  placa(l, 20, 5, 44, 59, sombra, [2, 1])
  placa(l, 20, 5, 42, 57, luz, [2, 1])
  placa(l, 21, 6, 41, 56, base, [1])
  l.rect(24, 9, 35, 50, sombra)
  l.rect(25, 10, 34, 49, C.noche)

  // Tres filas de interruptores en su carril, con un cable de cada uno a la canaleta
  const colores = [C.coral2, C.agua6, C.verde2]
  for (let j = 0; j < 3; j++) {
    const y = 12 + j * 16
    l.rect(25, y + 4, 34, 2, C.agua5)
    for (let i = 0; i < 4; i++) {
      const x = 27 + i * 8
      l.rect(x, y, 7, 10, C.agua6)
      l.rect(x, y, 6, 9, C.blanco)
      l.rect(x + 1, y + 3, 4, 4, C.agua3)
      l.rect(x + 1, y + (j === 1 && i === 2 ? 5 : 3), 4, 2, j === 0 && i === 0 ? C.coral2 : base)
      l.rect(x + 2, y + 10, 2, 4, colores[(i + j) % 3])
    }
    l.rect(25, y + 13, 34, 2, C.agua4)
  }
  return l
}
