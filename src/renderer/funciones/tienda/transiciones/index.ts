// A prueba: cuando se elija una, se borran las otras dos y el selector.
import burbujas from './burbujas.module.css'
import ola from './ola.module.css'
import sencilla from './sencilla.module.css'

/** `capa` es lo que pasa por delante; `nueva` y `vieja`, la app que entra y la que sale. Leen `--fotograma`.
    `dura` son los milisegundos de cada fotograma. */
export const EFECTOS = {
  ola: { fotogramas: 23, dura: 100 / 3, capa: ola.capa, nueva: ola.nueva, vieja: '' },
  burbujas: { fotogramas: 23, dura: 100 / 3, capa: burbujas.capa, nueva: burbujas.nueva, vieja: '' },
  sencilla: { fotogramas: 5, dura: 50, capa: undefined, nueva: sencilla.nueva, vieja: sencilla.vieja }
}
export type Efecto = keyof typeof EFECTOS

export { Selector } from './Selector'
