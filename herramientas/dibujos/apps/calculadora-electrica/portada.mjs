// Portada de la Calculadora eléctrica: un taller de noche, bajo el mar. La bombilla la enciende una anguila eléctrica
// desde su pecera, con dos pinzas, y todo lo demás recibe esa luz.
import { peces } from '../../escenas.mjs'
import { azar, Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { placa, velo } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['calculadora-electrica']
const [ANCHO, ALTO] = [480, 270]

/** Centro de la bombilla: de aquí sale la luz de toda la escena. */
const LUZ = [304, 95]
const MESA = 170

export default function portada() {
  const l = new Lienzo(ANCHO, ALTO, C.agua1)
  pared(l)
  ojoDeBuey(l, 412, 101)
  herramientas(l)
  mesa(l)
  calculadora(l, 342, 96)
  multimetro(l, 406, 141)
  pecera(l, 262, 125)
  bombilla(l)
  cables(l)
  papel(l)
  velo(l, 206, 272)
  return l
}

function pared(l) {
  // Chapas del casco, con sus remaches
  l.rect(0, 0, ANCHO, MESA, C.panel)
  for (let y = 22; y < MESA; y += 50) {
    l.rect(0, y, ANCHO, 1, C.agua1)
    l.rect(0, y + 1, ANCHO, 1, C.agua3)
    for (let x = 6; x < ANCHO; x += 12) l.rect(x, y + 4, 2, 1, C.agua3)
  }
  for (const [x, y, alto] of [[214, 0, 22], [346, 0, 22], [452, 0, 22], [276, 24, 48], [444, 24, 48], [230, 74, 48], [360, 74, 48], [330, 124, 46], [440, 124, 46]]) {
    l.rect(x, y, 1, alto, C.agua1)
    l.rect(x + 1, y, 1, alto, C.agua3)
  }
  l.trama(0, 0, ANCHO, MESA, C.agua1, (x, y) => (Math.hypot(x - LUZ[0], y - LUZ[1]) - 120) / 110)
  // Resplandor en la pared
  l.trama(0, 0, ANCHO, MESA, sombra, (x, y) => 0.95 - Math.hypot(x - LUZ[0], y - LUZ[1]) / 82)
  l.trama(0, 0, ANCHO, MESA, medio, (x, y) => 0.9 - Math.hypot(x - LUZ[0], y - LUZ[1]) / 32)
}

function ojoDeBuey(l, cx, cy) {
  l.elipse(cx + 2, cy + 3, 38, 38, C.fondo)
  l.elipse(cx, cy, 38, 38, sombra)
  l.elipse(cx - 1, cy - 1, 36.5, 36.5, medio)
  l.elipse(cx, cy, 31, 31, sombra)
  l.elipse(cx, cy, 29, 29, C.agua3)
  // Lo de dentro se dibuja aparte y se recorta con el cristal
  const mar = new Lienzo(60, 60, C.agua4)
  mar.trama(0, 0, 60, 60, C.agua3, (_x, y) => (y - 4) / 26)
  mar.trama(0, 24, 60, 36, C.panel, (_x, y) => (y - 26) / 26)
  for (const [x, ancho] of [[14, 7], [30, 4], [44, 9]]) mar.trama(0, 0, 60, 48, C.agua5, (i, j) => (i > x - j * 0.45 && i < x + ancho - j * 0.45 ? 0.55 - j / 90 : 0))
  for (let x = 0; x < 60; x++) mar.rect(x, 50 + Math.round(3 * Math.sin(x / 9 + 1)), 1, 14, C.agua1)
  for (const [x, alto, fase] of [[12, 22, 0], [18, 14, 2], [46, 26, 4], [51, 15, 1]])
    for (let i = 0; i < alto; i++) mar.rect(x + Math.round(2 * Math.sin(i / 5 + fase)), 52 - i, i < alto * 0.6 ? 3 : 2, 1, i % 7 < 5 ? C.verde0 : C.verde1)
  const banco = peces()
  for (const [x, y, tono, nado] of [[32, 16, 2, 0], [40, 22, 2, 1], [28, 24, 0, 2], [37, 30, 2, 0]]) mar.pegar(banco.recorte(nado * 9, tono * 5, 9, 5), x, y)
  for (let y = 0; y < 60; y++) for (let x = 0; x < 60; x++) if (Math.hypot(x - 29.5, y - 29.5) < 28.5) l.punto(cx - 29 + x, cy - 29 + y, mar.color(x, y))
  // Brillo del cristal, luz de la bombilla en el aro y tornillos
  l.trazo([[cx - 23, cy - 8], [cx - 18, cy - 17], [cx - 9, cy - 23]], () => 0.6, C.agua6)
  l.trazo([[cx - 35, cy + 8], [cx - 36, cy - 6], [cx - 29, cy - 21]], () => 0.8, base)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39
    l.rect(cx - 1 + Math.cos(a) * 33.5, cy - 1 + Math.sin(a) * 33.5, 3, 3, sombra)
    l.rect(cx - 1 + Math.cos(a) * 33.5, cy - 1 + Math.sin(a) * 33.5, 2, 2, luz)
  }
}

/** Colgadas entre la bombilla y el ojo de buey, casi a contraluz. */
function herramientas(l) {
  l.rect(334, 65, 42, 3, C.madera2)
  l.rect(334, 65, 42, 1, C.madera3)
  l.rect(334, 68, 42, 1, C.fondo)
  // Alicates, destornillador y rollo de cable
  l.sprite(337, 69, ['...a...', '..bab..', '.bbabb.', '.bbabb.', '.bbabb.', '..bab..', '..aca..', '.CcaCc.', 'Cc...Cc', 'Cc...Cc', 'Cc...Cc', 'Cc...Cc', 'Cc...Cc', 'Cc...Cc', '.Cc.Cc.', '.Cc.Cc.'], { a: C.agua4, b: C.agua6, c: C.coral1, C: C.coral2 })
  l.sprite(348, 69, ['.vV.', 'vvVV', 'vvVV', 'vvVV', 'vvVV', 'vvVV', '.vV.', '.ba.', '.ba.', '.ba.', '.ba.', '.ba.', '.ba.', '.ba.', '.ba.', 'bbaa'], { v: C.verde2, V: C.verde1, a: C.agua5, b: C.agua6 })
  l.elipse(364, 79, 8, 8, C.madera0)
  l.elipse(363.5, 78.5, 7.5, 7.5, C.coral1)
  l.elipse(363, 78, 6, 6, C.coral2)
  l.elipse(363.5, 78.5, 5, 5, C.coral1)
  l.elipse(363.5, 78.5, 3.6, 3.6, C.panel)
  l.rect(363, 68, 2, 5, C.agua5)
}

function mesa(l) {
  l.rect(0, MESA, ANCHO, 28, C.madera2)
  l.rect(0, MESA, ANCHO, 1, C.madera1)
  const r = azar(3)
  for (let i = 0; i < 46; i++) l.rect(r() * ANCHO, MESA + 2 + r() * 24, 8 + r() * 26, 1, r() < 0.5 ? C.madera1 : C.madera3)
  // La luz cae sobre la madera
  l.trama(150, MESA + 1, 330, 27, C.madera3, (x, y) => 1 - Math.hypot((x - LUZ[0] - 4) * 0.55, (y - MESA - 13) * 2.2) / 52)
  l.trama(150, MESA + 1, 330, 27, C.madera1, (x) => (Math.abs(x - LUZ[0]) - 110) / 90)
  // Canto y frente, con cajones
  l.rect(0, 198, ANCHO, 6, C.madera3)
  l.rect(0, 198, ANCHO, 1, C.coral3)
  l.trama(0, 198, ANCHO, 6, C.madera2, (x) => (Math.abs(x - LUZ[0]) - 60) / 90)
  l.rect(0, 204, ANCHO, ALTO - 204, C.madera1)
  l.rect(0, 204, ANCHO, 3, C.madera0)
  for (let x = 186; x < ANCHO; x += 98) {
    placa(l, x, 212, 90, 32, C.madera0, [1])
    placa(l, x + 1, 213, 88, 30, C.madera2, [1])
    l.rect(x + 2, 213, 86, 1, C.madera3)
    l.trama(x + 1, 214, 88, 29, C.madera1, (_x, y) => (y - 214) / 30)
    placa(l, x + 36, 225, 18, 4, sombra, [1])
    l.rect(x + 37, 225, 16, 1, medio)
  }
  l.rect(0, 250, ANCHO, 20, C.madera0)
}

function calculadora(l, x, y) {
  const [ancho, alto] = [56, 88]
  // Sombra que cae hacia la derecha, contra la pared y sobre la mesa
  l.trama(x - 2, MESA + 10, 90, 10, C.madera0, (i, j) => 1.7 - Math.hypot((i - x - 38) / 30, (j - MESA - 14) / 3.4))
  placa(l, x + 4, y + 2, ancho, alto, sombra, [4, 2, 1, 1])
  placa(l, x, y, ancho, alto, luz, [4, 2, 1, 1])
  placa(l, x + 2, y + 2, ancho - 2, alto - 2, medio, [3, 1, 1])
  placa(l, x + 2, y + 2, ancho - 4, alto - 4, base, [3, 1, 1])
  l.trama(x + 2, y + 2, 26, 60, luz, (i, j) => 0.6 - Math.hypot(i - x, (j - y) * 0.6) / 30)
  // Pantalla: el rayo y la onda de la corriente
  placa(l, x + 6, y + 7, 43, 23, sombra, [1])
  l.rect(x + 7, y + 8, 41, 21, C.noche)
  l.trama(x + 7, y + 8, 41, 21, C.verde0, (i, j) => 0.75 - Math.hypot(i - x - 27, (j - y - 18) * 1.6) / 34)
  l.sprite(x + 9, y + 10, ['....aa', '...ab.', '..ab..', '..ab..', '.abbbb', '...ab.', '..ab..', '..a...', '.ab...', '.a....'], { a: luz, b: base })
  for (let i = 0; i < 28; i++) {
    const h = Math.round(5.5 * Math.sin((i / 14) * Math.PI * 2))
    const antes = Math.round(5.5 * Math.sin(((i - 1) / 14) * Math.PI * 2))
    l.rect(x + 18 + i, y + 18 + Math.min(h, antes), 1, Math.max(1, Math.abs(h - antes)), C.verde2)
  }
  // Teclas
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++) {
      const [tx, ty] = [x + 6 + i * 11, y + 36 + j * 12]
      const [cara, brillo, canto] = i < 3 ? [C.blanco, C.blanco, C.agua6] : j === 3 ? [C.coral2, C.coral3, C.coral1] : [C.agua5, C.agua6, C.agua4]
      placa(l, tx, ty, 10, 9, sombra, [1])
      placa(l, tx, ty, 9, 8, canto, [1])
      placa(l, tx, ty, 9, 6, cara, [1])
      l.rect(tx + 1, ty, 7, 1, brillo)
    }
}

function multimetro(l, x, y) {
  const [ancho, alto] = [30, 46]
  l.trama(x - 2, MESA + 11, 56, 10, C.madera0, (i, j) => 1.7 - Math.hypot((i - x - 22) / 18, (j - MESA - 16) / 3))
  placa(l, x + 3, y + 1, ancho, alto, C.coral0, [3, 1, 1])
  placa(l, x, y, ancho, alto, C.coral3, [3, 1, 1])
  placa(l, x + 1, y + 1, ancho - 1, alto - 1, C.coral1, [2, 1])
  placa(l, x + 1, y + 1, ancho - 3, alto - 3, C.coral2, [2, 1])
  // Esfera con la aguja casi al máximo
  placa(l, x + 4, y + 4, 21, 15, C.coral0, [1])
  l.rect(x + 5, y + 5, 19, 13, C.blanco)
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.18 + (i / 8) * 0.64)
    l.punto(x + 14 + Math.cos(a) * 9, y + 17 + Math.sin(a) * 9.5, i > 5 ? C.coral2 : C.agua4)
  }
  l.linea(x + 14, y + 17, x + 19, y + 10, C.noche)
  // Mando giratorio
  l.elipse(x + 14, y + 30, 8, 8, C.coral1)
  l.elipse(x + 14, y + 30, 6.5, 6.5, C.agua4)
  l.elipse(x + 13.5, y + 29.5, 5.5, 5.5, C.agua5)
  l.linea(x + 14, y + 30, x + 17, y + 26, C.blanco, 2)
  for (const [i, color] of [[5, C.noche], [21, C.agua6]]) l.rect(x + i, y + 40, 3, 3, color)
}

function pecera(l, x, y) {
  const [ancho, alto] = [74, 60]
  l.trama(x - 12, MESA + 10, ancho + 26, 10, C.madera0, (i, j) => 1.8 - Math.hypot((i - x - 38) / 32, (j - MESA - 15) / 3.4))
  // Agua, más clara donde le da la bombilla, y arena
  l.rect(x, y, ancho, alto, C.agua5)
  l.rect(x + 2, y + 2, ancho - 4, 7, C.agua1)
  l.rect(x + 2, y + 9, ancho - 4, alto - 11, C.panel)
  l.trama(x + 2, y + 9, ancho - 4, alto - 11, C.agua3, (_i, j) => 1.3 - (j - y - 9) / 40)
  l.trama(x + 2, y + 9, ancho - 4, alto - 11, C.agua4, (i, j) => 0.95 - Math.hypot(i - x - 42, (j - y - 9) * 1.2) / 36)
  for (let i = 2; i < ancho - 2; i++) {
    const h = 5 + Math.round(1.4 * Math.sin(i / 7))
    l.rect(x + i, y + alto - 2 - h, 1, h, C.madera3)
    l.punto(x + i, y + alto - 2 - h, C.coral3)
  }
  anguila(l, x, y)
  // Superficie, cristal y brillos
  l.rect(x + 2, y + 9, ancho - 4, 1, C.verde3)
  for (let i = 4; i < ancho - 8; i += 11) l.rect(x + i, y + 11, 4, 1, C.agua6)
  l.rect(x, y, 2, alto, C.agua6)
  l.rect(x, y, ancho, 1, C.blanco)
  l.rect(x, y + 1, ancho, 1, C.agua6)
  l.rect(x, y + alto - 1, ancho, 1, C.agua4)
  l.rect(x + 4, y + 14, 1, 10, C.agua6)
}

/** Enroscada, con la cabeza alta y mirando orgullosa su bombilla. */
function anguila(l, x, y) {
  const cuerpo = [[69, 24], [68, 33], [60, 41], [48, 37], [38, 41], [26, 49], [13, 43], [10, 31], [17, 24]]
  const en = (dx, dy) => cuerpo.map(([i, j]) => [x + i + dx, y + j + dy])
  const grosor = (t) => 1 + 4.6 * Math.min(1, t * 1.6)
  // Aleta a lo largo del lomo, borde oscuro, cuerpo y luz
  l.trazo(en(1, -3), (t) => grosor(t) * 0.9, C.verde1)
  l.trazo(en(0, 0), (t) => grosor(t) + 0.8, C.fondo)
  l.trazo(en(0, 0), grosor, C.verde1)
  l.trazo(en(-0.4, -0.9), (t) => grosor(t) * 0.78, C.verde2)
  // Órganos eléctricos: lunares encendidos
  for (const [i, j] of [[65, 37], [55, 39], [44, 38], [34, 43], [24, 47], [13, 39]]) {
    l.rect(x + i - 1, y + j - 1, 3, 3, base)
    l.punto(x + i, y + j, C.blanco)
  }
  // Cabeza
  const [cx, cy] = [x + 23, y + 23]
  l.elipse(cx, cy, 10.4, 9, C.fondo)
  l.elipse(cx, cy, 9.6, 8.2, C.verde1)
  l.elipse(cx - 0.5, cy - 0.8, 9, 7.4, C.verde2)
  l.elipse(cx - 4, cy - 6, 3, 1.4, C.verde3)
  l.elipse(cx + 2, cy - 3, 3.6, 4, C.blanco)
  l.rect(cx + 3, cy - 6, 3, 4, C.noche)
  l.punto(cx + 3, cy - 6, C.blanco)
  l.sprite(cx - 3, cy + 3, ['a......a.', '.a....a..', '..aaaa...'], { a: C.fondo })
  l.rect(cx - 5, cy + 1, 2, 1, C.coral3)
  // Chispas en el agua
  const chispa = ['..a', '.a.', 'aaa', '.a.', 'a..']
  for (const [i, j] of [[38, 20], [47, 26], [54, 17]]) l.sprite(x + i, y + j, chispa, { a: luz })
  for (const [i, j] of [[30, 31], [42, 47], [58, 28], [20, 34]]) l.sprite(x + i, y + j, ['.a.', 'a.a', '.a.'], { a: C.agua6 })
}

function bombilla(l) {
  const [cx, cy] = LUZ
  // Cordón y casquillo
  l.rect(cx - 1, 0, 2, cy - 30, C.fondo)
  l.rect(cx - 2, cy - 32, 4, 3, C.agua5)
  placa(l, cx - 6, cy - 30, 12, 9, C.madera0, [1])
  l.rect(cx - 5, cy - 29, 3, 7, C.madera2)
  for (let j = 0; j < 4; j++) l.rect(cx - 5, cy - 21 + j * 2, 10, 1, C.agua6)
  for (let j = 0; j < 3; j++) l.rect(cx - 5, cy - 20 + j * 2, 10, 1, C.agua5)
  // Cristal: cuello que se abre en una pera
  const vidrio = (menos, color) => {
    for (let j = -14; j < 0; j++) {
      const mitad = 5 + 8.6 * Math.sin((Math.min(1, (j + 14) / 12) * Math.PI) / 2) ** 1.6 - menos
      l.rect(cx - Math.round(mitad), cy + j, Math.round(mitad) * 2, 1, color)
    }
    l.elipse(cx - 0.5, cy + 1, 13.6 - menos, 13.2 - menos, color)
  }
  vidrio(0, base)
  vidrio(1.6, luz)
  l.elipse(cx - 0.5, cy + 1, 8.5, 8.5, C.blanco)
  // Filamento
  l.sprite(cx - 5, cy - 13, ['..a....a..', '..a....a..', '..a....a..', '..a....a..', '..a....a..', '..a....a..', '..a....a..', '..a....a..', '..a....a..', '..ab..ba..', '.bb.bb.bb.', '.b..bb..b.'], { a: medio, b: base })
  // Rayos cortos
  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (-0.12 + (i / 10) * 1.24)
    const [de, hasta] = [18, i % 2 ? 21 : 24]
    l.linea(cx - 0.5 + Math.cos(a) * de, cy + 1 + Math.sin(a) * de, cx - 0.5 + Math.cos(a) * hasta, cy + 1 + Math.sin(a) * hasta, luz)
  }
}

/** De los dos electrodos de la pecera, con sus pinzas, al casquillo. */
function cables(l) {
  const [cx, cy] = [LUZ[0], LUZ[1] - 26]
  const cable = (puntos, tono, brillo) => {
    l.trazo(puntos, () => 1.1, tono)
    l.trazo(puntos.map(([x, y]) => [x - 0.5, y - 0.6]), () => 0.4, brillo)
  }
  cable([[cx - 6, cy], [cx - 18, cy - 2], [cx - 32, cy + 12], [cx - 31, cy + 32], [cx - 27, cy + 46]], C.coral1, C.coral2)
  cable([[cx + 6, cy], [cx + 17, cy - 1], [cx + 28, cy + 14], [cx + 25, cy + 34], [cx + 20, cy + 46]], C.verde1, C.verde2)
  const pinza = (x, y, tono, claro) => {
    // Electrodo metido en el agua
    l.rect(x + 2, y + 10, 2, 14, C.agua6)
    l.rect(x + 3, y + 10, 1, 14, C.agua5)
    l.sprite(x, y, ['..cd..', '.ccdd.', '.ccdd.', '.ccdd.', 'ccccdd', '.a..a.', '.aa.a.', '.a.aa.', '.aa.a.', '.a..a.'], { c: claro, d: tono, a: C.blanco })
  }
  pinza(cx - 30, cy + 45, C.coral1, C.coral2)
  pinza(cx + 17, cy + 45, C.verde1, C.verde2)
}

/** Una hoja con la onda a medio dibujar y su lápiz, en primer término. */
function papel(l) {
  for (let j = 0; j < 9; j++) l.rect(400 - j, 187 + j, 40, 1, j === 8 ? C.agua6 : C.blanco)
  for (let i = 0; i < 24; i++) l.punto(402 + i, 191 + Math.round(2 * Math.sin(i / 2.6)), C.agua5)
  l.linea(420, 193, 440, 188, C.madera0, 3)
  l.linea(420, 192, 440, 187, base, 2)
  l.linea(420, 193, 440, 188, medio)
  l.rect(439, 186, 3, 3, C.coral2)
  l.rect(417, 193, 3, 2, C.coral3)
  l.punto(416, 194, C.noche)
}
