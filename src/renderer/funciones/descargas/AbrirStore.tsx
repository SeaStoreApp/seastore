import { useState } from 'react'
import { Boton, Dialogo, Marco } from '../../componentes'
import { textos } from '../../textos'
import estilos from './AbrirStore.module.css'

const { abrirStore, sinStore } = textos.descargas

/** Abre las descargas de la Microsoft Store. Si no se puede, explica qué hacer. */
export function AbrirStore() {
  const [fallo, setFallo] = useState(false)
  const abrir = async () => setFallo(!(await window.seastore.abrirDescargasStore().catch(() => false)))
  return (
    <div className={estilos.accion}>
      <Boton alPulsar={() => void abrir()}>{abrirStore}</Boton>
      {fallo && (
        <Dialogo etiqueta={sinStore.titulo} alCerrar={() => setFallo(false)}>
          <Marco>
            <div className={estilos.mensaje}>
              <h2 className={estilos.titulo}>{sinStore.titulo}</h2>
              <p>{sinStore.texto}</p>
              <p>{sinStore.motivo}</p>
              <Boton alPulsar={() => setFallo(false)}>{sinStore.cerrar}</Boton>
            </div>
          </Marco>
        </Dialogo>
      )}
    </div>
  )
}
