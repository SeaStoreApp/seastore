import { useRef, useState } from 'react'
import type { App, Categoria, EstadoCatalogo } from '../../../compartido'
import { Buscador, Pagina } from '../../componentes'
import { textos } from '../../textos'
import { Categorias } from './Categorias'
import { Destacadas } from './Destacadas'
import { Cargando, FalloCarga, SinConexion, SinResultados, Vacia } from './estados'
import { filtrar } from './filtrar'
import { Listado } from './Listado'
import estilos from './Tienda.module.css'

interface Props {
  catalogo: EstadoCatalogo
  reintentar: () => void
  irABiblioteca: () => void
  abrirFicha: (app: App) => void
}

export function Tienda({ catalogo, reintentar, irABiblioteca, abrirFicha }: Props) {
  if (catalogo.estado === 'listo' && catalogo.apps.length > 0) return <Escaparate apps={catalogo.apps} abrirFicha={abrirFicha} />
  return (
    <Pagina titulo={textos.tienda.titulo}>
      {catalogo.estado === 'listo' && <Vacia reintentar={reintentar} />}
      {catalogo.estado === 'cargando' && <Cargando />}
      {catalogo.estado === 'sin-conexion' && <SinConexion reintentar={reintentar} irABiblioteca={irABiblioteca} />}
      {catalogo.estado === 'error' && <FalloCarga reintentar={reintentar} />}
    </Pagina>
  )
}

function Escaparate({ apps, abrirFicha }: { apps: App[]; abrirFicha: (app: App) => void }) {
  const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas')
  const [busqueda, setBusqueda] = useState('')
  const buscador = useRef<HTMLInputElement>(null)

  const buscando = busqueda.trim() !== ''
  const visibles = filtrar(apps, categoria, busqueda, textos.categorias)
  const enPortada = categoria === 'todas' && !buscando
  const titulo = buscando
    ? textos.tienda.resultados
    : categoria === 'todas'
      ? textos.tienda.listado
      : textos.categorias[categoria]

  // Se busca siempre en todas: si no, una app de otra categoría parecería que no existe.
  const buscar = (texto: string) => {
    setBusqueda(texto)
    setCategoria('todas')
  }

  // Por lo mismo, elegir una categoría la enseña entera.
  const elegir = (nueva: Categoria | 'todas') => {
    setBusqueda('')
    setCategoria(nueva)
  }

  const verTodas = () => {
    buscar('')
    buscador.current?.focus()
  }

  return (
    <Pagina
      titulo={textos.tienda.titulo}
      junto={
        <>
          <Categorias elegida={categoria} alElegir={elegir} />
          <div className={estilos.buscador}>
            <Buscador ref={buscador} etiqueta={textos.tienda.buscar} valor={busqueda} alCambiar={buscar} />
          </div>
        </>
      }
    >
      {visibles.length === 0 ? (
        <SinResultados verTodas={verTodas} />
      ) : (
        <Listado titulo={titulo} apps={visibles} contar={!enPortada} vista={`${categoria} ${buscando}`} alAbrir={abrirFicha}>
          {enPortada && <Destacadas apps={apps} alAbrir={abrirFicha} />}
        </Listado>
      )}
    </Pagina>
  )
}
