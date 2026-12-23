// Escenas de las pantallas vacías, por capas apoyadas abajo. Los fondos miden 480 de ancho y se repiten
// en horizontal; encima va el motivo. La fila de arriba de cada fondo es de un solo color, el que sigue
// por encima cuando la ventana es más alta que el dibujo. Lo que se mueve sale aparte, en hojas de
// fotogramas, y `plano` dice dónde va cada cosa: src/renderer/animacion/ lo usa para animarlo.
import { azar, Lienzo } from './lienzo.mjs'
import { ALTO_ALGAS, hojaDeAlgas } from './menu.mjs'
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

const MAR = 184

const planoTienda = () => {
  const r = azar(11)
  const alto = 270
  const puntos = []
  for (let i = 0; i < 110; i++) {
    const [x, y, tono] = [r() * ANCHO, 4 + r() * 130, r() < 0.3 ? C.agua6 : C.agua4]
    if (!bajoElTexto(x, alto - y)) puntos.push([x, y, tono])
  }
  // Líneas de olas más largas y separadas cuanto más cerca: [x, y, largo, brillo, x de la cresta, largo de la cresta]
  const olas = []
  for (let y = MAR + 3, paso = 3; y < alto; y += paso, paso = 3 + Math.floor((y - MAR) / 14)) {
    const largo = 4 + (y - MAR) / 5
    for (let x = r() * 30; x < ANCHO - largo - 4; x += largo + 12 + r() * (40 + (y - MAR) / 2)) {
      const brillo = r() < 0.18 ? 2 : r() < 0.5 ? 1 : 0
      olas.push([Math.round(x), y - MAR, Math.ceil(largo), brillo, Math.round(x + largo - 1), y > MAR + 20 ? Math.ceil(largo * 0.4) : 0])
    }
  }
  const estrellas = [[34, 22], [118, 12], [196, 28], [252, 52], [318, 20], [391, 74], [452, 40]]
  return { puntos, olas, estrellas }
}

export function tiendaFondo() {
  const alto = 270
  const l = new Lienzo(ANCHO, alto, C.fondo)
  l.trama(0, 60, ANCHO, MAR - 60, C.agua1, (_x, y) => (y - 60) / 80)
  l.trama(0, 128, ANCHO, MAR - 128, C.panel, (_x, y) => (y - 128) / 62)
  for (const [x, y, tono] of planoTienda().puntos) l.punto(x, y, tono)
  // Islas lejanas
  for (let x = 0; x < ANCHO; x++) {
    const h = Math.round(9 * vuelta(x, 2, 0.6) + 4 * vuelta(x, 5, 1) + 2 * vuelta(x, 13))
    if (h > 0) l.rect(x, MAR - h, 1, h, C.agua3)
  }
  l.rect(0, MAR, ANCHO, alto - MAR, C.panel)
  l.rect(0, MAR, ANCHO, 1, C.agua4)
  l.trama(0, MAR + 40, ANCHO, alto - MAR - 40, C.agua1, (_x, y) => (y - MAR - 40) / 60)
  return l
}

/** Estrella que titila: con destellos y sin ellos. */
export const estrella = () => {
  const llena = new Lienzo(3, 3)
  llena.sprite(0, 0, ['.a.', 'aba', '.a.'], { a: C.agua4, b: C.blanco })
  const media = new Lienzo(3, 3)
  media.sprite(0, 0, ['...', '.b.', '...'], { b: C.agua6 })
  return Lienzo.hoja([[llena, media]])
}

/** Reflejos de la luna y del puesto, en varias versiones entre las que el agua va saltando. */
const REFLEJOS = { y: 144, alto: 70, versiones: 4 }
const reflejar = (l, r) => {
  const mar = REFLEJOS.y
  for (let y = mar + 2; y < 206; y += 2) {
    const ancho = 3 + (y - mar) * 0.32
    for (let i = 0; i < 3; i++) l.rect(208 + (r() - 0.5) * ancho * 2 - 3, y, 2 + r() * ancho * 0.6, 1, r() < 0.5 ? C.agua6 : C.agua5)
  }
  for (let y = 176; y < 212; y += 2)
    for (let x = 34; x < 190; x += 6)
      if (r() < 0.75 - (y - 176) / 60) l.rect(x + r() * 4, y, 4 + r() * 5, 1, r() < 0.45 ? C.verde0 : C.noche)
  for (let y = 176; y < 208; y += 2) if (r() < 0.8) l.rect(48 + (r() - 0.5) * 8, y, 3 + r() * 7, 1, y < 190 ? C.coral2 : C.coral1)
}

export function tiendaReflejos() {
  return Lienzo.hoja(
    Array.from({ length: REFLEJOS.versiones }, (_, i) => {
      const l = new Lienzo(250, 230)
      reflejar(l, azar(5 + i))
      return [l.recorte(0, REFLEJOS.y, 250, REFLEJOS.alto)]
    })
  )
}

export function tienda() {
  const l = new Lienzo(250, 230)
  // Los reflejos van en su propia hoja. Aquí solo hacen avanzar el azar, para que la espuma no cambie.
  const r = azar(5)
  reflejar(new Lienzo(1, 1), r)

  // Luna
  l.elipse(208, 34, 16, 16, C.agua6)
  l.elipse(206, 33, 14, 14, C.blanco)
  for (const [x, y, a, b] of [[200, 28, 3, 2], [210, 38, 4, 3], [212, 25, 2, 1], [201, 41, 1, 1]]) l.elipse(x, y, a, b, C.agua6)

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

const ALTO_FONDO = 540

const planoBiblioteca = () => {
  const r = azar(23)
  const banco = (x, y) => Array.from({ length: 9 }, () => [Math.round(x + r() * 80), Math.round(y + r() * 26)])
  const bancos = [banco(96, 262), banco(208, 366)]
  const algas = []
  for (let x = 12; x < ANCHO; x += 14 + r() * 40) {
    const [alto, tono] = [Math.round(18 + r() * 42), r() < 0.5 ? 1 : 0]
    algas.push([Math.round(x), alto, tono, r() * 6])
  }
  // Rayos de luz que entran en diagonal: [x, ancho]
  const rayos = [[30, 26], [92, 12], [190, 34], [262, 14], [345, 22], [420, 30]]
  return { bancos, algas, rayos }
}

export function bibliotecaFondo() {
  const l = new Lienzo(ANCHO, ALTO_FONDO, C.agua3)
  l.trama(0, 200, ANCHO, ALTO_FONDO - 200, C.panel, (_x, y) => (y - 200) / 150)
  l.trama(0, 370, ANCHO, ALTO_FONDO - 370, C.agua1, (_x, y) => (y - 370) / 130)
  return l
}

export function bibliotecaLomas() {
  const l = new Lienzo(ANCHO, 80)
  lomas(l, 58, [[12, 2, 1], [5, 5, 0]], C.agua1)
  lomas(l, 38, [[8, 3, 2.5], [4, 7, 1]], C.fondo)
  return l
}

export const bibliotecaAlgas = () => hojaDeAlgas(ANCHO, planoBiblioteca().algas, 14)

export function bibliotecaSuelo() {
  const l = new Lienzo(ANCHO, 28)
  lomas(l, 18, [[3, 2, 0.4], [1.5, 9, 0]], C.agua3)
  l.trama(0, l.alto - 16, ANCHO, 16, C.panel, (_x, y) => (y - (l.alto - 14)) / 14)
  return l
}

function lomas(l, base, ondas, color) {
  for (let x = 0; x < ANCHO; x++) {
    const h = Math.round(base + ondas.reduce((suma, [amplitud, veces, fase]) => suma + amplitud * vuelta(x, veces, fase), 0))
    l.rect(x, l.alto - h, 1, h, color)
  }
}

/** Peces de tres colores (uno por fila) mirando a la izquierda: tres de nado y dos de giro, y luego a la derecha. */
export function peces() {
  const nado = [
    ['...aa...a', '.aaaaa.aa', 'aaaaaaaa.', '.bbbbb.bb', '...bb...b'],
    ['...aa....', '.aaaaa.aa', 'aaaaaaaa.', '.bbbbb.b.', '...bb....'],
    ['...aa....', '.aaaaa...', 'aaaaaaaaa', '.bbbbb...', '...bb....']
  ]
  const giro = [
    ['...aa....', '..aaaa.a.', '.aaaaaa..', '..bbbb.b.', '...bb....'],
    ['....a....', '...aaa...', '...aaa...', '...bbb...', '....b....']
  ]
  const espejo = (filas) => filas.map((fila) => [...fila].reverse().join(''))
  const filas = [[C.agua5, C.agua4], [C.verde2, C.verde1], [C.agua6, C.agua5]].map(([a, b]) =>
    [...nado, ...giro, ...[...nado, ...giro].map(espejo)].map((dibujo) => {
      const l = new Lienzo(9, 5)
      l.sprite(0, 0, dibujo, { a, b })
      return l
    })
  )
  return Lienzo.hoja(filas)
}

/** Burbuja que crece al subir y se deshace. */
/** Pega peces sueltos en otra escena. Cada uno: columna, fila, color (fila de `peces`) y postura (columna de `peces`). */
export function bancoDePeces(l, sitios) {
  const hoja = peces()
  for (const [x, y, tono, postura] of sitios) l.pegar(hoja.recorte(postura * 9, tono * 5, 9, 5), x, y)
}

export function burbujas() {
  const dibujos = [
    ['....', '.b..', '....', '....'],
    ['....', '.bb.', '.bg.', '....'],
    ['.bb.', 'b..g', 'g..g', '.gg.'],
    ['b..b', '....', '....', 'g..g']
  ]
  return Lienzo.hoja([
    dibujos.map((filas) => {
      const l = new Lienzo(4, 4)
      l.sprite(0, 0, filas, { b: C.blanco, g: C.agua6 })
      return l
    })
  ])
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

// El pulpo va por piezas para que cada una se mueva por su cuenta. Todas ocupan el mismo recuadro.
const PULPO = { x: 128, base: 88, recuadro: [72, 36, 124, 84], posturas: 8 }

// Cada brazo, en reposo y al final de su gesto. Los puntos se cuentan desde el centro del cuerpo.
const BRAZOS = [
  { grueso: 4.6, reposo: [[-14, -8], [-34, -4], [-48, -10], [-47, -19], [-40, -17]], gesto: [[-14, -8], [-33, -5], [-46, -14], [-51, -27], [-46, -36]] },
  { grueso: 4.6, reposo: [[14, -8], [32, -3], [48, -3], [58, 6], [57, 20], [50, 22]], gesto: [[14, -8], [32, -4], [48, -6], [60, 1], [63, 14], [62, 23]] },
  { grueso: 4.8, reposo: [[-9, -6], [-18, 3], [-20, 16], [-27, 21], [-32, 15]], gesto: [[-9, -6], [-16, 4], [-15, 17], [-19, 27], [-27, 29]] },
  { grueso: 4.8, reposo: [[7, -6], [12, 6], [9, 20], [15, 29], [22, 25]], gesto: [[7, -6], [14, 5], [15, 18], [23, 23], [28, 15]] },
  { grueso: 4.4, reposo: [[-1, -5], [-3, 7], [1, 15], [-3, 20]], gesto: [[-1, -5], [1, 7], [-3, 15], [4, 21]] }
]

const recuadroPulpo = (dibujar) => {
  const l = new Lienzo(250, 260)
  dibujar(l, PULPO.x, PULPO.base)
  return l.recorte(...PULPO.recuadro)
}

const sombraPulpo = (l, cx, base) =>
  l.trama(cx - 20, base - 46, 42, 46, C.coral1, (x, y) => (l.color(x, y) === C.coral2 ? (x - cx - 4) / 18 : 0))

/** Una fila por brazo y una columna por postura, del reposo al gesto. */
export const pulpoBrazos = () =>
  Lienzo.hoja(
    BRAZOS.map(({ grueso, reposo, gesto }, brazo) =>
      Array.from({ length: PULPO.posturas }, (_, i) =>
        recuadroPulpo((l, cx, base) => {
          const u = i / (PULPO.posturas - 1)
          const puntos = reposo.map(([x, y], j) => [cx + x + (gesto[j][0] - x) * u, base + y + (gesto[j][1] - y) * u])
          l.trazo(puntos, (t) => grueso * (1 - t * 0.72), C.coral1)
          l.trazo(puntos.map(([x, y]) => [x - 0.5, y - 1]), (t) => grueso * (1 - t * 0.72) - 1.3, C.coral2)
          if (brazo < 2) sombraPulpo(l, cx, base)
        })
      )
    )
  )

/** Cabeza sin ojos, en reposo y cogiendo aire. */
export const pulpoCabeza = () =>
  Lienzo.hoja([
    [0, 1].map((aire) =>
      recuadroPulpo((l, cx, base) => {
        l.elipse(cx, base - 26 - aire, 19, 18, C.coral1)
        l.elipse(cx - 1, base - 27 - aire, 17.5, 16.5, C.coral2)
        l.elipse(cx, base - 9, 15, 8, C.coral2)
        sombraPulpo(l, cx, base)
        l.elipse(cx - 8, base - 37 - aire, 4, 2.5, C.coral3)
        for (const [x, y, s] of [[7, 36, 1.6], [12, 29, 1], [2, 40, 1]]) l.elipse(cx + x, base - y - aire, s, s, C.coral1)
        l.rect(cx - 4, base - 10, 4, 1, C.coral0)
      })
    )
  ])

/** Ojos: seis miradas, medio cerrados y cerrados. La primera mirada es hacia el texto. */
const MIRADAS = [[-3, -2], [-1, -2], [1, -2], [-1, -4], [-3, 0], [1, 0]]
export const pulpoOjos = () => {
  const ojos = (dibujar) =>
    recuadroPulpo((l, cx, base) => {
      for (const x of [cx - 9, cx + 5]) dibujar(l, x, base - 18)
    })
  const abiertos = MIRADAS.map(([dx, dy]) =>
    ojos((l, x, y) => {
      l.elipse(x, y, 4, 4.4, C.blanco)
      l.rect(x + dx, y + dy, 3, 5, C.noche)
      l.punto(x + dx, y + dy, C.blanco)
      // La pupila no se sale del ojo
      const ojo = new Lienzo(250, 260)
      ojo.elipse(x, y, 4, 4.4, C.blanco)
      for (let j = y - 7; j < y + 8; j++) for (let i = x - 7; i < x + 8; i++) if (ojo.color(i, j) === undefined) l.punto(i, j, undefined)
    })
  )
  const medio = ojos((l, x, y) => {
    l.elipse(x, y, 4, 4.4, C.blanco)
    l.rect(x - 2, y, 3, 4, C.noche)
    for (let j = y - 5; j < y; j++) for (let i = x - 5; i < x + 6; i++) if (l.color(i, j) !== undefined) l.punto(i, j, C.coral2)
    l.rect(x - 4, y, 9, 1, C.coral1)
  })
  const cerrado = ojos((l, x, y) => {
    l.elipse(x, y, 4, 4.4, C.coral2)
    l.rect(x - 4, y + 1, 9, 1, C.coral1)
    l.rect(x - 3, y + 2, 7, 1, C.coral0)
  })
  return Lienzo.hoja([[...abiertos, medio, cerrado]])
}

// --- Descargas: una grúa sin carga, en el fondo --------------------------------------------------

const planoDescargas = () => {
  const r = azar(41)
  const alto = ALTO_FONDO
  const plancton = []
  for (let i = 0; i < 120; i++) {
    const [x, y, brillo] = [r() * ANCHO, 120 + r() * 380, r() < 0.25 ? 1 : 0]
    if (!bajoElTexto(x, alto - y)) plancton.push([Math.round(x), Math.round(y), brillo])
  }
  const rocas = []
  for (let x = 6; x < ANCHO; x += 30 + r() * 60) rocas.push([Math.round(x), 7 + r() * 12, r() < 0.6])
  const algas = []
  for (let x = 20; x < ANCHO; x += 34 + r() * 60) {
    const [largo, tono] = [Math.round(14 + r() * 26), r() < 0.4 ? 1 : 0]
    algas.push([Math.round(x), largo, tono, r() * 6])
  }
  const vetas = Array.from({ length: 60 }, () => [r() * ANCHO, r() * 17, 2 + r() * 4])
  return { plancton, rocas, algas, vetas }
}

export function descargasFondo() {
  const l = new Lienzo(ANCHO, ALTO_FONDO, C.agua1)
  l.trama(0, 180, ANCHO, ALTO_FONDO - 180, C.fondo, (_x, y) => (y - 180) / 190)
  return l
}

export function descargasLomas() {
  const l = new Lienzo(ANCHO, 124)
  lomas(l, 92, [[16, 2, 4], [7, 5, 1], [2, 17, 0]], C.agua1)
  lomas(l, 60, [[12, 3, 1.2], [5, 7, 2], [2, 23, 0]], C.panel)
  for (const [x, radio, doble] of planoDescargas().rocas) roca(l, x, l.alto - 24, radio, doble)
  return l
}

export const descargasAlgas = () => hojaDeAlgas(ANCHO, planoDescargas().algas, 16)

export function descargasSuelo() {
  const l = new Lienzo(ANCHO, 32)
  lomas(l, 24, [[3, 2, 2], [1.5, 11, 0]], C.agua3)
  l.trama(0, l.alto - 22, ANCHO, 22, C.panel, (_x, y) => (y - (l.alto - 20)) / 18)
  for (const [x, y, largo] of planoDescargas().vetas) l.rect(x, l.alto - 18 + y, largo, 1, C.agua4)
  return l
}

function roca(l, x, base, radio, doble) {
  l.elipse(x, base, radio * 1.3, radio, C.agua3)
  l.elipse(x - radio * 0.3, base - radio * 0.2, radio * 0.8, radio * 0.65, C.agua4)
  if (doble) l.elipse(x + radio * 1.3, base + 2, radio * 0.6, radio * 0.5, C.agua3)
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

// --- Dónde va cada cosa que se mueve -------------------------------------------------------------

export const plano = () => {
  const [tienda, biblioteca, descargas] = [planoTienda(), planoBiblioteca(), planoDescargas()]
  return {
    altoAlgas: ALTO_ALGAS,
    pulpo: PULPO.recuadro.slice(0, 2),
    tienda: { olas: tienda.olas, estrellas: tienda.estrellas },
    biblioteca: { bancos: biblioteca.bancos, rayos: biblioteca.rayos },
    descargas: { plancton: descargas.plancton }
  }
}
