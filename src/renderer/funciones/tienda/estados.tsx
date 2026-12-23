import { Boton, DibujoEstado, EscenaVacia } from '../../componentes'
import { textos } from '../../textos'
import estilos from './estados.module.css'

const { vacia, cargando, sinConexion, error, sinResultados } = textos.tienda

export function Vacia({ reintentar }: { reintentar: () => void }) {
  return (
    <EscenaVacia escena="tienda" titulo={vacia.titulo} texto={vacia.texto}>
      <Boton tipo="secundario" alPulsar={reintentar}>
        {vacia.accion}
      </Boton>
    </EscenaVacia>
  )
}

export function Cargando() {
  return (
    <EscenaVacia
      escena="tienda"
      titulo={cargando.titulo}
      texto={cargando.texto}
      dibujo={<DibujoEstado nombre="cargando" />}
    />
  )
}

export function SinConexion({ reintentar, irABiblioteca }: { reintentar: () => void; irABiblioteca: () => void }) {
  return (
    <EscenaVacia
      escena="tienda"
      titulo={sinConexion.titulo}
      texto={sinConexion.texto}
      dibujo={<DibujoEstado nombre="sinConexion" />}
    >
      <div className={estilos.botones}>
        <Boton alPulsar={reintentar}>{sinConexion.accion}</Boton>
        <Boton tipo="secundario" alPulsar={irABiblioteca}>
          {sinConexion.otra}
        </Boton>
      </div>
    </EscenaVacia>
  )
}

export function FalloCarga({ reintentar }: { reintentar: () => void }) {
  return (
    <EscenaVacia
      escena="tienda"
      titulo={error.titulo}
      texto={error.texto}
      dibujo={<DibujoEstado nombre="error" />}
    >
      <Boton alPulsar={reintentar}>{error.accion}</Boton>
    </EscenaVacia>
  )
}

export function SinResultados({ verTodas }: { verTodas: () => void }) {
  return (
    <EscenaVacia
      escena="tienda"
      titulo={sinResultados.titulo}
      texto={sinResultados.texto}
      dibujo={<DibujoEstado nombre="sinResultados" />}
    >
      <Boton alPulsar={verTodas}>{sinResultados.accion}</Boton>
    </EscenaVacia>
  )
}
