// Icono de Scratchy SEA: un rasca inclinado, a medio rascar, y la moneda con la que se rasca asomando por un lado.
import { Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'

const [sombra, medio, base, luz] = TONOS['scratchy-sea']
const [oroOscuro, oroMedio, oro, oroLuz] = TONOS['calculadora-electrica']

const CONCHA = [
  '......ccc......',
  '...cccabaccc...',
  '..cbabbabbabc..',
  '.cbbabbabbabbc.',
  '.cabbabbabbabc.',
  'cbabbabbabbabbc',
  'cbbabbababbabbc',
  'cabbabababbabbc',
  '.cabbababababc.',
  '..ccabababacc..',
  '....cababac....',
  '...cbbbbbbbc...',
  '...ccccccccc...'
]

export default function icono() {
  const l = new Lienzo(64, 64)
  const [cx, cy, giro] = [27.5, 31.5, -0.24]
  const [cos, sen] = [Math.cos(giro), Math.sin(giro)]

  // Papel: media anchura 19 y media altura 27, con los bordes de arriba y abajo dentados
  const papel = (dx, dy, color) => {
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++) {
        const [i, j] = [x - cx - dx, y - cy - dy]
        const [u, v] = [i * cos + j * sen, -i * sen + j * cos]
        const diente = Math.abs((((u + 40) % 6) + 6) % 6 - 3) * 0.7
        if (Math.abs(u) < 19.5 && Math.abs(v) < 27.5 - diente) {
          const c = color(u, v)
          if (c) l.punto(x, y, c)
        }
      }
  }
  papel(2, 1.6, () => sombra)
  papel(0, 0, (u, v) => {
    if (u < -18.2) return luz
    if (u > 17.8) return medio
    // Cabecera con dos olas
    if (v < -13) {
      const ola = -19 + 1.8 * Math.sin(u / 2.6)
      return v > ola && v < ola + 2.6 ? C.blanco : base
    }
    // Zona de rascar: la capa plateada con el dibujo a la vista donde ya se ha rascado
    if (Math.abs(u) < 15.5 && v < 17) {
      if (Math.abs(u) > 14.2 || v < -11.7 || v > 15.7) return sombra
      // La capa se retira en diagonal, con las marcas de cada pasada de la moneda
      const pasada = Math.abs((((u - v + 60) % 7) + 7) % 7 - 3.5)
      const borde = u + v * 1.1 - 9 + pasada * 1.3
      if (borde < 0) return luz
      if (borde < 1.6) return C.agua5
      return Math.floor(u - v + 60) % 7 < 1 ? C.blanco : C.agua6
    }
    if (v > 19.5 && v < 21.6 && Math.abs(u) < 11) return sombra
    return base
  })
  l.sprite(16, 23, CONCHA, { a: C.coral1, b: C.coral2, c: C.coral0 })

  // Moneda con un ancla
  const [mx, my] = [49, 49]
  l.elipse(mx, my, 14.4, 14.4, C.noche)
  l.elipse(mx, my, 13.6, 13.6, oroOscuro)
  l.elipse(mx - 0.8, my - 0.8, 12.6, 12.6, oroLuz)
  l.elipse(mx, my, 12, 12, oro)
  l.elipse(mx, my, 9.6, 9.6, oroMedio)
  l.elipse(mx + 0.6, my + 0.6, 8.8, 8.8, oro)
  l.sprite(mx - 6, my - 7, ['.....aaa.....', '.....a.a.....', '.....aaa.....', '......a......', '...aaaaaaa...', '......a......', '......a......', '.a....a....a.', 'aaa...a...aaa', '.aa...a...aa.', '..aaaaaaaaa..', '....aaaaa....'], { a: oroOscuro })
  return l
}
