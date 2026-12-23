// Cofre que se abre cuando SeaStore detecta que la app ya está instalada. Se reproduce una vez y se queda en el último fotograma.
import { Lienzo } from '../lienzo.mjs'
import { C, TONOS } from '../paleta.mjs'
import { placa } from '../piezas.mjs'

const [oroOscuro, , oro, oroLuz] = TONOS['calculadora-electrica']
const [LADO, IZQUIERDA, ANCHO] = [32, 3, 26]

/**
 * Cada fotograma: cuánto se agacha el cofre, fila de arriba y alto de la tapa, cuánto se ve de su interior,
 * cuánta luz sale y dónde hay destellos ([columna, fila, tamaño]).
 */
const FOTOGRAMAS = [
  { agacha: 0, tapa: [10, 9], dentro: 0, brillo: 0, destellos: [] },
  { agacha: 2, tapa: [13, 8], dentro: 0, brillo: 0, destellos: [] },
  { agacha: 0, tapa: [6, 9], dentro: 0, brillo: 0.5, destellos: [[1, 14, 0], [30, 15, 0]] },
  { agacha: 0, tapa: [5, 5], dentro: 6, brillo: 0.8, destellos: [[2, 9, 1], [29, 7, 1]] },
  { agacha: 0, tapa: [4, 2], dentro: 11, brillo: 1.3, destellos: [[3, 3, 2], [28, 4, 2], [16, 1, 1]] },
  { agacha: 0, tapa: [6, 2], dentro: 9, brillo: 1, destellos: [[27, 4, 2], [4, 7, 0]] }
]

export default () => Lienzo.hoja([FOTOGRAMAS.map(fotograma)])

function fotograma({ agacha, tapa: [arriba, alto], dentro, brillo, destellos }) {
  const l = new Lienzo(LADO, LADO)
  const boca = 19 + agacha
  // Resplandor alrededor de la boca
  if (brillo) l.trama(0, 0, LADO, arriba + 3, C.verde1, (x, y) => brillo * 0.75 - Math.hypot(x - 15.5, (y - boca + 4) * 1.1) / 22)

  // Interior de la tapa, que se ve cuando ya se ha echado hacia atrás
  if (dentro) {
    placa(l, IZQUIERDA, arriba, ANCHO, alto + dentro + 2, C.madera1, [2, 1])
    l.rect(IZQUIERDA + 2, arriba + alto, ANCHO - 4, dentro + 2, C.verde0)
    l.trama(IZQUIERDA + 2, arriba + alto, ANCHO - 4, dentro + 2, C.verde1, (x, y) => 1.5 - Math.hypot((x - 15.5) * 0.7, y - boca) / 9)
    l.trama(IZQUIERDA + 2, arriba + alto, ANCHO - 4, dentro + 2, C.verde2, (x, y) => 1.4 - Math.hypot((x - 15.5) * 0.7, y - boca) / 6)
  }
  // Luz que asoma entre la tapa y la caja
  if (brillo) {
    l.rect(IZQUIERDA + 1, boca - 4, ANCHO - 2, 4, C.verde2)
    l.rect(IZQUIERDA + 3, boca - 3, ANCHO - 6, 3, C.verde3)
    l.rect(IZQUIERDA + 7, boca - 2, ANCHO - 14, 2, C.blanco)
    if (dentro) {
      l.elipse(15.5, boca - 2, 6, 4.4, C.verde3)
      l.elipse(15.5, boca - 1, 4, 3.4, C.blanco)
    }
  }
  // Tapa por fuera: curva, con la luz arriba
  const corte = alto > 6 ? [3, 1, 1] : [2, 1]
  for (let j = 0; j < alto; j++) {
    const c = corte[j] ?? 0
    l.rect(IZQUIERDA + c, arriba + j, ANCHO - c * 2, 1, j < 1 ? C.madera3 : j < alto * 0.6 ? C.madera2 : C.madera1)
    for (const x of [IZQUIERDA + 3, IZQUIERDA + ANCHO - 6]) l.rect(x, arriba + j, 3, 1, j < 1 ? oroLuz : oro)
  }
  if (alto > 3) {
    l.rect(IZQUIERDA, arriba + alto - 1, ANCHO, 1, oroOscuro)
    l.rect(IZQUIERDA, arriba + alto - 2, ANCHO, 1, oro)
  }

  // Caja
  const suelo = LADO - 1
  l.rect(IZQUIERDA, boca, ANCHO, suelo - boca, C.madera2)
  l.rect(IZQUIERDA, boca + 6, ANCHO, 1, C.madera1)
  l.rect(IZQUIERDA + ANCHO - 7, boca, 7, suelo - boca, C.madera1)
  l.rect(IZQUIERDA, boca, ANCHO, 2, oro)
  l.rect(IZQUIERDA, boca, ANCHO, 1, brillo ? C.verde3 : oroLuz)
  l.rect(IZQUIERDA, suelo - 1, ANCHO, 1, oroOscuro)
  for (const x of [IZQUIERDA + 3, IZQUIERDA + ANCHO - 6]) {
    l.rect(x, boca + 1, 3, suelo - boca - 1, oro)
    l.rect(x + 2, boca + 2, 1, suelo - boca - 2, oroOscuro)
  }
  l.rect(IZQUIERDA + 1, suelo, ANCHO - 2, 1, C.noche)
  // Cierre: cuelga de la tapa hasta que se abre
  const cierre = dentro ? boca + 1 : arriba + alto - 2
  placa(l, 13, cierre, 6, dentro ? 5 : 6, oroOscuro, [1])
  l.rect(14, cierre, 3, dentro ? 4 : 5, oroLuz)
  l.rect(15, cierre + 2, 2, 2, C.noche)

  for (const [x, y, t] of destellos) {
    l.rect(x - t, y, t * 2 + 1, 1, C.verde3)
    l.rect(x, y - t, 1, t * 2 + 1, C.verde3)
    l.punto(x, y, C.blanco)
  }
  return l
}
