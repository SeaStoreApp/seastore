import { AJUSTES } from './ajustes'
import { entre } from './calculo'
import { hoja } from './imagenes'

const [ANCHO, ALTO] = [124, 84]
const brazos = hoja('pulpo-brazos', ANCHO, ALTO)
const cabeza = hoja('pulpo-cabeza', ANCHO, ALTO)
const ojos = hoja('pulpo-ojos', ANCHO, ALTO)

const ULTIMA_POSTURA = 7
const MIRADAS = 6
const [MEDIO, CERRADO] = [6, 7]
/** Párpado durante un parpadeo: baja, se queda un instante y sube. */
const PARPADEO = [MEDIO, CERRADO, CERRADO, MEDIO]
const PASO_PARPADEO = 0.07

/** Tentáculo que descansa y, de vez en cuando, hace su gesto y vuelve. */
class Brazo {
  private espera = entre(AJUSTES.pulpo.descanso)
  private duracion = 0
  private edad = 0
  private veces = 1
  private alcance = 1

  avanzar(dt: number): void {
    if (this.duracion === 0) {
      this.espera -= dt
      if (this.espera > 0) return
      this.duracion = entre(AJUSTES.pulpo.gesto)
      this.veces = Math.random() < 0.35 ? 2 : 1
      this.alcance = 0.5 + Math.random() * 0.5
      this.edad = 0
    }
    this.edad += dt
    if (this.edad >= this.duracion) {
      this.duracion = 0
      this.espera = entre(AJUSTES.pulpo.descanso)
    }
  }

  get postura(): number {
    if (this.duracion === 0) return 0
    const u = this.edad / this.duracion
    // Una ida y vuelta, o dos: en la segunda no baja del todo a mitad de gesto.
    const ida = (1 - Math.cos(u * Math.PI * 2 * this.veces)) / 2
    const base = this.veces === 2 ? Math.sin(u * Math.PI) * 0.4 : 0
    return Math.round(Math.max(ida, base) * this.alcance * ULTIMA_POSTURA)
  }
}

export class Pulpo {
  private readonly brazos = Array.from({ length: 5 }, () => new Brazo())
  private tiempo = 0
  private mirada = 0
  private proximaMirada = entre(AJUSTES.pulpo.mirada)
  private proximoParpadeo = entre(AJUSTES.pulpo.parpadeo)
  private parpadeo = -1

  avanzar(dt: number): void {
    this.tiempo += dt
    for (const brazo of this.brazos) brazo.avanzar(dt)

    this.proximoParpadeo -= dt
    if (this.proximoParpadeo <= 0) {
      this.parpadeo = 0
      this.proximoParpadeo = Math.random() < 0.2 ? 0.45 : entre(AJUSTES.pulpo.parpadeo)
    } else if (this.parpadeo >= 0) {
      this.parpadeo += dt / PASO_PARPADEO
      if (this.parpadeo >= PARPADEO.length) this.parpadeo = -1
    }

    this.proximaMirada -= dt
    if (this.proximaMirada <= 0) {
      this.proximaMirada = entre(AJUSTES.pulpo.mirada)
      // Vuelve a menudo la vista hacia el texto, que es la primera mirada.
      this.mirada = this.mirada !== 0 && Math.random() < 0.4 ? 0 : (this.mirada + 1 + Math.floor(Math.random() * (MIRADAS - 1))) % MIRADAS
    }
  }

  pintar(ctx: CanvasRenderingContext2D, x: number, y: number): void {
    const brazo = (i: number) => brazos(ctx, this.brazos[i]!.postura, i, x, y)
    const aire = Math.sin((this.tiempo * Math.PI * 2) / AJUSTES.pulpo.respiracion) > 0.35 ? 1 : 0
    brazo(0)
    brazo(1)
    cabeza(ctx, aire, 0, x, y)
    ojos(ctx, this.parpadeo >= 0 ? PARPADEO[Math.floor(this.parpadeo)]! : this.mirada, 0, x, y)
    brazo(2)
    brazo(3)
    brazo(4)
  }
}
