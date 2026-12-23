import { AJUSTES } from './ajustes'
import { Muelle, redondeo, ruido } from './calculo'
import { alturaOla } from './olas'

/** Centro de la boya en el dibujo quieto y punto, en su base, del que sale la cuerda. */
export const [CENTRO_X, ATADO_X, ATADO_Y] = [22.5, 22, 12]
/** Inclinaciones dibujadas: la recta es la del centro. */
const [POSTURAS, GRADOS] = [7, 9]

/** La boya flota sobre lo que ocupa, no sobre un solo punto. */
const nivel = (x: number, tiempo: number, viveza: number) =>
  [-4, 0, 4].reduce((suma, desvio) => suma + alturaOla(x + desvio, tiempo, viveza), 0) / 3
const NIVEL_QUIETO = nivel(CENTRO_X, 0, 0)

const limitar = (valor: number, minimo: number, maximo: number) => Math.max(minimo, Math.min(maximo, valor))

/** La boya sobre las olas, con su peso. Todo se cuenta desde el dibujo quieto; hacia abajo es positivo. */
export class Boya {
  private readonly subida = new Muelle(0, AJUSTES.boya.vaiven.altura, AJUSTES.boya.freno.altura)
  private readonly balanceo = new Muelle(0, AJUSTES.boya.vaiven.giro, AJUSTES.boya.freno.giro)
  private readonly deriva = new Muelle(0, AJUSTES.boya.vaiven.lado, AJUSTES.boya.freno.lado)
  private readonly comba = new Muelle(0, 1.6, 0.45)
  private readonly entero = { altura: redondeo(), giro: redondeo(), lado: redondeo() }

  /** Lo que se ve, en píxeles y fotogramas enteros. */
  altura = 0
  lado = 0
  postura = (POSTURAS - 1) / 2

  /** `largo` es la distancia de la boya a la campana; `tirante`, si la campana está en marcha. */
  avanzar(dt: number, tiempo: number, viveza: number, largo: number, tirante: boolean): void {
    const { inclinacion, deriva, despegue } = AJUSTES.boya
    const x = CENTRO_X + this.deriva.valor
    const agua = nivel(x, tiempo, viveza) - NIVEL_QUIETO
    this.subida.seguir(viveza * agua, dt)
    const pendiente = (alturaOla(x + 5, tiempo, viveza) - alturaOla(x - 5, tiempo, viveza)) / 10
    this.balanceo.seguir((viveza * inclinacion * Math.atan(pendiente) * 180) / Math.PI, dt)
    this.deriva.seguir(viveza * deriva * ruido(tiempo * 0.16, 5), dt)

    // Llega tarde a la ola, pero ni salta fuera del agua ni se hunde.
    const altura = viveza * limitar(this.subida.valor, agua - despegue, agua + despegue)
    this.altura = this.entero.altura(altura)
    this.lado = this.entero.lado(this.deriva.valor)
    const centro = (POSTURAS - 1) / 2
    this.postura = centro + limitar(this.entero.giro(this.balanceo.valor / GRADOS), -centro, centro)

    // Si la boya baja, sobra cuerda y se comba; si sube, se tensa. La corriente decide hacia qué lado.
    const sobra = tirante ? 0 : Math.max(0, AJUSTES.cuerda.holgura + altura)
    const comba = Math.min(AJUSTES.cuerda.curva, Math.sqrt((3 * sobra * largo) / 8))
    this.comba.seguir(viveza * comba * Math.tanh(4 * ruido(tiempo * 0.09, 6)), dt)
  }

  /** Columna de la cuerda en cada fila, desde la base de la boya hasta la fila `campana`, que es la última. */
  cuerda(campana: number): { arriba: number; columnas: number[] } {
    const arriba = ATADO_Y + this.altura
    const largo = campana - arriba
    const columnas = Array.from({ length: largo + 1 }, (_, i) => {
      const s = i / largo
      return Math.round(ATADO_X + this.lado * (1 - s) + this.comba.valor * Math.sin(Math.PI * s))
    })
    return { arriba, columnas }
  }
}
