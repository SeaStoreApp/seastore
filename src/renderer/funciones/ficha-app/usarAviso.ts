import { useEffect, useState } from 'react'

/** Tiempo de sobra para leer dos frases cortas. */
const DURACION = 7000

/** Un aviso que se va solo: si se está viendo y cómo enseñarlo. Si se pide otra vez, dura otro tanto. */
export function usarAviso(): [visible: boolean, avisar: () => void] {
  const [veces, setVeces] = useState(0)
  useEffect(() => {
    if (veces === 0) return
    const reloj = window.setTimeout(() => setVeces(0), DURACION)
    return () => window.clearTimeout(reloj)
  }, [veces])
  return [veces > 0, () => setVeces((antes) => antes + 1)]
}
