// Es .mjs porque prueba el código de los dibujos, que no lleva tipos.
import { Buffer } from 'node:buffer'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { deflateSync, inflateSync } from 'node:zlib'
import { expect, it } from 'vitest'
import aprobadas from '../herramientas/dibujos/aprobadas.json'
import { guardar, iguales } from '../herramientas/dibujos/guardar.mjs'
import { leerPng, Lienzo } from '../herramientas/dibujos/lienzo.mjs'
import { ARCHIVOS } from '../herramientas/dibujos/lista.mjs'

const CARPETAS = ['src/renderer/componentes/imagenes', 'src/renderer/animacion/imagenes', 'src/renderer/funciones/tienda/imagenes', 'src/renderer/public/apps']

// Medidas del apartado 7 de docs/SPEC.md. El ancho de las animaciones es el de todos sus fotogramas.
const MEDIDAS = [
  [/^icono\.png$/, 64, 64],
  [/^portada\.png$/, 480, 270],
  [/^captura-\d+\.png$/, 1280, 720],
  [/^logo-32\.png$/, 32, 32],
  [/^tienda-fondo\.png$/, 480, 270],
  [/^menu-(?!fondo|algas|suelo)\w+\.png$/, 16, 16],
  [/^anim-carga\.png$/, 32 * 8, 32],
  [/^anim-(burbujas|cofre)\.png$/, 32 * 6, 32]
]
/** Colores como máximo. Un suavizado los multiplicaría. */
const COLORES = { 'icono.png': 16, 'portada.png': 32 }

const pngs = Object.keys(ARCHIVOS).filter((ruta) => ruta.endsWith('.png'))

it.each(pngs)('%s tiene su tamaño y es pixel art', (ruta) => {
  const { ancho, alto, pixeles } = leerPng(readFileSync(ruta))
  const nombre = basename(ruta)
  const medida = MEDIDAS.find(([patron]) => patron.test(nombre))
  if (medida) expect([ancho, alto]).toEqual(medida.slice(1))
  const colores = new Set(pixeles)
  // Cada píxel es opaco o transparente del todo
  expect([...colores].filter((color) => ![0, 255].includes(color & 255))).toEqual([])
  if (nombre in COLORES) expect(new Set([...colores].filter((color) => color & 255)).size).toBeLessThanOrEqual(COLORES[nombre])
  if (nombre === 'portada.png') expect(colores.has(0)).toBe(false)
})

it('el icono de Windows lleva todos sus tamaños', () => {
  const ico = readFileSync('recursos/icono.ico')
  const lados = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico[6 + 16 * i] || 256) // el 0 significa 256
  expect(lados).toEqual([16, 24, 32, 48, 256])
})

it.each(CARPETAS)('en %s no sobra ninguna imagen ni hay nombres equivocados', (carpeta) => {
  const hay = readdirSync(carpeta, { recursive: true }).map((ruta) => `${carpeta}/${ruta.replaceAll('\\', '/')}`).filter((ruta) => ruta.includes('.'))
  const dibujadas = Object.keys(ARCHIVOS).filter((ruta) => ruta.startsWith(`${carpeta}/`))
  expect(hay.sort()).toEqual(dibujadas.sort())
})

// Si falla, se ha cambiado algo que comparten varios dibujos, o la imagen a mano. Las aprobadas no se tocan sin preguntar.
it.each(aprobadas)('%s sigue como se aprobó', (ruta) => {
  expect(iguales(readFileSync(ruta), ARCHIVOS[ruta]())).toBe(true)
})

it('cambiar la compresión o los saltos de línea no cuenta como otro dibujo, y un solo píxel sí', () => {
  const l = new Lienzo(4, 4, '#000000')
  const png = l.png()
  const datos = deflateSync(inflateSync(png.subarray(41, 41 + png.readUInt32BE(33))), { level: 0 })
  const largo = Buffer.alloc(4)
  largo.writeUInt32BE(datos.length)
  const otraCompresion = Buffer.concat([png.subarray(0, 33), largo, Buffer.from('IDAT'), datos])
  expect(iguales(png, otraCompresion)).toBe(true)
  l.punto(3, 3, '#000001')
  expect(iguales(png, l.png())).toBe(false)
  expect(iguales(Buffer.from('{"a": 1}\r\n'), Buffer.from('{"a": 1}\n'))).toBe(true)

  const icono = readFileSync('recursos/icono.ico')
  const cambiado = Buffer.from(icono)
  cambiado[icono.readUInt32LE(18) + 60] ^= 1 // un color de la primera imagen
  expect(iguales(icono, cambiado)).toBe(false)
})

it('una imagen aprobada no se sobrescribe ni se vuelve a crear, y las demás sí', () => {
  const carpeta = mkdtempSync(join(tmpdir(), 'dibujos-'))
  try {
    const ruta = join(carpeta, 'nueva', 'prueba.png')
    const [una, otra] = ['#000000', '#ffffff'].map((color) => new Lienzo(2, 2, color).png())
    expect(guardar(ruta, una, true)).toBe('falta')
    expect(existsSync(ruta)).toBe(false)
    expect(guardar(ruta, una, false)).toBe('guardada')
    expect(guardar(ruta, una, true)).toBe('igual')
    expect(guardar(ruta, otra, true)).toBe('protegida')
    expect(readFileSync(ruta).equals(una)).toBe(true)
    expect(guardar(ruta, otra, false)).toBe('guardada')
    expect(readFileSync(ruta).equals(otra)).toBe(true)
  } finally {
    rmSync(carpeta, { recursive: true })
  }
})
