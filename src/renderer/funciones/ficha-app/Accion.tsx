import type { App } from '../../../compartido'
import { Boton } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Accion.module.css'
import { usarAviso } from './usarAviso'

/** Cómo conseguir la app. Las que aún no han salido lo dicen en lugar de tener botón. */
export function Accion({ app: { tipo, estado } }: { app: App }) {
  // Provisional: obtener y abrir de verdad llega en la fase 4. Hasta entonces, el botón solo lo avisa.
  const [avisado, avisar] = usarAviso()
  if (estado === 'proximamente') return <p className={estilos.proximamente}>{textos.proximamente}</p>
  return (
    <div className={estilos.accion}>
      <Boton alPulsar={avisar}>{textos.ficha.acciones[tipo]}</Boton>
      <p className={estilos.aviso} role="status">
        {avisado && textos.ficha.pendiente[tipo]}
      </p>
    </div>
  )
}
