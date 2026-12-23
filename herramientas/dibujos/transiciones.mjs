// Fotogramas de las transiciones de la app destacada, a prueba hasta elegir una.
import { azar, Lienzo } from './lienzo.mjs'
import { C } from './paleta.mjs'

const [ANCHO_OLA, ALTO_OLA, FOTOGRAMAS_OLA] = [424, 320, 4]

/** Ola que cruza la ventanilla de izquierda a derecha. Se alinea arriba y se recorta por abajo. */
export function transicionOla() {
  const fotogramas = Array.from({ length: FOTOGRAMAS_OLA }, (_, f) => {
    const l = new Lienzo(ANCHO_OLA, ALTO_OLA)
    const giro = (f / FOTOGRAMAS_OLA) * Math.PI * 2
    // La pared se curva hacia dentro bajo el labio y se adelanta en la base. Por detrás, el agua cae en cuesta.
    const frente = (y) => Math.min(396, 292 + 0.0052 * (y - 58) ** 2) + Math.sin(y / 9 + giro)
    const espalda = (y) => 88 * Math.exp(-y / 105) + 3 * Math.sin(y / 13 - giro) + 1.5 * Math.sin(y / 5 + giro)
    const tono = (s) => (s < 5 ? C.verde3 : s < 20 ? C.verde2 : s < 44 ? C.verde1 : s < 84 ? C.agua5 : s < 150 ? C.agua4 : C.agua3)
    for (let y = 0; y < ALTO_OLA; y++) {
      const [x0, x1] = [Math.round(espalda(y)), Math.round(frente(y))]
      for (let x = x0; x <= x1; x++) l.punto(x, y, tono(x1 - x))
    }
    // Pasos de un tono a otro, tramados
    for (const [desde, hasta, color] of [[20, 32, C.verde2], [44, 62, C.verde1], [84, 116, C.agua5], [150, 205, C.agua4]])
      l.trama(0, 0, ANCHO_OLA, ALTO_OLA, color, (x, y) => {
        const s = Math.round(frente(y)) - x
        return s < desde || s > hasta || x < espalda(y) ? 0 : 1 - (s - desde) / (hasta - desde)
      })
    // Vetas de agua que suben por la pared
    const r = azar(11)
    for (let i = 0; i < 52; i++) {
      const [s, y0, largo] = [9 + r() * 235, r() * ALTO_OLA, 12 + r() * 30]
      const color = s < 44 ? C.verde3 : s < 110 ? C.agua6 : C.agua5
      for (let j = 0; j < largo; j++) {
        const y = Math.round((y0 + j + (FOTOGRAMAS_OLA - f) * 6) % ALTO_OLA)
        const x = Math.round(frente(y) - s)
        if (x > espalda(y) + 10) l.rect(x, y, j > 4 && j < largo - 5 ? 2 : 1, 1, color)
      }
    }
    labio(l, f)
    espumaDetras(l, espalda, f)
    return l
  })
  return Lienzo.hoja([fotogramas])
}

/** El labio que rompe: sale por arriba, cae en gancho y acaba en garras de espuma. */
function labio(l, f) {
  const cae = Math.round(Math.sin((f / FOTOGRAMAS_OLA) * Math.PI * 2))
  const lomo = [[262, -14], [312, -8], [352, 10], [377, 36], [380, 62 + cae]]
  const grueso = (t) => 27 - 21 * t ** 1.2
  l.trazo(lomo, grueso, C.verde1)
  l.trazo(lomo.map(([x, y]) => [x + 2, y - 3]), (t) => grueso(t) * 0.8, C.verde2)
  l.trazo(lomo.map(([x, y]) => [x + 5, y - 7]), (t) => grueso(t) * 0.42, C.verde3)
  const r = azar(5)
  // Espuma sobre el lomo
  for (let i = 0; i <= 30; i++) {
    const t = i / 30
    const [x, y] = [330 + 66 * Math.sin((t * Math.PI) / 2), -8 + 66 * (1 - Math.cos((t * Math.PI) / 2)) + cae * t]
    const radio = 2.4 + r() * 3.4 + ((f + i) % 4 === 0 ? 1 : 0)
    l.elipse(x - 1, y + 2, radio, radio, C.agua6)
    l.elipse(x, y, radio, radio * 0.9, C.blanco)
  }
  // Garras en la punta
  for (const [x, y, dx, dy] of [[392, 58, 3, 15], [384, 64, -2, 18], [376, 64, -8, 15], [369, 60, -11, 9]]) {
    l.trazo([[x, y - 5 + cae], [x + dx * 0.3, y + dy * 0.5 + cae], [x + dx, y + dy + cae * 2]], (t) => 4.4 - 3.2 * t, C.agua6)
    l.trazo([[x + 1, y - 6 + cae], [x + 1 + dx * 0.3, y - 1 + dy * 0.5 + cae], [x + 1 + dx, y - 1 + dy + cae * 2]], (t) => 3.8 - 3.2 * t, C.blanco)
  }
  // Gotas que saltan
  for (let i = 0; i < 30; i++) {
    const [x, y, lado, paso] = [350 + r() * 62, 62 + r() * 90, r() < 0.4 ? 2 : 1, (f + Math.floor(r() * 4)) % 4]
    if (paso < 3 && l.color(Math.round(x), Math.round(y)) === undefined) l.rect(x, y + paso * 5, lado, lado, paso === 2 ? C.agua6 : C.blanco)
  }
}

/** Orla de espuma que se deshace al retirarse el agua. */
function espumaDetras(l, espalda, f) {
  const r = azar(23)
  for (let y = 0; y < ALTO_OLA; y++) {
    const x = Math.round(espalda(y))
    l.rect(x, y, 3 + Math.round(1.5 + 1.5 * Math.sin(y / 5 + f)), 1, C.blanco)
    l.rect(x + 9 + Math.round(2 * Math.sin(y / 8 - f)), y, 2, 1, C.agua6)
  }
  for (let i = 0; i < 90; i++) {
    const [y, lejos, fase] = [r() * ALTO_OLA, 2 + r() ** 2 * 34, Math.floor(r() * 4)]
    if ((f + fase) % 4 < 3) l.rect(espalda(y) - lejos, y, r() < 0.4 ? 2 : 1, 1, lejos < 14 ? C.blanco : C.agua6)
  }
}

const ANCHO_BURBUJAS = 256

/** Una burbuja. Si `hueca`, se ve lo que hay detrás. Da la vuelta por los lados para poder repetirse. */
function burbuja(l, x, y, radio, { hueca = false, vertical = false } = {}) {
  const pinta = new Lienzo(radio * 2 + 3, radio * 2 + 3)
  const c = radio + 1
  pinta.elipse(c, c, radio, radio, C.agua6)
  pinta.elipse(c, c, radio - 1, radio - 1, hueca ? undefined : C.agua4)
  if (!hueca && radio > 4) {
    pinta.elipse(c, c, radio - 1, radio - 1, C.agua5)
    pinta.elipse(c - 1, c - 1, radio - 2, radio - 2, C.agua4)
  }
  // Brillo arriba a la izquierda
  const b = Math.round(radio * 0.5)
  if (radio > 2) pinta.rect(c - b, c - b, radio > 6 ? 3 : 1, radio > 9 ? 2 : 1, C.blanco)
  if (radio > 6) pinta.rect(c - b - 1, c - b + 1, 1, 2, C.blanco)
  const [x0, y0] = [Math.round(x) - c, Math.round(y) - c]
  for (const dx of [-l.ancho, 0, l.ancho]) for (const dy of vertical ? [-l.alto, 0, l.alto] : [0]) l.pegar(pinta, x0 + dx, y0 + dy)
}

/** Masa de burbujas apretadas. Se repite a lo ancho y a lo alto. */
export function transicionBurbujas() {
  const l = new Lienzo(ANCHO_BURBUJAS, 128, C.agua3)
  const r = azar(41)
  for (const [cuantas, minimo, extra] of [[150, 3, 4], [70, 6, 5], [26, 10, 6]])
    for (let i = 0; i < cuantas; i++) burbuja(l, r() * l.ancho, r() * l.alto, Math.round(minimo + r() * extra), { vertical: true })
  return l
}

/** Borde de arriba, que se monta sobre la masa: burbujas que asoman y otras sueltas por delante. */
export function transicionBurbujasArriba() {
  const l = new Lienzo(ANCHO_BURBUJAS, 64)
  const r = azar(8)
  for (let i = 0; i < 22; i++) burbuja(l, r() * l.ancho, 3 + r() * 28, 1 + Math.round(r() * 3), { hueca: true })
  for (let x = 0; x < l.ancho; x += 9) burbuja(l, x + r() * 5, 38 + r() * 12, Math.round(6 + r() * 6))
  return l
}

/** Borde de abajo, que también se monta: las últimas ya son huecas y dejan ver la app nueva. */
export function transicionBurbujasAbajo() {
  const l = new Lienzo(ANCHO_BURBUJAS, 64)
  const r = azar(19)
  for (let i = 0; i < 26; i++) burbuja(l, r() * l.ancho, 34 + r() * 26, 1 + Math.round(r() * 4), { hueca: true })
  for (let x = 0; x < l.ancho; x += 14) burbuja(l, x + r() * 8, 26 + r() * 10, Math.round(4 + r() * 5), { hueca: true })
  for (let x = 0; x < l.ancho; x += 9) burbuja(l, x + r() * 5, 13 + r() * 9, Math.round(5 + r() * 6))
  return l
}
