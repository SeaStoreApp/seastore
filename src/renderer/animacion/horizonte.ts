import { AJUSTES } from './ajustes'
import { ANCHO_FONDO, color, fondo } from './imagenes'
import type { Medidas, Pieza } from './motor'

/** Altura del agua y lado del icono, en píxeles del dibujo. El icono lo coloca Fondo.module.css. */
const MAR = 44
const ICONO = 64
/** En `tienda-fondo` el horizonte está a esta altura: se baja hasta la que toca aquí. */
const HORIZONTE_DEL_FONDO = 86
const HALO = 88
const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

/** Siempre el mismo número, entre 0 y 1, para los mismos datos: al abrir, el dibujo sale siempre igual. */
function azar(a: number, b: number, c = 0): number {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
  return n - Math.floor(n)
}

/**
 * Mar de noche con la app en el horizonte, como una luna: su color ilumina el cielo y riela en el agua.
 * Hacia la izquierda, donde va el texto, se deshace en el color del panel.
 */
export class Horizonte implements Pieza {
  private tiempo = 0
  /** Cada fila del reflejo cambia por su cuenta: aquí, cuántas veces lo ha hecho. */
  private readonly filas = Array.from({ length: MAR / 2 }, () => 0)
  private readonly halo: OffscreenCanvas
  private velo?: OffscreenCanvas

  constructor(private readonly tono: string) {
    this.halo = pintarHalo(tono)
  }

  avanzar(dt: number): void {
    this.tiempo += dt
    for (let i = 0; i < this.filas.length; i++)
      if (Math.random() * this.filas.length < AJUSTES.ficha.reflejos * dt) this.filas[i]!++
  }

  pintar(ctx: CanvasRenderingContext2D, { ancho, alto, margen }: Medidas): void {
    const orilla = alto - MAR
    const centro = ancho - margen - ICONO / 2
    fondo(ctx, 'tienda-fondo', ancho, alto + HORIZONTE_DEL_FONDO - MAR)
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, ancho, orilla)
    ctx.clip()
    ctx.drawImage(this.halo, centro - HALO, orilla - ICONO / 2 - HALO)
    ctx.restore()
    this.pintarOlas(ctx, ancho, orilla)
    if (this.velo?.width !== ancho || this.velo.height !== alto) this.velo = pintarVelo(ancho, alto, centro)
    ctx.drawImage(this.velo, 0, 0)
    this.pintarReflejo(ctx, centro, orilla)
  }

  /** Olas sueltas, más rápidas cuanto más cerca. */
  private pintarOlas(ctx: CanvasRenderingContext2D, ancho: number, orilla: number): void {
    const [lejos, cerca] = AJUSTES.ficha.olas
    for (let y = 5; y < MAR; y += 6) {
      const avance = this.tiempo * (lejos! + (cerca! - lejos!) * (y / MAR))
      for (let i = 0; i < 5; i++) {
        const largo = Math.round(8 + azar(y, i) * 22)
        const x0 = Math.floor(azar(y, i, 1) * ANCHO_FONDO + avance) % ANCHO_FONDO
        ctx.fillStyle = color(i % 2 === 0 ? 'agua-3' : 'agua-4')
        for (let x = x0 - ANCHO_FONDO; x < ancho; x += ANCHO_FONDO) ctx.fillRect(x, orilla + y, largo, 1)
      }
    }
  }

  /** Trazos del color de la app, cada vez más anchos, sueltos y apagados según se acercan. */
  private pintarReflejo(ctx: CanvasRenderingContext2D, centro: number, orilla: number): void {
    ctx.fillStyle = this.tono
    this.filas.forEach((version, i) => {
      const lejania = i / this.filas.length
      const mitad = 26 + 20 * lejania
      ctx.globalAlpha = 0.85 - 0.6 * lejania
      for (let trazo = 0; trazo < 4; trazo++) {
        const largo = Math.round((1 - 0.5 * lejania) * (5 + 15 * azar(i, trazo, version)))
        const x = (azar(i, trazo + 9, version) + azar(i, trazo + 20, version) - 1) * mitad
        ctx.fillRect(Math.round(centro + x - largo / 2), orilla + 1 + i * 2, largo, 1)
      }
    })
    ctx.globalAlpha = 1
  }
}

/** Resplandor redondo. */
const pintarHalo = (tono: string) => tramar(HALO * 2, HALO * 2, tono, 0.3, (x, y) => 0.85 * (1 - Math.hypot(x - HALO, y - HALO) / HALO))

/** Tapa el mar por la izquierda y se aclara antes de llegar al icono. */
const pintarVelo = (ancho: number, alto: number, centro: number) =>
  tramar(ancho, alto, color('agua-1'), 1, (x) => (centro - 40 - x) / 110)

/** Mancha de un solo color hecha con tramado, sin degradados. `densidad` va de 0 a 1. */
function tramar(ancho: number, alto: number, tono: string, opacidad: number, densidad: (x: number, y: number) => number): OffscreenCanvas {
  const lienzo = new OffscreenCanvas(ancho, alto)
  const ctx = lienzo.getContext('2d')!
  ctx.fillStyle = tono
  ctx.globalAlpha = opacidad
  for (let y = 0; y < alto; y++)
    for (let x = 0; x < ancho; x++) if (densidad(x, y) > (TRAMA[(y & 3) * 4 + (x & 3)]! + 0.5) / 16) ctx.fillRect(x, y, 1, 1)
  return lienzo
}
