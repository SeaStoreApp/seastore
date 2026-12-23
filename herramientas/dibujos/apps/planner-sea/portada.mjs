// Portada de Planner SEA: el tablón de un camarote, con las tarjetas unidas por cabos. Tres cangrejos ermitaños mueven
// una entre todos: uno tira de la polea, otro va montado y el tercero la espera. La luz rosa sale de un farol con una medusa.
import { azar, Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { figura, placa, velo } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['planner-sea']
const [, , amarillo, amarilloLuz] = TONOS['calculadora-electrica']
const [ANCHO, ALTO] = [480, 270]

/** Farol de la medusa: de aquí sale la luz. */
const LUZ = [277, 104]
const REPISA = 184
const CABO = [C.madera2, C.coral3]

const ROSA = [luz, base, medio, sombra]
const BLANCA = [C.blanco, C.blanco, C.agua6, C.agua5]
const VERDE = [C.verde3, C.verde2, C.verde1, C.verde0]
const CORAL = [C.coral3, C.coral2, C.coral1, C.coral0]
const AZUL = [C.agua6, C.agua5, C.agua4, C.blanco]

export default function portada() {
  const l = new Lienzo(ANCHO, ALTO, C.madera0)
  pared(l)
  ojoDeBuey(l, 459, 92)
  tablon(l)
  repisa(l)
  farol(l)
  equipo(l)
  velo(l, 216, 264)
  return l
}

function pared(l) {
  for (let y = 0; y < REPISA; y += 15) {
    l.rect(0, y, ANCHO, 1, C.noche)
    l.rect(0, y + 1, ANCHO, 1, C.madera1)
  }
  const r = azar(4)
  for (let i = 0; i < 50; i++) l.rect(200 + r() * 280, Math.floor(r() * 12) * 15 + 4 + r() * 9, 6 + r() * 20, 1, C.madera1)
  // Cuadernas del barco
  for (const x of [226, 446]) {
    l.rect(x, 0, 9, REPISA, C.madera1)
    l.rect(x, 0, 1, REPISA, C.madera2)
    l.rect(x + 8, 0, 2, REPISA, C.noche)
  }
  const d = (x, y) => Math.hypot(x - LUZ[0], y - LUZ[1])
  l.trama(200, 0, 280, REPISA, sombra, (x, y) => 0.85 - d(x, y) / 120)
  l.trama(200, 0, 280, REPISA, medio, (x, y) => 0.75 - d(x, y) / 48)
}

function ojoDeBuey(l, cx, cy) {
  l.elipse(cx + 1, cy + 2, 19, 19, C.noche)
  l.elipse(cx, cy, 18, 18, C.madera2)
  l.elipse(cx - 0.6, cy - 0.6, 17, 17, C.madera3)
  l.elipse(cx, cy, 14, 14, C.madera0)
  l.elipse(cx, cy, 13, 13, C.agua3)
  // Luna sobre el mar
  for (let y = 2; y < 13; y++) for (let x = -12; x <= 12; x++) if (Math.hypot(x, y) < 13) l.punto(cx + x, cy + y, (x * 3 + y * 5) % 11 === 0 ? C.agua6 : C.agua4)
  l.elipse(cx - 4, cy - 5, 3.4, 3.4, C.blanco)
}

/** Centro de cada columna y arriba y abajo del corcho. */
const COLUMNAS = [323, 368, 412]

function tablon(l) {
  const [x, y, ancho, alto] = [294, 58, 144, 120]
  l.rect(x + 3, y + 3, ancho, alto, C.noche)
  placa(l, x, y, ancho, alto, C.madera1, [1])
  placa(l, x, y, ancho - 1, alto - 1, C.madera3, [1])
  l.rect(x, y + 1, 1, alto - 3, C.coral3)
  l.rect(x + 1, y, ancho - 3, 1, C.coral3)
  l.rect(x + 5, y + 5, ancho - 10, alto - 10, C.madera0)
  l.rect(x + 6, y + 6, ancho - 11, alto - 11, C.madera2)
  // Corcho: motas y la luz del farol, que llega por la izquierda
  const r = azar(31)
  for (let i = 0; i < 260; i++) l.rect(x + 6 + r() * (ancho - 13), y + 6 + r() * (alto - 13), 2, 1, r() < 0.5 ? C.madera1 : C.madera3)
  l.trama(x + 6, y + 6, ancho - 12, alto - 12, medio, (i, j) => 0.55 - Math.hypot(i - LUZ[0], j - LUZ[1]) / 95)
  l.trama(x + 6, y + 6, ancho - 12, alto - 12, C.madera1, (i) => (i - 360) / 110)
  // Columnas separadas por un cabo tenso
  for (const c of [345, 390]) for (let j = y + 6; j < y + alto - 6; j++) l.rect(c, j, 2, 1, j % 4 < 2 ? CABO[1] : CABO[0])

  tarjeta(l, COLUMNAS[0], 70, 32, 20, BLANCA)
  tarjeta(l, COLUMNAS[0], 98, 32, 24, CORAL)
  tarjeta(l, COLUMNAS[1], 70, 32, 18, VERDE)
  tarjeta(l, COLUMNAS[2], 70, 32, 20, AZUL, true)
  tarjeta(l, COLUMNAS[2], 97, 32, 20, VERDE, true)
  // Cabos de chincheta a chincheta
  cabo(l, [COLUMNAS[0], 72], [COLUMNAS[1], 72], 9, C.coral1, C.coral2)
  cabo(l, [COLUMNAS[1], 72], [COLUMNAS[2], 72], 9, C.coral1, C.coral2)
  cabo(l, [COLUMNAS[0], 100], [COLUMNAS[1], 72], 7, C.verde1, C.verde2)
  cabo(l, [COLUMNAS[1], 72], [COLUMNAS[2], 99], 5, C.verde1, C.verde2)
  for (const [i, j] of [[0, 72], [0, 100], [1, 72], [2, 72], [2, 99]]) chincheta(l, COLUMNAS[i], j)
}

function tarjeta(l, cx, y, ancho, alto, [claro, tono, oscuro, tinta], hecha) {
  const x = cx - ancho / 2
  l.rect(x + 2, y + 2, ancho, alto, C.madera0)
  l.rect(x, y, ancho, alto, tono)
  l.rect(x, y, ancho, 1, claro)
  l.rect(x, y, 1, alto, claro)
  l.rect(x, y + alto - 1, ancho, 1, oscuro)
  l.rect(x + 4, y + 8, hecha ? 13 : 20, 2, tinta)
  l.rect(x + 4, y + 12, hecha ? 10 : 14, 2, tinta)
  if (hecha) l.sprite(x + 20, y + 7, ['.......a', '......aa', 'a....aa.', 'aa..aa..', '.aaaa...', '..aa....'], { a: C.blanco })
}

const chincheta = (l, x, y) => l.sprite(x - 2, y - 2, ['.abb.', 'abbbc', 'bbbbc', '.bcc.'], { a: C.blanco, b: amarillo, c: C.madera1 })

function cabo(l, [x0, y0], [x1, y1], cae, oscuro, claro) {
  const puntos = [0, 0.25, 0.5, 0.75, 1].map((t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * cae * t * (1 - t)])
  l.trazo(puntos.map(([x, y]) => [x + 0.5, y + 1]), () => 0.7, oscuro)
  l.trazo(puntos, () => 0.3, claro)
}

function repisa(l) {
  l.rect(0, REPISA, ANCHO, 12, C.madera2)
  l.rect(0, REPISA, ANCHO, 1, C.madera3)
  l.trama(200, REPISA, 280, 12, C.madera3, (x) => 1 - Math.abs(x - LUZ[0] - 20) / 110)
  l.trama(200, REPISA, 280, 12, medio, (x) => 0.6 - Math.abs(x - LUZ[0]) / 90)
  l.rect(0, REPISA + 12, ANCHO, 5, C.madera3)
  l.rect(0, REPISA + 12, ANCHO, 1, C.coral3)
  l.rect(0, REPISA + 17, ANCHO, ALTO, C.madera1)
  l.rect(0, REPISA + 17, ANCHO, 3, C.noche)
  // Cajonera del camarote
  for (const x of [188, 292, 396]) {
    placa(l, x, 210, 96, 40, C.madera0, [1])
    placa(l, x + 1, 211, 94, 38, C.madera2, [1])
    l.rect(x + 2, 211, 92, 1, C.madera3)
    l.trama(x + 1, 212, 94, 37, C.madera1, (_x, y) => (y - 212) / 36)
    placa(l, x + 38, 226, 20, 5, sombra, [1])
    l.rect(x + 39, 226, 18, 1, base)
  }
  // Rollo de cabo, a la derecha
  for (let j = 0; j < 4; j++) {
    placa(l, 446 - (j % 2), REPISA + 4 - j * 4, 28, 4, C.madera1, [1])
    for (let i = 0; i < 26; i++) l.rect(447 - (j % 2) + i, REPISA + 4 - j * 4, 1, 3, (i + j) % 4 < 2 ? C.coral3 : C.madera3)
  }
}

/** Una medusa que brilla dentro de un farol de barco. */
function farol(l) {
  const [cx, cy] = LUZ
  l.rect(cx, 0, 1, cy - 34, C.agua6)
  l.trazo([[cx - 9, cy - 21], [cx - 6, cy - 31], [cx, cy - 34], [cx + 6, cy - 31], [cx + 9, cy - 21]], () => 0.6, C.agua6)
  for (let j = 0; j < 7; j++) {
    l.rect(cx - 5 - j, cy - 27 + j, 11 + j * 2, 1, C.madera0)
    l.rect(cx - 4 - j, cy - 27 + j, 4 + j, 1, C.madera3)
  }
  placa(l, cx - 13, cy - 20, 27, 40, sombra, [1])
  l.rect(cx - 12, cy - 19, 25, 38, medio)
  l.trama(cx - 12, cy - 19, 25, 38, base, (x, y) => 1.4 - Math.hypot(x - cx, y - cy + 5) / 16)
  // Tentáculos y campana
  for (const [dx, largo, fase] of [[-6, 13, 0], [-3, 18, 1.4], [0, 15, 2.6], [3, 19, 4], [6, 12, 5]])
    for (let j = 0; j < largo; j++) l.rect(cx + dx + Math.round(1.3 * Math.sin(j / 2.6 + fase)), cy - 2 + j, dx % 2 ? 1 : 2, 1, j < largo * 0.7 ? luz : base)
  l.elipse(cx, cy - 6, 9.4, 8.4, luz)
  l.rect(cx - 10, cy - 1, 21, 4, medio)
  for (let i = -9; i <= 9; i++) l.rect(cx + i, cy - 1, 1, 1 + (Math.abs(i) % 4 < 2 ? 1 : 0), luz)
  l.elipse(cx - 2, cy - 8, 5.5, 4.4, C.blanco)
  for (const dx of [-4, 3]) l.rect(cx + dx, cy - 5, 2, 3, sombra)
  l.rect(cx - 1, cy - 3, 3, 1, sombra)
  for (const [dx, dy] of [[-9, 14], [8, 9], [9, -14], [-8, -15]]) l.punto(cx + dx, cy + dy, C.blanco)
  // Armazón
  for (const dx of [-13, 13]) l.rect(cx + dx, cy - 20, 1, 40, C.madera0)
  l.rect(cx - 11, cy - 15, 1, 16, C.blanco)
  placa(l, cx - 15, cy + 19, 31, 5, C.madera0, [1])
  l.rect(cx - 14, cy + 19, 22, 2, C.madera3)
}

/** La maniobra: tirar, guiar y recibir. */
function equipo(l) {
  const [polea, y] = [COLUMNAS[1], 142]
  // Cabo de la maniobra, por dos poleas en lo alto del marco
  const [izquierda, alto] = [345, 57]
  const cuerda = (x0, y0, x1, y1) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
    for (let i = 0; i <= n; i++) l.rect(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 2, 2, i % 5 < 3 ? amarilloLuz : C.madera3)
  }
  cuerda(327, 180, 330, 160)
  cuerda(330, 160, izquierda - 5, alto + 2)
  cuerda(izquierda, alto - 6, polea + 1, alto - 6)
  cuerda(polea + 5, alto, polea + 5, y - 20)
  for (const x of [izquierda, polea]) {
    l.elipse(x, alto, 6, 6, C.noche)
    l.elipse(x, alto, 5, 5, medio)
    l.elipse(x - 0.5, alto - 0.5, 4, 4, base)
    l.elipse(x, alto, 1.6, 1.6, C.blanco)
  }
  // Tarjeta que va por el aire, un poco ladeada
  const t = [[polea - 17, y - 5], [polea + 18, y - 9], [polea + 21, y + 15], [polea - 14, y + 19]]
  figura(l, t.map(([i, j]) => [i + 2, j + 3]), C.madera0)
  figura(l, t, base)
  l.linea(...t[0], ...t[1], luz)
  l.linea(...t[0], ...t[3], luz)
  l.linea(...t[3], ...t[2], medio)
  l.linea(polea - 9, y + 5, polea + 12, y + 3, sombra, 2)
  l.linea(polea - 8, y + 10, polea + 5, y + 9, sombra, 2)
  l.linea(polea - 12, y - 7, polea + 5, y - 20, amarilloLuz)
  l.linea(polea + 14, y - 10, polea + 6, y - 20, amarilloLuz)

  ermitano(l, 297, 162, VERDE, { pinzas: [[32, 1], [30, 13]] })
  ermitano(l, 353, 110, [amarilloLuz, amarillo, C.coral2, C.coral1], { pinzas: [[21, -3], [30, 20]] })
  // El que espera, subido a unos libros
  for (const [j, [claro, tono, oscuro]] of [AZUL, CORAL].entries()) {
    const ly = REPISA + 5 - j * 5
    l.rect(383 + j * 2, ly, 36 - j * 3, 5, oscuro)
    l.rect(383 + j * 2, ly, 35 - j * 3, 1, claro)
    l.rect(385 + j * 2, ly + 2, 33 - j * 3, 2, C.blanco)
    l.rect(383 + j * 2, ly + 1, 2, 3, tono)
  }
  ermitano(l, 379, 160, ROSA, { espejo: true, pinzas: [[21, -3], [33, 5]] })
}

const PINZA = ['.ba...aa.', 'baa...aaa', 'baa...aaa', 'baaa.aaaa', '.aaaaaaa.', '..aaaaa..']

/** Mira a la derecha. Las pinzas se dan desde la esquina de su recuadro, de 40x34. */
function ermitano(l, x, y, [claro, tono, oscuro], { espejo, pinzas }) {
  const c = new Lienzo(44, 44)
  const [ox, oy] = [2, 10]
  const con = (dibujar) => {
    dibujar(1, C.noche)
    dibujar(0)
  }
  // Pinza de atrás
  const pinza = ([px, py], detras) =>
    con((mas, borde) => {
      const color = borde ?? (detras ? C.coral1 : C.coral2)
      c.trazo([[ox + 19, oy + 16], [ox + (19 + px) / 2 + 2, oy + (16 + py) / 2 + 2], [ox + px, oy + py + 2]], () => 1.3 + mas, color)
      const letras = borde ? { a: C.noche, b: C.noche } : { a: color, b: detras ? C.coral2 : C.coral3 }
      const vecinos = borde ? [[-1, 0], [1, 0], [0, -1], [0, 1]] : [[0, 0]]
      for (const [i, j] of vecinos) c.sprite(ox + px - 3 + i, oy + py - 5 + j, PINZA, letras)
    })
  pinza(pinzas[0], true)
  // Patas
  for (const [i, j] of [[13, 25], [18, 25], [23, 24]]) con((mas, borde) => c.trazo([[ox + i, oy + 18], [ox + i + 3, oy + 20], [ox + i + 2, oy + j - 1]], () => 0.8 + mas, borde ?? C.coral1))
  // Caracola: tres vueltas que se van cerrando hacia arriba
  con((mas, borde) => {
    c.elipse(ox + 10, oy + 14, 9.6 + mas, 8.6 + mas, borde ?? oscuro)
    c.elipse(ox + 7.5, oy + 7.5, 6.6 + mas, 5.6 + mas, borde ?? oscuro)
    c.elipse(ox + 5, oy + 2, 3.6 + mas, 3.4 + mas, borde ?? oscuro)
  })
  c.elipse(ox + 9, oy + 13, 8.4, 7.2, tono)
  c.elipse(ox + 6.6, oy + 6.8, 5.6, 4.2, tono)
  c.elipse(ox + 4.6, oy + 1.6, 2.8, 2.4, tono)
  for (const [i, j, r] of [[5, 10.5, 2.4], [3.6, 5.6, 1.4]]) c.elipse(ox + i, oy + j, r, r * 0.7, claro)
  c.trazo([[ox + 1, oy + 9.5], [ox + 7, oy + 11], [ox + 14, oy + 8.5]], () => 0.5, oscuro)
  c.trazo([[ox + 2, oy + 4], [ox + 6, oy + 5], [ox + 9, oy + 3.6]], () => 0.5, oscuro)
  c.trazo([[ox + 3, oy + 17.5], [ox + 9, oy + 18.6], [ox + 15, oy + 15]], () => 0.5, oscuro)
  // Cara
  con((mas, borde) => c.elipse(ox + 20, oy + 16, 6.6 + mas, 5.4 + mas, borde ?? C.coral2))
  c.elipse(ox + 18, oy + 13.6, 3, 1.4, C.coral3)
  for (const i of [18, 24]) {
    c.rect(ox + i, oy + 8, 1, 4, C.coral1)
    c.elipse(ox + i + 0.4, oy + 7, 3.6, 3.9, C.noche)
    c.elipse(ox + i + 0.4, oy + 7, 2.7, 3, C.blanco)
    c.rect(ox + i + 1, oy + 6, 2, 3, C.noche)
  }
  c.sprite(ox + 19, oy + 17, ['a...a', '.aaa.'], { a: C.coral0 })
  pinza(pinzas[1])
  for (let j = 0; j < c.alto; j++) for (let i = 0; i < c.ancho; i++) if (c.color(i, j)) l.punto(x - 2 + (espejo ? c.ancho - 1 - i : i), y - 10 + j, c.color(i, j))
}
