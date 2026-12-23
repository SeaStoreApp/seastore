import { CATEGORIAS, type App } from '../../compartido'

// Apps que no existen: solo sirven para ver la Biblioteca y Descargas con muchas (`npm run estado biblioteca-40`).
// Se quitan en la fase 4, cuando SeaStore mire de verdad qué hay instalado. Los nombres largos son a propósito.
const NOMBRES = [
  'Cuaderno de prácticas de instalaciones eléctricas en viviendas y locales',
  'Marea',
  'Otorrinolaringológicamente',
  'Ábaco',
  'Ñandú corredor',
  'Bitácora',
  'Brújula de bolsillo',
  'Caja de herramientas',
  'Calendario lunar',
  'Cartas náuticas',
  'Conversor de unidades',
  'Diario de a bordo',
  'Ecos del arrecife',
  'Faro',
  'Fichas de repaso',
  'Generador de esquemas unifilares para cuadros de mando y protección',
  'Horario de clase',
  'Islas perdidas',
  'Juego de las mareas',
  'Kraken contra el tiempo',
  'Lámparas y luminarias',
  'Lista de la compra',
  'Medidor de sección',
  'Memoria de coral',
  'Notas rápidas',
  'Ondas',
  'Pesca de palabras',
  'Puerto 21',
  'Quiz de electricidad',
  'Regla de tres',
  'Salvavidas',
  'Tabla de colores de resistencias',
  'Timón',
  'Último submarino',
  'Vocabulario técnico en inglés',
  'Yunque',
  'Zafarrancho'
]
const COLORES = ['#FACC15', '#60A5FA', '#A78BFA', '#4ADE80', '#F472B6', '#FB923C']
const IMAGENES = ['calculadora-electrica', 'asistente-sea', 'scratchy-sea', 'canalizaciones', 'planner-sea', 'rebt-suite']
const CAMBIOS = [
  'Se abre más deprisa y recuerda dónde lo dejaste.',
  'Ahora puedes buscar dentro de la app. También se han arreglado dos fallos: uno al guardar con nombres muy largos y otro que cerraba la ventana al cambiar de idioma.',
  'Letra más grande y mejor contraste.'
]
const DIA = 24 * 60 * 60 * 1000
const fecha = (diasAntes: number) => new Date(Date.UTC(2026, 11, 20) - diasAntes * DIA).toISOString().slice(0, 10)

export const INVENTADAS: App[] = NOMBRES.map((nombre, i) => ({
  id: `inventada-${i + 1}`,
  nombre,
  tipo: 'store',
  estado: 'publicada',
  categoria: CATEGORIAS[i % CATEGORIAS.length]!,
  resumen: 'Una app inventada para probar la Biblioteca con muchas apps.',
  color: COLORES[i % COLORES.length]!,
  icono: `apps/${IMAGENES[i % IMAGENES.length]}/icono.png`,
  portada: `apps/${IMAGENES[i % IMAGENES.length]}/portada.png`,
  paraQuien: 'Quien está construyendo SeaStore: no es una app de verdad.',
  descripcion: 'No es una app de verdad. Aquí iría la explicación de qué hace, contada en pocas líneas.',
  necesitaInternet: false,
  edadRecomendada: null,
  version: '1.1.0',
  capturas: [],
  funciones: [],
  novedades: [
    { version: '1.1.0', fecha: fecha((i * 7) % 25), texto: CAMBIOS[i % CAMBIOS.length]! },
    { version: '1.0.0', fecha: fecha(90 + i), texto: 'Primera versión.' }
  ]
}))
