// Icono de Planner SEA: una pizarra con patas y tres columnas de tarjetas.
import { Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { placa } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['planner-sea']

export default function icono() {
  const l = new Lienzo(64, 64)

  // Patas abiertas, travesaño y la pata de atrás
  l.rect(30, 44, 4, 16, C.madera0)
  for (let j = 0; j < 20; j++) {
    const abre = Math.round(j * 0.32)
    l.rect(10 - abre, 44 + j, 6, 1, C.madera1)
    l.rect(10 - abre, 44 + j, 4, 1, C.madera3)
    l.rect(48 + abre, 44 + j, 6, 1, C.madera1)
    l.rect(48 + abre, 44 + j, 4, 1, C.madera2)
  }
  l.rect(12, 54, 40, 3, C.madera2)
  l.rect(12, 54, 40, 1, C.madera3)

  // Marco y tablero
  placa(l, 0, 0, 64, 49, sombra, [2, 1])
  placa(l, 0, 0, 63, 47, luz, [2, 1])
  placa(l, 1, 1, 62, 46, medio, [1])
  placa(l, 1, 1, 61, 45, base, [1])
  l.rect(4, 4, 56, 39, sombra)
  l.rect(5, 5, 55, 38, C.panel)
  for (const x of [22, 41]) l.rect(x, 7, 1, 34, C.agua4)

  // Tres columnas, cada una con más tarjetas que la siguiente: el trabajo avanza hacia la derecha
  const tarjeta = (x, y, alto, [claro, tono, oscuro]) => {
    l.rect(x + 1, y + 1, 14, alto, C.noche)
    l.rect(x, y, 14, alto, tono)
    l.rect(x, y, 14, 1, claro)
    l.rect(x, y + alto - 1, 14, 1, oscuro)
    if (alto > 12) return
    l.rect(x + 2, y + 3, 9, 2, oscuro)
    if (alto > 9) l.rect(x + 2, y + 6, 6, 2, oscuro)
  }
  const [rosa, blanca, verde] = [[luz, base, sombra], [C.blanco, C.blanco, C.agua5], [C.verde3, C.verde2, C.verde1]]
  tarjeta(7, 7, 9, blanca)
  tarjeta(7, 18, 11, rosa)
  tarjeta(7, 31, 9, blanca)
  tarjeta(25, 7, 11, rosa)
  tarjeta(25, 20, 9, blanca)
  tarjeta(44, 7, 13, verde)
  l.sprite(47, 10, ['.......a', '......aa', 'a....aa.', 'aa..aa..', '.aaaa...', '..aa....'], { a: C.blanco })
  return l
}
