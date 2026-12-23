// `npm run dibujos`: vuelve a crear las imágenes provisionales que usa la interfaz.
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import * as escenas from './escenas.mjs'
import * as menu from './menu.mjs'

const carpeta = resolve(import.meta.dirname, '../../src/renderer/componentes/imagenes')

const imagenes = {
  'logo-32': menu.logo32,
  'menu-tienda': menu.menuTienda,
  'menu-biblioteca': menu.menuBiblioteca,
  'menu-descargas': menu.menuDescargas,
  'menu-superficie': menu.menuSuperficie,
  'menu-fondo': menu.menuFondo,
  campana: menu.campana,
  'campana-luz': menu.campanaLuz,
  estacion: menu.estacion,
  marco: menu.marco,
  'escena-tienda-fondo': escenas.tiendaFondo,
  'escena-tienda': escenas.tienda,
  'escena-biblioteca-fondo': escenas.bibliotecaFondo,
  'escena-biblioteca': escenas.biblioteca,
  'escena-descargas-fondo': escenas.descargasFondo,
  'escena-descargas': escenas.descargas
}

for (const [nombre, dibujar] of Object.entries(imagenes)) writeFileSync(resolve(carpeta, `${nombre}.png`), dibujar().png())
console.log(`${Object.keys(imagenes).length} imágenes en src/renderer/componentes/imagenes/`)
