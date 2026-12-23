import { contiene, type App, type Categoria } from '../../../compartido'

/**
 * Apps de la categoría elegida que contienen todas las palabras buscadas en su nombre, su resumen o su
 * categoría. Las publicadas van antes que las próximas, y dentro de cada grupo, en el orden del catálogo.
 */
export function filtrar(
  apps: App[],
  categoria: Categoria | 'todas',
  busqueda: string,
  nombres: Record<Categoria, string>
): App[] {
  const encontradas = apps.filter(
    (app) =>
      (categoria === 'todas' || app.categoria === categoria) &&
      contiene(`${app.nombre} ${app.resumen} ${nombres[app.categoria]}`, busqueda)
  )
  return encontradas.toSorted((a, b) => Number(a.estado === 'proximamente') - Number(b.estado === 'proximamente'))
}
