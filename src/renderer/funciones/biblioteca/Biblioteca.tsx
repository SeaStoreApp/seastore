import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { contiene, type App, type EstadoInstaladas } from '../../../compartido'
import { Buscador, Pagina, SobreElMar } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Biblioteca.module.css'
import { Detalle } from './Detalle'
import { Cargando, FalloCarga, SinResultados, Vacia } from './estados'
import { Lista } from './Lista'

const t = textos.biblioteca

/** Con menos, todas se ven de un vistazo y el buscador solo estorbaría. */
const BUSCADOR_DESDE = 6

const porNombre = new Intl.Collator('es').compare

interface Props {
  instaladas: EstadoInstaladas
  reintentar: () => void
  irATienda: () => void
  abrirFicha: (app: App) => void
}

export function Biblioteca({ instaladas, reintentar, irATienda, abrirFicha }: Props) {
  if (instaladas.estado === 'listo' && instaladas.apps.length > 0)
    return <Estanteria apps={instaladas.apps} abrirFicha={abrirFicha} />
  return (
    <Pagina titulo={t.titulo}>
      {instaladas.estado === 'listo' && <Vacia irATienda={irATienda} />}
      {instaladas.estado === 'cargando' && <Cargando />}
      {instaladas.estado === 'error' && <FalloCarga reintentar={reintentar} />}
    </Pagina>
  )
}

function Estanteria({ apps, abrirFicha }: { apps: App[]; abrirFicha: (app: App) => void }) {
  const [elegida, setElegida] = useState<string>()
  const [busqueda, setBusqueda] = useState('')
  const buscador = useRef<HTMLInputElement>(null)
  const lista = useRef<HTMLDivElement>(null)

  const visibles = apps.filter(({ nombre }) => contiene(nombre, busqueda)).toSorted((a, b) => porNombre(a.nombre, b.nombre))
  // Si la búsqueda esconde la elegida, se enseña la primera que quede. Al borrarla, vuelve la que estaba.
  const app = visibles.find(({ id }) => id === elegida) ?? visibles[0]

  // La lista cambia de largo al buscar, y la app elegida podría quedar fuera de la vista.
  const buscar = (texto: string) => {
    flushSync(() => setBusqueda(texto))
    lista.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' })
  }
  const verTodas = () => {
    buscar('')
    buscador.current?.focus()
  }

  return (
    <Pagina
      titulo={t.titulo}
      junto={
        apps.length >= BUSCADOR_DESDE && (
          <>
            <Buscador ref={buscador} etiqueta={t.buscar} valor={busqueda} alCambiar={buscar} />
            <p className={estilos.cuantas} role="status">
              {visibles.length === 1 ? t.unaApp : t.variasApps.replace('{n}', String(visibles.length))}
            </p>
          </>
        )
      }
    >
      {app === undefined ? (
        <SinResultados verTodas={verTodas} />
      ) : (
        <SobreElMar vista="biblioteca" escena="agua" quieto>
          <div className={estilos.columnas}>
            <Lista ref={lista} apps={visibles} elegida={app} alElegir={setElegida} />
            <Detalle key={app.id} app={app} verFicha={() => abrirFicha(app)} />
          </div>
        </SobreElMar>
      )}
    </Pagina>
  )
}
