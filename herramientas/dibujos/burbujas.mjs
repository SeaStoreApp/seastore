// Burbujas que suben y tapan la app destacada mientras se cambia por la siguiente.
import { azar, Lienzo } from './lienzo.mjs'
import { C } from './paleta.mjs'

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
