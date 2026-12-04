/*
 * Punto de acceso a los datos de las PEC.
 * Las páginas importan desde aquí y no directamente de los JSON,
 * así el día que haya backend solo habrá que cambiar este archivo.
 */
import indice from '../../data/index.json'

export type PecResumen = (typeof indice.pecs)[number]

export const PECS: PecResumen[] = indice.pecs
export const TOTAL_PREGUNTAS = indice.num_preguntas

/* "1" → datos de la pec1 (o undefined si no existe) */
export function getPec(numero: string | undefined): PecResumen | undefined {
  return PECS.find((pec) => pec.id === `pec${numero}`)
}

/* "PEC1 - Dime cómo escribes…" → "Dime cómo escribes…" */
export function subtitulo(pec: PecResumen): string {
  return pec.titulo.split(' - ').slice(1).join(' - ')
}
