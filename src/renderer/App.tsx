import { Activity, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { App as DatosDeApp } from '../compartido'
import estilos from './App.module.css'
import { MenuLateral, type Seccion } from './componentes'
import { Biblioteca } from './funciones/biblioteca'
import { Descargas } from './funciones/descargas'
import { FichaApp } from './funciones/ficha-app'
import { Tienda } from './funciones/tienda'
import { usarLectura } from './usarLectura'

const leerCatalogo = () => window.seastore.leerCatalogo()
const leerInstaladas = () => window.seastore.leerInstaladas()

export function App() {
  const [seccion, setSeccion] = useState<Seccion>('tienda')
  const [ficha, setFicha] = useState<DatosDeApp>()
  const desdeDonde = useRef<Element>(null)
  const contenido = useRef<HTMLElement>(null)
  const [catalogo, pedirCatalogo] = usarLectura(leerCatalogo)
  // Va aparte del catálogo: sin internet, las apps instaladas siguen a mano.
  const [instaladas, pedirInstaladas] = usarLectura(leerInstaladas)

  // El menú lleva siempre a la sección entera, también desde la ficha de una app.
  const elegir = (destino: Seccion) => {
    setFicha(undefined)
    setSeccion(destino)
  }

  // El botón pulsado desaparece con su sección: el foco pasa al contenido para no perder el sitio.
  const irDesdeContenido = (destino: Seccion) => () => {
    contenido.current?.focus()
    elegir(destino)
  }
  const reintentar = (pedir: () => void) => () => {
    contenido.current?.focus()
    pedir()
  }
  const abrirFicha = (app: DatosDeApp) => {
    desdeDonde.current = document.activeElement
    contenido.current?.focus()
    setFicha(app)
  }
  // Al volver, el foco regresa a la app que se abrió, sin mover la lista de donde estaba.
  const cerrarFicha = () => {
    contenido.current?.focus()
    flushSync(() => setFicha(undefined))
    if (desdeDonde.current instanceof HTMLElement) desdeDonde.current.focus({ preventScroll: true })
  }

  return (
    <div className={estilos.app}>
      <MenuLateral activa={seccion} alElegir={elegir} />
      <main ref={contenido} tabIndex={-1} className={estilos.contenido}>
        <div className={estilos.barra} />
        {/* La Tienda y la Biblioteca no se cierran, solo se esconden: así conservan la posición, la búsqueda y lo elegido. */}
        <Activity mode={seccion === 'tienda' && ficha === undefined ? 'visible' : 'hidden'}>
          <Tienda
            catalogo={catalogo}
            reintentar={reintentar(pedirCatalogo)}
            irABiblioteca={irDesdeContenido('biblioteca')}
            abrirFicha={abrirFicha}
          />
        </Activity>
        <Activity mode={seccion === 'biblioteca' && ficha === undefined ? 'visible' : 'hidden'}>
          <Biblioteca
            instaladas={instaladas}
            reintentar={reintentar(pedirInstaladas)}
            irATienda={irDesdeContenido('tienda')}
            abrirFicha={abrirFicha}
          />
        </Activity>
        {ficha !== undefined && (
          <FichaApp app={ficha} desde={seccion === 'biblioteca' ? 'biblioteca' : 'tienda'} volver={cerrarFicha} />
        )}
        {seccion === 'descargas' && (
          <Descargas
            instaladas={instaladas}
            reintentar={reintentar(pedirInstaladas)}
            irABiblioteca={irDesdeContenido('biblioteca')}
          />
        )}
      </main>
    </div>
  )
}
