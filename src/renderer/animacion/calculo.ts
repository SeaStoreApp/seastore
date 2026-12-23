/** Un número al azar entre los dos del rango. */
export function entre([minimo, maximo]: number[]): number {
  return minimo! + Math.random() * (maximo! - minimo!)
}

/** Cambia cada vez que se abre la app, para que el mar no haga siempre lo mismo. */
const SESION = Math.random() * 1000

/** Ruido suave entre -1 y 1. Cambia sin saltos con el tiempo y nunca se repite. */
export function ruido(tiempo: number, semilla: number): number {
  const tramo = Math.floor(tiempo)
  const u = tiempo - tramo
  const valor = (i: number) => {
    const n = Math.sin(i * 127.1 + (semilla + SESION) * 311.7) * 43758.5453
    return (n - Math.floor(n)) * 2 - 1
  }
  return valor(tramo) + (valor(tramo + 1) - valor(tramo)) * u * u * (3 - 2 * u)
}

/** Redondea sin temblar: solo cambia de número cuando el valor se ha alejado de verdad del anterior. */
export function redondeo(): (valor: number) => number {
  let actual: number | undefined
  return (valor) => {
    if (actual === undefined || Math.abs(valor - actual) > 0.65) actual = Math.round(valor)
    return actual
  }
}

/** Algo con peso que sigue a un objetivo: llega tarde, se pasa un poco y se va calmando. */
export class Muelle {
  velocidad = 0
  constructor(
    public valor: number,
    private readonly vaiven: number,
    private readonly freno: number
  ) {}

  seguir(objetivo: number, dt: number): void {
    const w = (Math.PI * 2) / this.vaiven
    // Pasos cortos para que siga siendo estable aunque la pantalla vaya a tirones.
    const pasos = Math.max(1, Math.ceil(dt / 0.02))
    for (let i = 0; i < pasos; i++) {
      this.velocidad += ((objetivo - this.valor) * w * w - 2 * this.freno * w * this.velocidad) * (dt / pasos)
      this.valor += this.velocidad * (dt / pasos)
    }
  }
}
