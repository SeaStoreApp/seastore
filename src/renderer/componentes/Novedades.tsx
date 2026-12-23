import type { App } from '../../compartido'
import { fechaLarga, textos } from '../textos'
import estilos from './Novedades.module.css'

/** Qué ha cambiado en cada versión de una app. */
export function Novedades({ novedades }: Pick<App, 'novedades'>) {
  return (
    <ul className={estilos.novedades}>
      {novedades.map(({ version, fecha, texto }) => (
        <li key={version}>
          <h4 className={estilos.version}>{textos.version.replace('{version}', version)}</h4>
          <p className={estilos.fecha}>{fechaLarga(fecha)}</p>
          <p>{texto}</p>
        </li>
      ))}
    </ul>
  )
}
