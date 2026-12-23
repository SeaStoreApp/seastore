import type { ReactNode } from 'react'
import type { EstadoInstaladas } from '../../../compartido'
import { Boton, DibujoEstado, EscenaVacia, Pagina, Panel, SobreElMar } from '../../componentes'
import { fechaLarga, textos } from '../../textos'
import { AbrirStore } from './AbrirStore'
import estilos from './Descargas.module.css'
import { novedadesPorDia, type Novedad } from './novedades'

const { titulo, quienDescarga, vacia, cargando, error } = textos.descargas

interface Props {
  instaladas: EstadoInstaladas
  reintentar: () => void
  irABiblioteca: () => void
}

/** Quién descarga y el botón de la Microsoft Store están siempre, también si las novedades no llegan. */
export function Descargas(props: Props) {
  return (
    <Pagina
      titulo={titulo}
      junto={
        <>
          <p className={estilos.quien}>{quienDescarga}</p>
          <AbrirStore />
        </>
      }
    >
      {contenido(props)}
    </Pagina>
  )
}

function contenido({ instaladas, reintentar, irABiblioteca }: Props): ReactNode {
  switch (instaladas.estado) {
    case 'abriendo':
      return null
    case 'cargando':
      return (
        <EscenaVacia
          escena="descargas"
          titulo={cargando.titulo}
          texto={cargando.texto}
          dibujo={<DibujoEstado nombre="cargando" />}
        />
      )
    case 'error':
      return (
        <EscenaVacia escena="descargas" titulo={error.titulo} texto={error.texto} dibujo={<DibujoEstado nombre="error" />}>
          <Boton tipo="secundario" alPulsar={reintentar}>
            {error.accion}
          </Boton>
        </EscenaVacia>
      )
    case 'listo': {
      const dias = novedadesPorDia(instaladas.apps)
      if (dias.length > 0) return <Dias dias={dias} />
      return (
        <EscenaVacia escena="descargas" titulo={vacia.titulo} texto={vacia.texto}>
          <Boton tipo="secundario" alPulsar={irABiblioteca}>
            {vacia.accion}
          </Boton>
        </EscenaVacia>
      )
    }
  }
}

function Dias({ dias }: { dias: ReturnType<typeof novedadesPorDia> }) {
  return (
    <SobreElMar vista="novedades" escena="abismo">
      <div className={estilos.dias}>
        {dias.map(({ fecha, novedades }) => (
          <Panel key={fecha} titulo={fechaLarga(fecha)}>
            <ul className={estilos.novedades}>
              {novedades.map((novedad) => (
                <Fila key={`${novedad.app.id} ${novedad.version}`} {...novedad} />
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </SobreElMar>
  )
}

function Fila({ app, version, texto }: Novedad) {
  return (
    <li className={estilos.novedad}>
      <img className={estilos.icono} src={app.icono} alt="" draggable={false} />
      <div className={estilos.texto}>
        <h4 className={estilos.nombre}>{app.nombre}</h4>
        <p className={estilos.version}>{textos.version.replace('{version}', version)}</p>
        <p>{texto}</p>
      </div>
    </li>
  )
}
