import type { App } from '../../compartido'

// Datos inventados de la fase 1. En la fase 4 los sustituye el catálogo firmado de internet.
const app = (id: string, datos: Omit<App, 'id' | 'icono' | 'portada'>): App => ({
  id,
  ...datos,
  icono: `apps/${id}/icono.png`,
  portada: `apps/${id}/portada.png`
})

export const APPS: App[] = [
  app('calculadora-electrica', {
    nombre: 'Calculadora eléctrica',
    tipo: 'store',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Calcula intensidades, consumo y coste, con la fórmula a la vista.',
    color: '#FACC15'
  }),
  app('canalizaciones', {
    nombre: 'Canalizaciones',
    tipo: 'web',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Elige el tamaño de tubos, canales y bandejas para tus cables.',
    color: '#4ADE80'
  }),
  app('scratchy-sea', {
    nombre: 'Scratchy SEA',
    tipo: 'store',
    estado: 'proximamente',
    categoria: 'juegos',
    resumen: 'Rasca tarjetas, abre cofres y completa tu colección de cartas.',
    color: '#A78BFA'
  }),
  app('asistente-sea', {
    nombre: 'Asistente SEA',
    tipo: 'store',
    estado: 'publicada',
    categoria: 'estudios',
    resumen: 'Organiza apuntes, tareas y avisos. Para alumnos de SEA.',
    color: '#60A5FA'
  }),
  app('rebt-suite', {
    nombre: 'REBT Suite',
    tipo: 'web',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Prepara y guarda los cálculos de una instalación de baja tensión.',
    color: '#FB923C'
  }),
  app('planner-sea', {
    nombre: 'Planner SEA',
    tipo: 'web',
    estado: 'proximamente',
    categoria: 'estudios',
    resumen: 'Reparte las tareas de un trabajo en grupo en un tablero.',
    color: '#F472B6'
  })
]
