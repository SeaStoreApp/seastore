import { Boton, EscenaVacia } from '../../componentes'
import { textos } from '../../textos'

const { vacia, cargando, error, sinResultados } = textos.biblioteca

export function Vacia({ irATienda }: { irATienda: () => void }) {
  return (
    <EscenaVacia escena="biblioteca" titulo={vacia.titulo} texto={vacia.texto}>
      <Boton alPulsar={irATienda}>{vacia.accion}</Boton>
    </EscenaVacia>
  )
}

export function Cargando() {
  return (
    <EscenaVacia
      escena="biblioteca"
      titulo={cargando.titulo}
      texto={cargando.texto}
      dibujo="cargando"
    />
  )
}

export function FalloCarga({ reintentar }: { reintentar: () => void }) {
  return (
    <EscenaVacia escena="biblioteca" titulo={error.titulo} texto={error.texto} dibujo="error">
      <Boton alPulsar={reintentar}>{error.accion}</Boton>
    </EscenaVacia>
  )
}

export function SinResultados({ verTodas }: { verTodas: () => void }) {
  return (
    <EscenaVacia
      escena="biblioteca"
      titulo={sinResultados.titulo}
      texto={sinResultados.texto}
      dibujo="sinResultados"
    >
      <Boton alPulsar={verTodas}>{sinResultados.accion}</Boton>
    </EscenaVacia>
  )
}
