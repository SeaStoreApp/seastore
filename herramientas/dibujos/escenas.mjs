// Escenas de las pantallas vacías. Cada una son dos imágenes apoyadas abajo: un fondo de 480 de ancho
// que se repite en horizontal y, encima, el motivo. La fila de arriba de cada fondo es de un solo
// color, el que sigue por encima cuando la ventana es más alta que el dibujo.
import { azar, Lienzo } from './lienzo.mjs'
import { alga } from './menu.mjs'
import { C } from './paleta.mjs'

const ANCHO = 480
const CARACOLA = [
  '......bb....',
  '....bbbcb...',
  '...bbccbbb..',
  '..bbcbbcbbb.',
  '.bbbcbcbbcbb',
  'bbdbbccbbcbb',
  'bddbbbbbccb.',
  '.bddddbbbb..'
]
// Hueco del mensaje: ahí no van puntos sueltos, porque junto a las letras parecen tildes o manchas.
// `altura` se cuenta desde abajo, que es donde se apoya el dibujo.
const bajoElTexto = (x, altura) => x > 8 && x < 225 && altura > 120 && altura < 232

const vuelta = (x, veces, fase = 0) => Math.sin((x / ANCHO) * Math.PI * 2 * veces + fase)

// --- Tienda: un puesto flotante en la superficie, de noche ---------------------------------------

export function tiendaFondo() {
  const alto = 270
  const mar = 184
  const l = new Lienzo(ANCHO, alto, C.fondo)
  const r = azar(11)
  l.trama(0, 60, ANCHO, mar - 60, C.agua1, (_x, y) => (y - 60) / 80)
  l.trama(0, 128, ANCHO, mar - 128, C.panel, (_x, y) => (y - 128) / 62)
  for (let i = 0; i < 110; i++) {
    const [x, y, tono] = [r() * ANCHO, 4 + r() * 130, r() < 0.3 ? C.agua6 : C.agua4]
    if (!bajoElTexto(x, alto - y)) l.punto(x, y, tono)
  }
  for (const [x, y] of [[34, 22], [118, 12], [196, 28], [252, 52], [318, 20], [391, 74], [452, 40]]) {
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) l.punto(x + a, y + b, C.agua4)
    l.punto(x, y, C.blanco)
  }
  // Islas lejanas
  for (let x = 0; x < ANCHO; x++) {
    const h = Math.round(9 * vuelta(x, 2, 0.6) + 4 * vuelta(x, 5, 1) + 2 * vuelta(x, 13))
    if (h > 0) l.rect(x, mar - h, 1, h, C.agua3)
  }
  // Mar: líneas de olas más largas y separadas cuanto más cerca
  l.rect(0, mar, ANCHO, alto - mar, C.panel)
  l.rect(0, mar, ANCHO, 1, C.agua4)
  l.trama(0, mar + 40, ANCHO, alto - mar - 40, C.agua1, (_x, y) => (y - mar - 40) / 60)
  for (let y = mar + 3, paso = 3; y < alto; y += paso, paso = 3 + Math.floor((y - mar) / 14)) {
    const largo = 4 + (y - mar) / 5
    for (let x = r() * 30; x < ANCHO - largo - 4; x += largo + 12 + r() * (40 + (y - mar) / 2)) {
      const tono = r() < 0.18 ? C.agua5 : r() < 0.5 ? C.agua4 : C.agua3
      l.rect(x, y, largo, 1, tono)
      if (y > mar + 20) l.rect(x + largo - 1, y - 1, largo * 0.4, 1, tono)
    }
  }
  return l
}

export function tienda() {
  const l = new Lienzo(250, 230)
  const mar = 144 // el horizonte del fondo, contado desde arriba de este dibujo
  const r = azar(5)

  // Luna y su reflejo
  l.elipse(208, 34, 16, 16, C.agua6)
  l.elipse(206, 33, 14, 14, C.blanco)
  for (const [x, y, a, b] of [[200, 28, 3, 2], [210, 38, 4, 3], [212, 25, 2, 1], [201, 41, 1, 1]]) l.elipse(x, y, a, b, C.agua6)
  for (let y = mar + 2; y < 206; y += 2) {
    const ancho = 3 + (y - mar) * 0.32
    for (let i = 0; i < 3; i++) l.rect(208 + (r() - 0.5) * ancho * 2 - 3, y, 2 + r() * ancho * 0.6, 1, r() < 0.5 ? C.agua6 : C.agua5)
  }

  // Reflejo del puesto en el agua
  for (let y = 176; y < 212; y += 2)
    for (let x = 34; x < 190; x += 6)
      if (r() < 0.75 - (y - 176) / 60) l.rect(x + r() * 4, y, 4 + r() * 5, 1, r() < 0.45 ? C.verde0 : C.noche)
  for (let y = 176; y < 208; y += 2) if (r() < 0.8) l.rect(48 + (r() - 0.5) * 8, y, 3 + r() * 7, 1, y < 190 ? C.coral2 : C.coral1)

  // Balsa: barriles y troncos
  for (const x of [32, 168]) {
    l.rect(x, 160, 28, 13, C.madera1)
    l.rect(x, 160, 28, 3, C.madera2)
    for (const d of [4, 21]) l.rect(x + d, 160, 2, 13, C.agua5)
  }
  l.rect(22, 151, 188, 10, C.madera1)
  l.rect(22, 151, 188, 3, C.madera3)
  l.rect(22, 154, 188, 3, C.madera2)
  for (let x = 32; x < 208; x += 13) l.rect(x, 151, 1, 10, C.madera0)
  for (const x of [40, 118, 194]) l.rect(x, 150, 3, 12, C.coral3)
  for (let x = 16; x < 218; x += 1) if (r() < 0.7) l.punto(x, 173 + Math.round(Math.sin(x / 5)), r() < 0.5 ? C.blanco : C.verde2)

  // Interior del puesto con baldas vacías
  l.rect(50, 74, 130, 77, C.noche)
  l.trama(50, 74, 130, 77, C.madera0, (x, y) => 1.15 - Math.hypot(x - 62, (y - 96) * 1.2) / 90)
  l.trama(50, 74, 130, 77, C.madera1, (x, y) => 0.95 - Math.hypot(x - 62, (y - 96) * 1.2) / 46)
  for (const y of [96, 113]) {
    l.rect(82, y, 90, 2, C.madera2)
    l.rect(82, y + 2, 90, 1, C.madera0)
    for (const x of [88, 126, 164]) l.rect(x, y + 3, 2, 3, C.madera1)
  }
  // Lo único que hay en venta: una caracola
  l.sprite(134, 88, CARACOLA, { b: C.coral3, c: C.coral1, d: C.coral2 })

  // Postes, mostrador y escudo con la ola
  for (const x of [46, 178]) {
    l.rect(x, 70, 6, 81, C.madera2)
    l.rect(x, 70, 2, 81, C.madera3)
  }
  l.rect(42, 122, 146, 29, C.madera1)
  for (let x = 43; x < 187; x += 18) {
    l.rect(x, 126, 17, 25, C.madera2)
    l.rect(x, 126, 17, 1, C.madera3)
    l.punto(x + 2, 130, C.madera0)
    l.punto(x + 14, 146, C.madera0)
  }
  l.rect(38, 119, 154, 5, C.madera3)
  l.rect(38, 119, 154, 1, C.coral3)
  l.rect(38, 124, 154, 2, C.madera0)
  l.elipse(115, 138, 11, 11, C.verde0)
  l.elipse(115, 138, 9, 9, C.panel)
  l.trazo([[119, 134], [116, 131], [111, 132], [111, 136], [116, 138], [119, 141], [114, 144], [109, 143]], () => 0.8, C.verde2)

  toldo(l)

  // Farol
  l.rect(61, 80, 1, 7, C.agua6)
  l.trama(48, 78, 28, 30, C.coral0, (x, y) => 0.75 - Math.hypot(x - 61, y - 93) / 18)
  l.sprite(57, 87, ['..aaaaa..', '.aaaaaaa.', '.accccca.', '.acCCCca.', '.acCbCca.', '.acCCCca.', '.accccca.', '.aaaaaaa.', '..aaaaa..'], { a: C.agua4, c: C.coral2, C: C.coral3, b: C.blanco })

  // Banderín
  l.rect(114, 22, 2, 24, C.madera3)
  l.sprite(116, 23, ['ccc.........', 'ccccccc.....', 'ccccccccccc.', 'cccccccccccc', 'ddddddddd...', 'ddddd.......', 'dd..........'], { c: C.coral2, d: C.coral1 })

  gaviota(l, 150, 33)

  // Caja abierta, esperando mercancía
  l.rect(194, 136, 20, 15, C.madera2)
  l.rect(194, 136, 20, 2, C.madera3)
  l.rect(194, 143, 20, 1, C.madera0)
  l.rect(196, 133, 16, 3, C.madera0)
  l.linea(213, 135, 221, 128, C.madera3, 2)
  return l
}

function toldo(l) {
  const [arriba, abajo, y0, y1] = [[56, 174], [34, 196], 45, 74]
  const franjas = 9
  l.rect(arriba[0] - 2, y0 - 3, arriba[1] - arriba[0] + 4, 3, C.madera3)
  for (let y = y0; y < y1; y++) {
    const t = (y - y0) / (y1 - y0)
    const [a, b] = [0, 1].map((i) => arriba[i] + (abajo[i] - arriba[i]) * t)
    for (let x = Math.round(a); x < b; x++) {
      const verde = Math.floor(((x - a) / (b - a)) * franjas) % 2 === 0
      const tono = y < y0 + 3 ? [C.verde3, C.blanco] : y > y1 - 5 ? [C.verde1, C.agua6] : [C.verde2, C.blanco]
      l.punto(x, y, verde ? tono[0] : tono[1])
    }
  }
  // Ondas del borde
  const paso = (abajo[1] - abajo[0]) / franjas
  for (let i = 0; i < franjas; i++) {
    const cx = abajo[0] + paso * (i + 0.5) - 0.5
    for (let dy = 0; dy < 8; dy++)
      for (let x = Math.ceil(cx - paso / 2); x < cx + paso / 2; x++)
        if (((x - cx) / (paso / 2)) ** 2 + (dy / 8) ** 2 < 1) l.punto(x, y1 + dy, i % 2 === 0 ? (dy > 4 ? C.verde1 : C.verde2) : dy > 4 ? C.agua6 : C.blanco)
  }
}

function gaviota(l, x, y) {
  l.sprite(x, y - 6, [
    '.....bbbb.............',
    '....bbbbbb............',
    '....bnbbbb............',
    '.cccbbbbbb............',
    '..ccbbbbbbb...........',
    '....bbbbbbbbbb........',
    '....bbbbgggggggb......',
    '....bbbgggggggggg.....',
    '....bbbbggggggggggnn..',
    '.....bbbbgggggggggnnnn',
    '......bbbbbbbggnnn....',
    '.......bbbbbbb........',
    '.........c..c.........',
    '.........c..c.........',
    '........cc.cc.........'
  ], { b: C.blanco, g: C.agua6, n: C.agua4, c: C.coral2 })
}

// --- Biblioteca: una estantería hundida, a media agua --------------------------------------------

export function bibliotecaFondo() {
  const alto = 540
  const l = new Lienzo(ANCHO, alto, C.agua3)
  const r = azar(23)
  l.trama(0, 200, ANCHO, alto - 200, C.panel, (_x, y) => (y - 200) / 150)
  l.trama(0, 370, ANCHO, alto - 370, C.agua1, (_x, y) => (y - 370) / 130)
  // Rayos de luz que entran en diagonal
  for (const [x0, ancho] of [[30, 26], [92, 12], [190, 34], [262, 14], [345, 22], [420, 30]])
    for (let y = 1; y < alto; y++)
      for (let i = 0; i < ancho + y / 14; i++) {
        const x = Math.round(x0 + i - y * 0.42 + ANCHO) % ANCHO
        l.trama(x, y, 1, 1, C.agua3, () => 0.7 - Math.max(0, y - 160) / 560)
        l.trama(x, y, 1, 1, C.agua4, () => 0.6 - y / 560)
      }
  banco(l, 96, 262, r)
  banco(l, 208, 366, r)
  // Lomas y arena
  lomas(l, 58, [[12, 2, 1], [5, 5, 0]], C.agua1)
  lomas(l, 38, [[8, 3, 2.5], [4, 7, 1]], C.fondo)
  for (let x = 12; x < ANCHO; x += 14 + r() * 40) alga(l, Math.round(x), alto - 14, Math.round(18 + r() * 42), r() < 0.5 ? 1 : 0, r)
  lomas(l, 18, [[3, 2, 0.4], [1.5, 9, 0]], C.agua3)
  l.trama(0, alto - 16, ANCHO, 16, C.panel, (_x, y) => (y - (alto - 14)) / 14)
  return l
}

function lomas(l, base, ondas, color) {
  for (let x = 0; x < ANCHO; x++) {
    const h = Math.round(base + ondas.reduce((suma, [amplitud, veces, fase]) => suma + amplitud * vuelta(x, veces, fase), 0))
    l.rect(x, l.alto - h, 1, h, color)
  }
}

function banco(l, x, y, r) {
  for (let i = 0; i < 9; i++) pez(l, Math.round(x + r() * 80), Math.round(y + r() * 26), C.agua5, C.agua4)
}

function pez(l, x, y, claro, oscuro) {
  l.sprite(x, y, ['...aa...a', '.aaaaa.aa', 'aaaaaaaa.', '.bbbbb.bb', '...bb...b'], { a: claro, b: oscuro })
}

export function biblioteca() {
  const l = new Lienzo(250, 260)
  const [x0, y0, ancho, alto] = [66, 92, 124, 152]

  // Mueble
  l.rect(x0, y0, ancho, alto, C.madera1)
  l.rect(x0 + 8, y0 + 8, ancho - 16, alto - 12, C.noche)
  l.trama(x0 + 8, y0 + 8, ancho - 16, alto - 12, C.madera0, (x, y) => 0.85 - (y - y0) / 260 - (x - x0) / 300)
  for (const x of [x0, x0 + ancho - 8]) {
    l.rect(x, y0, 8, alto, C.madera2)
    l.rect(x, y0, 2, alto, C.madera3)
    l.rect(x + 6, y0, 2, alto, C.madera1)
  }
  for (const y of [y0 + 44, y0 + 84, y0 + 124]) {
    l.rect(x0 + 8, y, ancho - 16, 5, C.madera2)
    l.rect(x0 + 8, y, ancho - 16, 1, C.madera3)
    l.rect(x0 + 8, y + 5, ancho - 16, 2, C.noche)
  }
  // Cornisa y zócalo
  l.rect(x0 - 5, y0 - 4, ancho + 10, 8, C.madera2)
  l.rect(x0 - 5, y0 - 4, ancho + 10, 2, C.madera3)
  l.rect(x0 - 5, y0 + 4, ancho + 10, 2, C.madera0)
  l.rect(x0 - 3, y0 + alto - 8, ancho + 6, 8, C.madera2)
  l.rect(x0 - 3, y0 + alto - 8, ancho + 6, 1, C.madera3)

  // Pocas cosas: tres libros caídos, un tarro con luz y una caracola
  libro(l, x0 + 14, y0 + 19, 8, 25, C.verde1, C.verde2)
  libro(l, x0 + 23, y0 + 23, 6, 21, C.agua4, C.agua5)
  for (let i = 0; i < 22; i++) l.rect(x0 + 31 + Math.round(i * 0.42), y0 + 43 - i, 7, 1, C.coral1)
  for (let i = 0; i < 22; i++) l.punto(x0 + 31 + Math.round(i * 0.42), y0 + 43 - i, C.coral2)
  // Tarro
  l.trama(x0 + 72, y0 + 50, 44, 34, C.verde0, (x, y) => 0.8 - Math.hypot(x - x0 - 94, y - y0 - 72) / 24)
  l.sprite(x0 + 86, y0 + 68, [
    '...mmmmmmm...', '...nnnnnnn...', '..g.......g..', '.g.........g.', '.g...3.....g.', '.b..323....g.', '.b...3..3..g.', '.b.....323.g.',
    '.b..3...3..g.', '.b.323.....g.', '.b..3...3..g.', '.g.....323.g.', '.g......3..g.', '.g.........g.', '..ggggggggg..', '..ggggggggg..',
  ], { m: C.madera3, n: C.madera2, g: C.agua5, b: C.blanco, 3: C.verde2, 2: C.verde3 })
  // Libro tumbado y caracola
  l.rect(x0 + 18, y0 + 118, 34, 6, C.agua4)
  l.rect(x0 + 20, y0 + 119, 32, 4, C.blanco)
  l.rect(x0 + 18, y0 + 118, 34, 1, C.agua5)
  l.sprite(x0 + 26, y0 + 110, CARACOLA, { b: C.coral3, c: C.coral1, d: C.coral2 })

  pulpo(l, 128, y0 - 4)

  // Un par de peces que han salido de entre las baldas
  pez(l, 24, 150, C.verde2, C.verde1)
  pez(l, 38, 163, C.verde2, C.verde1)
  pez(l, 206, 196, C.agua6, C.agua5)
  for (const [x, y] of [[176, 70], [181, 58], [177, 44], [184, 34]]) l.sprite(x, y, ['.bb.', 'b..g', 'g..g', '.gg.'], { b: C.blanco, g: C.agua6 })
  // Arena que cubre la base
  for (let x = 40; x < 216; x++) {
    const h = Math.round(20 + 3 * Math.sin((x - 40) / 28))
    const tapa = Math.min(1, Math.min(x - 40, 216 - x) / 20)
    l.rect(x, 260 - h * tapa, 1, h * tapa, C.agua3)
  }
  l.trama(40, 236, 176, 24, C.panel, (x, y) => (l.color(x, y) === C.agua3 ? (y - 246) / 14 : 0))
  return l
}

function libro(l, x, y, ancho, alto, tono, luz) {
  l.rect(x, y, ancho, alto, tono)
  l.rect(x, y, 1, alto, luz)
  l.rect(x + 2, y + 4, ancho - 3, 1, luz)
  l.rect(x + 2, y + alto - 5, ancho - 3, 1, luz)
}

function pulpo(l, cx, base) {
  const tentaculo = (puntos, grueso) => {
    l.trazo(puntos, (t) => grueso * (1 - t * 0.72), C.coral1)
    l.trazo(puntos.map(([x, y]) => [x - 0.5, y - 1]), (t) => grueso * (1 - t * 0.72) - 1.3, C.coral2)
  }
  // Brazos de detrás, cabeza y brazos que cuelgan por delante de la estantería
  tentaculo([[cx - 14, base - 8], [cx - 34, base - 4], [cx - 48, base - 10], [cx - 47, base - 19], [cx - 40, base - 17]], 4.6)
  tentaculo([[cx + 14, base - 8], [cx + 32, base - 3], [cx + 48, base - 3], [cx + 58, base + 6], [cx + 57, base + 20], [cx + 50, base + 22]], 4.6)
  l.elipse(cx, base - 26, 19, 18, C.coral1)
  l.elipse(cx - 1, base - 27, 17.5, 16.5, C.coral2)
  l.elipse(cx, base - 9, 15, 8, C.coral2)
  l.trama(cx - 20, base - 46, 42, 46, C.coral1, (x, y) => (l.color(x, y) === C.coral2 ? (x - cx - 4) / 18 : 0))
  l.elipse(cx - 8, base - 37, 4, 2.5, C.coral3)
  for (const [x, y, s] of [[cx + 7, base - 36, 1.6], [cx + 12, base - 29, 1], [cx + 2, base - 40, 1]]) l.elipse(x, y, s, s, C.coral1)
  // Ojos: miran hacia el texto
  for (const x of [cx - 9, cx + 5]) {
    l.elipse(x, base - 18, 4, 4.4, C.blanco)
    l.rect(x - 3, base - 20, 3, 5, C.noche)
    l.punto(x - 3, base - 20, C.blanco)
  }
  l.rect(cx - 4, base - 10, 4, 1, C.coral0)
  tentaculo([[cx - 9, base - 6], [cx - 18, base + 3], [cx - 20, base + 16], [cx - 27, base + 21], [cx - 32, base + 15]], 4.8)
  tentaculo([[cx + 7, base - 6], [cx + 12, base + 6], [cx + 9, base + 20], [cx + 15, base + 29], [cx + 22, base + 25]], 4.8)
  tentaculo([[cx - 1, base - 5], [cx - 3, base + 7], [cx + 1, base + 15], [cx - 3, base + 20]], 4.4)
}

// --- Descargas: una grúa sin carga, en el fondo --------------------------------------------------

export function descargasFondo() {
  const alto = 540
  const l = new Lienzo(ANCHO, alto, C.agua1)
  const r = azar(41)
  l.trama(0, 180, ANCHO, alto - 180, C.fondo, (_x, y) => (y - 180) / 190)
  // Plancton
  for (let i = 0; i < 120; i++) {
    const [x, y, tono] = [r() * ANCHO, 120 + r() * 380, r() < 0.25 ? C.verde1 : C.agua3]
    if (!bajoElTexto(x, alto - y)) l.punto(x, y, tono)
  }
  lomas(l, 92, [[16, 2, 4], [7, 5, 1], [2, 17, 0]], C.agua1)
  lomas(l, 60, [[12, 3, 1.2], [5, 7, 2], [2, 23, 0]], C.panel)
  for (let x = 6; x < ANCHO; x += 30 + r() * 60) roca(l, Math.round(x), alto - 24, 7 + r() * 12, r)
  for (let x = 20; x < ANCHO; x += 34 + r() * 60) alga(l, Math.round(x), alto - 16, Math.round(14 + r() * 26), r() < 0.4 ? 1 : 0, r)
  lomas(l, 24, [[3, 2, 2], [1.5, 11, 0]], C.agua3)
  l.trama(0, alto - 22, ANCHO, 22, C.panel, (_x, y) => (y - (alto - 20)) / 18)
  for (let i = 0; i < 60; i++) l.rect(r() * ANCHO, alto - 18 + r() * 17, 2 + r() * 4, 1, C.agua4)
  return l
}

function roca(l, x, base, radio, r) {
  l.elipse(x, base, radio * 1.3, radio, C.agua3)
  l.elipse(x - radio * 0.3, base - radio * 0.2, radio * 0.8, radio * 0.65, C.agua4)
  if (r() < 0.6) l.elipse(x + radio * 1.3, base + 2, radio * 0.6, radio * 0.5, C.agua3)
}

export function descargas() {
  const l = new Lienzo(250, 540)
  const cx = 128
  const gancho = 372
  const suelo = 516

  // Haz del foco: ilumina el sitio donde debería caer la carga
  l.trama(0, gancho, 250, suelo - gancho, C.verde0, (x, y) => (Math.abs(x - cx) < 8 + (y - gancho) * 0.42 ? 0.72 - (y - gancho) / 330 : 0))

  // Cable y polea
  for (let y = 0; y < gancho - 30; y++) {
    l.rect(cx - 1, y, 2, 1, C.agua5)
    if (y % 4 < 2) l.punto(cx - 1, y, C.agua6)
  }
  l.rect(cx - 13, gancho - 32, 26, 24, C.coral1)
  l.rect(cx - 13, gancho - 32, 26, 2, C.coral3)
  l.rect(cx - 13, gancho - 30, 22, 20, C.coral2)
  for (let i = 0; i < 4; i++) l.linea(cx - 13 + i * 8, gancho - 10, cx - 9 + i * 8, gancho - 14, C.noche, 2)
  l.rect(cx - 13, gancho - 8, 26, 2, C.coral0)
  l.elipse(cx - 1, gancho - 22, 6, 6, C.agua4)
  l.elipse(cx - 1, gancho - 22, 4, 4, C.agua6)
  l.elipse(cx - 1, gancho - 22, 1, 1, C.noche)
  // Focos
  for (const x of [cx - 21, cx + 13]) {
    l.rect(x, gancho - 18, 8, 7, C.agua4)
    l.rect(x, gancho - 11, 8, 2, C.verde3)
  }
  // Gancho
  l.rect(cx - 2, gancho - 6, 4, 9, C.agua6)
  l.trazo([[cx, gancho + 4], [cx + 8, gancho + 9], [cx + 8, gancho + 19], [cx - 1, gancho + 23], [cx - 9, gancho + 17], [cx - 9, gancho + 13]], (t) => 2.6 - t * 1.4, C.agua5)
  l.trazo([[cx - 1, gancho + 4], [cx + 7, gancho + 9], [cx + 7, gancho + 18], [cx - 1, gancho + 22], [cx - 9, gancho + 16]], (t) => 1.6 - t, C.blanco)

  // Tarima vacía con balizas
  l.rect(cx - 64, suelo - 14, 128, 6, C.madera2)
  l.rect(cx - 64, suelo - 14, 128, 2, C.madera3)
  for (let x = cx - 64; x < cx + 64; x += 16) l.rect(x + 15, suelo - 14, 1, 6, C.madera0)
  l.rect(cx - 64, suelo - 8, 128, 2, C.madera0)
  for (const x of [cx - 60, cx - 8, cx + 44]) {
    l.rect(x, suelo - 6, 16, 9, C.madera1)
    l.rect(x, suelo - 6, 2, 9, C.madera2)
  }
  for (const x of [cx - 78, cx + 72]) {
    l.rect(x, suelo - 24, 4, 26, C.agua5)
    l.rect(x, suelo - 24, 1, 26, C.agua6)
    l.trama(x - 10, suelo - 42, 24, 24, C.coral0, (i, j) => 0.7 - Math.hypot(i - x - 1.5, j - suelo + 29) / 13)
    l.rect(x - 1, suelo - 32, 6, 8, C.coral2)
    l.rect(x, suelo - 31, 2, 4, C.blanco)
    l.rect(x - 2, suelo - 24, 8, 2, C.agua4)
  }
  cangrejo(l, cx - 34, suelo - 34)

  // Arena delante
  for (let x = 30; x < 226; x++) {
    const tapa = Math.min(1, Math.min(x - 30, 226 - x) / 18)
    const h = Math.round((25 + 2 * Math.sin(x / 19)) * tapa)
    l.rect(x, 540 - h, 1, h, C.agua3)
  }
  l.trama(30, 512, 196, 28, C.panel, (x, y) => (l.color(x, y) === C.agua3 ? (y - 522) / 16 : 0))
  l.sprite(26, 522, ['...c...', '..ccc..', 'cccCccc', '.cCccd.', '.ccdcc.', '.c...d.'], { c: C.coral2, C: C.coral3, d: C.coral1 })
  return l
}

/** Mira hacia arriba, esperando la carga. */
function cangrejo(l, x, y) {
  l.sprite(x, y, [
    '.cc..c..............c..cc.',
    'cCc.cc..............cc.cCc',
    'cc..cc...ww....ww...cc..cc',
    'ccc.cc...wn....wn...cc.ccc',
    '.ccccc...ww....ww...ccccc.',
    '..cccd...cc....cc...dccc..',
    '...cd....cc....cc....dc...',
    '...cc...cccccccccc...cc...',
    '....cccCCCCccccccccccc....',
    '.....cCCCccccccccccdc.....',
    '....ccCcccccccccccccdd....',
    '....cccccccccccccccddd....',
    '....cccccnccccccncccdd....',
    '.....cccccnnnnnncccdd.....',
    '....dcccccccccccccddd.....',
    '...d.ddccccccccccddd.d....',
    '..d.d..dddddddddddd.d.d...',
    '..d..d..............d..d..',
    '..d..d..............d..d..',
    '.....d..............d.....'
  ], { c: C.coral2, C: C.coral3, d: C.coral1, w: C.blanco, n: C.noche })
}
