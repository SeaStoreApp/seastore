import { AJUSTES } from './ajustes'
import { ruido } from './calculo'

const VUELTA = (Math.PI * 2) / 120

/**
 * Altura de la superficie del menú en la columna `x`. Son varias olas de distinto largo que viajan a
 * ritmos que no casan entre sí, así que el dibujo no se repite. Con `viveza` 0 y tiempo 0 es la ola quieta.
 */
export function alturaOla(x: number, tiempo: number, viveza: number): number {
  const { velocidad, marejada, cambio } = AJUSTES.olas
  const t = tiempo * velocidad
  const grande = 2.2 * (1 + viveza * cambio * ruido(t * 0.13, 1))
  const chica = 1.2 * (1 + viveza * cambio * ruido(t * 0.21, 2))
  return (
    11 +
    grande * Math.sin(x * VUELTA * 3 - t * 1.31) +
    chica * Math.sin(x * VUELTA * 7 + 1 + t * 0.83) +
    viveza * marejada * Math.sin(x * VUELTA * 1.37 - t * 0.79 + 2 * ruido(t * 0.05, 3))
  )
}
