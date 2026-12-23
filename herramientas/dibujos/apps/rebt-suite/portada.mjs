// Portada de REBT Suite: de noche, al pie de un faro. Del cuadro abierto salen tres cables que suben por la torre
// y encienden la linterna; esa luz naranja y la del cuadro son las de toda la escena.
import { azar, Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { placa, velo } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['rebt-suite']
const [cascoOscuro, cascoMedio, casco, cascoLuz] = TONOS['calculadora-electrica']
const [ANCHO, ALTO] = [480, 270]
const HORIZONTE = 160

/** Linterna del faro: el centro de la luz. */
const LUZ = [394, 86]
/** Interior del cuadro: la segunda luz. */
const CUADRO = [310, 146]
const CABLES = [
  [C.coral1, C.coral2],
  [C.agua5, C.agua6],
  [cascoMedio, casco]
]

export default function portada() {
  const l = new Lienzo(ANCHO, ALTO, C.fondo)
  cielo(l)
  haz(l)
  mar(l)
  barco(l, 446, 152)
  roca(l)
  torre(l)
  linterna(l)
  caja(l, 343, 176)
  cables(l)
  cuadro(l, 284, 108)
  velo(l, 206, 262)
  return l
}

function cielo(l) {
  l.trama(0, 0, ANCHO, HORIZONTE, C.agua1, (_x, y) => y / 90)
  l.trama(0, 60, ANCHO, HORIZONTE - 60, C.panel, (_x, y) => (y - 70) / 110)
  const r = azar(21)
  for (let i = 0; i < 72; i++) {
    const [x, y] = [Math.floor(264 + r() * 216), Math.floor(r() * 130)]
    l.punto(x, y, r() < 0.3 ? C.blanco : C.agua5)
    if (i % 15 === 0) l.sprite(x - 1, y - 1, ['.a.', 'aba', '.a.'], { a: C.agua5, b: C.blanco })
  }
  // Nubes bajas, con el borde iluminado por el faro
  for (const [x, y, ancho] of [[268, 126, 70], [440, 118, 60], [330, 138, 50]])
    for (let i = 0; i < ancho; i++) {
      const h = Math.round(6 * Math.sin((i / ancho) * Math.PI) + 2 * Math.sin(i / 5))
      if (h > 0) {
        l.rect(x + i, y - h, 1, h + 2, C.agua3)
        l.punto(x + i, y - h, C.agua4)
      }
    }
}

/** El faro alumbra a los dos lados, y el resplandor lo envuelve. */
function haz(l) {
  const [cx, cy] = LUZ
  const ancho = (x) => 5 + Math.abs(x - cx) * 0.17
  const centro = (x) => cy - (cx - x) * 0.1
  const dentro = (x, y, parte) => Math.abs(y - centro(x)) < ancho(x) * parte
  l.trama(200, 0, 280, HORIZONTE, sombra, (x, y) => (dentro(x, y, 1) ? 1.05 - Math.abs(x - cx) / 138 : 0.8 - Math.hypot(x - cx, y - cy) / 62))
  l.trama(200, 0, 280, HORIZONTE, medio, (x, y) => (dentro(x, y, 0.6) ? 0.85 - Math.abs(x - cx) / 115 : 0.75 - Math.hypot(x - cx, y - cy) / 34))
  l.trama(200, 0, 280, HORIZONTE, base, (x, y) => (dentro(x, y, 0.35) ? 0.8 - Math.abs(x - cx) / 62 : 0))
}

function mar(l) {
  l.rect(0, HORIZONTE, ANCHO, ALTO - HORIZONTE, C.agua1)
  l.rect(0, HORIZONTE, ANCHO, 1, C.agua4)
  const r = azar(5)
  for (let i = 0; i < 150; i++) {
    const y = HORIZONTE + 2 + r() ** 1.5 * 60
    l.rect(200 + r() * 280, y, 4 + (y - HORIZONTE) * 0.25 + r() * 6, 1, r() < 0.3 ? C.agua4 : C.agua3)
  }
  // Camino de luz sobre el agua
  for (let i = 0; i < 80; i++) {
    const y = HORIZONTE + 1 + Math.floor(r() * 44)
    const x = 446 + (r() - 0.5) * (14 + (y - HORIZONTE) * 1.1)
    l.rect(x, y, 3 + r() * 6, 1, r() < 0.4 ? base : medio)
  }
}

/** Vuelve a casa gracias a la luz. */
function barco(l, x, y) {
  l.sprite(x, y, ['......a.....', '......ab....', '......abb...', '......abbb..', '......a.....', '.cccccccccc.', '..dddddddd..', '...dddddd...'], { a: C.agua6, b: C.blanco, c: luz, d: C.madera2 })
}

function roca(l) {
  const alto = (x) => Math.round(186 - 9 * Math.exp(-(((x - 396) / 46) ** 2)) + 3 * Math.sin(x / 13) + 1.6 * Math.sin(x / 5) + Math.max(0, x - 436) * 0.9)
  for (let x = 0; x < ANCHO; x++) {
    l.rect(x, alto(x), 1, ALTO - alto(x), C.madera0)
    l.rect(x, alto(x), 1, 2, C.madera2)
  }
  const enRoca = (x, y) => y > alto(x) + 1
  // Terreno, más claro donde llega la luz del cuadro
  l.trama(0, 176, ANCHO, 94, C.madera1, (x, y) => (enRoca(x, y) ? 1.2 - (y - 184) / 60 : 0))
  l.trama(200, 176, 260, 60, C.madera2, (x, y) => (enRoca(x, y) ? 1.2 - Math.hypot((x - 316) * 0.6, (y - 198) * 1.8) / 48 : 0))
  l.trama(200, 176, 260, 60, C.madera3, (x, y) => (enRoca(x, y) ? 0.8 - Math.hypot((x - 306) * 0.6, (y - 199) * 2.4) / 34 : 0))
  // Piedras y matas
  const r = azar(8)
  for (let i = 0; i < 26; i++) {
    const [x, y, ancho] = [210 + r() * 250, 208 + r() * 54, 6 + r() * 14]
    if (!enRoca(Math.round(x), y)) continue
    l.elipse(x, y, ancho / 2, 2.4, C.madera0)
    l.elipse(x - 0.5, y - 1, ancho / 2 - 1, 1.6, y < 228 ? C.madera2 : C.madera1)
  }
  for (const [x, y] of [[352, 206], [424, 192], [378, 212], [434, 200], [290, 212]])
    for (const [dx, h] of [[-4, 4], [-2, 7], [0, 9], [2, 6], [4, 4]]) l.linea(x + dx * 0.5, y, x + dx, y - h, h > 6 ? C.verde1 : C.verde0)
}

function torre(l) {
  const [cx] = LUZ
  const [arriba, abajo] = [104, 188]
  const mitad = (y) => 15 + ((y - arriba) / (abajo - arriba)) ** 1.5 * 12
  for (let y = arriba; y < abajo; y++) {
    const m = mitad(y)
    // Franjas curvas: la torre es redonda
    for (let x = Math.round(cx - m); x < cx + m; x++) {
      const u = (x - cx) / m
      const franja = Math.floor((y - arriba - 3 * Math.sqrt(1 - Math.min(1, u * u)) + 4) / 17) % 2
      const [claro, tono, oscuro] = franja ? [base, medio, sombra] : [C.blanco, C.agua6, C.agua5]
      l.punto(x, y, u < -0.45 ? claro : u < 0.3 ? tono : oscuro)
    }
    l.trama(Math.round(cx - m), y, Math.round(m * 2), 1, y % 2 ? C.agua3 : C.madera0, (x) => ((x - cx) / m - 0.35) * 0.9)
  }
  l.trama(cx - 28, 184, 58, 5, C.madera0, () => 0.6)
  // Ventana encendida y puerta
  placa(l, cx + 1, 126, 8, 11, sombra, [2, 1])
  placa(l, cx + 2, 127, 6, 9, luz, [1])
  l.rect(cx + 4, 127, 1, 9, medio)
  placa(l, cx - 2, 164, 16, 25, C.madera0, [3, 2, 1])
  placa(l, cx, 166, 12, 23, C.madera2, [2, 1])
  for (const x of [3, 7]) l.rect(cx + x, 168, 1, 21, C.madera1)
  l.rect(cx + 9, 178, 2, 2, luz)
}

function linterna(l) {
  const [cx, cy] = LUZ
  // Balcón con barandilla
  l.rect(cx - 20, 101, 40, 2, luz)
  l.rect(cx - 19, 103, 38, 2, medio)
  l.rect(cx - 16, 105, 32, 2, C.madera0)
  for (let x = -20; x <= 19; x += 5) l.rect(cx + x, 95, 1, 6, C.agua6)
  l.rect(cx - 20, 94, 40, 1, C.blanco)
  // Cristalera con la lámpara
  l.rect(cx - 11, cy - 10, 22, 18, luz)
  l.elipse(cx - 0.5, cy - 1, 8, 8, C.blanco)
  for (const x of [-11, -4, 3, 10]) l.rect(cx + x, cy - 10, 1, 18, medio)
  l.rect(cx - 12, cy + 7, 24, 8, C.madera1)
  // Cúpula y pararrayos
  for (let j = 0; j < 9; j++) l.rect(cx - 5 - j, cy - 19 + j, 10 + j * 2, 1, j > 7 ? sombra : base)
  for (let j = 1; j < 8; j++) {
    l.rect(cx - 4 - j, cy - 19 + j, 3, 1, luz)
    l.rect(cx + 2 + Math.floor(j / 2), cy - 19 + j, 3 + Math.ceil(j / 2), 1, medio)
  }
  l.rect(cx - 2, cy - 22, 4, 3, medio)
  l.rect(cx, cy - 31, 1, 9, C.agua6)
}

/** Columna de cada cable en la fachada: se abren hacia abajo, como la torre. */
const enTorre = (i, y) => 385 + i * 3.4 - ((y - 104) / 84) ** 1.5 * (8 - i)

/** Del cuadro a la torre y, por la fachada, hasta la linterna. */
function cables(l) {
  CABLES.forEach(([oscuro, claro], i) => {
    const d = i * 4
    const suelo = [[302 + d, 186], [303 + d, 201 - i], [318 + d, 210 - d], [346, 212 - d], [368, 210 - d], [enTorre(i, 188) - 1, 201 - i * 2], [enTorre(i, 188), 188]]
    l.trazo(suelo.map(([x, y]) => [x + 1, y + 2]), () => 1.2, C.madera0)
    l.trazo(suelo, () => 1.3, oscuro)
    l.trazo(suelo.map(([x, y]) => [x - 0.4, y - 0.7]), () => 0.4, claro)
    // Por la torre, siguiendo cómo se estrecha
    for (let y = 190; y > 104; y--) {
      const x = Math.round(enTorre(i, y))
      l.rect(x - 1, y, 2, 1, claro)
      l.rect(x + 1, y, 1, 1, oscuro)
    }
  })
  // Grapas
  for (const y of [114, 131, 148, 165]) {
    const x = enTorre(0, y)
    l.rect(x - 3, y, 14, 2, C.agua3)
    l.rect(x - 3, y, 14, 1, C.agua6)
  }
}

/** Caja de madera con los planos abiertos y el casco encima. */
function caja(l, x, y) {
  l.trama(x - 6, y + 18, 46, 9, C.madera0, (i, j) => 1.6 - Math.hypot((i - x - 16) / 20, (j - y - 22) / 3.4))
  l.rect(x, y, 30, 22, C.madera1)
  l.rect(x, y, 29, 21, C.madera3)
  for (const j of [6, 13]) l.rect(x, y + j, 29, 1, C.madera1)
  l.rect(x, y, 29, 1, C.coral3)
  for (const i of [1, 26]) l.rect(x + i, y + 1, 2, 20, C.madera2)
  // Plano: cae por delante
  l.rect(x + 4, y - 2, 20, 3, C.agua6)
  l.rect(x + 4, y + 1, 20, 14, C.agua4)
  l.rect(x + 4, y + 1, 20, 1, C.agua5)
  l.sprite(x + 6, y + 3, ['aaaaaaaaaaaaaaaa', 'a....a.....a...a', 'a....a.....a...a', 'a....aaa.aaa...a', 'a..............a', 'aaaa.aaa.......a', 'a......a...aaaaa', 'a......a...a...a', 'aaaaaaaaaaaaaaaa'], { a: C.blanco })
  l.rect(x + 3, y + 14, 22, 2, C.agua6)
  // Casco
  l.elipse(x + 14, y - 4, 9.4, 8.4, cascoOscuro)
  l.elipse(x + 14, y - 4, 8.6, 7.6, casco)
  l.elipse(x + 11, y - 7, 3, 2.6, cascoLuz)
  l.elipse(x + 19, y - 4, 3, 5, cascoMedio)
  l.rect(x + 13, y - 12, 3, 9, cascoLuz)
  l.rect(x + 4, y - 3, 21, 9, C.agua6)
  l.rect(x + 4, y, 20, 1, C.agua5)
  l.rect(x + 2, y - 4, 24, 2, casco)
  l.rect(x + 2, y - 2, 24, 1, cascoOscuro)
}

function cuadro(l, x, y) {
  const [ancho, alto] = [54, 80]
  // Luz que sale del cuadro
  l.trama(x - 50, y - 30, 130, 110, sombra, (i, j) => (j < 182 ? 0.7 - Math.hypot(i - CUADRO[0], (j - CUADRO[1]) * 0.8) / 66 : 0))
  // Zócalo
  l.rect(x - 4, y + alto, ancho + 10, 7, C.agua4)
  l.rect(x - 4, y + alto, ancho + 10, 1, C.agua6)
  l.rect(x + ancho + 2, y + alto, 4, 7, C.agua3)
  // Puerta abierta hacia la izquierda
  for (let i = 0; i < 24; i++) {
    const mas = Math.round(((23 - i) / 23) * 7)
    const [de, hasta] = [y - mas + 1, y + alto + mas - 2]
    l.rect(x - 24 + i, de, 1, hasta - de, i < 1 ? luz : base)
    l.rect(x - 24 + i, de, 1, 1, luz)
    l.rect(x - 24 + i, hasta, 1, 2, sombra)
    if (i > 2 && i < 21) l.rect(x - 24 + i, de + 5, 1, hasta - de - 10, medio)
    if (i > 5 && i < 18) {
      l.rect(x - 24 + i, de + 14, 1, 26, C.blanco)
      if (i > 7 && i < 16) for (const j of [19, 24, 29, 34]) l.punto(x - 24 + i, de + j, C.agua5)
    }
  }
  // Caja
  placa(l, x, y, ancho + 4, alto, sombra, [2, 1])
  placa(l, x, y, ancho, alto, luz, [2, 1])
  placa(l, x + 1, y + 1, ancho - 1, alto - 1, base, [1])
  l.rect(x + 4, y + 4, ancho - 8, alto - 8, sombra)
  l.rect(x + 5, y + 5, ancho - 9, alto - 9, C.noche)
  l.trama(x + 5, y + 5, ancho - 9, alto - 9, sombra, (_i, j) => 1 - (j - y) / 60)
  // Tubo de luz en el techo del cuadro
  l.rect(x + 9, y + 6, ancho - 18, 2, C.blanco)
  l.rect(x + 9, y + 8, ancho - 18, 1, luz)
  // Canaletas a los lados y tres filas de aparatos
  for (const i of [6, ancho - 9]) {
    l.rect(x + i, y + 11, 4, alto - 17, C.agua5)
    for (let j = 13; j < alto - 8; j += 3) l.rect(x + i, y + j, 4, 1, C.agua3)
  }
  const tonos = [C.coral2, C.agua6, casco, C.verde2]
  for (let f = 0; f < 3; f++) {
    const fy = y + 13 + f * 20
    l.rect(x + 10, fy + 4, ancho - 19, 2, C.agua6)
    for (let i = 0; i < 6; i++) {
      const grande = f === 0 && i < 2
      const bx = x + 11 + i * 6
      l.rect(bx, fy, 5, 10, C.agua6)
      l.rect(bx, fy, 4, 9, C.blanco)
      l.rect(bx + 1, fy + 3, 2, 4, C.agua3)
      l.rect(bx + 1, fy + 3, 2, 2, grande ? C.coral2 : base)
      // Cada aparato con su cable, peinado hacia la canaleta de abajo
      l.rect(bx + 1, fy + 10, 2, 4, tonos[(i + f) % 4])
    }
    l.rect(x + 10, fy + 14, ancho - 19, 3, C.agua5)
    for (let i = 12; i < ancho - 10; i += 3) l.rect(x + i, fy + 14, 1, 3, C.agua3)
  }
  // Prensaestopas por donde salen los tres cables
  CABLES.forEach(([oscuro, claro], i) => {
    l.rect(x + 16 + i * 4, y + alto - 2, 3, 3, C.agua3)
    l.rect(x + 17 + i * 4, y + alto, 2, 8, oscuro)
    l.rect(x + 17 + i * 4, y + alto, 1, 8, claro)
  })
}
