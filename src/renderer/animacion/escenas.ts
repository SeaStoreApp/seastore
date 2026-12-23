import { AJUSTES } from './ajustes'
import { Burbujas } from './burbujas'
import { entre, redondeo, ruido } from './calculo'
import { ANCHO_FONDO, color, fondo, hoja, imagen, plano, TEXTO } from './imagenes'
import { postura } from './menu'
import type { Medidas, Pieza } from './motor'
import { Banco, Travesia } from './peces'
import { Pulpo } from './pulpo'
import { Rayos } from './rayos'

const ANCHO_MOTIVO = 250
const motivoX = ({ ancho, margen }: Medidas) => ancho - margen - ANCHO_MOTIVO

/** El mar de noche: olas y estrellas y, si la Tienda está vacía, el puesto con la luna y sus reflejos. */
class Tienda implements Pieza {
  constructor(private readonly conPuesto: boolean) {}

  private tiempo = 0
  private readonly olas = filasDeOlas()
  private readonly reflejos = Array.from({ length: 35 }, () => 0)
  private readonly estrellas = plano.tienda.estrellas.map(([x, y]) => ({ x: x!, y: y!, apagada: false, cambio: entre(AJUSTES.tienda.estrellas) }))
  private readonly balanceo = redondeo()

  avanzar(dt: number): void {
    this.tiempo += dt
    for (const estrella of this.estrellas) {
      estrella.cambio -= dt
      if (estrella.cambio > 0) continue
      estrella.apagada = !estrella.apagada
      estrella.cambio = estrella.apagada ? 0.2 + Math.random() * 0.6 : entre(AJUSTES.tienda.estrellas)
    }
    // Los reflejos cambian por filas sueltas, no todos a la vez.
    for (let i = 0; i < this.reflejos.length; i++)
      if (Math.random() * this.reflejos.length < AJUSTES.tienda.reflejos * dt) this.reflejos[i] = Math.floor(Math.random() * 4)
  }

  pintar(ctx: CanvasRenderingContext2D, medidas: Medidas): void {
    const { ancho, alto } = medidas
    const arriba = alto - 270
    fondo(ctx, 'tienda-fondo', ancho, alto)
    for (let x0 = 0; x0 < ancho; x0 += ANCHO_FONDO)
      for (const { x, y, apagada } of this.estrellas) dibujarEstrella(ctx, apagada ? 1 : 0, 0, x0 + x - 1, arriba + y - 1)

    // Cuanto más cerca, más deprisa. Cada fila lleva su propio ritmo.
    const [lejos, cerca] = AJUSTES.tienda.olas
    this.olas.forEach(({ y, tira }, i) => {
      const velocidad = lejos! + (cerca! - lejos!) * (y / 86)
      const avance = Math.floor(this.tiempo * velocidad + 3 * Math.min(1, this.tiempo / AJUSTES.arranqueEscena) * ruido(this.tiempo * 0.15, 20 + i))
      const x0 = ((avance % ANCHO_FONDO) + ANCHO_FONDO) % ANCHO_FONDO
      for (let x = x0 === 0 ? 0 : x0 - ANCHO_FONDO; x < ancho; x += ANCHO_FONDO) ctx.drawImage(tira, x, arriba + 184 + y - 1)
    })

    if (!this.conPuesto) return
    const [x, y] = [motivoX(medidas), alto - 230]
    const reflejos = imagen('tienda-reflejos')
    this.reflejos.forEach((version, i) => ctx.drawImage(reflejos, 0, version * 70 + i * 2, 250, 2, x, y + 144 + i * 2, 250, 2))

    // La luna se queda en el cielo; el puesto flota.
    const motivo = imagen('tienda-motivo')
    const sube = this.balanceo(Math.min(1, this.tiempo / AJUSTES.arranqueEscena) * AJUSTES.tienda.balanceo * 1.2 * Math.sin(this.tiempo * 0.9 + ruido(this.tiempo * 0.2, 9)))
    ctx.drawImage(motivo, 190, 0, 60, 52, x + 190, y, 60, 52)
    ctx.drawImage(motivo, 0, 0, 190, 52, x, y + sube, 190, 52)
    ctx.drawImage(motivo, 0, 52, 250, 178, x, y + 52 + sube, 250, 178)
  }
}

const dibujarEstrella = hoja('estrella', 3, 3)

/** Las líneas de olas agrupadas por filas, cada una en su tira, para mover cada fila por separado. */
function filasDeOlas(): { y: number; tira: OffscreenCanvas }[] {
  const tonos = [color('agua-3'), color('agua-4'), color('agua-5')]
  const filas = new Map<number, OffscreenCanvas>()
  for (const [x, y, largo, brillo, cresta, largoCresta] of plano.tienda.olas) {
    const tira = filas.get(y!) ?? new OffscreenCanvas(ANCHO_FONDO, 2)
    filas.set(y!, tira)
    const ctx = tira.getContext('2d')!
    ctx.fillStyle = tonos[brillo!]!
    ctx.fillRect(x!, 1, largo!, 1)
    if (largoCresta! > 0) ctx.fillRect(cresta!, 0, largoCresta!, 1)
  }
  return [...filas].map(([y, tira]) => ({ y, tira }))
}

/** Bajo el agua y, si la Biblioteca está vacía, con la estantería y el pulpo. */
class Biblioteca implements Pieza {
  constructor(private readonly conPulpo: boolean) {}

  private tiempo = 0
  private readonly rayos = new Rayos()
  private readonly pulpo = new Pulpo()
  private readonly travesia = new Travesia([0, 1, 2])
  // El fondo se repite en ventanas anchas y cada copia lleva sus propios peces.
  private readonly bancos = [0, ANCHO_FONDO].flatMap((x0) =>
    plano.biblioteca.bancos.map((sitios, i) => {
      const zona: [number, number] = i === 0 ? [20, 340] : [TEXTO.derecha + 4, 440]
      return { x0, banco: new Banco(sitios, 0, zona, AJUSTES.peces.velocidad.banco * (i === 0 ? 1 : 0.7)) }
    })
  )
  private readonly sueltos = [
    new Banco([[24, 150]], 1, [14, 66], AJUSTES.peces.velocidad.suelto),
    new Banco([[38, 163]], 1, [14, 78], AJUSTES.peces.velocidad.suelto * 0.8),
    new Banco([[206, 196]], 2, [186, 238], AJUSTES.peces.velocidad.suelto * 0.7)
  ]
  private readonly burbujas = new Burbujas({ x: 179, y: 82, tope: -6 }, [
    [176, 70],
    [181, 58],
    [177, 44],
    [184, 34]
  ])

  avanzar(dt: number): void {
    this.tiempo += dt
    this.rayos.avanzar(dt)
    this.pulpo.avanzar(dt)
    this.travesia.avanzar(dt)
    this.burbujas.avanzar(dt)
    for (const { banco } of this.bancos) banco.avanzar(dt)
    for (const pez of this.sueltos) pez.avanzar(dt)
  }

  pintar(ctx: CanvasRenderingContext2D, medidas: Medidas): void {
    const { ancho, alto } = medidas
    fondo(ctx, 'biblioteca-fondo', ancho, alto)
    this.rayos.pintar(ctx, ancho, alto)
    for (const { x0, banco } of this.bancos) banco.pintar(ctx, x0, alto - 540)
    fondo(ctx, 'biblioteca-lomas', ancho, alto)
    this.travesia.pintar(ctx, ancho, alto)
    fondo(ctx, 'biblioteca-algas', ancho, alto, plano.altoAlgas, vaivenAlgas(this.tiempo, 8))
    fondo(ctx, 'biblioteca-suelo', ancho, alto)

    if (!this.conPulpo) return
    const [x, y] = [motivoX(medidas), alto - 260]
    ctx.drawImage(imagen('biblioteca-motivo'), x, y)
    this.pulpo.pintar(ctx, x + plano.pulpo[0]!, y + plano.pulpo[1]!)
    for (const pez of this.sueltos) pez.pintar(ctx, x, y)
    this.burbujas.pintar(ctx, x, y)
  }
}

/** El fondo del mar y, si no hay novedades, con la grúa. */
class Descargas implements Pieza {
  constructor(private readonly conGrua: boolean) {}

  private tiempo = 0
  private readonly travesia = new Travesia([0, 0, 2])
  // Las que salen por debajo del texto se deshacen antes de llegar a él.
  private readonly burbujas = [
    new Burbujas({ x: 78, y: -22, tope: -TEXTO.abajo + 8 }),
    new Burbujas({ x: 236, y: -18, tope: -260 })
  ]
  private readonly motas = plano.descargas.plancton.map(([x, y, brillo]) => ({ x: x!, y: 540 - y!, brillo: brillo!, semilla: Math.random() * 1000 }))
  private readonly tonos = [color('agua-3'), color('acento-sombra')]

  avanzar(dt: number): void {
    this.tiempo += dt
    this.travesia.avanzar(dt)
    for (const b of this.burbujas) b.avanzar(dt)
  }

  pintar(ctx: CanvasRenderingContext2D, medidas: Medidas): void {
    const { ancho, alto } = medidas
    fondo(ctx, 'descargas-fondo', ancho, alto)
    this.pintarPlancton(ctx, ancho, alto)
    fondo(ctx, 'descargas-lomas', ancho, alto)
    this.travesia.pintar(ctx, ancho, alto)
    fondo(ctx, 'descargas-algas', ancho, alto, plano.altoAlgas, vaivenAlgas(this.tiempo, 11))
    fondo(ctx, 'descargas-suelo', ancho, alto)
    if (!this.conGrua) return
    const motivo = imagen('descargas-motivo')
    ctx.drawImage(motivo, motivoX(medidas), alto - motivo.height)
    for (const b of this.burbujas) b.pintar(ctx, 0, alto)
  }

  private pintarPlancton(ctx: CanvasRenderingContext2D, ancho: number, alto: number): void {
    const viveza = Math.min(1, this.tiempo / AJUSTES.arranqueEscena)
    for (const { x, y, brillo, semilla } of this.motas) {
      const vaga = (escala: number, desde: number) => viveza * 5 * ruido(this.tiempo * escala, semilla + desde)
      const px = Math.round(x + this.tiempo * AJUSTES.plancton[brillo]! + vaga(0.12, 0))
      const altura = Math.round(y + vaga(0.09, 1))
      ctx.fillStyle = this.tonos[brillo]!
      for (let x0 = ((px % ANCHO_FONDO) + ANCHO_FONDO) % ANCHO_FONDO; x0 < ancho; x0 += ANCHO_FONDO)
        if (x0 > TEXTO.derecha || altura < TEXTO.abajo || altura > TEXTO.arriba) ctx.fillRect(x0, alto - altura, 1, 1)
    }
  }
}

/** Las algas no llevan un compás fijo: la corriente las acelera y las frena. */
function vaivenAlgas(tiempo: number, semilla: number): number {
  return postura(tiempo * AJUSTES.algas + 0.2 * Math.min(1, tiempo / AJUSTES.arranqueEscena) * ruido(tiempo * 0.25, semilla))
}

export const escenas = {
  tienda: () => new Tienda(true),
  mar: () => new Tienda(false),
  biblioteca: () => new Biblioteca(true),
  agua: () => new Biblioteca(false),
  descargas: () => new Descargas(true),
  abismo: () => new Descargas(false)
}
