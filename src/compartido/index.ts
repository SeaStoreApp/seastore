/** Lo que comparten el proceso principal y la interfaz. */

/** De qué trata una app. El orden es el que se ve en la Tienda. */
export const CATEGORIAS = ['electricidad', 'estudios', 'juegos'] as const
export type Categoria = (typeof CATEGORIAS)[number]

/** Una app del catálogo (docs/SPEC.md, apartado 4), de momento con lo que enseña la Tienda. */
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
