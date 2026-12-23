import { EscenaVacia, Pagina } from '../../componentes'
import { textos } from '../../textos'

export function Tienda() {
  const { titulo, vacia } = textos.tienda
  return (
    <Pagina titulo={titulo}>
      <EscenaVacia escena="tienda" titulo={vacia.titulo} texto={vacia.texto} />
    </Pagina>
  )
}
