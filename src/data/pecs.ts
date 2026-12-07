/*
 * Punto de acceso a los datos de las PEC.
 * Las páginas importan desde aquí y no directamente de los JSON,
 * así el día que haya backend solo habrá que cambiar este archivo.
 */
import indice from '../../data/index.json'
import pec1 from '../../data/pec1.json'
import pec2 from '../../data/pec2.json'
import pec3 from '../../data/pec3.json'
import type { PecDatos } from '../types/pregunta.ts'

export type PecResumen = (typeof indice.pecs)[number]

export const PECS: PecResumen[] = indice.pecs
export const TOTAL_PREGUNTAS = indice.num_preguntas

/*
 * TypeScript deduce del JSON que "tipo" es un string cualquiera, no 'unica' | 'multiple'…
 * por eso hace falta decirle explícitamente que encaja con PecDatos.
 */
const DATOS: Record<string, PecDatos> = {
  pec1: pec1 as unknown as PecDatos,
  pec2: pec2 as unknown as PecDatos,
  pec3: pec3 as unknown as PecDatos,
}

/* "1" → datos de la pec1 (o undefined si no existe) */
export function getPec(numero: string | undefined): PecResumen | undefined {
  return PECS.find((pec) => pec.id === `pec${numero}`)
}

/* Preguntas completas de una PEC */
export function getPreguntas(pecId: string) {
  return DATOS[pecId]?.preguntas ?? []
}

export interface TemaResumen {
  /* Nombre completo, p. ej. "Normativa: gerundio" */
  tema: string
  numPreguntas: number
}

/* Temas de una PEC con cuántas preguntas tiene cada uno, ordenados alfabéticamente */
export function getTemas(pecId: string): TemaResumen[] {
  const cuenta = new Map<string, number>()
  for (const pregunta of getPreguntas(pecId)) {
    cuenta.set(pregunta.tema, (cuenta.get(pregunta.tema) ?? 0) + 1)
  }
  return [...cuenta]
    .map(([tema, numPreguntas]) => ({ tema, numPreguntas }))
    .sort((a, b) => a.tema.localeCompare(b.tema, 'es'))
}

/* "PEC1 - Dime cómo escribes…" → "Dime cómo escribes…" */
export function subtitulo(pec: PecResumen): string {
  return pec.titulo.split(' - ').slice(1).join(' - ')
}
