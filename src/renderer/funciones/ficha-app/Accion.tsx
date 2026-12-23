import type { App } from '../../../compartido'
import { BotonConAviso } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Accion.module.css'

/** Cómo conseguir la app. Las que aún no han salido lo dicen en lugar de tener botón. */
export function Accion({ app: { tipo, estado } }: { app: App }) {
  if (estado === 'proximamente') return <p className={estilos.proximamente}>{textos.proximamente}</p>
  // Provisional: obtener y abrir de verdad llega en la fase 4. Hasta entonces, el botón solo lo avisa.
  return (
    <div className={estilos.accion}>
      <BotonConAviso aviso={textos.ficha.pendiente[tipo]}>{textos.ficha.acciones[tipo]}</BotonConAviso>
    </div>
  )
}
