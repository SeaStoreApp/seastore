// Portada de Asistente SEA: un escritorio ante una ventana abierta al mar, al atardecer. El sol, que se pone detrás del
// portátil, da toda la luz, y una gaviota entra con un aviso en el pico.
import { azar, Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { figura, placa, velo } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['asistente-sea']
const [, , amarillo, amarilloLuz] = TONOS['calculadora-electrica']
const [ANCHO, ALTO] = [480, 270]

const SOL = [294, 126]
const HORIZONTE = 134
/** Hueco de la ventana y borde de la mesa. */
const VENTANA = [267, 28, 175, 124]
const MESA = 158

export default function portada() {
  const l = new Lienzo(ANCHO, ALTO, C.madera0)
  pared(l)
  const [x, y, ancho, alto] = VENTANA
  const fuera = new Lienzo(ANCHO, ALTO)
  atardecer(fuera)
  l.pegar(fuera.recorte(x, y, ancho, alto), x, y)
  ventana(l)
  mesa(l)
  calendario(l, 386, 138)
  portatil(l, 271, 136)
  gaviota(l, 0, 4)
  cuadernos(l, 338, 166)
  taza(l, 422, 158)
  velo(l, 206, 260)
  return l
}

function pared(l) {
  for (let x = 4; x < ANCHO; x += 16) l.rect(x, 0, 1, MESA, C.noche)
  l.trama(200, 0, 280, MESA, C.madera1, (x, y) => 0.9 - Math.hypot(Math.max(0, Math.abs(x - 352) - 90), Math.max(0, Math.abs(y - 90) - 62)) / 34)
}

function atardecer(l) {
  const [sx, sy] = SOL
  // El cielo pasa de noche a fuego alrededor del sol
  const d = (x, y) => Math.hypot((x - sx) * 0.62, y - sy)
  l.rect(0, 0, ANCHO, ALTO, C.agua3)
  for (const [color, lejos] of [[C.madera2, 122], [C.coral0, 100], [C.coral1, 76], [C.coral2, 53], [amarillo, 29]]) l.trama(0, 0, ANCHO, HORIZONTE, color, (x, y) => 0.5 - (d(x, y) - lejos) / 22)
  // Nubes alargadas, encendidas por debajo
  for (const [x, y, ancho, alto] of [[396, 62, 62, 5], [280, 50, 54, 4], [330, 72, 30, 3], [408, 104, 56, 4], [262, 88, 30, 3]])
    for (let i = 0; i < ancho; i++) {
      const h = Math.round(alto * Math.sin((i / ancho) * Math.PI) ** 0.7 + 0.8 * Math.sin(i / 4))
      if (h < 1) continue
      l.rect(x + i, y - h, 1, h * 2 - 1, C.madera2)
      l.rect(x + i, y + h - 2, 1, 2, C.coral3)
    }
  l.elipse(sx, sy, 17, 17, amarilloLuz)
  l.elipse(sx, sy, 13, 13, C.blanco)
  // Mar
  l.rect(0, HORIZONTE, ANCHO, 40, C.madera1)
  l.rect(0, HORIZONTE, ANCHO, 1, C.coral2)
  const r = azar(14)
  for (let i = 0; i < 120; i++) {
    const y = HORIZONTE + 1 + Math.floor(r() * 18)
    const x = 262 + r() * 180
    const cerca = Math.abs(x - sx) < 22 + (y - HORIZONTE)
    l.rect(x, y, 4 + r() * 8, 1, cerca ? (r() < 0.5 ? amarillo : amarilloLuz) : r() < 0.5 ? C.coral1 : C.agua4)
  }
  // Isla con su faro, pequeña y a contraluz
  for (let i = 0; i < 34; i++) l.rect(404 + i, HORIZONTE - Math.round(5 * Math.sin((i / 34) * Math.PI)), 1, 6, C.madera0)
  l.rect(420, HORIZONTE - 15, 3, 11, C.madera0)
  l.rect(420, HORIZONTE - 14, 3, 2, amarilloLuz)
}

function ventana(l) {
  const [x, y, ancho, alto] = VENTANA
  // Marco azul: por dentro le da el sol
  for (const [g, color] of [[8, sombra], [7, medio], [2, luz], [1, sombra]]) {
    l.rect(x - g, y - g, ancho + g * 2, g === 1 ? 1 : 2, color)
    l.rect(x - g, y - g, g === 1 ? 1 : 2, alto + g * 2, color)
    l.rect(x + ancho + g - (g === 1 ? 1 : 2), y - g, g === 1 ? 1 : 2, alto + g * 2, color)
  }
  for (const [dx, w] of [[-6, 4], [ancho + 2, 4]]) l.rect(x + dx, y - 6, w, alto + 6, medio)
  l.rect(x - 6, y - 6, ancho + 12, 4, medio)
  // Visillo que mueve la brisa, a la derecha
  for (let j = 0; j < alto - 4; j++) {
    const borde = 420 + 8 * Math.sin(j / 30 + 0.6) - j * 0.05
    for (let i = Math.round(borde); i < x + ancho; i++) {
      const pliegue = Math.sin((i - borde) / 2.7 + j / 60)
      l.punto(i, y + j, i < borde + 1 ? C.coral3 : pliegue > 0.45 ? luz : pliegue > -0.4 ? base : medio)
    }
  }
  l.rect(x - 10, y - 12, ancho + 20, 3, C.madera3)
  l.rect(x - 10, y - 9, ancho + 20, 1, C.noche)
  // Alféizar
  l.rect(x - 12, y + alto, ancho + 24, 4, medio)
  l.rect(x - 12, y + alto, ancho + 24, 1, luz)
  l.rect(x - 12, y + alto + 4, ancho + 24, 2, C.noche)
}

function mesa(l) {
  l.rect(0, MESA, ANCHO, 46, C.madera2)
  l.rect(0, MESA, ANCHO, 1, C.madera3)
  const r = azar(9)
  for (let i = 0; i < 60; i++) l.rect(r() * ANCHO, MESA + 2 + r() * 42, 10 + r() * 30, 1, r() < 0.6 ? C.madera1 : C.madera3)
  // El sol entra por la ventana y cae en la mesa
  l.trama(200, MESA + 1, 280, 45, C.madera3, (x, y) => 1 - Math.abs(x - 330 - (y - MESA) * 0.6) / 90)
  l.trama(200, MESA + 1, 280, 45, C.coral2, (x, y) => 0.62 - Math.abs(x - 326 - (y - MESA) * 0.6) / 70)
  l.rect(0, 204, ANCHO, 5, C.madera3)
  l.rect(0, 204, ANCHO, 1, C.coral3)
  l.rect(0, 209, ANCHO, ALTO - 209, C.madera1)
  l.rect(0, 209, ANCHO, 3, C.madera0)
  for (const x of [190, 300, 410]) {
    placa(l, x, 218, 100, 34, C.madera0, [1])
    placa(l, x + 1, 219, 98, 32, C.madera2, [1])
    l.rect(x + 2, 219, 96, 1, C.madera3)
    l.trama(x + 1, 220, 98, 31, C.madera1, (_x, y) => (y - 220) / 30)
    placa(l, x + 41, 232, 18, 4, sombra, [1])
    l.rect(x + 42, 232, 16, 1, base)
  }
}

function portatil(l, x, y) {
  l.trama(x - 6, y + 42, 82, 10, C.madera0, (i, j) => 1.5 - Math.hypot((i - x - 36) / 40, (j - y - 47) / 4))
  // Pantalla
  placa(l, x, y, 60, 40, C.noche, [2, 1])
  placa(l, x, y, 59, 39, C.agua6, [2, 1])
  placa(l, x + 1, y + 1, 58, 38, C.agua3, [1])
  l.rect(x + 3, y + 3, 53, 32, C.noche)
  l.rect(x + 3, y + 3, 53, 32, sombra)
  l.rect(x + 3, y + 3, 11, 32, C.panel)
  for (const [j, color] of [[6, base], [13, C.agua5], [20, C.agua5]]) l.rect(x + 6, y + j, 5, 4, color)
  // Agenda del día: tareas hechas, por hacer y un aviso
  for (const [j, hecha, largo] of [[6, 1, 18], [14, 1, 12], [22, 0, 16]]) {
    l.rect(x + 18, y + j, 5, 5, hecha ? C.verde2 : luz)
    if (hecha) l.sprite(x + 18, y + j, ['....a', '...a.', 'a.a..', '.a...'], { a: C.noche })
    else l.rect(x + 19, y + j + 1, 3, 3, sombra)
    l.rect(x + 26, y + j + 1, largo, 2, luz)
  }
  l.sprite(x + 47, y + 6, ['..a..', '.aaa.', '.aaa.', 'aaaaa', '..b..'], { a: C.coral2, b: C.coral3 })
  // Teclado, en perspectiva
  for (let j = 0; j < 9; j++) l.rect(x - 1 - Math.floor(j * 0.6), y + 39 + j, 62 + Math.floor(j * 0.6) * 2, 1, j < 1 ? C.noche : j > 7 ? C.agua4 : C.agua6)
  for (let j = 0; j < 3; j++) for (let i = 0; i < 13; i++) l.rect(x + 3 + i * 4.2 - j, y + 41 + j * 2, 3, 1, C.agua3)
  l.rect(x + 23, y + 46, 14, 1, C.agua5)
}

function calendario(l, x, y) {
  l.trama(x - 4, y + 36, 46, 8, C.madera0, (i, j) => 1.5 - Math.hypot((i - x - 18) / 22, (j - y - 40) / 3))
  // De mesa, con anillas
  figura(l, [[x + 2, y + 2], [x + 32, y + 2], [x + 37, y + 40], [x + 5, y + 40]], sombra)
  placa(l, x, y + 2, 32, 37, C.agua6, [1])
  placa(l, x, y + 2, 31, 36, C.blanco, [1])
  l.rect(x, y + 3, 31, 8, C.coral2)
  l.rect(x + 1, y + 3, 29, 1, C.coral3)
  l.rect(x, y + 10, 31, 1, C.coral1)
  for (let i = 0; i < 5; i++) {
    l.rect(x + 3 + i * 6, y, 2, 6, C.agua3)
    l.punto(x + 3 + i * 6, y, C.agua6)
  }
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 5; i++) {
      const hoy = i === 3 && j === 2
      l.rect(x + 3 + i * 5, y + 14 + j * 6, 4, 4, hoy ? C.coral2 : i === 4 ? luz : j * 5 + i < 13 ? base : luz)
    }
  l.elipse(x + 19.5, y + 27.5, 4.4, 4.4, C.coral1)
  l.elipse(x + 19.5, y + 27.5, 3, 3, C.coral2)
}

function cuadernos(l, x, y) {
  l.trama(x - 4, y + 22, 58, 9, C.madera0, (i, j) => 1.5 - Math.hypot((i - x - 24) / 27, (j - y - 26) / 3.4))
  // Dos cerrados y, encima, uno abierto con su lápiz
  const cerrado = (dx, dy, ancho, tono, claro, oscuro) => {
    l.rect(x + dx, y + dy, ancho, 6, oscuro)
    l.rect(x + dx, y + dy, ancho - 1, 1, claro)
    l.rect(x + dx, y + dy + 1, ancho - 1, 1, tono)
    l.rect(x + dx + 2, y + dy + 2, ancho - 2, 2, C.blanco)
    l.rect(x + dx, y + dy + 4, ancho - 1, 1, tono)
  }
  cerrado(1, 20, 44, C.verde1, C.verde2, C.verde0)
  cerrado(4, 14, 40, C.coral2, C.coral3, C.coral1)
  figura(l, [[x + 6, y + 4], [x + 42, y + 4], [x + 47, y + 14], [x, y + 14]], medio)
  figura(l, [[x + 8, y + 3], [x + 23, y + 5], [x + 23, y + 13], [x + 3, y + 11]], C.blanco)
  figura(l, [[x + 24, y + 5], [x + 40, y + 3], [x + 44, y + 11], [x + 24, y + 13]], C.blanco)
  l.rect(x + 23, y + 5, 1, 8, C.agua6)
  for (const [i, j, largo] of [[9, 6, 11], [8, 8, 9], [27, 6, 11], [27, 8, 13]]) l.rect(x + i, y + j, largo, 1, base)
}

function taza(l, x, y) {
  l.trama(x - 4, y + 22, 34, 8, C.madera0, (i, j) => 1.5 - Math.hypot((i - x - 12) / 16, (j - y - 26) / 3))
  // Lápices
  for (const [dx, alto, tono, claro] of [[3, 14, C.coral1, C.coral2], [8, 18, C.verde1, C.verde2], [13, 12, medio, luz]]) {
    l.rect(x + dx, y - alto + 8, 3, alto, tono)
    l.rect(x + dx, y - alto + 8, 1, alto, claro)
    l.rect(x + dx, y - alto + 6, 3, 2, C.coral3)
    l.punto(x + dx + 1, y - alto + 5, C.noche)
  }
  l.elipse(x + 20, y + 15, 5, 5, medio)
  l.elipse(x + 20, y + 15, 2.6, 2.6, C.madera2)
  placa(l, x, y + 6, 20, 20, sombra, [0])
  l.rect(x, y + 6, 18, 19, base)
  l.rect(x + 1, y + 7, 3, 17, luz)
  l.rect(x + 13, y + 6, 5, 19, medio)
  for (let i = 0; i < 18; i++) l.rect(x + i, y + 15 + Math.round(1.4 * Math.sin(i / 2)), 1, 2, C.blanco)
}

/** Entra planeando, con las alas abiertas y el aviso bien sujeto. */
function gaviota(l, dx, dy) {
  const en = (puntos) => puntos.map(([x, y]) => [x + dx, y + dy])
  const ala = (puntos, plumas, claro, oscuro) => {
    figura(l, en(puntos.map(([x, y]) => [x, y])), C.noche)
    const [cx, cy] = [0, 1].map((k) => puntos.reduce((s, p) => s + p[k], 0) / puntos.length)
    figura(l, en(puntos.map(([x, y]) => [x + Math.sign(cx - x) * 1.2, y + Math.sign(cy - y) * 1.2])), claro)
    for (const [a, b] of plumas) l.linea(a[0] + dx, a[1] + dy, b[0] + dx, b[1] + dy, oscuro)
  }
  // Ala del otro lado, en sombra
  ala([[356, 104], [350, 90], [341, 74], [328, 62], [346, 64], [361, 74], [371, 88], [376, 104]], [[[344, 70], [356, 80]], [[350, 80], [364, 90]]], C.agua6, C.agua5)
  // Cola y cuerpo
  figura(l, en([[384, 106], [406, 108], [407, 114], [402, 118], [384, 116]]), C.noche)
  figura(l, en([[384, 107], [404, 109], [405, 113], [401, 116], [384, 115]]), C.blanco)
  const cuerpo = en([[353, 100], [364, 106], [378, 110], [390, 111]])
  const grosor = (t) => 8.6 + 3 * Math.sin(t * Math.PI) - 4.6 * t
  l.trazo(cuerpo, (t) => grosor(t) + 1, C.noche)
  l.trazo(cuerpo, grosor, C.agua6)
  l.trazo(cuerpo.map(([x, y]) => [x - 0.4, y - 1.4]), (t) => grosor(t) - 1, C.blanco)
  // Patas recogidas
  for (const x of [380, 386]) l.linea(x + dx, 118 + dy, x + 8 + dx, 121 + dy, C.coral2, 2)
  // Ala de este lado
  ala([[360, 106], [370, 92], [384, 78], [402, 69], [420, 67], [414, 77], [407, 80], [405, 87], [398, 90], [394, 98], [386, 101], [380, 110], [368, 112]], [[[404, 79], [390, 85]], [[396, 89], [382, 95]], [[386, 100], [374, 104]]], C.agua6, C.agua5)
  figura(l, en([[402, 70], [419, 68], [413, 76], [406, 79]]), C.noche)
  l.linea(364 + dx, 102 + dy, 372 + dx, 92 + dy, C.blanco)
  l.linea(372 + dx, 92 + dy, 385 + dx, 80 + dy, C.blanco)
  l.linea(385 + dx, 80 + dy, 400 + dx, 72 + dy, C.blanco)
  // Cabeza: el sol le da en la cara
  const [cx, cy] = [350 + dx, 97 + dy]
  l.elipse(cx, cy, 10.4, 9.8, C.noche)
  l.elipse(cx, cy, 9.4, 8.8, C.blanco)
  l.trazo([[cx - 5, cy + 7], [cx + 1, cy + 8], [cx + 6, cy + 5]], () => 0.7, C.coral3)
  l.elipse(cx - 3, cy - 2, 3.2, 3.8, C.noche)
  l.rect(cx - 5, cy - 5, 2, 3, C.blanco)
  l.rect(cx + 2, cy + 2, 4, 2, C.coral2)
  // Aviso y, por delante, el pico que lo sujeta
  sobre(l, cx - 45, cy + 1)
  figura(l, [[cx - 8, cy - 1], [cx - 19, cy + 4], [cx - 20, cy + 8], [cx - 8, cy + 6]], C.noche)
  figura(l, [[cx - 8, cy], [cx - 18, cy + 4], [cx - 19, cy + 7], [cx - 8, cy + 5]], amarillo)
  l.linea(cx - 9, cy + 3, cx - 17, cy + 5, C.coral1)
}

function sobre(l, x, y) {
  placa(l, x - 1, y - 1, 28, 20, C.noche, [1])
  l.rect(x, y, 26, 18, C.blanco)
  l.rect(x, y + 16, 26, 2, C.agua6)
  l.linea(x, y + 1, x + 12, y + 10, C.agua6)
  l.linea(x + 25, y + 1, x + 13, y + 10, C.agua6)
  figura(l, [[x + 1, y], [x + 25, y], [x + 13, y + 9]], luz)
  // Sello con una campanilla
  l.elipse(x + 13, y + 10, 5.4, 5.4, C.coral1)
  l.elipse(x + 12.6, y + 9.6, 4.6, 4.6, C.coral2)
  l.sprite(x + 11, y + 7, ['..a..', '.aaa.', '.aaa.', 'aaaaa', '..a..'], { a: C.blanco })
}
