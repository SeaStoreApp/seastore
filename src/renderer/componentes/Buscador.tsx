import type { Ref } from 'react'
import estilos from './Buscador.module.css'
import { Icono } from './Icono'

interface Props {
  ref: Ref<HTMLInputElement>
  etiqueta: string
  valor: string
  alCambiar: (valor: string) => void
}

/** Filtra mientras se escribe. Escape lo vacía. */
export function Buscador({ ref, etiqueta, valor, alCambiar }: Props) {
  return (
    <label className={estilos.buscador}>
      <Icono nombre="buscar" />
      <input
        ref={ref}
        type="search"
        className={estilos.campo}
        aria-label={etiqueta}
        placeholder={etiqueta}
        spellCheck={false}
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
      />
    </label>
  )
}
