import { useEffect, useState, type ReactNode } from 'react'
import type { App } from '../../../compartido'
import { SobreElMar, TarjetaApp } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Listado.module.css'

interface Props {
  titulo: string
  apps: App[]
  /** Si solo se ven algunas, se dice cuántas. */
  contar: boolean
  vista: string
  /** Lo que va antes de las tarjetas. Recibe cómo abrir una app. */
  children: (abrir: (app: App) => void) => ReactNode
}

const DURACION_AVISO = 4000

export function Listado({ titulo, apps, contar, vista, children }: Props) {
  // Provisional: la ficha se hace en la parte 5. Hasta entonces, abrir una app solo lo avisa.
  const [avisada, setAvisada] = useState<App>()
  useEffect(() => {
    if (avisada === undefined) return
    const reloj = window.setTimeout(() => setAvisada(undefined), DURACION_AVISO)
    return () => window.clearTimeout(reloj)
  }, [avisada])

  const cuantas = apps.length === 1 ? textos.tienda.unaApp : textos.tienda.variasApps.replace('{n}', String(apps.length))
  return (
    <SobreElMar vista={vista}>
      {children(setAvisada)}
      <section>
        <header className={estilos.cabecera}>
          <h3 className={estilos.titulo}>{titulo}</h3>
          <p className={estilos.cuantas} role="status">
            {contar && cuantas}
          </p>
        </header>
        <ul className={estilos.tarjetas}>
          {apps.map((app) => (
            <li key={app.id} className={estilos.hueco}>
              <TarjetaApp app={app} alAbrir={() => setAvisada(app)} />
            </li>
          ))}
        </ul>
      </section>
      <p className={estilos.aviso} role="status">
        {avisada && textos.tienda.sinFicha.replace('{nombre}', avisada.nombre)}
      </p>
    </SobreElMar>
  )
}
