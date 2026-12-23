import type { App } from '../../compartido'
import { textos } from '../textos'
import { DatosApp } from './DatosApp'
import { Sello } from './Sello'
import estilos from './TarjetaApp.module.css'

/** Tarjeta de una app. Se puede pulsar entera, aunque para el teclado solo cuenta el nombre. */
export function TarjetaApp({ app, alAbrir }: { app: App; alAbrir: () => void }) {
  const proxima = app.estado === 'proximamente'
  return (
    <article
      className={`${estilos.tarjeta} ${proxima ? estilos.proxima : ''}`}
      style={{ '--color-app': app.color } as React.CSSProperties}
    >
      <img className={estilos.icono} src={app.icono} alt="" draggable={false} />
      <div className={estilos.texto}>
        <h4>
          <button type="button" className={estilos.nombre} onClick={alAbrir}>
            {app.nombre}
          </button>
        </h4>
        <p className={estilos.resumen}>{app.resumen}</p>
        <DatosApp app={app} />
        <Sello app={app} />
      </div>
      {proxima && <p className={estilos.cinta}>{textos.proximamente}</p>}
    </article>
  )
}
