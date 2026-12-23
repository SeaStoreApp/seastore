import type { App } from '../../../compartido'

export interface Novedad {
  app: App
  version: string
  texto: string
}

/** Las novedades de todas las apps, juntas por día: el más reciente, el primero. En el mismo día, por nombre. */
export function novedadesPorDia(apps: App[]): { fecha: string; novedades: Novedad[] }[] {
  const dias = new Map<string, Novedad[]>()
  for (const app of apps.toSorted((a, b) => a.nombre.localeCompare(b.nombre, 'es')))
    for (const { fecha, version, texto } of app.novedades) dias.set(fecha, [...(dias.get(fecha) ?? []), { app, version, texto }])
  // Las fechas son AAAA-MM-DD: el orden del texto es el del calendario.
  return [...dias].map(([fecha, novedades]) => ({ fecha, novedades })).toSorted((a, b) => (a.fecha < b.fecha ? 1 : -1))
}
