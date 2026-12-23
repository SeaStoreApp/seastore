import estilos from './Icono.module.css'

interface Props {
  nombre:
    | 'biblioteca'
    | 'buscar'
    | 'descargas'
    | 'electricidad'
    | 'estudios'
    | 'flecha'
    | 'juegos'
    | 'reproducir'
    | 'sello'
    | 'store'
    | 'tienda'
    | 'web'
}

/** Icono de 16×16 píxeles del dibujo, del color del texto que lo rodea. */
export function Icono({ nombre }: Props) {
  return <span className={`${estilos.icono} ${estilos[nombre]}`} />
}
