// Icono de SeaStore para Windows: la S en forma de ola, sin texto. Cada tamaño está dibujado aparte, píxel
// a píxel, y no se reduce de otro mayor. Todavía no se usa en ningún sitio: falta aprobarlo.
import { Lienzo } from './lienzo.mjs'
import { C } from './paleta.mjs'

// o: borde · n: fondo marino · V, v, l: agua en sombra, normal y con luz · b: espuma
const COLORES = { o: C.agua5, n: C.fondo, V: C.verde1, v: C.verde2, l: C.verde3, b: C.blanco }

const DIBUJOS = {
  16: [
    '.oooooooooooooo.',
    'onnnnnnnnnnnnnno',
    'onnnnbbbbbnnnnno',
    'onnbbvvvvvbbnnno',
    'onnbvvvVVvvvbnno',
    'onnvvvnnnnnvVnno',
    'onnVvvvvnnnbnnno',
    'onnnVvvvvvnnbnno',
    'onnnnVVvvvvvnnno',
    'onnnnnnnVvvvVnno',
    'onnnnnnnnnvvVnno',
    'onnnnnnnnvvvVnno',
    'onvvvvvvvvvVnnno',
    'onVVVVVVVVVnnnno',
    'onnnnnnnnnnnnnno',
    '.oooooooooooooo.'
  ],
  24: [
    '..oooooooooooooooooooo..',
    '.onnnnnnnnnnnnnnnnnnnno.',
    'onnnnnnnnbbbbbbnnnnnnnno',
    'onnnnnnbbbbvvbbbbnnnnnno',
    'onnnnnbbbvvvvvvvbbnnnnno',
    'onnnnbbvvvvvvvvvvbbnnnno',
    'onnnbbvvvvVVVVVvvvbVnnno',
    'onnnbbvvvVnnnnnVvvvVnnno',
    'onnnbvvvvnnnnnnnnvvVnnno',
    'onnnvvvvvnnnnnnnnvvVnnno',
    'onnnVvvvvvnnnnnnnbVnnnno',
    'onnnVvvvvvvvnnnnbnbnnnno',
    'onnnnVvvvvllvvnnnnnbnnno',
    'onnnnnVvvvvvllvvnnnnnnno',
    'onnnnnnVVvvvvvllvvnnnnno',
    'onnnnnnnnVVVvvvvlvVnnnno',
    'onnnnnnnnnnnVVvvvvVnnnno',
    'onnnnnnnnnnnnnnvvvVnnnno',
    'onnnnnnnnnnnnnvvvvVnnnno',
    'onnvvvvvvvvvvvvvvVVnnnno',
    'onnvvvvvvvvvvvvvvVnnnnno',
    'onnVVVVVVVVVVVVVVnnnnnno',
    '.onnnnnnnnnnnnnnnnnnnno.',
    '..oooooooooooooooooooo..'
  ],
  32: [
    '..oooooooooooooooooooooooooooo..',
    '.onnnnnnnnnnnnnnnnnnnnnnnnnnnno.',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnno',
    'onnnnnnnnnnnbbbbbbbbbnnnnnnnnnno',
    'onnnnnnnnnbbbbbbbbbbbbbbnnnnnnno',
    'onnnnnnnnbbbbvvvvvvvvbbbbbnnnnno',
    'onnnnnnbbbbvvvvvvvvvvvvbbbbVnnno',
    'onnnnnbbbbvvvvVVVVVVVVVvvvbVnnno',
    'onnnnnbbbvvvVVVVnnnnnnnVVvvvVnno',
    'onnnnbbbvvvvVnnnnnnnnnnnnVvvVnno',
    'onnnnbbvvvvVnnnnnnnnnnnnnvvvVnno',
    'onnnnnVvvvvvVnnnnnnnnnnnnbvVnnno',
    'onnnnnVvvvvvvVnnnnnnnnnnbbbnnnno',
    'onnnnnnVvvvvvvvvvVnnnnnbnbbnnnno',
    'onnnnnnvvvvvvvvvlllvvnnnnnbnnnno',
    'onnnnnnnVvvvvvvvllllvVnnbnnnnnno',
    'onnnnnnnnVVvvvvvvvvlllnnnnnbnnno',
    'onnnnnnnnnVVVVVvvvvvvllvVnnnnnno',
    'onnnnnnnnnnnnVVVVVvvvvllvVnnnnno',
    'onnnnnnnnnnnnnnnnVVVvvvvlVVnnnno',
    'onnnnnnnnnnnnnnnnnnVVVvvvVVnnnno',
    'onnnnnnnnnnnnnnnnnnnnVvvvVVnnnno',
    'onnnnnnnnnnnnnnnnnnnvvvvvVVnnnno',
    'onnnnvvvvvvvvvvvvvvvvvvvvVVnnnno',
    'onnbbvvvvvvvvvvvvvvvvvvbbVnnnnno',
    'onnbbbbvvvvvvvvvvvvvvbbbbbnnnnno',
    'onnnVbbVVVVVVVVVVVVVVbbbbVnnnnno',
    'onnnnnVVVVVVVVVVVVVVVnnbbnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnno',
    '.onnnnnnnnnnnnnnnnnnnnnnnnnnnno.',
    '..oooooooooooooooooooooooooooo..'
  ],
  48: [
    '....oooooooooooooooooooooooooooooooooooooooo....',
    '...onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno...',
    '..onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno..',
    '.onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno.',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnbbbbbbbbbnnnnnnnnnnnnnnnnno',
    'onnnnnnnnnnnnnnnnnbbbbbbbbbbbbbbbbbnnnnnnnnnnnno',
    'onnnnnnnnnnnnnnnbbbbbbbbbbbbbbbbbbbbbnnnnnnnnnno',
    'onnnnnnnnnnnnnbbbbbbbvvvvvvvvvvbbbbbbbbnnnnnnnno',
    'onnnnnnnnnnnbbbbbbvvvvvvvvvvvvvvvbbbbbbbnnnnnnno',
    'onnnnnnnnnnbbbbbvvvvvvvvvvVVVVVVvvvvbbbbbnnnnnno',
    'onnnnnnnnnbbbbbvvvvvvvVVVVVVVVVVVVvvvvbbbVnnnnno',
    'onnnnnnnnnbbbbvvvvvvVVVVVVVnnnnnVVVvvvvbbvVnnnno',
    'onnnnnnnnbbbbbvvvvvVVVVnnnnnnnnnnnnnVVvvvvVnnnno',
    'onnnnnnnnbbbbvvvvvVVVnnnnnnnnnnnnnnnnVVvvvVnnnno',
    'onnnnnnnnbbbvvvvvVVVnnnnnnnnnnnnnnnnnnnvvvVnnnno',
    'onnnnnnnnbbbvvvvvVVnnnnnnnnnnnnnnnnnnnnvvvVnnnno',
    'onnnnnnnnbbvvvvvvvVnnnnnnnnnnnnnnnnnnnvvvVVnnnno',
    'onnnnnnnnnVvvvvvvvVVnnnnnnnnnnnnnnnnbvvvVVVnnnno',
    'onnnnnnnnnVvvvvvvvvvVnnnnnnnnnnnnnnnbbbvVVnnnnno',
    'onnnnnnnnnVVvvvvvvvvvvvVVnnnnnnnnnnbbbbbVnnnnnno',
    'onnnnnnnnnnVvvvvvvvvvvvvvvVVnnnnnnnbbnbbbnnnnnno',
    'onnnnnnnnnnVVvvvvvvvvvvlvvvvvVnnnnbbnnbnbbnnnnno',
    'onnnnnnnnnnnVVvvvvvvvvvvlllvvvvVnnbnnbbnnbnnnnno',
    'onnnnnnnnnnnnVVvvvvvvvvvvvvlllvvvVnnnbbnnnnnnnno',
    'onnnnnnnnnnnnnVVVVvvvvvvvvvvvvllvvvVnnnnbnnnnnno',
    'onnnnnnnnnnnnnnVVVVVVvvvvvvvvvvvllvllnnnnnnnnnno',
    'onnnnnnnnnnnnnnnnVVVVVVVVvvvvvvvvllvlVnnnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnVVVVVVvvvvvvvllvvVnnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnVVVVVvvvvvvvlvVVnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnVVVVvvvvvvvVVnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnVVVVvvvvvVVnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnVVvvvvvVVnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnvvvvvVVnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnvvvvvvvVVnnnnnnno',
    'onnnnnnnvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvVVnnnnnnno',
    'onnnnnbbvvvvvvvvvvvvvvvvvvvvvvvvvvvvbbVVnnnnnnno',
    'onnnnnbbbbvvvvvvvvvvvvvvvvvvvvvvvbbbbbbVnnnnnnno',
    'onnnnnbbbbbbvvvvvvvvvvvvvvvvvvvbbbbbbbbbnnnnnnno',
    'onnnnnnVbbbVVvvvvvvvvvvvvvvvvvvbbbbbbbbbbnnnnnno',
    'onnnnnnnnVVVVVVVVVVVVVVVVVVVVVVVVbbbbbnnnnnnnnno',
    'onnnnnnnnVVVVVVVVVVVVVVVVVVVVVVVVVVnnnnnnnnnnnno',
    'onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno',
    '.onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno.',
    '..onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno..',
    '...onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnno...',
    '....oooooooooooooooooooooooooooooooooooooooo....'
  ]
}

/** Tamaños dibujados a mano. */
export const TAMANOS = Object.keys(DIBUJOS).map(Number)

/** El icono de un tamaño dibujado, ampliado un número entero de veces. El de 256 es `icono(32, 8)`. */
export function icono(tamano, veces = 1) {
  const l = new Lienzo(tamano * veces, tamano * veces)
  DIBUJOS[tamano].forEach((fila, y) =>
    [...fila].forEach((letra, x) => {
      if (letra in COLORES) l.rect(x * veces, y * veces, veces, veces, COLORES[letra])
    })
  )
  return l
}
