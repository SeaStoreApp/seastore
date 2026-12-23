import { AJUSTES } from './ajustes'
import { ruido } from './calculo'
import { ANCHO_FONDO, color, plano, TEXTO } from './imagenes'

const ALTO = 540
const INCLINACION = 0.42
const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

/** Color del tema tal como lo guarda un lienzo: un número con azul, verde y rojo en ese orden. */
function comoNumero(nombre: string): number {
  const valor = parseInt(color(nombre).slice(1), 16)
  return (0xff000000 | ((valor & 0xff) << 16) | (valor & 0xff00) | (valor >> 16)) >>> 0
}

/**
 * Rayos de luz en diagonal, hechos con el mismo tramado del dibujo: al cambiar de brillo se encienden
 * y se apagan píxeles sueltos. Van en su propio lienzo y solo se recalculan cuando algo ha cambiado.
 */
export class Rayos {
  private readonly lienzo = new OffscreenCanvas(ANCHO_FONDO, ALTO)
  private readonly ctx = this.lienzo.getContext('2d')!
  private readonly datos = this.ctx.createImageData(ANCHO_FONDO, ALTO)
  private readonly puntos = new Uint32Array(this.datos.data.buffer)
  private readonly tonos: [number, number] = [comoNumero('agua-3'), comoNumero('agua-4')]
  private tiempo = 0
  private estado = ''

  private readonly rayos = plano.biblioteca.rayos.map(([x, ancho], i) => {
    // Por dónde cruza la altura del mensaje: si es por detrás, apenas se mueve.
    const altura = (TEXTO.abajo + TEXTO.arriba) / 2
    const centro = (x! + ancho! / 2 - (ALTO - altura) * INCLINACION + ANCHO_FONDO) % ANCHO_FONDO
    return { x: x!, ancho: ancho!, semilla: 10 + i, fuerza: centro < TEXTO.derecha + 20 ? AJUSTES.rayos.trasElTexto : 1 }
  })

  avanzar(dt: number): void {
    this.tiempo += dt
  }

  pintar(ctx: CanvasRenderingContext2D, ancho: number, alto: number): void {
    const { brillo, deriva, ritmo } = AJUSTES.rayos
    const viveza = Math.min(1, this.tiempo / 6)
    const rayos = this.rayos.map(({ x, ancho, semilla, fuerza }) => ({
      x: x + Math.round(viveza * fuerza * deriva * ruido(this.tiempo * ritmo * 0.6, semilla)),
      ancho,
      // En dieciseisavos, que es lo que distingue el tramado.
      luz: Math.round(viveza * fuerza * brillo * 0.7 * ruido(this.tiempo * ritmo, semilla + 50) * 16) / 16
    }))
    const estado = `${alto} ${rayos.map(({ x, luz }) => `${x},${luz}`).join(' ')}`
    if (estado !== this.estado) {
      this.estado = estado
      this.calcular(rayos, Math.max(1, ALTO - alto))
    }
    for (let x = 0; x < ancho; x += ANCHO_FONDO) ctx.drawImage(this.lienzo, x, alto - ALTO)
  }

  private calcular(rayos: { x: number; ancho: number; luz: number }[], desde: number): void {
    this.puntos.fill(0)
    for (const { x: x0, ancho, luz } of rayos)
      for (let y = desde; y < ALTO; y++) {
        const oscuro = 0.7 + luz - Math.max(0, y - 160) / 560
        const claro = 0.6 + luz - y / 560
        for (let i = 0; i < ancho + y / 14; i++) {
          const x = (Math.round(x0 + i - y * INCLINACION) + ANCHO_FONDO) % ANCHO_FONDO
          const umbral = (TRAMA[(y & 3) * 4 + (x & 3)]! + 0.5) / 16
          const punto = y * ANCHO_FONDO + x
          if (claro > umbral) this.puntos[punto] = this.tonos[1]
          else if (oscuro > umbral && this.puntos[punto] === 0) this.puntos[punto] = this.tonos[0]
        }
      }
    this.ctx.putImageData(this.datos, 0, 0)
  }
}
