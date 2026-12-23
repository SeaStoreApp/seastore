import type { App } from '../../compartido'

// Datos inventados de la fase 1. En la fase 4 los sustituye el catálogo firmado de internet.
// Los textos de las apps son un borrador por revisar.
type Datos = Omit<App, 'id' | 'icono' | 'portada' | 'capturas'> & { capturas?: number }

const app = (id: string, { capturas = 0, ...datos }: Datos): App => ({
  id,
  ...datos,
  icono: `apps/${id}/icono.png`,
  portada: `apps/${id}/portada.png`,
  capturas: Array.from({ length: capturas }, (_, i) => `apps/${id}/captura-${i + 1}.png`)
})

export const APPS: App[] = [
  app('calculadora-electrica', {
    nombre: 'Calculadora eléctrica',
    tipo: 'store',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Calcula intensidades, consumo y coste, con la fórmula a la vista.',
    color: '#FACC15',
    paraQuien: 'Estudiantes de electricidad, instaladores y quien quiera saber cuánto gasta un aparato.',
    descripcion:
      'Escribes los datos, eliges las unidades y ves el resultado junto a la fórmula, ya con tus números puestos. Si un dato es imposible, te avisa en vez de dar un resultado.',
    necesitaInternet: false,
    edadRecomendada: null,
    version: '1.0.0',
    videoYoutube: 'ID_DEL_VIDEO',
    capturas: 2,
    funciones: [
      { titulo: 'Ley de Ohm', texto: 'La intensidad que pasa por una resistencia.' },
      { titulo: 'Monofásica y trifásica', texto: 'La intensidad a partir de la potencia, la tensión y el cos φ.' },
      { titulo: 'Consumo y coste', texto: 'Los kWh que gasta un aparato y lo que cuestan, con el precio que pongas tú.' },
      { titulo: 'Ejemplos resueltos', texto: 'Un caso real en cada cálculo, explicado paso a paso.' }
    ],
    novedades: [{ version: '1.0.0', fecha: '2026-12-01', texto: 'Primera versión.' }]
  }),
  app('canalizaciones', {
    nombre: 'Canalizaciones',
    tipo: 'web',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Elige el tamaño de tubos, canales y bandejas para tus cables.',
    color: '#4ADE80',
    paraQuien: 'Instaladores, técnicos y estudiantes que preparan una instalación.',
    descripcion:
      'Dices qué cables vas a pasar y por dónde, y te propone el tamaño mínimo. No calcula el calentamiento de los cables ni sustituye la revisión de un técnico.',
    necesitaInternet: true,
    edadRecomendada: null,
    version: '1.0.0',
    capturas: 3,
    funciones: [
      { titulo: 'Tubos, canales y bandejas', texto: 'Cada uno con sus propias reglas.' },
      { titulo: 'Dibujo de la sección', texto: 'Ves los cables dentro y cuánto sitio ocupan.' },
      { titulo: 'De dónde sale', texto: 'Cada resultado dice qué tabla o fórmula se ha usado.' },
      { titulo: 'Informe en PDF', texto: 'Para guardarlo o adjuntarlo a tu proyecto.' }
    ],
    novedades: [{ version: '1.0.0', fecha: '2026-12-01', texto: 'Primera versión.' }]
  }),
  app('scratchy-sea', {
    nombre: 'Scratchy SEA',
    tipo: 'store',
    estado: 'proximamente',
    categoria: 'juegos',
    resumen: 'Rasca tarjetas, abre cofres y completa tu colección de cartas.',
    color: '#A78BFA',
    paraQuien: 'Quien busque partidas cortas y disfrute coleccionando.',
    descripcion:
      'Un juego de rascar y descubrir. Las monedas son del juego: no se usa dinero real ni se ganan premios de verdad.',
    necesitaInternet: false,
    edadRecomendada: null,
    funciones: [
      { titulo: 'Rascas y cofres', texto: 'Cada uno esconde monedas o cartas al azar.' },
      { titulo: 'Colección', texto: 'Junta las cartas y mira cuáles te faltan.' }
    ],
    novedades: []
  }),
  app('asistente-sea', {
    nombre: 'Asistente SEA',
    tipo: 'store',
    estado: 'publicada',
    categoria: 'estudios',
    resumen: 'Organiza apuntes, tareas y avisos. Para alumnos de SEA.',
    color: '#60A5FA',
    paraQuien: 'Alumnos de SEA.',
    descripcion: 'Los apuntes, las tareas y los avisos del curso, juntos en una sola ventana.',
    necesitaInternet: false,
    edadRecomendada: null,
    version: '1.0.0',
    funciones: [
      { titulo: 'Apuntes', texto: 'Escríbelos y encuéntralos cuando te hagan falta.' },
      { titulo: 'Tareas', texto: 'Lo que tienes pendiente, a la vista.' },
      { titulo: 'Avisos', texto: 'Te recuerda lo que has apuntado.' }
    ],
    novedades: [{ version: '1.0.0', fecha: '2026-12-01', texto: 'Primera versión.' }]
  }),
  app('rebt-suite', {
    nombre: 'REBT Suite',
    tipo: 'web',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Prepara y guarda los cálculos de una instalación de baja tensión.',
    color: '#FB923C',
    paraQuien: 'Técnicos y estudiantes que trabajan con el reglamento de baja tensión (REBT).',
    descripcion:
      'Reúne en un mismo sitio los cálculos de una instalación, para prepararlos y volver a ellos más tarde. No sustituye la revisión de un técnico.',
    necesitaInternet: true,
    edadRecomendada: null,
    version: '1.0.0',
    funciones: [],
    novedades: [{ version: '1.0.0', fecha: '2026-12-01', texto: 'Primera versión.' }]
  }),
  app('planner-sea', {
    nombre: 'Planner SEA',
    tipo: 'web',
    estado: 'proximamente',
    categoria: 'estudios',
    resumen: 'Reparte las tareas de un trabajo en grupo en un tablero.',
    color: '#F472B6',
    paraQuien: 'Grupos que preparan un trabajo entre varios.',
    descripcion: 'Un tablero con columnas para saber qué falta, quién lo hace y qué está terminado.',
    necesitaInternet: true,
    edadRecomendada: null,
    funciones: [],
    novedades: []
  }),
  // No es una app de verdad: enseña una ficha con todo lo que puede llevar. Es la única con el sello.
  app('app-de-ejemplo', {
    nombre: 'App de ejemplo',
    tipo: 'store',
    estado: 'publicada',
    categoria: 'electricidad',
    resumen: 'Una app inventada para ver cómo queda una ficha con todo.',
    color: '#E2C08D',
    paraQuien: 'Quien está construyendo SeaStore: no es una app de verdad.',
    descripcion:
      'Aquí va la explicación larga: qué problema resuelve la app y cómo se usa, contado en pocas líneas y sin palabras técnicas. Todo lo de esta ficha es inventado, también el sello.',
    necesitaInternet: false,
    edadRecomendada: 12,
    version: '1.1.0',
    videoYoutube: 'ID_DEL_VIDEO',
    capturas: 3,
    funciones: [
      { titulo: 'Una función', texto: 'Una frase que dice para qué sirve.' },
      { titulo: 'Otra función', texto: 'Los bloques se colocan solos, haya los que haya.' },
      { titulo: 'Una con un título más largo de lo normal', texto: 'Para comprobar que también cabe.' }
    ],
    novedades: [
      { version: '1.1.0', fecha: '2026-12-15', texto: 'Lo que ha cambiado en esta versión, en una o dos frases.' },
      { version: '1.0.0', fecha: '2026-11-30', texto: 'Primera versión.' }
    ],
    calculosComprobados: {
      version: '1.1.0',
      fecha: '2026-12-15',
      referencias: ['Ley de Ohm: I = V / R', 'Potencia: P = V · I', 'Energía: E = P · t']
    }
  })
]
