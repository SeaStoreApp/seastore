import type { App } from '../../../compartido'
import { Boton, BotonConAviso, DatosApp, HorizonteApp, Novedades, Panel } from '../../componentes'
import { conGuiones, textos } from '../../textos'
import estilos from './Detalle.module.css'

const t = textos.biblioteca

/** La app elegida. Lo de arriba, con el botón Abrir, no se desplaza: siempre está a la vista. */
export function Detalle({ app, verFicha }: { app: App; verFicha: () => void }) {
  return (
    <section role="tabpanel" aria-label={app.nombre} className={estilos.detalle}>
      <HorizonteApp app={app}>
        <h3 className={estilos.nombre}>{conGuiones(app.nombre)}</h3>
        <DatosApp app={app} />
        <div className={estilos.botones}>
          {/* Provisional: abrir de verdad llega en la fase 4. */}
          <BotonConAviso aviso={t.pendiente} lado="izquierda">
            {t.abrir}
          </BotonConAviso>
          <Boton tipo="secundario" alPulsar={verFicha}>
            {t.verFicha}
          </Boton>
        </div>
      </HorizonteApp>
      <div className={estilos.mas}>
        <Panel titulo={t.queEs}>
          <p>{app.descripcion}</p>
        </Panel>
        {app.novedades.length > 0 && (
          <Panel titulo={t.novedades}>
            <Novedades novedades={app.novedades} />
          </Panel>
        )}
      </div>
    </section>
  )
}
