import { useLayoutEffect, useRef } from 'react'
import { escenas } from './escenas'
import estilos from './Fondo.module.css'
import { Horizonte } from './horizonte'
import { Menu } from './menu'
import { montar, refrescar } from './motor'

/** Fondo vivo de una pantalla. Va detrás de su contenedor y lo ocupa entero. */
export function FondoEscena({ escena }: { escena: keyof typeof escenas }) {
  const lienzo = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => montar(lienzo.current!, escenas[escena]), [escena])
  return (
    <div className={`${estilos.escena} ${estilos[escena]}`} aria-hidden="true">
      <canvas ref={lienzo} className={estilos.lienzo} />
    </div>
  )
}

/** El mar con una app en el horizonte: su icono y su color, reflejado en el agua. */
export function FondoHorizonte({ color, icono }: { color: string; icono: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => montar(lienzo.current!, () => new Horizonte(color)), [color])
  return (
    <div className={`${estilos.escena} ${estilos.horizonte}`} aria-hidden="true">
      <canvas ref={lienzo} className={estilos.lienzo} />
      <img className={estilos.icono} src={icono} alt="" draggable={false} />
    </div>
  )
}

/**
 * El mar del menú. `seccion` cuenta desde la superficie, y la campana va hasta ella: su recorrido, en
 * píxeles del dibujo, queda en la variable `--bajada` del contenedor.
 */
export function FondoMenu({ seccion }: { seccion: number }) {
  const lienzo = useRef<HTMLCanvasElement>(null)
  const menu = useRef<Menu>(null)
  const actual = useRef(seccion)

  useLayoutEffect(() => {
    const contenedor = lienzo.current!.parentElement!
    const moverCampana = (bajada: number) => contenedor.style.setProperty('--bajada', String(bajada))
    return montar(lienzo.current!, () => (menu.current = new Menu(actual.current, moverCampana)))
  }, [])

  useLayoutEffect(() => {
    actual.current = seccion
    menu.current?.irA(seccion)
    refrescar()
  }, [seccion])

  return <canvas ref={lienzo} className={`${estilos.lienzo} ${estilos.menu}`} aria-hidden="true" />
}
