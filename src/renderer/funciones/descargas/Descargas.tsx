import { Boton, EscenaVacia, Pagina } from '../../componentes'
import { textos } from '../../textos'

export function Descargas({ irABiblioteca }: { irABiblioteca: () => void }) {
  const { titulo, vacia } = textos.descargas
  return (
    <Pagina titulo={titulo}>
      <EscenaVacia escena="descargas" titulo={vacia.titulo} texto={vacia.texto}>
        <Boton tipo="secundario" alPulsar={irABiblioteca}>
          {vacia.accion}
        </Boton>
      </EscenaVacia>
    </Pagina>
  )
}
