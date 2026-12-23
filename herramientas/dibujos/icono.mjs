// Icono de SeaStore para Windows: la S en forma de ola, sin texto. Cada tamaño está dibujado aparte, píxel
// a píxel, y no se reduce de otro mayor.
import { Buffer } from 'node:buffer'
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

/** Archivo .ico con los tamaños dibujados y el de 256. */
export function ico() {
  const imagenes = [...TAMANOS.map((lado) => ({ lado, datos: mapaDeBits(icono(lado)) })), { lado: 256, datos: icono(32, 8).png() }]
  const cabecera = Buffer.alloc(6 + 16 * imagenes.length)
  cabecera.writeUInt16LE(1, 2) // tipo: icono
  cabecera.writeUInt16LE(imagenes.length, 4)
  let posicion = cabecera.length
  imagenes.forEach(({ lado, datos }, i) => {
    const ficha = 6 + 16 * i
    cabecera.set([lado % 256, lado % 256], ficha) // 256 se escribe como 0
    cabecera.writeUInt16LE(1, ficha + 4)
    cabecera.writeUInt16LE(32, ficha + 6)
    cabecera.writeUInt32LE(datos.length, ficha + 8)
    cabecera.writeUInt32LE(posicion, ficha + 12)
    posicion += datos.length
  })
  return Buffer.concat([cabecera, ...imagenes.map(({ datos }) => datos)])
}

/** Los tamaños pequeños van sin comprimir, que es lo que entienden todos los programas de Windows. */
function mapaDeBits({ ancho, alto, pixeles }) {
  const filaMascara = Math.ceil(ancho / 32) * 4
  const datos = Buffer.alloc(40 + ancho * alto * 4 + filaMascara * alto)
  datos.writeUInt32LE(40, 0)
  datos.writeInt32LE(ancho, 4)
  datos.writeInt32LE(alto * 2, 8) // color y máscara
  datos.writeUInt16LE(1, 12)
  datos.writeUInt16LE(32, 14)
  pixeles.forEach((color, i) => {
    const [x, y] = [i % ancho, alto - 1 - Math.floor(i / ancho)] // de abajo arriba
    if (color === undefined) datos[40 + ancho * alto * 4 + y * filaMascara + (x >> 3)] |= 0x80 >> (x & 7)
    else datos.writeUInt32LE(parseInt(`ff${color.slice(1)}`, 16), 40 + (y * ancho + x) * 4)
  })
  return datos
}
