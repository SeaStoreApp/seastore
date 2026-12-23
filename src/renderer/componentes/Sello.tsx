import { useState } from 'react'
import { selloVigente, type App } from '../../compartido'
import { fechaLarga, textos } from '../textos'
import { Boton } from './Boton'
import { Dialogo } from './Dialogo'
import { Icono } from './Icono'
import { Marco } from './Marco'
import estilos from './Sello.module.css'

/** Sello «Cálculos comprobados». Al pulsarlo explica qué significa. Sin una revisión vigente, no hay nada. */
export function Sello({ app }: { app: App }) {
  const [abierto, setAbierto] = useState(false)
  const revision = selloVigente(app)
  if (revision === undefined) return null

  const { nombre, que, referencias, version, fecha, limites, cerrar } = textos.sello
  return (
    <>
      <button type="button" className={estilos.sello} aria-haspopup="dialog" onClick={() => setAbierto(true)}>
        <Icono nombre="sello" />
        {nombre}
      </button>
      {abierto && (
        <Dialogo etiqueta={`${nombre}: ${app.nombre}`} alCerrar={() => setAbierto(false)}>
          <Marco>
            <div className={estilos.detalle}>
              <h2 className={estilos.titulo}>
                <Icono nombre="sello" />
                {nombre}
              </h2>
              <p>{que.replace('{nombre}', app.nombre)}</p>
              <dl className={estilos.datos}>
                <dt>{referencias}</dt>
                {revision.referencias.map((referencia) => (
                  <dd key={referencia}>{referencia}</dd>
                ))}
                <dt>{version}</dt>
                <dd>{revision.version}</dd>
                <dt>{fecha}</dt>
                <dd>{fechaLarga(revision.fecha)}</dd>
              </dl>
              <p className={estilos.limites}>{limites}</p>
              <Boton alPulsar={() => setAbierto(false)}>{cerrar}</Boton>
            </div>
          </Marco>
        </Dialogo>
      )}
    </>
  )
}
