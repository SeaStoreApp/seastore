import { AJUSTES } from './ajustes'
import { entre, redondeo, ruido } from './calculo'
import { hoja, TEXTO } from './imagenes'

const dibujar = hoja('peces', 9, 5)
const NADO = [0, 1, 0, 2]
const GIRO = [3, 4, 9, 8]

/** Un pez: sabe nadar hacia un lado y darse la vuelta. No decide a dónde va. */
class Pez {
  private cola = 0
  private girando = 0
  private readonly semilla = Math.random() * 1000
  private readonly enteroX = redondeo()
  private readonly enteroY = redondeo()
  /** Distancia a la que sube y baja mientras nada. */
  private subida = 0

  constructor(
    public x: number,
    private readonly y: number,
    private readonly tipo: number,
    public sentido: -1 | 1 = -1
  ) {}

  girar(sentido: -1 | 1): void {
    if (sentido === this.sentido) return
    this.sentido = sentido
    this.girando = AJUSTES.peces.giro
  }

  avanzar(dt: number, velocidad: number, tiempo: number): void {
    this.girando = Math.max(0, this.girando - dt)
    const v = this.girando > 0 ? velocidad * 0.2 : velocidad * (1 + 0.35 * ruido(tiempo * 0.5, this.semilla))
    this.x += this.sentido * v * dt
    this.cola += (1.5 + v * 0.35) * dt
    this.subida = 2.4 * (ruido(tiempo * 0.23, this.semilla + 1) - ruido(0, this.semilla + 1)) * Math.min(1, tiempo / AJUSTES.arranqueEscena)
  }

  pintar(ctx: CanvasRenderingContext2D, x0: number, y0: number): void {
    let columna = NADO[Math.floor(this.cola) % 4]! + (this.sentido === 1 ? 5 : 0)
    if (this.girando > 0) {
      const paso = Math.min(3, Math.floor((1 - this.girando / AJUSTES.peces.giro) * 4))
      columna = GIRO[this.sentido === 1 ? paso : 3 - paso]!
    }
    dibujar(ctx, columna, this.tipo, x0 + this.enteroX(this.x), y0 + this.enteroY(this.y + this.subida))
  }
}

/** Peces que se quedan por una zona: nadan juntos, y al girar cada uno lo hace a su momento. */
export class Banco {
  private readonly peces: { pez: Pez; hueco: number; retraso: number; pendiente: number }[]
  private readonly izquierda: number
  private readonly derecha: number
  private centro: number
  private sentido: -1 | 1 = -1
  private recto = entre(AJUSTES.peces.recto) / 2
  private tiempo = 0

  constructor(
    sitios: number[][],
    tipo: number,
    zona: [number, number],
    private readonly velocidad: number
  ) {
    const xs = sitios.map(([x]) => x!)
    this.centro = (Math.min(...xs) + Math.max(...xs)) / 2
    this.peces = sitios.map(([x, y]) => ({ pez: new Pez(x!, y!, tipo), hueco: x! - this.centro, retraso: Math.random() * 0.9, pendiente: -1 }))
    const medio = (Math.max(...xs) - Math.min(...xs)) / 2
    this.izquierda = zona[0] + medio
    this.derecha = zona[1] - medio
  }

  avanzar(dt: number): void {
    this.tiempo += dt
    this.recto -= dt
    const seSale = this.sentido === -1 ? this.centro < this.izquierda : this.centro > this.derecha
    if (seSale || this.recto <= 0) {
      this.sentido = this.sentido === 1 ? -1 : 1
      this.recto = entre(AJUSTES.peces.recto)
      for (const p of this.peces) p.pendiente = p.retraso
    }
    // Arranca despacio, desde el dibujo quieto.
    const velocidad = this.velocidad * Math.min(1, this.tiempo / 2)
    this.centro += this.sentido * velocidad * dt
    for (const p of this.peces) {
      if (p.pendiente >= 0) {
        p.pendiente -= dt
        if (p.pendiente < 0) p.pez.girar(this.sentido)
      }
      // El que se queda atrás aprieta y el que se adelanta afloja.
      const falta = (this.centro + p.hueco - p.pez.x) * p.pez.sentido
      p.pez.avanzar(dt, velocidad * Math.min(1.7, Math.max(0.35, 1 + falta * 0.06)), this.tiempo)
    }
  }

  pintar(ctx: CanvasRenderingContext2D, x0: number, y0: number): void {
    for (const { pez } of this.peces) pez.pintar(ctx, x0, y0)
  }
}

/** De vez en cuando, uno o varios peces cruzan de lado a lado, por encima o por debajo del texto. */
export class Travesia {
  private peces: { pez: Pez; velocidad: number }[] = []
  private proxima = entre(AJUSTES.peces.primerCruce)
  private tiempo = 0
  private ancho = 0
  private alto = 0

  /** `alturas` son las franjas permitidas, contadas desde abajo. */
  constructor(
    private readonly tipos: number[],
    private readonly alturas = [
      [TEXTO.arriba + 14, 420],
      [82, TEXTO.abajo - 12]
    ]
  ) {}

  avanzar(dt: number): void {
    this.tiempo += dt
    if (this.peces.length > 0) {
      for (const { pez, velocidad } of this.peces) pez.avanzar(dt, velocidad, this.tiempo)
      this.peces = this.peces.filter(({ pez }) => (pez.sentido === 1 ? pez.x < this.ancho + 4 : pez.x > -12))
      return
    }
    this.proxima -= dt
    if (this.proxima > 0 || this.ancho === 0) return
    this.proxima = entre(AJUSTES.peces.cruzar)
    const franjas = this.alturas.filter(([abajo]) => abajo! < this.alto - 14)
    const franja = franjas[Math.floor(Math.random() * franjas.length)]
    if (franja === undefined) return
    const altura = entre([franja[0]!, Math.min(franja[1]!, this.alto - 8)])
    const sentido = Math.random() < 0.5 ? 1 : -1
    const tipo = this.tipos[Math.floor(Math.random() * this.tipos.length)]!
    const velocidad = entre(AJUSTES.peces.velocidad.cruzando)
    this.peces = Array.from({ length: Math.round(entre(AJUSTES.peces.juntos)) }, (_, i) => {
      const atras = i * (11 + Math.random() * 6)
      const x = sentido === 1 ? -10 - atras : this.ancho + atras
      return { pez: new Pez(x, Math.round((i % 2 === 0 ? -1 : 1) * i * 2.5 - altura), tipo, sentido), velocidad }
    })
  }

  pintar(ctx: CanvasRenderingContext2D, ancho: number, alto: number): void {
    this.ancho = ancho
    this.alto = alto
    for (const { pez } of this.peces) pez.pintar(ctx, 0, alto)
  }
}
