// `npm run dibujos`: vuelve a crear las imágenes provisionales que usa la interfaz.
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import * as escenas from './escenas.mjs'
import { ico } from './icono.mjs'
import * as menu from './menu.mjs'

const interfaz = resolve(import.meta.dirname, '../../src/renderer')

/** Imágenes quietas, que coloca el CSS. */
const componentes = {
  'logo-32': menu.logo32,
  'menu-tienda': menu.menuTienda,
  'menu-biblioteca': menu.menuBiblioteca,
  'menu-descargas': menu.menuDescargas,
  campana: menu.campana,
  'campana-luz': menu.campanaLuz,
  estacion: menu.estacion,
  marco: menu.marco
}

/** Capas y hojas de fotogramas, que pinta la animación. */
const animacion = {
  boya: menu.boya,
  'menu-fondo': menu.menuFondo,
  'menu-algas': menu.menuAlgas,
  'menu-suelo': menu.menuSuelo,
  'tienda-fondo': escenas.tiendaFondo,
  'tienda-reflejos': escenas.tiendaReflejos,
  'tienda-motivo': escenas.tienda,
  estrella: escenas.estrella,
  'biblioteca-fondo': escenas.bibliotecaFondo,
  'biblioteca-lomas': escenas.bibliotecaLomas,
  'biblioteca-algas': escenas.bibliotecaAlgas,
  'biblioteca-suelo': escenas.bibliotecaSuelo,
  'biblioteca-motivo': escenas.biblioteca,
  peces: escenas.peces,
  burbujas: escenas.burbujas,
  'pulpo-brazos': escenas.pulpoBrazos,
  'pulpo-cabeza': escenas.pulpoCabeza,
  'pulpo-ojos': escenas.pulpoOjos,
  'descargas-fondo': escenas.descargasFondo,
  'descargas-lomas': escenas.descargasLomas,
  'descargas-algas': escenas.descargasAlgas,
  'descargas-suelo': escenas.descargasSuelo,
  'descargas-motivo': escenas.descargas
}

for (const [modulo, imagenes] of Object.entries({ componentes, animacion })) {
  const carpeta = resolve(interfaz, modulo, 'imagenes')
  for (const [nombre, dibujar] of Object.entries(imagenes)) writeFileSync(resolve(carpeta, `${nombre}.png`), dibujar().png())
  console.log(`${Object.keys(imagenes).length} imágenes en src/renderer/${modulo}/imagenes/`)
}

writeFileSync(resolve(import.meta.dirname, '../../recursos/icono.ico'), ico())
console.log('El icono de Windows en recursos/icono.ico')

writeFileSync(resolve(interfaz, 'animacion/imagenes/plano.json'), JSON.stringify(escenas.plano()) + '\n')
