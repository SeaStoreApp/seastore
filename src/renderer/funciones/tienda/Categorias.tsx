import { CATEGORIAS, type Categoria } from '../../../compartido'
import { Icono } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Categorias.module.css'

interface Props {
  elegida: Categoria | 'todas'
  alElegir: (categoria: Categoria | 'todas') => void
}

export function Categorias({ elegida, alElegir }: Props) {
  return (
    <div role="group" aria-label={textos.tienda.filtros} className={estilos.categorias}>
      {(['todas', ...CATEGORIAS] as const).map((categoria) => (
        <button
          key={categoria}
          type="button"
          className={estilos.categoria}
          aria-pressed={categoria === elegida}
          onClick={() => alElegir(categoria)}
        >
          {categoria === 'todas' ? (
            textos.tienda.todas
          ) : (
            <>
              <Icono nombre={categoria} />
              {textos.categorias[categoria]}
            </>
          )}
        </button>
      ))}
    </div>
  )
}
