// Portada de Canalizaciones: un pasillo de cristal bajo el mar. Las bandejas de cables se pierden al fondo, de donde
// sale la luz verde, y por fuera pasa una ballena.
import { peces } from '../../escenas.mjs'
import { azar, Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { velo } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS.canalizaciones
const [amarilloOscuro, amarilloMedio, amarillo] = TONOS['calculadora-electrica']
const [ANCHO, ALTO] = [480, 270]

/** Punto de fuga: aquí está la compuerta del fondo. */
const FUGA = [322, 150]
/** Medidas del pasillo, en anchos de medio pasillo desde el punto de fuga. */
const [TECHO, SUELO, BANDEJA, BORDE] = [0.92, 0.45, 0.23, 0.55]
/** Tamaño de cada arco en la pantalla: están a la misma distancia unos de otros. */
const ARCOS = Array.from({ length: 7 }, (_, i) => 400 / (i * 2 + 1.75))
const COMPUERTA = 27

const CABLES = [
  [C.coral0, C.coral1, C.coral2],
  [C.agua4, C.agua6, C.blanco],
  [amarilloOscuro, amarilloMedio, amarillo],
  [C.agua3, C.agua5, C.agua6],
  [sombra, medio, base]
]

export default function portada() {
  const l = new Lienzo(ANCHO, ALTO, C.agua3)
  mar(l)
  ballena(l, 341, 57)
  pasillo(l)
  compuerta(l)
  bobina(l, 336, 164)
  penumbra(l)
  velo(l, 206, 272)
  return l
}

function mar(l) {
  l.trama(0, 0, ANCHO, 150, C.agua4, (_x, y) => 1 - y / 130)
  l.trama(0, 80, ANCHO, 190, C.panel, (_x, y) => (y - 90) / 90)
  // Rayos de sol que bajan en diagonal
  for (const [x, ancho] of [[250, 16], [318, 10], [352, 22], [430, 14], [470, 24]])
    l.trama(0, 0, ANCHO, 150, C.agua5, (i, j) => (i > x - j * 0.4 && i < x + ancho - j * 0.4 ? 0.6 - j / 200 : 0))
  // Lomas y algas del fondo
  for (let x = 0; x < ANCHO; x++) l.rect(x, 136 + Math.round(5 * Math.sin(x / 17) + 3 * Math.sin(x / 7)), 1, 142, C.agua1)
  const r = azar(11)
  for (let i = 0; i < 44; i++) {
    const [x, alto, fase] = [230 + r() * 250, 10 + r() * 22, r() * 6]
    for (let j = 0; j < alto; j++) l.rect(x + Math.round(1.6 * Math.sin(j / 5 + fase)), 142 - j, j < alto * 0.6 ? 3 : 2, 1, j % 7 < 5 ? C.verde0 : C.verde1)
  }
  const banco = peces()
  for (const [x, y, tono, nado] of [[270, 84, 2, 0], [280, 90, 2, 1], [267, 95, 0, 2], [290, 82, 2, 2], [278, 101, 2, 0], [294, 96, 0, 1]]) l.pegar(banco.recorte(nado * 9, tono * 5, 9, 5), x, y)
}

/** Enorme y tranquila: nada hacia la izquierda y mira de reojo hacia dentro. */
function ballena(l, x, y) {
  const lomo = [[17, 22], [36, 22], [58, 24], [80, 22], [98, 14]]
  const en = (dx, dy) => lomo.map(([i, j]) => [x + i + dx, y + j + dy])
  const grosor = (t) => 17.5 * (1 - t ** 1.9) + 2.4
  const pala = (puntos, r, color) => l.trazo(puntos.map(([i, j]) => [x + i, y + j]), r, color)
  // Cola, en dos palas
  for (const [mas, color] of [[1, C.fondo], [0, C.agua5]]) {
    pala([[97, 15], [102, 6], [113, 0]], (t) => 5 - 3.4 * t + mas, color)
    pala([[97, 15], [108, 15], [118, 21]], (t) => 5 - 3.4 * t + mas, color)
  }
  l.trazo(en(0, 0), (t) => grosor(t) + 1, C.fondo)
  l.trazo(en(0, 0), grosor, C.agua6)
  l.trazo(en(0.6, 1.4), (t) => grosor(t) - 0.6, C.agua5)
  // Panza clara con surcos, recortada con el propio cuerpo, y la línea de la boca
  const boca = (i) => Math.round(i < 24 ? 25 + 4.5 * Math.sin((i / 24) * Math.PI) : 25 + (i - 24) * 0.28)
  const cuerpo = [C.agua5, C.agua6]
  for (let i = -2; i < 64; i++)
    for (let j = boca(i); j < 46; j++)
      if (cuerpo.includes(l.color(x + i, y + j))) {
        const surco = (j - Math.round(26 + i * 0.12)) % 4 === 3 && i > 3
        l.punto(x + i, y + j, j === boca(i) ? (i < 26 ? C.fondo : C.agua4) : surco || j > 38 ? C.agua6 : C.blanco)
      }
  l.trazo(en(1, 5).slice(2), (t) => 6 - 5 * t, C.agua4)
  // Ojo grande, mejilla y chorritos de luz en el lomo
  l.elipse(x + 24, y + 19, 4.4, 4.8, C.fondo)
  l.elipse(x + 24, y + 19, 3.6, 4, C.blanco)
  l.rect(x + 21, y + 17, 4, 5, C.noche)
  l.rect(x + 21, y + 17, 2, 2, C.blanco)
  l.rect(x + 28, y + 23, 4, 2, C.coral2)
  for (const [i, j] of [[12, 11], [17, 9], [44, 10], [51, 12], [47, 14]]) l.rect(x + i, y + j, 2, 1, C.agua6)
  // Aleta
  for (const [mas, color] of [[1, C.fondo], [0, C.agua4]]) pala([[44, 33], [51, 44], [63, 50]], (t) => 5.4 - 3.4 * t + mas, color)
  pala([[43, 32], [50, 43], [61, 49]], (t) => 3.4 - 2.4 * t, C.agua5)
}

/** Cada píxel mira en su dirección y se queda con lo primero que encuentra: bandeja, suelo, arco o cristal. */
function pasillo(l) {
  for (let y = 0; y < ALTO; y++)
    for (let x = 0; x < ANCHO; x++) {
      const [dx, dy] = [x - FUGA[0], y - FUGA[1]]
      const lado = Math.abs(dx)
      const pared = dy < 0 ? Math.hypot(dx, dy / TECHO) : lado
      const color = bandeja(dx, dy, x, y) ?? suelo(dx, dy, pared, x, y) ?? arco(dx, dy, pared) ?? bajoBandeja(dy, pared, x, y)
      if (color) l.punto(x, y, color)
    }
}

const trama = (x, y) => ([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(y & 3) * 4 + (x & 3)] + 0.5) / 16

function bandeja(dx, dy, x, y) {
  if (dy <= 0) return
  const s = dy / BANDEJA
  const donde = Math.abs(dx) / s
  if (s > COMPUERTA && donde >= BORDE && donde < 1) {
    const n = ((donde - BORDE - 0.03) / (0.97 - BORDE)) * CABLES.length
    if (n < 0) return base
    const [oscuro, tono, claro] = CABLES[Math.min(Math.floor(n), CABLES.length - 1)]
    const parte = n % 1
    // Bridas negras a distancias iguales
    if (Math.abs(((400 / s) % 1) - 0.3) < 0.035) return C.noche
    if (s < 70) return parte < 0.3 ? oscuro : tono
    return parte < 0.2 ? oscuro : parte < 0.42 ? claro : parte < 0.8 ? tono : oscuro
  }
  // Canto de la bandeja, perforado
  const canto = Math.abs(dx) / BORDE
  const altura = dy / canto
  if (canto > COMPUERTA && altura >= BANDEJA && altura < BANDEJA + 0.075) {
    if (altura < BANDEJA + 0.012) return luz
    if (canto > 60 && Math.abs(altura - BANDEJA - 0.045) < 0.012 && ((400 / canto) * 7) % 1 < 0.5) return C.noche
    return trama(x, y) < 1.2 - canto / 150 ? medio : sombra
  }
}

function suelo(dx, dy, pared, x, y) {
  const s = dy / SUELO
  if (dy <= 0 || s < pared || s < COMPUERTA) return
  const donde = Math.abs(dx) / s
  if (donde > 0.5) return C.noche
  if (donde > 0.46) return donde > 0.485 ? medio : base
  // Placas de la pasarela con el reflejo de la compuerta en el centro
  if ((400 / s) % 0.5 < 0.018 || donde < 0.006) return C.agua1
  if (trama(x, y) < 1.25 - donde * 3.4 - s / 260) return s < 75 ? medio : sombra
  return trama(x, y) < s / 330 ? C.agua1 : C.panel
}

function arco(dx, dy, pared) {
  for (const s of ARCOS) {
    const parte = (pared / s - 1) / 0.055
    if (parte < 0 || parte > 1) continue
    if (s < 60) return parte < 0.5 ? medio : C.agua1
    return parte < 0.2 ? luz : parte < 0.4 ? medio : parte < 0.85 ? C.panel : C.fondo
  }
}

function bajoBandeja(dy, pared, x, y) {
  if (dy / pared > BANDEJA) return trama(x, y) < 0.35 ? C.agua1 : C.fondo
}

function compuerta(l) {
  const [cx, cy] = FUGA
  const s = COMPUERTA
  for (let y = cy - s; y < cy + s * SUELO; y++)
    for (let x = cx - s; x <= cx + s; x++) {
      const d = y < cy ? Math.hypot(x - cx, (y - cy) / TECHO) : Math.abs(x - cx)
      if (d <= s) l.punto(x, y, d > s - 2 ? luz : d > s - 5 ? medio : sombra)
    }
  l.elipse(cx, cy - 6, 14, 14, medio)
  l.elipse(cx, cy - 6, 12.5, 12.5, base)
  l.elipse(cx, cy - 6, 10, 10, luz)
  l.elipse(cx, cy - 6, 6.5, 6.5, C.blanco)
  l.rect(cx - 12, cy - 7, 25, 1, medio)
  l.rect(cx, cy - 18, 1, 25, medio)
  // Resplandor
  l.trama(cx - 60, cy - 66, 121, 100, medio, (x, y) => (Math.hypot(x - cx, y - cy + 6) > s ? 0.5 - (Math.hypot(x - cx, y - cy + 6) - s) / 50 : 0))
}

/** Bajo el texto, el pasillo se queda sin luz: los arcos y los cables no compiten con las letras. */
function penumbra(l) {
  const apagado = {
    ...Object.fromEntries([luz, base, medio].map((color) => [color, sombra])),
    ...Object.fromEntries([amarillo, amarilloMedio].map((color) => [color, amarilloOscuro])),
    ...Object.fromEntries([C.coral2, C.coral1].map((color) => [color, C.coral0])),
    ...Object.fromEntries([C.blanco, C.agua6, C.agua5].map((color) => [color, C.agua3]))
  }
  for (let y = 0; y < ALTO; y++)
    for (let x = 0; x < 284; x++) if (trama(x, y) < (284 - x) / 24) l.punto(x, y, apagado[l.color(x, y)] ?? l.color(x, y))
}

/** De la bobina sale el cable que falta por tender. */
function bobina(l, x, y) {
  const suelto = [[x + 21, y + 32], [x + 8, y + 44], [x - 18, y + 43], [x - 30, y + 34], [x - 48, y + 33], [x - 62, y + 42]]
  l.trazo(suelto.map(([i, j]) => [i + 1, j + 2]), () => 1.6, C.noche)
  l.trazo(suelto, () => 1.6, C.coral1)
  l.trazo(suelto.map(([i, j]) => [i, j - 0.8]), () => 0.5, C.coral2)
  l.trama(x - 8, y + 34, 60, 10, C.noche, (i, j) => 1.6 - Math.hypot((i - x - 22) / 24, (j - y - 38) / 3.6))
  l.elipse(x + 26, y + 19, 13, 19, C.madera0)
  l.elipse(x + 25, y + 19, 12, 18, C.madera1)
  for (let i = 0; i < 14; i++) l.elipse(x + 24 - i, y + 19, 9, 14, i % 3 === 0 ? C.coral0 : i % 3 === 1 ? C.coral1 : C.coral2)
  l.elipse(x + 10, y + 19, 13, 19, C.madera0)
  l.elipse(x + 9.5, y + 18.5, 12, 18, C.madera3)
  l.elipse(x + 10, y + 19, 10.5, 16.5, C.madera2)
  l.elipse(x + 10, y + 19, 4, 6, C.madera0)
  l.elipse(x + 10.5, y + 19.5, 2.4, 4, C.noche)
  for (const [i, j] of [[10, 7], [10, 31], [3, 19], [17, 19]]) l.rect(x + i, y + j, 2, 2, C.coral3)
}
