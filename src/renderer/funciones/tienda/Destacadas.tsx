import { useEffect, useState, type CSSProperties, type FocusEvent, type KeyboardEvent } from 'react'
import type { App } from '../../../compartido'
import { Boton, DatosApp, Marco } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Destacadas.module.css'
import { EFECTOS, Selector, type Efecto } from './transiciones'
import { usarRelevo } from './usarRelevo'

/** Tiempo que se queda cada app antes de dar paso a la siguiente. */
const ESPERA = 9000

interface Props {
  apps: App[]
  alAbrir: (app: App) => void
}

/** Las apps ya publicadas, de una en una. Se para mientras el ratón o el teclado están encima. */
export function Destacadas({ apps, alAbrir }: Props) {
  const publicadas = apps.filter(({ estado }) => estado === 'publicada')
  const total = publicadas.length
  const [efecto, setEfecto] = useState<Efecto>('ola')
  const { capa, nueva, vieja } = EFECTOS[efecto]
  const { actual, anterior = actual, fotograma, enMarcha, irA } = usarRelevo(total, EFECTOS[efecto])
  const [raton, setRaton] = useState(false)
  const [teclado, setTeclado] = useState(false)
  const parada = raton || teclado

  useEffect(() => {
    if (parada || total < 2) return
    const reloj = window.setInterval(() => {
      if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      irA(actual + 1)
    }, ESPERA)
    return () => window.clearInterval(reloj)
  }, [parada, actual, total])

  if (total === 0) return null

  const alPulsarTecla = ({ key }: KeyboardEvent) => {
    if (key === 'ArrowRight') irA(actual + 1)
    if (key === 'ArrowLeft') irA(actual - 1)
  }
  // Un clic también deja el foco puesto, pero no la para: solo cuenta quien se mueve con el teclado.
  const alEnfocar = ({ target }: FocusEvent) => setTeclado(target.matches(':focus-visible'))

  // Al elegir una transición se enseña en el momento.
  const probar = (elegido: Efecto) => {
    setEfecto(elegido)
    irA(actual + 1)
  }

  return (
    <section
      className={estilos.destacadas}
      aria-label={textos.tienda.destacadas}
      onPointerEnter={() => setRaton(true)}
      onPointerLeave={() => setRaton(false)}
      onFocus={alEnfocar}
      onBlur={() => setTeclado(false)}
      onKeyDown={total > 1 ? alPulsarTecla : undefined}
    >
      <Marco>
        <div className={estilos.dentro}>
          <div className={estilos.apps} aria-live={parada ? 'polite' : 'off'} style={{ '--fotograma': fotograma } as CSSProperties}>
            {publicadas.map((app, i) => (
              <article
                key={app.id}
                className={`${estilos.app} ${
                  i === actual
                    ? `${estilos.actual} ${anterior === actual ? '' : nueva}`
                    : i === anterior
                      ? `${estilos.anterior} ${vieja}`
                      : ''
                }`}
                inert={i !== actual}
              >
                <img className={estilos.portada} src={app.portada} alt="" draggable={false} />
                <div className={estilos.texto}>
                  <h3 className={estilos.nombre}>{app.nombre}</h3>
                  <p className={estilos.resumen}>{app.resumen}</p>
                  <DatosApp app={app} />
                  <Boton alPulsar={() => alAbrir(app)}>{textos.tienda.ver}</Boton>
                </div>
              </article>
            ))}
            {enMarcha && capa && <div className={`${estilos.capa} ${capa}`} />}
          </div>
          {total > 1 && <Selector elegido={efecto} alElegir={probar} />}
          {total > 1 && (
            <div className={estilos.controles}>
              <div className={estilos.izquierda}>
                <Boton tipo="secundario" etiqueta={textos.tienda.anterior} alPulsar={() => irA(actual - 1)}>
                  <span className={estilos.flecha} />
                </Boton>
              </div>
              <div className={estilos.puntos}>
                {publicadas.map((app, i) => (
                  <button
                    key={app.id}
                    type="button"
                    className={estilos.punto}
                    aria-label={app.nombre}
                    aria-current={i === actual}
                    onClick={() => irA(i)}
                  />
                ))}
              </div>
              <div className={estilos.derecha}>
                <Boton tipo="secundario" etiqueta={textos.tienda.siguiente} alPulsar={() => irA(actual + 1)}>
                  <span className={estilos.flecha} />
                </Boton>
              </div>
            </div>
          )}
        </div>
      </Marco>
    </section>
  )
}
