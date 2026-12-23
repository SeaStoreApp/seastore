/** Lo que comparten el proceso principal y la interfaz. */

/** De qué trata una app. El orden es el que se ve en la Tienda. */
export const CATEGORIAS = ['electricidad', 'estudios', 'juegos'] as const
export type Categoria = (typeof CATEGORIAS)[number]

/** Una app del catálogo (docs/SPEC.md, apartado 4), con lo que enseñan la Tienda y la ficha. */
export interface App {
  id: string
  nombre: string
  tipo: 'store' | 'web'
  estado: 'publicada' | 'proximamente'
  categoria: Categoria
  resumen: string
  /** Color propio de la app, en hexadecimal. */
  color: string
  /** Rutas de sus imágenes: el icono es de 64×64 y la portada, de 480×270. */
  icono: string
  portada: string
  /** Para quién es, en una frase. Lo necesita la ficha; el apartado 4 todavía no lo recoge. */
  paraQuien: string
  descripcion: string
  necesitaInternet: boolean
  /** Desde qué años se recomienda, si hace falta decirlo. */
  edadRecomendada: number | null
  /** La publicada ahora mismo. Las próximas no tienen. */
  version?: string
  videoYoutube?: string
  capturas: string[]
  funciones: { titulo: string; texto: string }[]
  /** La más reciente, la primera. Las fechas van como AAAA-MM-DD. */
  novedades: { version: string; fecha: string; texto: string }[]
  /** Solo lo pone quien lleva el proyecto, después de revisar los casos a mano. */
  calculosComprobados?: CalculosComprobados
}

export interface CalculosComprobados {
  version: string
  fecha: string
  referencias: string[]
}

/** El sello de una app, si lo tiene y vale para la versión publicada: cada revisión es de una sola versión. */
export function selloVigente({ version, calculosComprobados }: App): CalculosComprobados | undefined {
  return calculosComprobados?.version === version ? calculosComprobados : undefined
}

export type ResultadoCatalogo = { estado: 'listo'; apps: App[] } | { estado: 'sin-conexion' } | { estado: 'error' }

/** Lo mismo, más los momentos en los que todavía no ha llegado. */
export type EstadoCatalogo = ResultadoCatalogo | { estado: 'abriendo' } | { estado: 'cargando' }

/** Todo lo que la interfaz puede pedir. El preload lo pone en `window.seastore`. */
export interface Puente {
  leerCatalogo(): Promise<ResultadoCatalogo>
}

/** Nombres de los mensajes entre la interfaz y el proceso principal. */
export const CANALES = { leerCatalogo: 'catalogo:leer' } as const
