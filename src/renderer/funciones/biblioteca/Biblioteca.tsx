import { Boton, EscenaVacia, Pagina } from '../../componentes'
import { textos } from '../../textos'

export function Biblioteca({ irATienda }: { irATienda: () => void }) {
  const { titulo, vacia } = textos.biblioteca
  return (
    <Pagina titulo={titulo}>
      <EscenaVacia escena="biblioteca" titulo={vacia.titulo} texto={vacia.texto}>
        <Boton alPulsar={irATienda}>{vacia.accion}</Boton>
      </EscenaVacia>
    </Pagina>
  )
}
