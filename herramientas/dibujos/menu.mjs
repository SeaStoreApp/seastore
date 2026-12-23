// Menú lateral: iconos de 16×16, logo provisional, superficie del mar, fondo marino y campana de buceo.
import { azar, Lienzo } from './lienzo.mjs'
import { C } from './paleta.mjs'

const icono = (filas) => {
  const l = new Lienzo(16, 16)
  l.sprite(0, 0, filas, { '#': C.blanco })
  return l
}

export const menuTienda = () =>
  icono([
    '................',
    '..############..',
    '..#..#..#..#.#..',
    '.#..#...#...#.#.',
    '.#..#...#...#.#.',
    '#...#...#...#..#',
    '#...#...#...#..#',
    '.###.###.###.##.',
    '..#..........#..',
    '..#.####.###.#..',
    '..#.#..#.#.#.#..',
    '..#.#..#.#.#.#..',
    '..#.####.#.#.#..',
    '..#......#.#.#..',
    '..############..',
    '................'
  ])

export const menuBiblioteca = () =>
  icono([
    '................',
    '.##############.',
    '.#............#.',
    '.#.##.#.##....#.',
    '.#.##.#.##..#.#.',
    '.#.##.#.##.#..#.',
    '.#.##.#.###...#.',
    '.##############.',
    '.#............#.',
    '.#....##.#.##.#.',
    '.#.#..##.#.##.#.',
    '.#..#.##.#.##.#.',
    '.#...###.#.##.#.',
    '.##############.',
    '.#............#.',
    '................'
  ])

export const menuDescargas = () =>
  icono([
    '................',
    '......####......',
    '......#..#......',
    '......#..#......',
    '......#..#......',
    '......#..#......',
    '...####..####...',
    '....#......#....',
    '.....#....#.....',
    '.##...#..#...##.',
    '.#.....##.....#.',
    '.#............#.',
    '.#............#.',
    '.##############.',
    '................',
    '................'
  ])

/** Provisional hasta la fase 2: la ola en forma de S, ya simplificada para 32×32. */
export function logo32() {
  const l = new Lienzo(32, 32)
  // La cresta empieza fina, engorda en el lomo y se abre en la base, como una ola que rompe.
  const ese = [[25, 13], [27, 8], [21, 3.5], [12, 4], [6, 9], [9, 15], [18, 18], [23, 22], [18, 27], [4, 28]]
  const grosor = (t) => (t < 0.45 ? 1 + t * 7 : 4.1 - (t - 0.45) * 2)
  l.trazo(ese, grosor, C.verde1)
  l.trazo(ese.map(([x, y]) => [x - 0.6, y - 0.9]), (t) => grosor(t) * 0.68, C.verde2)
  // Espuma de la cresta y del rompiente
  l.trazo([[26, 7], [21, 2], [12, 2], [5, 6], [3, 10]], (t) => 0.4 + t * 0.5, C.blanco)
  l.trazo([[13, 15], [20, 17], [25, 20]], () => 0.4, C.verde3)
  l.sprite(20, 13, ['.....b..b', '...b.bb..', '....bb..b', '......b..'], { b: C.blanco })
  // Mar en la base
  l.rect(1, 29, 26, 2, C.verde1)
  l.sprite(0, 28, ['.......................bb.', '..bb..................bbbb', '.bbbb..bb..............bb.'], { b: C.blanco })
  return l
}

/** Boya en siete inclinaciones, de tumbada a la izquierda a tumbada a la derecha. La recta es la del centro. */
const CASCO = [
  '....cccc....',
  '...cCCCcc...',
  '..cCCCCccd..',
  '..cCCCCccd..',
  '.cCCCCCcccd.',
  '.cCCCCCCccd.',
  '.cCCCCCccdd.',
  '..dccccddd..',
  '...dddddd...'
]
// Cuánto se va hacia un lado cada fila de arriba (mástil, mástil, cuello) y cuánto cae la banda blanca.
const TUMBADA = [
  { filas: [0, 0, 0], caida: 0 },
  { filas: [1, 0, 0], caida: 0.17 },
  { filas: [2, 1, 0], caida: 0.34 },
  { filas: [3, 2, 1], caida: 0.52 }
]
export function boya() {
  const fotogramas = [-3, -2, -1, 0, 1, 2, 3].map((lado) => {
    const l = new Lienzo(20, 19)
    const { filas, caida } = TUMBADA[Math.abs(lado)]
    const signo = Math.sign(lado)
    // La luz viene siempre de la izquierda: lo que se inclina es el mástil, el cuello y la banda.
    l.sprite(4, 6, CASCO, { c: C.coral2, C: C.coral3, d: C.coral1 })
    if (filas[2]) {
      l.rect(8, 6, 4, 1, undefined)
      l.rect(8 + signo, 6, 4, 1, C.coral2)
    }
    for (let x = 5; x < 15; x++) {
      const y = Math.round(9 + (x - 9.5) * caida * signo)
      for (const j of [y, y + 1]) if (l.color(x, j) !== undefined) l.punto(x, j, C.blanco)
    }
    for (const j of [0, 1]) l.rect(9 + filas[j] * signo, 4 + j, 2, 1, C.blanco)
    return l
  })
  return Lienzo.hoja([fotogramas])
}

const ALTO_FONDO = 190
const loma = (l, base, amplitud, fase, color) => {
  for (let x = 0; x < 120; x++) {
    const y = Math.round(l.alto - base - amplitud * Math.sin((x / 120) * Math.PI * 2 + fase) - 2 * Math.sin(x / 7 + fase))
    l.rect(x, y, 1, l.alto - y, color)
  }
}

/** Parte baja de la columna de agua: se oscurece con la profundidad y acaba en el fondo marino. */
export function menuFondo() {
  const l = new Lienzo(120, ALTO_FONDO, C.panel)
  l.trama(0, 0, 120, ALTO_FONDO, C.agua1, (_x, y) => y / 90)
  l.trama(0, 70, 120, ALTO_FONDO - 70, C.fondo, (_x, y) => (y - 70) / 90)
  loma(l, 36, 9, 2.4, C.agua1)
  loma(l, 24, 7, 0.6, C.panel)
  return l
}

/** Las algas del menú, en cada postura del vaivén. */
export function menuAlgas() {
  const r = azar(7)
  const plano = [[14, 46, 0], [21, 34, 1], [28, 24, 0], [101, 40, 1], [108, 58, 0], [114, 30, 1]].map(([x, h, tono]) => [x, h, tono, r() * 6])
  return hojaDeAlgas(120, plano, 10)
}

/** Lo que va delante de las algas: ancla medio enterrada, arena y estrella de mar. */
export function menuSuelo() {
  const l = new Lienzo(120, 40)
  ancla(l, 58, 3)
  loma(l, 13, 3, 4, C.agua3)
  const arena = new Lienzo(120, ALTO_FONDO)
  arena.trama(0, ALTO_FONDO - 18, 120, 18, C.panel, (_x, y) => (y - (ALTO_FONDO - 14)) / 12)
  l.pegar(arena.recorte(0, ALTO_FONDO - 40, 120, 40), 0, 0)
  l.sprite(82, 23, ['...c...', '..ccc..', 'cccCccc', '.cCccd.', '.ccdcc.', '.c...d.'], { c: C.coral2, C: C.coral3, d: C.coral1 })
  return l
}

export const ALTO_ALGAS = 76
export const POSTURAS_ALGA = 12

/** Franja con todas las algas de una escena, apoyada abajo. Cada fila de la hoja es una postura. */
export function hojaDeAlgas(ancho, plano, suelo) {
  return Lienzo.hoja(
    Array.from({ length: POSTURAS_ALGA }, (_, postura) => {
      const l = new Lienzo(ancho, ALTO_ALGAS)
      for (const [x, alto, tono, fase] of plano) alga(l, x, ALTO_ALGAS - suelo, alto, tono, fase, (postura / POSTURAS_ALGA) * Math.PI * 2)
      return [l]
    })
  )
}

/** Cinta de alga que ondula: ancha abajo, fina en la punta y con el canto iluminado. */
function alga(l, x, base, alto, tono, fase, vaiven) {
  const [oscuro, claro] = tono ? [C.verde0, C.verde1] : [C.agua3, C.verde0]
  for (let i = 0; i < alto; i++) {
    const curva = Math.sin(i / 6 + fase - vaiven)
    const ancho = Math.max(1, Math.round((1 - i / alto) * 2 + 1.6 + Math.sin(i / 3 + fase) * 0.7))
    const x0 = x + Math.round(curva * Math.min(3, i / 6))
    l.rect(x0, base - i, ancho, 1, oscuro)
    l.punto(curva > 0 ? x0 : x0 + ancho - 1, base - i, claro)
  }
}

function ancla(l, x, y) {
  l.sprite(x - 12, y, [
    '..........nnnn...........',
    '.........nn..on..........',
    '.........n....o..........',
    '.........nn..oo..........',
    '..........nnoo...........',
    '.....nnnnnnnnoooooo......',
    '.....oooooonooooooo......',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '...........nmo...........',
    '.n.........nmo.........o.',
    'nnn........nmo........ooo',
    'nmnn.......nmo.......oooo',
    '.nmn.......nmo.......moo.',
    '.nnmn......nmo......moo..',
    '..nnmmn....nmo....nmoo...',
    '...nnmmmmnnnmonnmmmoo....',
    '.....nnmmmmmmmmmmoo......',
    '.......nnnmmmmooo........',
    '..........nooo...........'
  ], { n: C.agua6, m: C.agua5, o: C.agua4 })
}

/** Campana de buceo. La ventanilla es un hueco: detrás se ve el icono de la sección elegida. */
export function campana() {
  const l = new Lienzo(36, 40)
  // Argolla
  l.sprite(14, 0, ['..bbbb..', '.b....b.', '.b....b.', 'vvvvvvvv'], { b: C.blanco, v: C.verde1 })
  // Cuerpo: cúpula y faldón
  l.elipse(17.5, 18, 15, 15, C.verde1)
  l.rect(3, 18, 30, 14, C.verde1)
  l.rect(1, 31, 34, 5, C.verde1)
  // Luz a la izquierda y sombra a la derecha
  for (let y = 4; y < 32; y++)
    for (let x = 0; x < 36; x++)
      if (l.color(x, y) !== undefined) {
        if (x - 17.5 < -4 - (y - 18) * 0.25) l.punto(x, y, C.verde2)
        if (x > 28 && y > 10) l.punto(x, y, C.verde0)
      }
  l.rect(1, 31, 34, 1, C.verde3)
  l.rect(1, 32, 34, 3, C.verde2)
  l.rect(26, 32, 9, 3, C.verde1)
  l.rect(1, 35, 34, 1, C.verde0)
  for (const x of [5, 13, 21, 29]) l.rect(x, 33, 2, 1, C.blanco)
  // Aro de la ventanilla y hueco
  l.elipse(17.5, 18.5, 12, 12, C.verde0)
  l.elipse(17.5, 18.5, 11, 11, C.blanco)
  l.elipse(17.5, 18.5, 10, 10, undefined)
  l.trama(24, 10, 8, 20, C.agua6, (x, y) => (l.color(x, y) === C.blanco ? 1 : 0))
  // Brillos de la cúpula y patas
  l.sprite(8, 5, ['...33', '.33..', '3....'], { 3: C.verde3 })
  l.rect(5, 36, 3, 3, C.verde1)
  l.rect(28, 36, 3, 3, C.verde0)
  return l
}

/** Haz de luz que sale de la campana hacia el nombre de la sección. */
export function campanaLuz() {
  const l = new Lienzo(78, 28)
  l.trama(0, 0, 78, 28, C.verde0, (x, y) => (Math.abs(y - 13.5) > 5 + x * 0.12 ? 0 : 1.05 - x / 78))
  return l
}

/** Parada del cable para las secciones que no están elegidas. */
export function estacion() {
  const l = new Lienzo(24, 24)
  l.elipse(11.5, 11.5, 11, 11, C.agua5)
  l.elipse(11.5, 11.5, 10, 10, C.fondo)
  l.trama(0, 0, 24, 24, C.agua4, (x, y) => (l.color(x, y) === C.agua5 && x + y > 26 ? 1 : 0))
  return l
}

/** Marco de los paneles, para `border-image`: se corta a 6 píxeles de cada lado. */
export function marco() {
  const l = new Lienzo(18, 18, C.agua4)
  l.rect(1, 1, 16, 16, C.agua5)
  l.rect(2, 2, 15, 15, C.agua4)
  l.rect(2, 2, 14, 14, C.agua3)
  l.rect(4, 4, 10, 10, C.noche)
  l.rect(5, 5, 8, 8, undefined)
  for (const [x, y] of [[0, 0], [17, 0], [0, 17], [17, 17]]) {
    const [dx, dy] = [x ? -1 : 1, y ? -1 : 1]
    for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) l.punto(x + i * dx, y + j * dy, undefined)
    l.punto(x + dx, y + dy, C.agua4)
    l.punto(x + 5 * dx, y + 5 * dy, C.noche)
    // Remache
    l.rect(x ? 13 : 3, y ? 13 : 3, 2, 2, C.agua6)
  }
  return l
}
