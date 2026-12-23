import type { App } from '../../compartido'
import { textos } from '../textos'
import estilos from './DatosApp.module.css'
import { Icono } from './Icono'

/** De qué trata la app y si es web o de la Microsoft Store, con icono y con palabras. */
export function DatosApp({ app: { categoria, tipo } }: { app: App }) {
  return (
    <ul className={estilos.datos}>
      <li className={estilos.dato}>
        <Icono nombre={categoria} />
        {textos.categorias[categoria]}
      </li>
      <li className={estilos.dato}>
        <Icono nombre={tipo} />
        {textos.tipos[tipo]}
      </li>
    </ul>
  )
}
