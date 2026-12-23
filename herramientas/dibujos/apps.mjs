// Iconos (64×64), portadas (480×270) y capturas (1280×720) provisionales de las apps, con el nombre y el tamaño finales. Son
// bocetos sobre una carta náutica, con su recuadro discontinuo, para que nadie los tome por definitivos.
import { Lienzo } from './lienzo.mjs'
import { C } from './paleta.mjs'

/** Sombra, tono medio, color del apartado 8 de docs/SPEC.md y luz de cada app. */
const APPS = {
  'calculadora-electrica': { tonos: ['#5c4a0c', '#b3900f', '#facc15', '#fdeb9a'], dibujar: calculadora },
  canalizaciones: { tonos: ['#17502f', '#2c9a55', '#4ade80', '#bbf7d0'], dibujar: tubo },
  'scratchy-sea': { tonos: ['#40307a', '#7a5cc9', '#a78bfa', '#ddd6fe'], dibujar: rasca },
  'asistente-sea': { tonos: ['#1d4073', '#3b7dd0', '#60a5fa', '#bfdbfe'], dibujar: cuaderno },
  'rebt-suite': { tonos: ['#6b3410', '#c26a26', '#fb923c', '#fed7aa'], dibujar: cuadroElectrico },
  'planner-sea': { tonos: ['#6d2148', '#c04486', '#f472b6', '#fbcfe8'], dibujar: tablero },
  'app-de-ejemplo': { tonos: ['#5b4630', '#a9865a', '#e2c08d', '#f7e6c8'], dibujar: concha }
}
export const IDS = Object.keys(APPS)

/** Cuántas capturas tiene cada una. Las demás enseñan cómo queda una ficha sin ninguna. */
export const CAPTURAS = { 'calculadora-electrica': 2, canalizaciones: 3, 'app-de-ejemplo': 3 }

/**
 * Plantilla de 48×48 que se dibuja a la escala `e`. El mismo dibujo sirve para el icono y, más grande y
 * con los píxeles igual de finos, para la portada.
 */
function plantilla(l, x0, y0, e) {
  const X = (x) => Math.round(x0 + x * e)
  const Y = (y) => Math.round(y0 + y * e)
  const p = {
    rect(x, y, ancho, alto, color) {
      l.rect(X(x), Y(y), Math.max(1, X(x + ancho) - X(x)), Math.max(1, Y(y + alto) - Y(y)), color)
    },
    disco: (x, y, r, color) => l.elipse(x0 + x * e, y0 + y * e, r * e, r * e, color),
    linea: (x, y, x1, y1, color, grosor) => l.linea(X(x), Y(y), X(x1), Y(y1), color, Math.max(1, Math.round(grosor * e))),
    poligono(puntos, color) {
      const v = puntos.map(([x, y]) => [x0 + x * e, y0 + y * e])
      const [arriba, abajo] = [Math.min(...v.map(([, y]) => y)), Math.max(...v.map(([, y]) => y))]
      for (let y = Math.round(arriba); y < abajo; y++) {
        const cortes = v
          .flatMap(([ax, ay], i) => {
            const [bx, by] = v[(i + 1) % v.length]
            return ay <= y + 0.5 !== by <= y + 0.5 ? [ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax)] : []
          })
          .sort((a, b) => a - b)
        for (let i = 0; i + 1 < cortes.length; i += 2)
          for (let x = Math.round(cortes[i]); x < cortes[i + 1]; x++) l.punto(x, y, color)
      }
    },
    /** Caja con las esquinas mordidas, luz arriba y a la izquierda y sombra abajo y a la derecha. */
    caja(x, y, ancho, alto, cara, luz, sombra) {
      const canto = Math.max(1, Math.round(e))
      const [a, b, w, h] = [X(x), Y(y), X(x + ancho) - X(x), Y(y + alto) - Y(y)]
      l.rect(a + canto, b, w - 2 * canto, h, sombra)
      l.rect(a, b + canto, w, h - 2 * canto, sombra)
      l.rect(a + canto, b, w - 2 * canto, canto, luz)
      l.rect(a, b + canto, canto, h - 2 * canto, luz)
      l.rect(a + canto, b + canto, w - 2 * canto, h - 2 * canto, cara)
    }
  }
  return p
}

function calculadora(p, [sombra, medio, base, luz]) {
  p.caja(6, 0, 36, 48, base, luz, medio)
  p.rect(10, 4, 28, 14, sombra)
  p.rect(11, 5, 26, 12, C.noche)
  p.poligono([[25.5, 5.5], [19, 12], [23.5, 12], [21.5, 16.5], [29, 10], [24.5, 10], [27.5, 5.5]], luz)
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++) {
      const [x, y] = [10 + i * 7.4, 21 + j * 6.2]
      const color = i === 3 ? (j === 3 ? C.coral2 : sombra) : C.blanco
      p.rect(x, y, 5.6, 4.4, i === 3 ? (j === 3 ? C.coral1 : C.noche) : C.agua6)
      p.rect(x, y, 5.6, 3.4, color)
    }
}

/** Corte de un tubo corrugado con sus cables: marrón, azul, gris y el de tierra, verde y amarillo. */
function tubo(p, [sombra, medio, base, luz]) {
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2
    p.disco(24 + Math.cos(a) * 21.5, 24 + Math.sin(a) * 21.5, 2.2, medio)
  }
  p.disco(24, 24, 21.5, base)
  p.disco(23, 23, 19.8, luz)
  p.disco(24, 24, 19.6, base)
  p.disco(24, 24, 18, sombra)
  p.disco(24, 24.5, 17, C.noche)
  const cable = (x, y, r, funda, canto) => {
    p.disco(x, y, r, canto)
    p.disco(x - 0.4, y - 0.4, r - 1, funda)
    p.disco(x, y, r * 0.45, C.coral1)
    p.disco(x - 0.4, y - 0.4, r * 0.3, C.coral3)
  }
  cable(16.5, 18.5, 6.8, C.madera3, C.madera1)
  cable(31.5, 18, 6.8, '#60a5fa', '#1d4073')
  cable(17.5, 33, 6.2, C.agua6, C.agua4)
  cable(31.5, 32.5, 6.8, '#facc15', '#2c9a55')
}

function rasca(p, [sombra, medio, base, luz]) {
  p.caja(1, 7, 46, 35, base, luz, medio)
  for (const x of [6, 13, 20]) p.poligono([[x + 2, 9.5], [x + 4, 12], [x + 2, 14.5], [x, 12]], luz)
  p.rect(28, 11, 15, 2, sombra)
  p.rect(5, 17, 38, 21, C.agua6)
  for (let x = 6; x < 42; x += 5) p.linea(x, 18, x - 0.5, 36.5, C.blanco, 0.5)
  // Lo ya rascado, con el borde a trazos
  p.poligono([[11, 19], [36, 18], [39, 22], [35, 25], [40, 29], [35, 36], [14, 37], [9, 33], [13, 29], [8, 25]], sombra)
  p.disco(24.5, 28, 8.4, '#b3900f')
  p.disco(24, 27.4, 7.8, '#facc15')
  p.disco(24, 27.4, 5.6, '#b3900f')
  p.disco(24, 27.8, 4.9, '#facc15')
  p.linea(20, 23.5, 22, 21.8, '#fdeb9a', 1.4)
  for (const [x, y] of [[4, 40], [43, 39.5], [38, 44], [10, 44.5]]) p.rect(x, y, 2, 1.4, C.agua6)
}

function cuaderno(p, [sombra, medio, base, luz]) {
  p.caja(0, 9, 48, 36, medio, base, sombra)
  p.rect(3, 11, 20, 30, C.blanco)
  p.rect(25, 11, 20, 30, C.blanco)
  p.rect(3, 39.5, 42, 1.5, C.agua6)
  p.rect(21.5, 11, 5, 30, luz)
  p.rect(23.5, 10, 1.2, 32, sombra)
  for (const [y, ancho] of [[16, 14], [21, 11], [26, 14], [31, 8]]) p.rect(5.5, y, ancho, 1.4, C.agua6)
  p.linea(29, 28, 33, 32, medio, 3)
  p.linea(33, 32, 40, 22, medio, 3)
  // Campanilla del recordatorio
  p.disco(39, 7.5, 6.2, C.coral1)
  p.disco(38.6, 7, 5.6, C.coral2)
  p.rect(32.6, 7, 12.6, 6, C.coral2)
  p.rect(43.4, 7, 1.8, 6, C.coral1)
  p.rect(31, 12.6, 16, 2.2, C.coral3)
  p.disco(39, 16, 1.8, C.coral1)
}

function cuadroElectrico(p, [sombra, medio, base, luz]) {
  p.caja(2, 0, 44, 48, C.agua5, C.agua6, C.agua4)
  p.rect(6, 4, 36, 40, C.noche)
  for (const [fila, y] of [6, 25].entries()) {
    p.rect(6, y + 6, 36, 3, C.agua4)
    for (let i = 0; i < 4; i++) {
      const x = 7.6 + i * 8.4
      const bajado = fila === 1 && i === 2
      p.caja(x, y, 7.4, 15, bajado ? medio : base, luz, sombra)
      p.rect(x + 2, y + 3.5, 3.4, 7.5, C.noche)
      p.rect(x + 2, y + (bajado ? 7.5 : 3.5), 3.4, 3.5, C.blanco)
    }
  }
}

function tablero(p, [sombra, medio, base, luz]) {
  p.caja(0, 3, 48, 41, medio, base, sombra)
  p.rect(3, 6, 42, 35, C.noche)
  const columnas = [[base, luz, base, base], [luz, base], [base, C.blanco, luz]]
  columnas.forEach((tarjetas, i) => {
    const x = 4.5 + i * 13.4
    p.rect(x, 7.5, 12.2, 32, C.panel)
    p.rect(x + 1.2, 9, 7, 1.4, C.agua6)
    tarjetas.forEach((color, j) => {
      p.rect(x + 1.2, 12.4 + j * 6.8, 9.8, 5.4, color)
      p.rect(x + 2.4, 14.2 + j * 6.8, 5.6, 1, sombra)
    })
  })
}

/** Una concha: no se parece a ninguna app de verdad. */
function concha(p, [sombra, medio, base, luz]) {
  const borde = (i, r) => {
    const a = Math.PI * (1.09 + (i / 8) * 0.82)
    return [24 + Math.cos(a) * r, 40 + Math.sin(a) * r * 1.1]
  }
  const puntas = Array.from({ length: 9 }, (_, i) => borde(i, 23))
  p.rect(14, 38, 20, 7, medio)
  p.rect(16, 43, 16, 2, sombra)
  for (const [x, y] of puntas) p.disco(x, y, 4.4, medio)
  p.poligono([[20, 44], ...puntas, [28, 44]], base)
  for (const [x, y] of puntas) p.disco(x, y - 0.6, 3.4, base)
  for (let i = 0; i < 9; i++) {
    const [x, y] = borde(i, 24)
    p.linea(24, 41, x, y, luz, 1)
    if (i < 8) p.linea(24, 41, ...borde(i + 0.5, 22), medio, 1.4)
  }
  p.disco(24, 41, 3.4, luz)
}

/** Recuadro discontinuo de boceto, con las esquinas marcadas. */
function recuadro(l, x, y, ancho, alto, trazo, color, esquina) {
  for (let i = 0; i < ancho; i++) if (i % (trazo * 2) < trazo) for (const j of [0, alto - 1]) l.punto(x + i, y + j, color)
  for (let j = 0; j < alto; j++) if (j % (trazo * 2) < trazo) for (const i of [0, ancho - 1]) l.punto(x + i, y + j, color)
  const largo = trazo * 2
  for (const i of [0, ancho - largo]) for (const j of [0, alto - 1]) l.rect(x + i, y + j, largo, 1, esquina)
  for (const i of [0, ancho - 1]) for (const j of [0, alto - largo]) l.rect(x + i, y + j, 1, largo, esquina)
}

export function icono(id) {
  const { tonos, dibujar } = APPS[id]
  const l = new Lienzo(64, 64)
  recuadro(l, 0, 0, 64, 64, 3, C.agua5, C.agua6)
  dibujar(plantilla(l, 8, 8, 1), tonos)
  return l
}

const LETRAS = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  N: ['#...#', '##..#', '##..#', '#.#.#', '#..##', '#..##', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..']
}

/** El motivo queda a la derecha y en las filas centrales: la Tienda recorta la portada por arriba y por abajo. */
export function portada(id) {
  const { tonos, dibujar } = APPS[id]
  const [ancho, alto] = [480, 270]
  const l = new Lienzo(ancho, alto, C.agua1)
  const [cx, cy] = [348, 137]
  l.trama(0, 0, ancho, alto, C.panel, (x) => (x - 150) / 150)

  // Carta náutica: líneas de profundidad alrededor del motivo y retícula de puntos
  l.trama(0, 0, ancho, alto, C.agua3, (x, y) => {
    const onda = 9 * Math.sin(x / 37 + y / 61) + 7 * Math.sin(y / 23 - x / 71)
    const fondo = Math.hypot(x - cx, (y - cy) * 1.25) + onda
    // Se borran hacia la izquierda, donde va el texto
    return fondo > 104 && Math.floor(fondo / 26) !== Math.floor((fondo + 1) / 26) ? (x - 170) / 90 : 0
  })
  for (let y = 9; y < alto; y += 18) for (let x = 6; x < ancho; x += 18) if (x > 200) l.punto(x, y, C.agua4)

  // Papel del boceto, con el resplandor del color de la app
  const [x0, y0, w, h] = [270, 73, 156, 129]
  l.rect(x0, y0, w, h, C.fondo)
  l.trama(x0, y0, w, h, tonos[0], (x, y) => 0.62 - Math.hypot(x - cx, y - cy) / 120)
  recuadro(l, x0, y0, w, h, 4, C.agua5, C.agua6)
  dibujar(plantilla(l, cx - 48, cy - 45, 2), tonos)

  // Medidas a los lados, como en un plano
  for (const [x, y, a, b] of [[x0 + w + 8, y0, 1, h], [x0 + w + 6, y0, 5, 1], [x0 + w + 6, y0 + h - 1, 5, 1]]) l.rect(x, y, a, b, C.agua5)
  for (let y = y0 + 12; y < y0 + h - 4; y += 12) l.rect(x0 + w + 7, y, 3, 1, C.agua5)

  rotular(l, x0 + Math.round(w / 2), y0 - 3, C.panel)
  return l
}

/** «BOCETO PROVISIONAL», centrado en `x`. */
function rotular(l, x, y, fondo) {
  const rotulo = 'BOCETO PROVISIONAL'
  const inicio = x - Math.round((rotulo.length * 6) / 2)
  l.rect(inicio - 4, y - 1, rotulo.length * 6 + 7, 9, fondo)
  ;[...rotulo].forEach((letra, i) => l.sprite(inicio + i * 6, y, LETRAS[letra] ?? [], { '#': C.agua6 }))
}

/**
 * Esquema de una ventana con los colores de la app. Mide 1280×720, como una captura de verdad: se dibuja
 * a un cuarto y se amplía. `cual` elige entre un formulario, una lista y un gráfico.
 */
export function captura(id, cual) {
  const { tonos, dibujar } = APPS[id]
  const [sombra, medio, base] = tonos
  const l = new Lienzo(320, 180, C.fondo)
  const linea = (x, y, ancho, color = C.agua5) => l.rect(x, y, ancho, 3, color)

  l.rect(0, 0, 320, 14, C.panel)
  l.rect(6, 5, 4, 4, base)
  linea(14, 6, 46, C.agua6)
  for (const x of [288, 298, 308]) l.rect(x, 5, 4, 4, C.agua5)
  l.rect(0, 14, 320, 1, C.agua4)

  const vistas = [
    () => {
      for (let i = 0; i < 4; i++) {
        linea(20, 32 + i * 28, 38 + ((i * 17) % 30))
        l.rect(20, 38 + i * 28, 118, 13, C.panel)
        l.rect(20, 50 + i * 28, 118, 1, i === 1 ? base : C.agua4)
        linea(25, 43 + i * 28, 24 + ((i * 23) % 40), C.blanco)
      }
      l.rect(20, 146, 54, 13, base)
      linea(30, 151, 34, sombra)
      l.rect(160, 30, 140, 130, C.panel)
      l.trama(160, 30, 140, 130, sombra, (x, y) => 0.7 - Math.hypot(x - 230, y - 80) / 90)
      dibujar(plantilla(l, 206, 56, 1), tonos)
      linea(196, 124, 68, C.blanco)
      linea(208, 132, 44)
    },
    () => {
      linea(20, 28, 70, C.blanco)
      for (let i = 0; i < 6; i++) {
        l.rect(20, 40 + i * 20, 280, 16, i === 2 ? C.agua4 : C.panel)
        l.rect(20, 40 + i * 20, 3, 16, i === 2 ? base : medio)
        l.rect(30, 45 + i * 20, 6, 6, i % 3 === 0 ? base : C.agua5)
        linea(44, 46 + i * 20, 60 + ((i * 31) % 50), C.blanco)
        linea(180, 46 + i * 20, 30 + ((i * 13) % 26))
        linea(262, 46 + i * 20, 26, i === 2 ? base : C.agua6)
      }
    },
    () => {
      linea(20, 28, 54, C.blanco)
      l.rect(20, 38, 190, 122, C.panel)
      for (let y = 56; y < 150; y += 20) for (let x = 28; x < 204; x += 4) l.rect(x, y, 2, 1, C.agua4)
      ;[46, 70, 58, 88, 64, 40, 76].forEach((alto, i) => {
        l.rect(32 + i * 24, 148 - alto, 14, alto, i === 3 ? base : medio)
        l.rect(32 + i * 24, 148 - alto, 14, 2, tonos[3])
      })
      l.rect(28, 148, 176, 1, C.agua6)
      for (let i = 0; i < 3; i++) {
        l.rect(222, 38 + i * 42, 78, 38, C.panel)
        linea(230, 46 + i * 42, 30)
        l.rect(230, 56 + i * 42, 40 - i * 8, 8, i === 0 ? base : C.agua6)
      }
    }
  ]
  vistas[cual % vistas.length]()
  rotular(l, 160, 168, C.fondo)

  const grande = new Lienzo(1280, 720)
  for (let y = 0; y < 720; y++) for (let x = 0; x < 1280; x++) grande.pixeles[y * 1280 + x] = l.color(x >> 2, y >> 2)
  return grande
}
