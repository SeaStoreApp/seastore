import es from './es.json'

export const textos = es

const fechas = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' })

/** De AAAA-MM-DD a «15 de diciembre de 2026». */
export const fechaLarga = (fecha: string) => fechas.format(new Date(fecha))

/**
 * Entre dos sílabas: antes de la consonante, o del grupo que no se separa, que va delante de una vocal.
 * Nunca deja solas las dos últimas letras.
 */
const SILABAS =
  /(?<=\p{L}{2})(?<![bcdfgpt](?=[lr])|c(?=h)|l(?=l)|r(?=r))(?=(?:[bcfgp][lr]|[dt]r|ch|ll|rr|qu|[b-df-hj-np-tv-zñ])[aeiouáéíóúü]\p{L})/giu

/** Dice por dónde partir, con su guion, las palabras que no caben en una línea estrecha. Las normales no se tocan. */
export const conGuiones = (texto: string) => texto.replace(/\p{L}{15,}/gu, (palabra) => palabra.replace(SILABAS, '\u00AD'))
