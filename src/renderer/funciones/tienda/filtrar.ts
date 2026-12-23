import type { App, Categoria } from '../../../compartido'

/** Sin tildes, sin mayúsculas y con los espacios justos. */
const simplificar = (texto: string) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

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
  const palabras = simplificar(busqueda).split(/\s+/)
  const encontradas = apps.filter((app) => {
    const texto = simplificar(`${app.nombre} ${app.resumen} ${nombres[app.categoria]}`)
    return (categoria === 'todas' || app.categoria === categoria) && palabras.every((palabra) => texto.includes(palabra))
  })
  return encontradas.toSorted((a, b) => Number(a.estado === 'proximamente') - Number(b.estado === 'proximamente'))
}
