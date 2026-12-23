import { useState, type CSSProperties } from 'react'
import type { App } from '../../../compartido'
import { Icono, Miniatura } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Muestra.module.css'
import { usarAviso } from './usarAviso'
import { Visor } from './Visor'

const t = textos.ficha

/** Vídeo y capturas, juntos y del mismo tamaño. Si la app no tiene ninguno, no hay nada. */
export function Muestra({ app: { videoYoutube, capturas, portada } }: { app: App }) {
  const [ampliada, setAmpliada] = useState<number>()
  const total = capturas.length + (videoYoutube === undefined ? 0 : 1)
  if (total === 0) return null

  // Hasta cuatro caben en una fila; con más, de tres en tres.
  const columnas = total > 4 ? 3 : total
  const ampliar = (i: number) => t.ampliar.replace('{n}', String(i + 1)).replace('{total}', String(capturas.length))
  return (
    <section>
      <h3 className={estilos.titulo}>{t.muestra}</h3>
      <ul className={estilos.muestra} style={{ '--columnas': columnas } as CSSProperties}>
        {videoYoutube !== undefined && (
          <li>
            <Video portada={portada} />
          </li>
        )}
        {capturas.map((captura, i) => (
          <li key={captura}>
            <Miniatura etiqueta={ampliar(i)} alPulsar={() => setAmpliada(i)}>
              <img className={estilos.captura} src={captura} alt="" draggable={false} />
            </Miniatura>
          </li>
        ))}
      </ul>
      {ampliada !== undefined && (
        <Visor capturas={capturas} actual={ampliada} irA={setAmpliada} alCerrar={() => setAmpliada(undefined)} />
      )}
    </section>
  )
}

/** Solo la portada. El reproductor llega en la fase 6 y se cargará al pulsarla. */
function Video({ portada }: { portada: string }) {
  const [avisado, avisar] = usarAviso()
  return (
    <div className={estilos.video}>
      <Miniatura etiqueta={t.verVideo} alPulsar={avisar}>
        <img className={estilos.portada} src={portada} alt="" draggable={false} />
        <span className={estilos.reproducir}>
          <Icono nombre="reproducir" />
          <span className={estilos.palabra}>{t.video}</span>
        </span>
      </Miniatura>
      <p className={estilos.aviso} role="status">
        {avisado && t.pendiente.video}
      </p>
    </div>
  )
}
