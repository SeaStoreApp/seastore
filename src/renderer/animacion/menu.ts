import { AJUSTES } from './ajustes'
import { ATADO_Y, Boya } from './boya'
import { Burbujas } from './burbujas'
import { ruido } from './calculo'
import { color, fondo, hoja, plano } from './imagenes'
import { enCalma, type Medidas, type Pieza } from './motor'
import { alturaOla } from './olas'
import { Travesia } from './peces'

/** Filas del lienzo que asoman por encima de la superficie. Es `--sobra-arriba` en Fondo.module.css. */
const CIELO = 10
/** De una sección a la siguiente y sitio de la campana en la primera, como en MenuLateral.module.css. */
const [FILA, CAMPANA] = [40, 35]
const FONDO_MENU = 190

const dibujarBoya = hoja('boya', 20, 19)
/** Esquina del dibujo de la boya cuando está quieta. */
const [BOYA_X, BOYA_Y] = [13, -2]

/** El mar del menú: olas, boya, cuerda y fondo. También baja la campana, para que nunca se separe de la cuerda. */
export class Menu implements Pieza {
  private readonly colores = {
    agua: color('panel'),
    espuma: color('texto'),
    claro: color('acento'),
    oscuro: color('acento-sombra'),
    tramado: color('agua-3'),
    cuerda: color('texto-suave'),
    sombra: color('agua-5')
  }
  private readonly tramado = tramadoSuperficie(this.colores.tramado)
  private readonly burbujas = [new Burbujas({ x: 92, y: -14, tope: -110 }), new Burbujas({ x: 5, y: -10, tope: -96 })]
  private readonly peces = new Travesia([0, 0, 2], [[46, 104]])

  private tiempo = 0
  private readonly boya = new Boya()

  private bajada: number
  private viaje: { desde: number; hasta: number; edad: number } | undefined

  constructor(
    seccion: number,
    private readonly moverCampana: (bajada: number) => void
  ) {
    this.bajada = seccion * FILA
    moverCampana(this.bajada)
  }

  get veloz(): boolean {
    return this.viaje !== undefined
  }

  irA(seccion: number): void {
    const hasta = seccion * FILA
    if (hasta === (this.viaje?.hasta ?? this.bajada)) return
    if (enCalma()) {
      this.viaje = undefined
      this.bajada = hasta
      this.moverCampana(hasta)
    } else this.viaje = { desde: this.bajada, hasta, edad: 0 }
  }

  avanzar(dt: number): void {
    this.tiempo += dt
    this.boya.avanzar(dt, this.tiempo, this.viveza, CAMPANA + this.bajada - ATADO_Y, this.viaje !== undefined)
    if (this.viaje) this.viajar(this.viaje, dt)
    for (const b of this.burbujas) b.avanzar(dt)
    this.peces.avanzar(dt)
  }

  private get viveza(): number {
    return Math.min(1, this.tiempo / AJUSTES.arranque)
  }

  private viajar(viaje: { desde: number; hasta: number; edad: number }, dt: number): void {
    viaje.edad += dt
    const u = Math.min(1, viaje.edad / AJUSTES.inmersion)
    const suave = 1 - (1 - u * u * (3 - 2 * u)) ** 1.4
    this.bajada = Math.round(viaje.desde + (viaje.hasta - viaje.desde) * suave)
    this.moverCampana(this.bajada)
    if (u === 1) this.viaje = undefined
  }

  pintar(ctx: CanvasRenderingContext2D, { ancho, alto }: Medidas): void {
    const mar = alto - CIELO
    const { colores } = this
    ctx.save()
    ctx.translate(0, CIELO)

    ctx.fillStyle = colores.agua
    ctx.fillRect(0, 14, ancho, mar - 14)
    fondo(ctx, 'menu-fondo', 1, Math.max(mar, FONDO_MENU + 28))
    const vaiven = this.tiempo * AJUSTES.algas + 0.12 * this.viveza * ruido(this.tiempo * 0.3, 7)
    fondo(ctx, 'menu-algas', 1, mar, plano.altoAlgas, postura(vaiven))
    this.peces.pintar(ctx, ancho, mar)
    fondo(ctx, 'menu-suelo', 1, mar)
    for (const b of this.burbujas) b.pintar(ctx, 0, mar)

    this.pintarSuperficie(ctx, ancho)
    this.pintarBoya(ctx)
    ctx.restore()
  }

  private pintarSuperficie(ctx: CanvasRenderingContext2D, ancho: number): void {
    const { colores } = this
    const alturas = Array.from({ length: ancho }, (_, x) => Math.round(alturaOla(x, this.tiempo, this.viveza)))
    ctx.fillStyle = colores.agua
    ctx.fillRect(0, 0, ancho, 14)
    ctx.drawImage(this.tramado, 0, 14)
    alturas.forEach((y, x) => ctx.clearRect(x, -CIELO, 1, y + CIELO))
    for (const [tono, desde, grosor] of [
      [colores.espuma, 0, 1],
      [colores.claro, 1, 2],
      [colores.oscuro, 3, 1]
    ] as const) {
      ctx.fillStyle = tono
      alturas.forEach((y, x) => ctx.fillRect(x, y + desde, 1, grosor))
    }
  }

  private pintarBoya(ctx: CanvasRenderingContext2D): void {
    const { boya, colores } = this
    dibujarBoya(ctx, boya.postura, 0, BOYA_X + boya.lado, BOYA_Y + boya.altura)

    const { arriba, columnas } = boya.cuerda(CAMPANA + this.bajada)
    // Un trozo recto más, que queda detrás de la argolla de la campana.
    const enteras = [...columnas, ...Array<number>(4).fill(columnas.at(-1)!)]
    for (const [desvio, tono] of [
      [0, colores.cuerda],
      [1, colores.sombra]
    ] as const) {
      ctx.fillStyle = tono
      enteras.forEach((x, i) => ctx.fillRect(x + desvio, arriba + i, 1, 1))
    }
  }
}

/** De vueltas del vaivén a fila de la hoja de algas. */
export function postura(vueltas: number): number {
  return Math.floor((((vueltas % 1) + 1) % 1) * 12)
}

/** La luz que entra bajo la superficie: el mismo tramado del dibujo, que se va aclarando hacia abajo. */
function tramadoSuperficie(tono: string): OffscreenCanvas {
  const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  const lienzo = new OffscreenCanvas(120, 12)
  const ctx = lienzo.getContext('2d')!
  ctx.fillStyle = tono
  for (let y = 0; y < 12; y++)
    for (let x = 0; x < 120; x++) if (1 - y / 11 > (TRAMA[((y + 14) & 3) * 4 + (x & 3)]! + 0.5) / 16) ctx.fillRect(x, y, 1, 1)
  return lienzo
}
