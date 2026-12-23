import type { KeyboardEvent } from 'react'
import { Boton, Dialogo, Icono } from '../../componentes'
import { textos } from '../../textos'
import estilos from './Visor.module.css'

const t = textos.ficha

interface Props {
  capturas: string[]
  actual: number
  irA: (captura: number) => void
  alCerrar: () => void
}

/** Las capturas en grande. Se pasan con los botones o las flechas, y se cierra con Esc o pulsando fuera. */
export function Visor({ capturas, actual, irA, alCerrar }: Props) {
  const total = capturas.length
  const pasar = (paso: number) => irA((actual + paso + total) % total)
  const alPulsarTecla = ({ key }: KeyboardEvent) => {
    if (key === 'ArrowRight') pasar(1)
    if (key === 'ArrowLeft') pasar(-1)
  }
  const cual = t.captura.replace('{n}', String(actual + 1)).replace('{total}', String(total))

  return (
    <Dialogo entero etiqueta={t.capturas} alCerrar={alCerrar}>
      {/* Admite el foco para que las flechas sigan funcionando después de pulsar en la imagen. */}
      <div
        className={estilos.visor}
        tabIndex={-1}
        onKeyDown={alPulsarTecla}
        onClick={(evento) => evento.target === evento.currentTarget && alCerrar()}
      >
        <img className={estilos.imagen} src={capturas[actual]} alt={cual} draggable={false} />
        <div className={estilos.mandos}>
          {total > 1 && (
            <>
              <Boton tipo="secundario" etiqueta={t.anterior} alPulsar={() => pasar(-1)}>
                <span className={estilos.dibujo}>
                  <Icono nombre="flecha" />
                </span>
              </Boton>
              <p role="status">{cual}</p>
              <Boton tipo="secundario" etiqueta={t.siguiente} alPulsar={() => pasar(1)}>
                <span className={`${estilos.dibujo} ${estilos.reves}`}>
                  <Icono nombre="flecha" />
                </span>
              </Boton>
            </>
          )}
          <Boton tipo="secundario" alPulsar={alCerrar}>
            {t.cerrar}
          </Boton>
        </div>
      </div>
    </Dialogo>
  )
}
