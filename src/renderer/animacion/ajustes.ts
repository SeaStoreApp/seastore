/**
 * Todas las velocidades e intensidades de la animación, en un solo sitio.
 * Las distancias van en píxeles del dibujo, los tiempos en segundos y las velocidades en píxeles del
 * dibujo por segundo. Donde hay dos números, cada vez se elige uno al azar entre los dos.
 */
export const AJUSTES = {
  /** Dibujos por segundo. Más es más fluido y gasta más; menos, más pausado. */
  fotogramas: 15,
  /** Lo que tardan el mar del menú y el de cada pantalla en pasar de quietos a su movimiento normal. */
  arranque: 3,
  arranqueEscena: 4,

  olas: {
    /** Velocidad general de las olas del menú: 1 es la normal, 2 el doble. */
    velocidad: 1,
    /** Altura de la marejada larga que se suma a las olas del dibujo. */
    marejada: 1.3,
    /** Cuánto cambian de altura con el tiempo, de 0 (nada) a 1. */
    cambio: 0.3
  },

  boya: {
    /** Lo que tarda en balancearse una vez por su cuenta. Más tiempo, más pesada y con más retraso. */
    vaiven: { altura: 1.9, giro: 2.1, lado: 3.6 },
    /** Rapidez con que se calma: 0 no para nunca, 1 no rebota. */
    freno: { altura: 0.5, giro: 0.32, lado: 0.8 },
    /** Lo más que se separa de la altura del agua por ir con retraso. */
    despegue: 1.6,
    /** Cuánto exagera la pendiente de la ola al inclinarse. */
    inclinacion: 1.15,
    /** Distancia máxima que se va hacia los lados. */
    deriva: 3
  },

  cuerda: {
    /** Cuerda de sobra cuando la boya está a su altura normal. Con 0 va siempre tensa. */
    holgura: 0.6,
    /** Lo más que llega a curvarse hacia un lado. */
    curva: 5
  },

  /** Lo que tarda la campana en bajar o subir a otra sección. */
  inmersion: 0.42,

  /** Vueltas del vaivén de las algas por segundo. */
  algas: 0.16,

  burbujas: {
    espera: [5, 13],
    cuantas: [2, 5],
    velocidad: [9, 15],
    vaiven: 1.4
  },

  peces: {
    velocidad: { banco: 5, suelto: 3.5, cruzando: [12, 19] },
    /** Tiempo nadando en un sentido antes de darse la vuelta. */
    recto: [7, 18],
    giro: 0.45,
    /** Cada cuánto cruza alguno la pantalla de lado a lado. */
    cruzar: [18, 42],
    primerCruce: [5, 10],
    /** Cuántos cruzan juntos. */
    juntos: [1, 4]
  },

  rayos: {
    /** Cuánto cambia su brillo, de 0 a 1, y cuánto se desplazan. */
    brillo: 0.5,
    deriva: 7,
    /** Cambios por segundo: cuanto menor, más despacio. */
    ritmo: 0.09,
    /** Parte del movimiento que se queda en los rayos que pasan por detrás del texto. */
    trasElTexto: 0.2
  },

  pulpo: {
    parpadeo: [2.5, 7],
    mirada: [2, 6],
    /** Descanso entre un gesto y otro de cada tentáculo, y lo que dura el gesto. */
    descanso: [2, 9],
    gesto: [1.6, 3.4],
    respiracion: 3.4
  },

  tienda: {
    /** Velocidad de las olas en el horizonte y en primer plano. */
    olas: [0.5, 3.5],
    /** Cambios por segundo en los reflejos del agua. */
    reflejos: 14,
    estrellas: [3, 11],
    /** Lo que sube y baja el puesto. */
    balanceo: 1
  },

  /** La cabecera de cada ficha. */
  ficha: {
    /** Velocidad de las olas en el horizonte y en primer plano. */
    olas: [0.5, 2.5],
    /** Cambios por segundo en el reflejo del color de la app. */
    reflejos: 9
  },

  /** Velocidad de las motas de luz de Descargas: de las lejanas a las cercanas. */
  plancton: [0.5, 1.6]
}
