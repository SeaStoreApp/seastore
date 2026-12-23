// Piezas de la Tienda: iconos de 16×16, adornos de la app destacada y dibujos de cada estado.
import { Lienzo } from './lienzo.mjs'
import { C } from './paleta.mjs'

/** Dibujos de un solo color. Los que hacen de plantilla toman en pantalla el color del texto. */
const liso = (filas) => {
  const l = new Lienzo(filas[0].length, filas.length)
  l.sprite(0, 0, filas, { '#': C.blanco })
  return l
}

export const menuBuscar = () =>
  liso([
    '................',
    '....#####.......',
    '..##.....##.....',
    '..#.......#.....',
    '.#.........#....',
    '.#..##.....#....',
    '.#..#......#....',
    '.#.........#....',
    '.#.........#....',
    '..#.......#.....',
    '..##.....###....',
    '....#####.###...',
    '...........###..',
    '............###.',
    '.............##.',
    '................'
  ])

export const menuElectricidad = () =>
  liso([
    '................',
    '.......#####....',
    '......#...#.....',
    '......#...#.....',
    '.....#...#......',
    '.....#...#......',
    '....#...####....',
    '....#......#....',
    '....####..#.....',
    '.......#.#......',
    '......#.#.......',
    '......#.#.......',
    '.....#.#........',
    '.....##.........',
    '.....#..........',
    '................'
  ])

export const menuEstudios = () =>
  liso([
    '................',
    '................',
    '..####....####..',
    '.#....#..#....#.',
    '.#.....##.....#.',
    '.#.##..##..##.#.',
    '.#...#.##.#...#.',
    '.#.....##.....#.',
    '.#.##..##..##.#.',
    '.#...#.##.#...#.',
    '.#.....##.....#.',
    '.#####.##.#####.',
    '......#..#......',
    '.......##.......',
    '................',
    '................'
  ])

export const menuJuegos = () =>
  liso([
    '................',
    '................',
    '................',
    '...###....###...',
    '..#...####...#..',
    '..#..........#..',
    '.#...#.....#..#.',
    '.#..###...#.#.#.',
    '.#...#.....#..#.',
    '#..............#',
    '#....######....#',
    '#...#......#...#',
    '#..#........#..#',
    '.##..........##.',
    '................',
    '................'
  ])

export const menuWeb = () =>
  liso([
    '................',
    '.....######.....',
    '...##.#..#.##...',
    '..#..#....#..#..',
    '.#...#....#...#.',
    '.##############.',
    '#...#......#...#',
    '#...#......#...#',
    '#...#......#...#',
    '#...#......#...#',
    '.##############.',
    '.#...#....#...#.',
    '..#..#....#..#..',
    '...##.#..#.##...',
    '.....######.....',
    '................'
  ])

export const menuStore = () =>
  liso([
    '................',
    '................',
    '.##############.',
    '.#............#.',
    '.#.#.#.#......#.',
    '.#............#.',
    '.##############.',
    '.#............#.',
    '.#.###.###.##.#.',
    '.#.#.#.#.#.##.#.',
    '.#.###.###.##.#.',
    '.#............#.',
    '.##############.',
    '................',
    '................',
    '................'
  ])

export const menuFlecha = () =>
  liso([
    '................',
    '................',
    '.........##.....',
    '........##......',
    '.......##.......',
    '......##........',
    '.....##.........',
    '....##..........',
    '.....##.........',
    '......##........',
    '.......##.......',
    '........##......',
    '.........##.....',
    '................',
    '................',
    '................'
  ])

export const menuReproducir = () =>
  liso([
    '................',
    '....##..........',
    '....####........',
    '....######......',
    '....########....',
    '....#########...',
    '....##########..',
    '....###########.',
    '....###########.',
    '....##########..',
    '....#########...',
    '....########....',
    '....######......',
    '....####........',
    '....##..........',
    '................'
  ])

/** Sello de los cálculos comprobados: un escudo con su marca de visto. */
export const menuSello = () =>
  liso([
    '.......##.......',
    '.....##..##.....',
    '..###......###..',
    '..#..........#..',
    '..#........#.#..',
    '..#.......##.#..',
    '..#......##..#..',
    '..#.##..##...#..',
    '..#..####....#..',
    '..#...##.....#..',
    '...#........#...',
    '...#........#...',
    '....#......#....',
    '.....##..##.....',
    '.......##.......',
    '................'
  ])

export const flecha = () => liso(['.....##.', '....##..', '...##...', '..##....', '.##.....', '..##....', '...##...', '....##..', '.....##.'])

export const borrar = () => liso(['##....##', '###..###', '.######.', '..####..', '..####..', '.######.', '###..###', '##....##'])

/** Ola que subraya la categoría elegida. Se repite a lo ancho. */
export const onda = () => liso(['..####......', '##....##..##', '........##..'])

/** Borde izquierdo de la portada: se deshace en el panel. Se repite hacia abajo. */
export function fundido() {
  const l = new Lienzo(64, 4)
  l.trama(0, 0, 64, 4, C.blanco, (x) => (x + 1) / 62)
  return l
}

/** Ola pequeña que rueda en el sitio: el mar pasa por debajo y la espuma da vueltas dentro del rizo. */
export function animCarga() {
  const [lado, cuantos] = [32, 8]
  const fotogramas = Array.from({ length: cuantos }, (_, f) => {
    const l = new Lienzo(lado, lado)
    const giro = (f / cuantos) * Math.PI * 2
    const sube = Math.round(0.9 * Math.sin(giro))
    // Lomo largo por detrás y cresta que se echa hacia delante
    for (let y = 8; y < 27; y++) {
      const t = (26 - y) / 18
      const atras = 15 - 14 * (1 - t) ** 1.7
      const delante = 17 + 6 * t ** 3 + 3 * (1 - t) ** 3
      for (let x = Math.round(atras); x <= delante; x++) l.punto(x, y + sube, x < atras + 2.5 ? C.verde3 : x > delante - 3 ? C.verde1 : C.verde2)
    }
    l.elipse(23, 13 + sube, 4.6, 4.6, C.verde2)
    l.elipse(23.5, 14 + sube, 3, 3, undefined)
    l.trazo([[14, 9 + sube], [18, 7 + sube], [23, 7 + sube], [27, 10 + sube], [28, 14 + sube]], () => 0.7, C.blanco)
    for (const a of [0, 2.1, 4.2]) l.punto(23.5 + 2.2 * Math.cos(giro + a), 14 + sube + 2.2 * Math.sin(giro + a), C.blanco)
    for (const [x, y, fase] of [[29, 6, 0], [31, 10, 3], [26, 4, 5], [30, 18, 6]]) if ((f + fase) % 8 < 4) l.punto(x, y, C.blanco)
    for (let x = 0; x < lado; x++) {
      const y = 26 + Math.round(0.9 * Math.sin((x / lado) * Math.PI * 4 + giro))
      l.rect(x, y, 1, lado - y - 1, C.verde1)
      l.punto(x, y, C.verde2)
      if ((x + f * 2) % 16 < 5) l.punto(x, 29, C.verde2)
    }
    return l
  })
  return Lienzo.hoja([fotogramas])
}

const espuma = (l, x0, x1, y) => {
  for (let x = x0; x < x1; x++) {
    const ola = Math.round(Math.sin(x / 3.2))
    l.punto(x, y + ola, x % 7 < 4 ? C.blanco : C.verde2)
    if (x % 9 < 6) l.punto(x + 2, y + 3 + Math.round(Math.sin(x / 4)), C.agua5)
  }
}

/** Sin conexión: el cable submarino, desenchufado. */
export function estadoSinConexion() {
  const l = new Lienzo(72, 40)
  const cable = (puntos) => {
    l.trazo(puntos, () => 2, C.verde1)
    l.trazo(puntos.map(([x, y]) => [x, y - 1]), () => 0.6, C.verde2)
  }
  cable([[1, 33], [6, 35], [11, 30], [12, 23], [17, 19]])
  cable([[70, 6], [65, 4], [60, 8], [60, 15], [55, 19]])
  // Clavija
  l.rect(15, 12, 13, 15, C.agua6)
  l.rect(16, 11, 11, 17, C.agua6)
  l.rect(16, 12, 11, 3, C.blanco)
  l.rect(16, 25, 11, 2, C.agua5)
  l.rect(26, 13, 2, 13, C.agua5)
  for (const y of [15, 22]) {
    l.rect(28, y, 6, 2, C.coral3)
    l.rect(28, y + 1, 6, 1, C.madera3)
  }
  // Base
  l.rect(44, 12, 13, 15, C.agua6)
  l.rect(45, 11, 11, 17, C.agua6)
  l.rect(45, 12, 11, 3, C.blanco)
  l.rect(45, 25, 11, 2, C.agua5)
  l.rect(43, 13, 3, 13, C.agua4)
  for (const y of [15, 22]) l.rect(43, y, 3, 2, C.noche)
  // Chispas en el hueco
  for (const [x, y, a, b] of [[38, 7, 38, 11], [34, 9, 35, 11], [42, 9, 41, 11], [38, 28, 38, 32], [34, 30, 35, 28], [42, 30, 41, 28]]) l.linea(x, y, a, b, C.coral2)
  return l
}

/** Error: un salvavidas. */
export function estadoError() {
  const l = new Lienzo(56, 48)
  l.elipse(28, 21, 20, 20, C.coral1)
  l.elipse(27.4, 20.2, 19, 19, C.coral2)
  for (let y = 0; y < 42; y++)
    for (let x = 0; x < 56; x++) {
      const [dx, dy] = [x - 28, y - 21]
      if (l.color(x, y) !== undefined && Math.min(Math.abs(dx - dy), Math.abs(dx + dy)) < 7)
        l.punto(x, y, l.color(x, y) === C.coral1 ? C.agua6 : C.blanco)
    }
  l.elipse(28, 21, 10.5, 10.5, C.coral1)
  l.elipse(28, 21, 9.4, 9.4, undefined)
  l.trazo([[13, 12], [18, 6], [24, 4]], () => 0.6, C.coral3)
  // Cabo que lo rodea
  for (const giro of [0, 1, 2, 3]) {
    const a = (giro * Math.PI) / 2
    const en = (r, d) => [28 + r * Math.cos(a + d), 21 + r * Math.sin(a + d)]
    l.trazo([en(19.5, -0.72), en(23, -0.35), en(23, 0.35), en(19.5, 0.72)], () => 0.5, C.agua6)
  }
  l.rect(0, 38, 56, 10, undefined)
  espuma(l, 2, 52, 39)
  return l
}

/** Sin resultados: la red sale vacía. */
export function estadoSinResultados() {
  const l = new Lienzo(64, 48)
  l.linea(60, 1, 37, 15, C.madera3, 2)
  l.linea(60, 3, 37, 17, C.madera1)
  // Bolsa de la red
  for (let y = 18; y < 42; y++) {
    const t = (y - 18) / 24
    const medio = 17 * Math.sqrt(1 - t ** 2)
    const cx = 22 - t * 3
    for (let x = Math.round(cx - medio); x <= cx + medio; x++) {
      const borde = x < cx - medio + 1 || x > cx + medio - 1
      if (borde || (x + y) % 6 === 0 || (x - y + 60) % 6 === 0) l.punto(x, y, borde ? C.agua6 : C.agua5)
    }
  }
  // Aro
  l.elipse(22, 18, 18, 5, C.madera3)
  l.elipse(22, 17.4, 17, 4, C.coral3)
  l.elipse(22, 18, 15.6, 3, C.noche)
  // Gotas
  for (const [x, y] of [[14, 43], [21, 45], [27, 42], [20, 41]]) l.rect(x, y, 1, 2, C.verde2)
  return l
}
