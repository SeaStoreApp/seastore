// Portada de Scratchy SEA: un cofre se abre en el fondo del mar y su brillo morado lanza monedas y cartas. Un pez curioso
// se ha llevado una moneda en la cabeza. Las cartas solo llevan conchas, anclas y peces.
import { peces } from '../../escenas.mjs'
import { azar, Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { figura, placa, velo } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['scratchy-sea']
const [oroOscuro, oroMedio, oro, oroLuz] = TONOS['calculadora-electrica']
const [ANCHO, ALTO] = [480, 270]

/** Boca del cofre: de aquí sale la luz. */
const LUZ = [362, 150]

export default function portada() {
  const l = new Lienzo(ANCHO, ALTO, C.panel)
  mar(l)
  brillo(l)
  suelo(l)
  cofre(l, 320, 150)
  vuelo(l)
  pez(l, 291, 137)
  velo(l, 206, 266)
  return l
}

function mar(l) {
  l.trama(0, 0, ANCHO, 120, C.agua3, (_x, y) => 1.1 - y / 90)
  l.trama(0, 90, ANCHO, 120, C.agua1, (_x, y) => (y - 100) / 90)
  for (const [x, ancho] of [[270, 12], [320, 20], [402, 14], [452, 26]]) l.trama(0, 0, ANCHO, 120, C.agua4, (i, j) => (i > x - j * 0.4 && i < x + ancho - j * 0.4 ? 0.7 - j / 130 : 0))
  // Barco hundido, al fondo
  figura(l, [[418, 128], [480, 112], [480, 190], [436, 190], [424, 160]], C.agua1)
  l.linea(444, 122, 432, 66, C.agua1, 3)
  l.linea(428, 88, 450, 82, C.agua1, 2)
  l.linea(470, 116, 462, 74, C.agua1, 3)
  l.linea(434, 70, 462, 80, C.agua1)
  l.linea(420, 130, 479, 115, C.agua3)
  for (const [x, y] of [[440, 142], [456, 138], [472, 134]]) l.elipse(x, y, 3, 3, C.fondo)
  // Lomas lejanas
  for (let x = 0; x < ANCHO; x++) {
    const y = 172 + Math.round(6 * Math.sin(x / 21) + 3 * Math.sin(x / 8))
    l.rect(x, y, 1, ALTO - y, C.fondo)
  }
  const banco = peces()
  for (const [x, y, nado] of [[284, 78, 0], [295, 84, 1], [282, 88, 2]]) l.pegar(banco.recorte(nado * 9, 0, 9, 5), x, y)
}

/** Haces que salen del cofre en abanico. */
function brillo(l) {
  const [cx, cy] = LUZ
  const en = (x, y) => [Math.hypot(x - cx, y - cy), Math.atan2(cy - y, x - cx)]
  l.trama(200, 0, 280, 200, sombra, (x, y) => {
    const [d, a] = en(x, y)
    return Math.sin(a * 11 + 0.6) > 0.1 && a > 0.12 && a < 3.02 ? 1.15 - d / 128 : 0.95 - d / 92
  })
  l.trama(200, 0, 280, 200, medio, (x, y) => {
    const [d, a] = en(x, y)
    return Math.sin(a * 11 + 0.6) > 0.35 && a > 0.12 && a < 3.02 ? 0.9 - d / 92 : 0.7 - d / 60
  })
  l.trama(200, 0, 280, 200, base, (x, y) => 0.85 - en(x, y)[0] / 46)
}

function suelo(l) {
  const alto = (x) => 190 + Math.round(3 * Math.sin(x / 19 + 1) + 1.6 * Math.sin(x / 7))
  for (let x = 0; x < ANCHO; x++) {
    l.rect(x, alto(x), 1, ALTO, C.madera1)
    l.rect(x, alto(x), 1, 1, C.madera3)
  }
  const dentro = (x, y) => y > alto(x)
  l.trama(0, 186, ANCHO, 84, C.madera0, (x, y) => (dentro(x, y) ? (y - 200) / 60 : 0))
  l.trama(200, 186, 280, 60, C.madera2, (x, y) => (dentro(x, y) ? 1.3 - Math.hypot((x - 360) * 0.5, (y - 198) * 2) / 56 : 0))
  l.trama(200, 186, 280, 60, medio, (x, y) => (dentro(x, y) ? 0.75 - Math.hypot((x - 360) * 0.5, (y - 197) * 2.4) / 44 : 0))
  const r = azar(12)
  for (let i = 0; i < 46; i++) l.rect(200 + r() * 280, 204 + r() * 60, 5 + r() * 14, 1, r() < 0.4 ? C.madera3 : C.madera0)
  // Coral, algas y piedras a los lados, para encuadrar
  for (const [x, y, n] of [[430, 204, 1], [448, 198, 1.4], [264, 200, 0.9]]) coral(l, x, y, n)
  for (const [x, y, h, f] of [[272, 202, 34, 0], [278, 204, 22, 2], [462, 200, 52, 1], [470, 202, 38, 3], [455, 204, 26, 5]])
    for (let j = 0; j < h; j++) l.rect(x + Math.round(2.4 * Math.sin(j / 6 + f)), y - j, j < h * 0.6 ? 4 : 2, 1, j % 8 < 5 ? C.verde0 : C.verde1)
  for (const [x, y, rx] of [[416, 212, 12], [286, 214, 9], [444, 216, 16]]) {
    l.elipse(x, y, rx, rx * 0.5, C.noche)
    l.elipse(x - 1, y - 1, rx - 1, rx * 0.5 - 1, C.agua3)
    l.elipse(x - 2, y - 2, rx * 0.6, rx * 0.25, C.agua4)
  }
}

function coral(l, x, y, n) {
  const rama = (puntos, r, color) => l.trazo(puntos.map(([i, j]) => [x + i * n, y + j * n]), () => r * n, color)
  for (const [mas, color] of [[1, C.noche], [0, C.coral1]]) {
    rama([[0, 0], [0, -10], [-1, -20]], 2 + mas, color)
    rama([[0, -7], [-6, -11], [-7, -18]], 1.6 + mas, color)
    rama([[0, -10], [6, -14], [7, -22]], 1.6 + mas, color)
  }
  rama([[-0.7, -1], [-0.8, -10], [-1.6, -20]], 0.7, C.coral2)
}

function moneda(l, x, y, rx, ry = rx) {
  l.elipse(x + 0.6, y + 0.6, rx + 0.8, ry + 0.8, oroOscuro)
  l.elipse(x - 0.4, y - 0.4, rx, ry, oroLuz)
  l.elipse(x + 0.2, y + 0.2, rx - 0.6, ry - 0.6, oro)
  if (rx > 3) l.elipse(x + 0.2, y + 0.2, rx * 0.5, ry * 0.5, oroMedio)
}

function cofre(l, x, y) {
  const ancho = 84
  l.trama(x - 12, y + 40, 112, 12, C.noche, (i, j) => 1.6 - Math.hypot((i - x - 44) / 50, (j - y - 45) / 4))
  // Tapa abierta hacia atrás: se le ve el interior, encendido
  for (let j = 0; j < 36; j++) {
    const c = Math.round(9 * (1 - Math.sin((Math.min(1, j / 14) * Math.PI) / 2)))
    l.rect(x - 1 + c, y - 32 + j, ancho + 2 - c * 2, 1, C.noche)
    l.rect(x + c, y - 32 + j, ancho - c * 2, 1, j < 1 ? oroLuz : oro)
    if (j > 1) l.rect(x + c, y - 32 + j, ancho - c * 2, 1, C.madera2)
    if (j > 4) l.rect(x + 5 + c, y - 32 + j, ancho - 10 - c * 2, 1, sombra)
    for (const dx of [14, ancho - 20]) l.rect(x + dx, y - 32 + j, 6, 1, j > 4 ? oroOscuro : j < 2 ? oroLuz : oro)
  }
  l.trama(x + 5, y - 26, ancho - 10, 32, medio, (i, j) => 1.25 - Math.hypot((i - LUZ[0]) * 0.55, j - LUZ[1] - 2) / 30)
  l.trama(x + 5, y - 26, ancho - 10, 32, base, (i, j) => 1.1 - Math.hypot((i - LUZ[0]) * 0.6, j - LUZ[1] - 2) / 20)
  l.trama(x + 5, y - 20, ancho - 10, 26, luz, (i, j) => 1.05 - Math.hypot((i - LUZ[0]) * 0.55, j - LUZ[1] - 3) / 13)
  // Montón de monedas que rebosa
  const r = azar(40)
  for (let f = 0; f < 4; f++)
    for (let i = 0; i < 11 - f * 2; i++) moneda(l, x + 11 + f * 6 + i * 6.3 + r() * 2, y + 5 - f * 3 + r() * 1.6, 4, 2.4)
  // Caja
  placa(l, x - 3, y + 5, ancho + 6, 42, C.noche, [1])
  l.rect(x - 2, y + 6, ancho + 4, 40, C.madera2)
  for (const j of [17, 28, 39]) {
    l.rect(x - 2, y + j, ancho + 4, 1, C.madera0)
    l.rect(x - 2, y + j + 1, ancho + 4, 1, C.madera3)
  }
  l.trama(x - 2, y + 10, ancho + 4, 36, C.madera1, (i, j) => (i - x - 30) / 90 + (j - y - 20) / 70)
  l.rect(x - 2, y + 6, ancho + 4, 5, oro)
  l.rect(x - 2, y + 6, ancho + 4, 1, oroLuz)
  l.rect(x - 2, y + 10, ancho + 4, 1, oroOscuro)
  l.rect(x - 2, y + 42, ancho + 4, 4, oroMedio)
  l.rect(x - 2, y + 42, ancho + 4, 1, oro)
  for (const dx of [-2, 14, ancho - 20, ancho - 4]) {
    l.rect(x + dx, y + 6, 6, 40, oroMedio)
    l.rect(x + dx, y + 6, 5, 40, oro)
    l.rect(x + dx, y + 6, 1, 40, oroLuz)
    for (const j of [13, 24, 35]) l.rect(x + dx + 2, y + j, 2, 2, oroOscuro)
  }
  // Cerradura
  l.elipse(x + 42, y + 18, 9, 9, C.noche)
  l.elipse(x + 42, y + 18, 8, 8, oroMedio)
  l.elipse(x + 41.5, y + 17.5, 7, 7, oro)
  l.elipse(x + 42, y + 16, 2.4, 2.4, C.noche)
  l.rect(x + 41, y + 18, 3, 5, C.noche)
  l.rect(x + 37, y + 13, 3, 1, oroLuz)
  // Las que ya han caído a la arena
  for (const [i, j] of [[-16, 48], [-8, 51], [18, 52], [27, 50], [66, 53], [93, 48], [102, 51]]) moneda(l, x + i, y + j, 4.4, 2.4)
  moneda(l, x + 97, y + 42, 4.6)
}

const DIBUJOS = {
  concha: ['....aaa....', '..aababaa..', '.ababababa.', 'abababababa', 'abababababa', '.ababababa.', '..abababa..', '...ababa...', '..aaaaaaa..'],
  ancla: ['....aaa....', '....a.a....', '....aaa....', '..aaaaaaa..', '.....a.....', '.....a.....', 'a....a....a', 'aa...a...aa', '.aaaaaaaaa.', '...aaaaa...'],
  pez: ['...........', '...aaaa...a', '.aaaaaaa.aa', 'aabaaaaaaaa', 'aaaaaaaaaaa', '.aaaaaaa.aa', '...aaaa...a']
}

/** Carta inclinada: el borde gira y el dibujo se queda recto, para que se lea. */
function carta(l, cx, cy, giro, dibujo, colores) {
  const [cos, sen] = [Math.cos(giro), Math.sin(giro)]
  const esquinas = (w, h, dx = 0, dy = 0) => [[-w, -h], [w, -h], [w, h], [-w, h]].map(([u, v]) => [cx + dx + u * cos - v * sen, cy + dy + u * sen + v * cos])
  figura(l, esquinas(11.5, 15.5), C.noche)
  figura(l, esquinas(10.5, 14.5), C.blanco)
  figura(l, esquinas(8.8, 12.8), base)
  figura(l, esquinas(7.8, 11.8), C.blanco)
  const filas = DIBUJOS[dibujo]
  l.sprite(Math.round(cx) - 5, Math.round(cy - filas.length / 2), filas, colores)
}

function vuelo(l) {
  carta(l, 330, 92, -0.3, 'concha', { a: C.coral2, b: C.coral3 })
  carta(l, 366, 78, 0.12, 'ancla', { a: C.agua4 })
  carta(l, 402, 100, 0.42, 'pez', { a: C.verde1, b: C.noche })
  for (const [x, y, rx, ry] of [[349, 104, 5, 5], [312, 116, 4, 5], [385, 122, 5, 3.4], [348, 70, 3.6, 5], [390, 72, 5, 5], [422, 122, 5, 4], [368, 108, 3, 5], [330, 124, 4.4, 3], [424, 82, 3, 4.4]]) moneda(l, x, y, rx, ry)
  // Destellos y burbujas
  for (const [x, y] of [[354, 90], [384, 94], [340, 114], [410, 126], [316, 78], [404, 72]]) l.sprite(x - 2, y - 2, ['..a..', '..a..', 'aabaa', '..a..', '..a..'], { a: luz, b: C.blanco })
  for (const [x, y] of [[309, 100], [313, 92], [308, 84], [434, 100], [438, 90]]) l.sprite(x, y, ['.aa.', 'a..a', 'a..a', '.aa.'], { a: C.agua6 })
}

/** Rechoncho y sorprendido: mira hacia arriba, a la moneda que le ha caído encima. */
function pez(l, cx, cy) {
  const con = (dibujar) => {
    dibujar(1.1, C.noche)
    dibujar(0)
  }
  // Cola y aletas
  con((mas, borde) => {
    l.trazo([[cx - 14, cy], [cx - 20, cy - 5], [cx - 25, cy - 10]], (t) => 2 + 2 * t + mas, borde ?? C.coral1)
    l.trazo([[cx - 14, cy], [cx - 20, cy + 5], [cx - 25, cy + 9]], (t) => 2 + 2 * t + mas, borde ?? C.coral1)
    l.trazo([[cx - 8, cy - 11], [cx - 4, cy - 14], [cx + 2, cy - 13]], () => 2.4 + mas, borde ?? C.coral1)
    l.trazo([[cx - 3, cy + 11], [cx - 6, cy + 15]], () => 2.2 + mas, borde ?? C.coral1)
  })
  con((mas, borde) => l.elipse(cx, cy, 16 + mas, 12.4 + mas, borde ?? C.coral1))
  l.elipse(cx, cy - 1, 15.4, 11, C.coral2)
  // Franjas claras y panza
  for (let y = -13; y < 13; y++)
    for (let x = -16; x < 17; x++) {
      const franja = Math.abs(x + 7 - Math.sqrt(Math.max(0, 150 - y * y)) * 0.22) < 1.9
      if (franja && [C.coral1, C.coral2].includes(l.color(cx + x, cy + y))) l.punto(cx + x, cy + y, C.blanco)
    }
  l.elipse(cx - 1, cy - 8, 5, 1.2, C.coral3)
  // Aleta de este lado
  l.trazo([[cx - 3, cy + 3], [cx - 8, cy + 6]], (t) => 2 + 2 * t, C.coral0)
  l.trazo([[cx - 3, cy + 2.4], [cx - 8, cy + 5]], (t) => 1.6 + 1.8 * t, C.coral3)
  // Ojo hacia la moneda y boca abierta
  l.elipse(cx + 8, cy - 3, 5.4, 5.8, C.noche)
  l.elipse(cx + 8, cy - 3, 4.4, 4.8, C.blanco)
  l.rect(cx + 6, cy - 8, 4, 5, C.noche)
  l.rect(cx + 6, cy - 7, 2, 2, C.blanco)
  l.elipse(cx + 14, cy + 4, 2, 2.2, C.noche)
  l.punto(cx + 14, cy + 5, C.coral0)
  l.rect(cx + 6, cy + 5, 4, 2, C.coral3)
  // Moneda en equilibrio
  moneda(l, cx + 4, cy - 19, 6.6)
  l.linea(cx + 1, cy - 22, cx + 3, cy - 24, C.blanco)
}
