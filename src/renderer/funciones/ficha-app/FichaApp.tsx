import type { CSSProperties } from 'react'
import type { App } from '../../../compartido'
import { Boton, DatosApp, HorizonteApp, Icono, Novedades, Pagina, Panel, Sello, SobreElMar } from '../../componentes'
import { textos } from '../../textos'
import { Accion } from './Accion'
import estilos from './FichaApp.module.css'
import { Muestra } from './Muestra'

const t = textos.ficha

interface Props {
  app: App
  /** La sección a la que se vuelve. */
  desde: keyof typeof t.volverA
  volver: () => void
}

/** La misma plantilla para todas las apps. Lo que una no tenga no se menciona ni deja hueco. */
export function FichaApp({ app, desde, volver }: Props) {
  const { descripcion, funciones, novedades } = app
  return (
    <Pagina
      titulo={app.nombre}
      antes={
        <div className={estilos.antes}>
          <Boton tipo="secundario" etiqueta={t.volverA[desde]} alPulsar={volver}>
            <span className={estilos.volver}>
              <Icono nombre="flecha" />
              {t.volver}
            </span>
          </Boton>
        </div>
      }
      junto={<Accion app={app} />}
    >
      <SobreElMar vista={app.id}>
        <div className={estilos.ficha} style={{ '--color-app': app.color } as CSSProperties}>
          <HorizonteApp app={app}>
            <p className={estilos.resumen}>{app.resumen}</p>
            <dl className={estilos.claves}>
              <dt>{t.paraQuien}</dt>
              <dd>{app.paraQuien}</dd>
              <dt>{t.como}</dt>
              <dd>{app.estado === 'publicada' ? t.conseguir[app.tipo] : t.conseguir.proximamente}</dd>
            </dl>
            <DatosApp app={app} />
            <Sello app={app} />
          </HorizonteApp>
          <Muestra app={app} />
          <div className={estilos.cuerpo}>
            <Panel titulo={t.queHace}>
              <p className={estilos.descripcion}>{descripcion}</p>
              {funciones.length > 0 && (
                <ul className={estilos.funciones}>
                  {funciones.map(({ titulo, texto }) => (
                    <li key={titulo} className={estilos.funcion}>
                      <h4 className={estilos.subtitulo}>{titulo}</h4>
                      <p>{texto}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
            <div className={estilos.lado}>
              <Panel titulo={t.datos}>
                <Datos app={app} />
              </Panel>
              {novedades.length > 0 && (
                <Panel titulo={t.novedades}>
                  <Novedades novedades={novedades} />
                </Panel>
              )}
            </div>
          </div>
        </div>
      </SobreElMar>
    </Pagina>
  )
}

function Datos({ app: { tipo, necesitaInternet, edadRecomendada, version } }: { app: App }) {
  const datos = [
    [t.tipo, t.tipos[tipo]],
    [t.internet, necesitaInternet ? t.conInternet : t.sinInternet],
    edadRecomendada !== null && [t.edad, t.desdeEdad.replace('{edad}', String(edadRecomendada))],
    version !== undefined && [t.versionActual, version]
  ].filter((dato) => dato !== false)
  return (
    <dl className={estilos.datos}>
      {datos.map(([nombre, valor]) => (
        <div key={nombre}>
          <dt>{nombre}</dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  )
}
