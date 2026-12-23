import { useEffect, useState } from 'react'

interface Paso {
  actual: number
  /** La que se ve todavía donde el efecto no ha llegado. */
  anterior?: number
  /** Cero cuando no hay ningún cambio en marcha. */
  fotograma: number
}

/** Qué app destacada toca y en qué fotograma va el cambio. El efecto son `fotogramas`, de `dura` ms. */
export function usarRelevo(total: number, { fotogramas, dura }: { fotogramas: number; dura: number }) {
  const [paso, setPaso] = useState<Paso>({ actual: 0, fotograma: 0 })
  const enMarcha = paso.fotograma > 0

  // Si se pulsa otra vez a mitad del efecto, no vuelve a empezar: sigue su camino y descubre la última pedida.
  const irA = (destino: number) =>
    setPaso((antes) => {
      const actual = (destino + total) % total
      if (actual === antes.actual) return antes
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return { actual, fotograma: 0 }
      return antes.fotograma > 0 ? { ...antes, actual } : { actual, anterior: antes.actual, fotograma: 1 }
    })

  // El fotograma sale del reloj: si el equipo va lento se salta alguno, pero no dura más.
  useEffect(() => {
    if (!enMarcha) return
    const inicio = performance.now()
    let aviso = requestAnimationFrame(function avanzar(ahora) {
      const fotograma = 1 + Math.max(0, Math.floor((ahora - inicio) / dura))
      if (fotograma > fotogramas) return setPaso(({ actual }) => ({ actual, fotograma: 0 }))
      setPaso((antes) => (antes.fotograma === fotograma ? antes : { ...antes, fotograma }))
      aviso = requestAnimationFrame(avanzar)
    })
    return () => cancelAnimationFrame(aviso)
  }, [enMarcha, fotogramas, dura])

  return { ...paso, enMarcha, irA }
}
