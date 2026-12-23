// `npm run dibujos`: vuelve a crear las imágenes provisionales que usa la interfaz.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import * as apps from './apps.mjs'
import * as burbujas from './burbujas.mjs'
import * as escenas from './escenas.mjs'
import { ico } from './icono.mjs'
import * as menu from './menu.mjs'
import * as tienda from './tienda.mjs'

const interfaz = resolve(import.meta.dirname, '../../src/renderer')

/** Imágenes quietas, que coloca el CSS. */
const componentes = {
  'logo-32': menu.logo32,
  'menu-tienda': menu.menuTienda,
  'menu-biblioteca': menu.menuBiblioteca,
  'menu-descargas': menu.menuDescargas,
  'menu-buscar': tienda.menuBuscar,
  'menu-electricidad': tienda.menuElectricidad,
  'menu-estudios': tienda.menuEstudios,
  'menu-juegos': tienda.menuJuegos,
  'menu-web': tienda.menuWeb,
  'menu-store': tienda.menuStore,
  'menu-flecha': tienda.menuFlecha,
  'menu-reproducir': tienda.menuReproducir,
  'menu-sello': tienda.menuSello,
  borrar: tienda.borrar,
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

/** Adornos y estados que solo usa la Tienda. */
const funcionTienda = {
  flecha: tienda.flecha,
  onda: tienda.onda,
  fundido: tienda.fundido,
  'anim-carga': tienda.animCarga,
  'estado-sin-conexion': tienda.estadoSinConexion,
  'estado-error': tienda.estadoError,
  'estado-sin-resultados': tienda.estadoSinResultados,
  'transicion-burbujas': burbujas.transicionBurbujas,
  'transicion-burbujas-arriba': burbujas.transicionBurbujasArriba,
  'transicion-burbujas-abajo': burbujas.transicionBurbujasAbajo
}

/** Iconos, portadas y capturas de las apps, en la ruta que les da el catálogo. */
const catalogo = Object.fromEntries(
  apps.IDS.flatMap((id) => [
    [`${id}/icono`, () => apps.icono(id)],
    [`${id}/portada`, () => apps.portada(id)],
    ...Array.from({ length: apps.CAPTURAS[id] ?? 0 }, (_, i) => [`${id}/captura-${i + 1}`, () => apps.captura(id, i)])
  ])
)

const carpetas = {
  'componentes/imagenes': componentes,
  'animacion/imagenes': animacion,
  'funciones/tienda/imagenes': funcionTienda,
  'public/apps': catalogo
}

for (const [carpeta, imagenes] of Object.entries(carpetas)) {
  for (const [nombre, dibujar] of Object.entries(imagenes)) {
    const archivo = resolve(interfaz, carpeta, `${nombre}.png`)
    mkdirSync(dirname(archivo), { recursive: true })
    writeFileSync(archivo, dibujar().png())
  }
  console.log(`${Object.keys(imagenes).length} imágenes en src/renderer/${carpeta}/`)
}

writeFileSync(resolve(import.meta.dirname, '../../recursos/icono.ico'), ico())
console.log('El icono de Windows en recursos/icono.ico')

writeFileSync(resolve(interfaz, 'animacion/imagenes/plano.json'), JSON.stringify(escenas.plano()) + '\n')
