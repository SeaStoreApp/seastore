// Todas las imágenes que dibuja `npm run dibujos` y dónde va cada una.
import { Buffer } from 'node:buffer'
import animBurbujas from './animaciones/burbujas.mjs'
import animCofre from './animaciones/cofre.mjs'
import asistenteIcono from './apps/asistente-sea/icono.mjs'
import asistentePortada from './apps/asistente-sea/portada.mjs'
import calculadoraIcono from './apps/calculadora-electrica/icono.mjs'
import calculadoraPortada from './apps/calculadora-electrica/portada.mjs'
import canalizacionesIcono from './apps/canalizaciones/icono.mjs'
import canalizacionesPortada from './apps/canalizaciones/portada.mjs'
import plannerIcono from './apps/planner-sea/icono.mjs'
import plannerPortada from './apps/planner-sea/portada.mjs'
import rebtIcono from './apps/rebt-suite/icono.mjs'
import rebtPortada from './apps/rebt-suite/portada.mjs'
import scratchyIcono from './apps/scratchy-sea/icono.mjs'
import scratchyPortada from './apps/scratchy-sea/portada.mjs'
import * as bocetos from './bocetos.mjs'
import * as burbujas from './burbujas.mjs'
import * as escenas from './escenas.mjs'
import { ico } from './icono.mjs'
import * as menu from './menu.mjs'
import * as tienda from './tienda.mjs'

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
  'anim-carga': tienda.animCarga,
  'anim-burbujas': animBurbujas,
  'anim-cofre': animCofre,
  'estado-sin-conexion': tienda.estadoSinConexion,
  'estado-error': tienda.estadoError,
  'estado-sin-resultados': tienda.estadoSinResultados,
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

/** Adornos que solo usa la Tienda. */
const funcionTienda = {
  flecha: tienda.flecha,
  onda: tienda.onda,
  fundido: tienda.fundido,
  'transicion-burbujas': burbujas.transicionBurbujas,
  'transicion-burbujas-arriba': burbujas.transicionBurbujasArriba,
  'transicion-burbujas-abajo': burbujas.transicionBurbujasAbajo
}

/** Los definitivos: cada uno en su archivo. Sustituyen al boceto con el mismo nombre. */
const definitivos = {
  'calculadora-electrica/icono': calculadoraIcono,
  'calculadora-electrica/portada': calculadoraPortada,
  'canalizaciones/icono': canalizacionesIcono,
  'canalizaciones/portada': canalizacionesPortada,
  'rebt-suite/icono': rebtIcono,
  'rebt-suite/portada': rebtPortada,
  'asistente-sea/icono': asistenteIcono,
  'asistente-sea/portada': asistentePortada,
  'planner-sea/icono': plannerIcono,
  'planner-sea/portada': plannerPortada,
  'scratchy-sea/icono': scratchyIcono,
  'scratchy-sea/portada': scratchyPortada
}

/** Iconos, portadas y capturas de las apps, en la ruta que les da el catálogo. */
const catalogo = {
  ...Object.fromEntries(
    bocetos.IDS.flatMap((id) => [
      [`${id}/icono`, () => bocetos.icono(id)],
      [`${id}/portada`, () => bocetos.portada(id)],
      ...Array.from({ length: bocetos.CAPTURAS[id] ?? 0 }, (_, i) => [`${id}/captura-${i + 1}`, () => bocetos.captura(id, i)])
    ])
  ),
  ...definitivos
}

const carpetas = {
  'src/renderer/componentes/imagenes': componentes,
  'src/renderer/animacion/imagenes': animacion,
  'src/renderer/funciones/tienda/imagenes': funcionTienda,
  'src/renderer/public/apps': catalogo
}

/** Cada archivo, con la función que devuelve su contenido. */
export const ARCHIVOS = {
  ...Object.fromEntries(
    Object.entries(carpetas).flatMap(([carpeta, imagenes]) =>
      Object.entries(imagenes).map(([nombre, dibujar]) => [`${carpeta}/${nombre}.png`, () => dibujar().png()])
    )
  ),
  'recursos/icono.ico': ico,
  'src/renderer/animacion/imagenes/plano.json': () => Buffer.from(JSON.stringify(escenas.plano()) + '\n')
}
