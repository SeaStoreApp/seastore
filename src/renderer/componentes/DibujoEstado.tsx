import estilos from './DibujoEstado.module.css'

/** Dibujo pequeño que acompaña al mensaje de una EscenaVacia. */
export function DibujoEstado({ nombre }: { nombre: 'cargando' | 'sinConexion' | 'error' | 'sinResultados' }) {
  return <span className={estilos[nombre]} />
}
