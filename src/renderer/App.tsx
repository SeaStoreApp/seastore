import { Activity, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { App as DatosDeApp } from '../compartido'
import estilos from './App.module.css'
import { MenuLateral, type Seccion } from './componentes'
import { Biblioteca } from './funciones/biblioteca'
import { Descargas } from './funciones/descargas'
import { FichaApp } from './funciones/ficha-app'
import { Tienda } from './funciones/tienda'
import { usarCatalogo } from './usarCatalogo'

export function App() {
  const [seccion, setSeccion] = useState<Seccion>('tienda')
  const [ficha, setFicha] = useState<DatosDeApp>()
  const desdeDonde = useRef<Element>(null)
  const contenido = useRef<HTMLElement>(null)
  const { catalogo, reintentar } = usarCatalogo()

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
  const reintentarDesdeContenido = () => {
    contenido.current?.focus()
    reintentar()
  }
  const abrirFicha = (app: DatosDeApp) => {
    desdeDonde.current = document.activeElement
    contenido.current?.focus()
    setFicha(app)
  }
  // Al volver, el foco regresa a la app que se abrió, sin mover la Tienda de donde estaba.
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
        {/* La Tienda no se cierra, solo se esconde: así conserva la posición, la búsqueda y la categoría. */}
        <Activity mode={seccion === 'tienda' && ficha === undefined ? 'visible' : 'hidden'}>
          <Tienda
            catalogo={catalogo}
            reintentar={reintentarDesdeContenido}
            irABiblioteca={irDesdeContenido('biblioteca')}
            abrirFicha={abrirFicha}
          />
        </Activity>
        {ficha !== undefined && <FichaApp app={ficha} volver={cerrarFicha} />}
        {seccion === 'biblioteca' && <Biblioteca irATienda={irDesdeContenido('tienda')} />}
        {seccion === 'descargas' && <Descargas irABiblioteca={irDesdeContenido('biblioteca')} />}
      </main>
    </div>
  )
}
