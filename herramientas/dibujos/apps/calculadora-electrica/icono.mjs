// Icono de la Calculadora eléctrica: alta y estrecha, con el rayo cayendo sobre el mar de su pantalla.
import { Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'
import { placa } from '../../piezas.mjs'

const [sombra, medio, base, luz] = TONOS['calculadora-electrica']

const RAYO = [
  '........aaaaaa',
  '.......abbbbc.',
  '......abbbbc..',
  '......abbbc...',
  '.....abbbbc...',
  '.....abbbc....',
  '....abbbbc....',
  '....abbbbaaaaa',
  '...abbbbbbbbc.',
  '...cccabbbbc..',
  '.....abbbbc...',
  '.....abbbc....',
  '....abbbc.....',
  '....abbc......',
  '...abbc.......',
  '...abc........',
  '..abc.........',
  '..cc..........'
]

export default function icono() {
  const l = new Lienzo(64, 64)

  // Cuerpo: canto derecho e inferior en sombra, cara y filo de luz arriba y a la izquierda
  placa(l, 10, 0, 45, 64, sombra, [4, 2, 1, 1])
  placa(l, 10, 0, 43, 61, luz, [4, 2, 1, 1])
  placa(l, 12, 2, 41, 59, medio, [3, 1, 1])
  placa(l, 12, 2, 39, 57, base, [3, 1, 1])

  // Pantalla hundida
  placa(l, 15, 6, 33, 25, sombra, [1])
  placa(l, 16, 7, 32, 24, medio, [1])
  l.rect(16, 7, 31, 23, C.noche)
  l.trama(16, 7, 31, 23, sombra, (x, y) => 1 - Math.hypot(x - 31, y - 16) / 15)
  for (let x = 16; x < 47; x++) {
    const y = 25 + Math.round(Math.sin((x - 15) / 2.4))
    l.rect(x, y, 1, 30 - y, C.verde1)
    l.punto(x, y, C.verde3)
  }
  l.sprite(24, 8, RAYO, { a: C.blanco, b: luz, c: base })
  for (const [x, y] of [[20, 21], [22, 23], [33, 22], [35, 20]]) l.punto(x, y, C.verde3)

  // Teclas: tres columnas y la de resultado, en coral
  const tecla = (x, y, ancho, alto, cara, brillo, canto) => {
    placa(l, x, y, ancho, alto + 2, sombra, [1])
    placa(l, x, y, ancho, alto + 1, canto, [1])
    placa(l, x, y, ancho, alto, cara, [1])
    l.rect(x + 1, y, ancho - 2, 1, brillo)
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 3; i++) if (i < 2 || j < 1) tecla(15 + i * 11, 34 + j * 8, 9, 4, C.blanco, C.blanco, C.agua6)
  tecla(37, 42, 9, 12, C.coral2, C.coral3, C.coral1)
  return l
}
