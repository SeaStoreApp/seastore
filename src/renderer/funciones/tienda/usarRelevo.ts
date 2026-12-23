import { useEffect, useState } from 'react'

/** Las burbujas suben en 23 fotogramas, a 30 por segundo: menos de un segundo en total. */
const FOTOGRAMAS = 23
const DURA_FOTOGRAMA = 1000 / 30

interface Paso {
  actual: number
  /** La que se ve todavía por encima de las burbujas. */
  anterior?: number
  /** Cero cuando no hay ningún cambio en marcha. */
  fotograma: number
}

/** Qué app destacada toca y cuánto han subido las burbujas: `avance` va de 0, que es sin efecto, a 1. */
export function usarRelevo(total: number) {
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
      const fotograma = 1 + Math.max(0, Math.floor((ahora - inicio) / DURA_FOTOGRAMA))
      if (fotograma > FOTOGRAMAS) return setPaso(({ actual }) => ({ actual, fotograma: 0 }))
      setPaso((antes) => (antes.fotograma === fotograma ? antes : { ...antes, fotograma }))
      aviso = requestAnimationFrame(avanzar)
    })
    return () => cancelAnimationFrame(aviso)
  }, [enMarcha])

  return { actual: paso.actual, anterior: paso.anterior, avance: paso.fotograma / (FOTOGRAMAS + 1), irA }
}
