// Burbujas que suben mientras se espera a la Microsoft Store. SeaStore no sabe cuánto falta, así que siempre hay las
// mismas y ninguna se llena ni avanza: que nada parezca un porcentaje.
import { Lienzo } from '../lienzo.mjs'
import { C } from '../paleta.mjs'

const [LADO, CUANTOS] = [32, 6]
const COLORES = { b: C.verde2, d: C.verde1, o: C.verde0, w: C.blanco, g: C.verde3 }

/** De la más pequeña, recién salida, a la más grande. */
const TAMANOS = [
  ['bb', 'bd'],
  ['.b.', 'bwd', '.d.'],
  ['.bbb.', 'bwood', 'boood', 'boood', '.ddd.'],
  ['..bbb..', '.booob.', 'bowoood', 'boooood', 'boooood', '.doood.', '..ddd..'],
  ['..bbbbb..', '.booooob.', 'boowwoood', 'boowooood', 'boooooood', 'boooooood', 'boooooood', '.doooood.', '..ddddd..']
]
/** Al llegar arriba, la burbuja se abre en gotas. */
const GOTAS = ['..g...g..', '.........', 'g.......g', '.........', '.........', '.........', 'g.......g', '.........', '..g...g..']

/** Columnas: centro, distancia entre una burbuja y la siguiente, tamaños por los que pasa (dos en cada distancia), desfase y vaivén. */
const COLUMNAS = [
  { x: 16, paso: 13, tamanos: [2, 3, 4, 4], fase: 0, vaiven: 1.4 },
  { x: 5, paso: 9, tamanos: [0, 1, 2, 2, 3, 3], fase: 0.5, vaiven: 1 },
  { x: 27, paso: 13, tamanos: [1, 2, 2, 3], fase: 0.75, vaiven: 1 }
]

/** En cada vuelta, una burbuja llega justo a donde estaba la de encima: por eso el bucle no se nota. */
export default () => Lienzo.hoja([Array.from({ length: CUANTOS }, (_, f) => fotograma(f))])

function fotograma(f) {
  const l = new Lienzo(LADO, LADO)
  for (const { x, paso, tamanos, fase, vaiven } of COLUMNAS) {
    const parte = (f / CUANTOS + fase) % 1
    for (let i = 0; i <= tamanos.length / 2; i++) {
      const sube = (i + parte) * paso
      const [cx, cy] = [Math.round(x + vaiven * Math.sin(sube / 5)), Math.round(LADO - 3 - sube)]
      // Pasada la última, la burbuja se abre y las gotas solo duran un momento
      const cual = i * 2 + (parte < 0.5 ? 0 : 1)
      const filas = cual < tamanos.length ? TAMANOS[tamanos[cual]] : parte < 0.3 ? GOTAS : []
      const mitad = Math.floor(filas.length / 2)
      l.sprite(cx - mitad, cy - mitad, filas, COLORES)
    }
  }
  return l
}
