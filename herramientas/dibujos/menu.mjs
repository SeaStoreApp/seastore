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

/** Superficie del mar, justo debajo del nombre. La boya sujeta el cable de la campana. */
export function menuSuperficie() {
  const l = new Lienzo(120, 28)
  const altura = (x) => Math.round(11 + 2.2 * Math.sin((x / 120) * Math.PI * 6) + 1.2 * Math.sin((x / 120) * Math.PI * 14 + 1))
  for (let x = 0; x < 120; x++) {
    const y = altura(x)
    l.rect(x, y, 1, 28 - y, C.panel)
    l.rect(x, y, 1, 1, C.blanco)
    l.rect(x, y + 1, 1, 2, C.verde2)
    l.rect(x, y + 3, 1, 1, C.verde1)
  }
  l.trama(0, 14, 120, 12, C.agua3, (x, y) => (y < altura(x) + 4 ? 0 : 1 - (y - 14) / 11))
  // Boya, en la vertical de la campana.
  l.sprite(17, 2, [
    '.....bb.....',
    '.....bb.....',
    '....cccc....',
    '...cCCCcc...',
    '..cCCCCccd..',
    '..bbbbbbbb..',
    '.bbbbbbbbbb.',
    '.cCCCCCCccd.',
    '.cCCCCCccdd.',
    '..dccccddd..',
    '...dddddd...'
  ], { b: C.blanco, c: C.coral2, C: C.coral3, d: C.coral1 })
  return l
}

/** Parte baja de la columna de agua: se oscurece con la profundidad y acaba en el fondo marino. */
export function menuFondo() {
  const alto = 190
  const l = new Lienzo(120, alto)
  const r = azar(7)
  l.trama(0, 0, 120, alto, C.agua1, (_x, y) => y / 90)
  l.trama(0, 70, 120, alto - 70, C.fondo, (_x, y) => (y - 70) / 90)
  // Rocas del fondo, de más lejana a más cercana.
  const loma = (base, amplitud, fase, color) => {
    for (let x = 0; x < 120; x++) {
      const y = Math.round(alto - base - amplitud * Math.sin((x / 120) * Math.PI * 2 + fase) - 2 * Math.sin(x / 7 + fase))
      l.rect(x, y, 1, alto - y, color)
    }
  }
  loma(36, 9, 2.4, C.agua1)
  loma(24, 7, 0.6, C.panel)
  // Algas.
  for (const [x, h, tono] of [[14, 46, 0], [21, 34, 1], [28, 24, 0], [101, 40, 1], [108, 58, 0], [114, 30, 1]]) alga(l, x, alto - 10, h, tono, r)
  // El ancla va antes que la arena de delante: así queda medio enterrada.
  ancla(l, 58, alto - 37)
  loma(13, 3, 4, C.agua3)
  l.trama(0, alto - 18, 120, 18, C.panel, (_x, y) => (y - (alto - 14)) / 12)
  l.sprite(82, alto - 17, ['...c...', '..ccc..', 'cccCccc', '.cCccd.', '.ccdcc.', '.c...d.'], { c: C.coral2, C: C.coral3, d: C.coral1 })
  return l
}

/** Cinta de alga que ondula: ancha abajo, fina en la punta y con el canto iluminado. */
export function alga(l, x, base, alto, tono, r) {
  const [oscuro, claro] = tono ? [C.verde0, C.verde1] : [C.agua3, C.verde0]
  const fase = r() * 6
  for (let i = 0; i < alto; i++) {
    const vaiven = Math.sin(i / 6 + fase)
    const ancho = Math.max(1, Math.round((1 - i / alto) * 2 + 1.6 + Math.sin(i / 3 + fase) * 0.7))
    const x0 = x + Math.round(vaiven * Math.min(3, i / 6))
    l.rect(x0, base - i, ancho, 1, oscuro)
    l.punto(vaiven > 0 ? x0 : x0 + ancho - 1, base - i, claro)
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
