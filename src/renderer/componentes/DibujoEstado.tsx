import estilos from './DibujoEstado.module.css'

export type NombreDibujo = 'cargando' | 'sinConexion' | 'error' | 'sinResultados'

/** Dibujo pequeño que acompaña al mensaje de una EscenaVacia. */
export function DibujoEstado({ nombre }: { nombre: NombreDibujo }) {
  return <span className={estilos[nombre]} />
}
