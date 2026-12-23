import type { ReactNode } from 'react'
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
  alAbrir: (app: App) => void
  /** Lo que va antes de las tarjetas. */
  children: ReactNode
}

export function Listado({ titulo, apps, contar, vista, alAbrir, children }: Props) {
  const cuantas = apps.length === 1 ? textos.tienda.unaApp : textos.tienda.variasApps.replace('{n}', String(apps.length))
  return (
    <SobreElMar vista={vista}>
      {children}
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
              <TarjetaApp app={app} alAbrir={() => alAbrir(app)} />
            </li>
          ))}
        </ul>
      </section>
    </SobreElMar>
  )
}
