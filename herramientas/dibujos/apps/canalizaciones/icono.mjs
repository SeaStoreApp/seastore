// Icono de Canalizaciones: el corte de un tubo redondo, con cinco cables dentro y su cobre a la vista.
import { Lienzo } from '../../lienzo.mjs'
import { C, TONOS } from '../../paleta.mjs'

const [sombra, medio, base, luz] = TONOS.canalizaciones
const [amarilloOscuro, amarilloMedio, amarillo] = TONOS['calculadora-electrica']

export default function icono() {
  const l = new Lienzo(64, 64)

  // Tubo: el canto en sombra asoma abajo a la derecha y la luz da en el borde de arriba a la izquierda
  l.elipse(32.5, 32.5, 31, 31, sombra)
  l.elipse(31, 31, 30.6, 30.6, medio)
  l.elipse(30, 30, 29.6, 29.6, luz)
  l.elipse(31, 31, 28.6, 28.6, base)
  // El filo de luz se acaba donde el borde empieza a girar hacia la sombra
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (x + y > 50 && l.color(x, y) === luz) l.punto(x, y, base)
  // Por dentro es al revés: sombra arriba y luz abajo a la derecha
  l.elipse(31.5, 31.5, 23.4, 23.4, luz)
  l.elipse(30.5, 30.5, 23, 23, sombra)
  l.elipse(31.5, 31.5, 22, 22, C.noche)

  cable(l, 22, 24, [C.coral0, C.coral1, C.coral2, C.coral3])
  cable(l, 41, 23, [C.agua4, C.agua5, C.agua6, C.blanco])
  cable(l, 46, 40, [amarilloOscuro, amarilloMedio, amarillo, C.blanco])
  cable(l, 18, 41, [C.agua4, C.agua6, C.blanco, C.blanco])
  cable(l, 32, 45, [sombra, medio, base, luz])
  return l
}

/** Funda de color y, en el centro, los hilos de cobre. */
function cable(l, cx, cy, [borde, oscuro, claro, brillo]) {
  l.elipse(cx, cy, 9, 9, borde)
  l.elipse(cx, cy, 8, 8, oscuro)
  l.elipse(cx - 0.6, cy - 0.6, 7.2, 7.2, claro)
  for (let a = 3.3; a < 4.6; a += 0.05) l.punto(cx - 0.6 + Math.cos(a) * 6.6, cy - 0.6 + Math.sin(a) * 6.6, brillo)
  l.elipse(cx, cy, 4.4, 4.4, borde)
  l.elipse(cx, cy, 3.5, 3.5, C.coral1)
  for (const [x, y] of [[-2, -1], [0, -2], [2, -1], [-1, 1], [1, 1]]) l.punto(cx + x, cy + y, C.coral3)
}
