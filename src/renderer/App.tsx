import { useRef, useState } from 'react'
import estilos from './App.module.css'
import { MenuLateral, type Seccion } from './componentes'
import { Biblioteca } from './funciones/biblioteca'
import { Descargas } from './funciones/descargas'
import { Tienda } from './funciones/tienda'

export function App() {
  const [seccion, setSeccion] = useState<Seccion>('tienda')
  const contenido = useRef<HTMLElement>(null)

  // El botón pulsado desaparece con su sección: el foco pasa al contenido para no perder el sitio.
  const irDesdeContenido = (destino: Seccion) => () => {
    contenido.current?.focus()
    setSeccion(destino)
  }

  return (
    <div className={estilos.app}>
      <MenuLateral activa={seccion} alElegir={setSeccion} />
      <main ref={contenido} tabIndex={-1} className={estilos.contenido}>
        <div className={estilos.barra} />
        {seccion === 'tienda' && <Tienda />}
        {seccion === 'biblioteca' && <Biblioteca irATienda={irDesdeContenido('tienda')} />}
        {seccion === 'descargas' && <Descargas irABiblioteca={irDesdeContenido('biblioteca')} />}
      </main>
    </div>
  )
}
