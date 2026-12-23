import { AJUSTES } from './ajustes'
import { entre } from './calculo'
import { hoja } from './imagenes'

interface Burbuja {
  x: number
  y: number
  tope: number
  edad: number
  velocidad: number
  fase: number
}

const dibujar = hoja('burbujas', 4, 4)
const ESTALLIDO = 0.22

/** Burbujas que salen a rachas de un punto, crecen al subir y se deshacen antes del tope. */
export class Burbujas {
  private lista: Burbuja[]
  private proxima = entre(AJUSTES.burbujas.espera)
  private quedan = 0

  constructor(
    private readonly origen: { x: number; y: number; tope: number },
    quietas: [number, number][] = []
  ) {
    this.lista = quietas.map(([x, y]) => ({ ...this.nueva(x, y), edad: 2 }))
  }

  private nueva(x: number, y: number): Burbuja {
    const fase = Math.random() < 0.5 ? 1 : -1
    return { x, y, tope: this.origen.tope + Math.random() * 24, edad: 0, velocidad: entre(AJUSTES.burbujas.velocidad), fase }
  }

  soltar(x = this.origen.x, y = this.origen.y): void {
    this.lista.push(this.nueva(x + Math.random() * 3 - 1.5, y))
  }

  avanzar(dt: number): void {
    this.proxima -= dt
    if (this.proxima <= 0) {
      if (this.quedan === 0) this.quedan = Math.round(entre(AJUSTES.burbujas.cuantas))
      this.soltar()
      this.quedan--
      this.proxima = this.quedan > 0 ? 0.5 + Math.random() * 0.7 : entre(AJUSTES.burbujas.espera)
    }
    for (const b of this.lista) {
      b.edad += dt
      // Las pequeñas suben más despacio.
      b.y -= b.velocidad * Math.min(1, 0.5 + b.edad * 0.25) * dt
    }
    this.lista = this.lista.filter((b) => b.y > b.tope - b.velocidad * ESTALLIDO)
  }

  pintar(ctx: CanvasRenderingContext2D, x0: number, y0: number): void {
    for (const b of this.lista) {
      const tamano = b.y <= b.tope ? 3 : b.edad < 0.5 ? 0 : b.edad < 1.5 ? 1 : 2
      const vaiven = b.edad < 2 ? 0 : AJUSTES.burbujas.vaiven * Math.sin((b.edad - 2) * 2.3) * b.fase
      dibujar(ctx, tamano, 0, x0 + Math.round(b.x + vaiven), y0 + Math.round(b.y))
    }
  }
}
