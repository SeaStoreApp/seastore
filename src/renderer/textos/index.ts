import es from './es.json'

export const textos = es

const fechas = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' })

/** De AAAA-MM-DD a «15 de diciembre de 2026». */
export const fechaLarga = (fecha: string) => fechas.format(new Date(fecha))
