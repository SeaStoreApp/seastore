/**
 * Medida en CSS de un píxel del dibujo para que ocupe un número entero de píxeles de la pantalla.
 * Con Windows al 125 %, 2 px serían 2,5 de la pantalla y unos píxeles saldrían más anchos que otros.
 */
export function medidaPixel(deseada: number, escala: number): number {
  return Math.max(1, Math.round(deseada * escala)) / escala
}

/** Ajusta las medidas del tema a la escala de Windows, ahora y cada vez que cambie. */
export function ajustarPixel(): void {
  const escala = window.devicePixelRatio
  const { style } = document.documentElement
  style.setProperty('--pixel', `${medidaPixel(2, escala)}px`)
  style.setProperty('--pixel-grande', `${medidaPixel(3, escala)}px`)
  window.matchMedia(`(resolution: ${escala}dppx)`).addEventListener('change', ajustarPixel, { once: true })
}
