import type { Hueco, Pregunta, PreguntaHuecos, Respuesta } from '../types/pregunta.ts'

/*
 * Todos los huecos de una pregunta en una sola lista, en orden de aparición.
 * Así cada hueco tiene un índice único (el mismo que en Respuesta.valor).
 */
export function huecosDe(pregunta: PreguntaHuecos): Hueco[] {
  if (pregunta.items) return pregunta.items.flatMap((item) => item.huecos)
  return pregunta.huecos ?? []
}

/*
 * Prepara un texto para compararlo:
 *  - quita espacios al principio/final y deja uno solo entre palabras
 *  - quita el punto o coma final ("necesario." = "necesario")
 *  - pasa a minúsculas, salvo que la pregunta distinga mayúsculas
 * Las tildes SÍ cuentan: en esta asignatura "este" y "éste" no son lo mismo.
 */
export function normalizar(texto: string, distingueMayusculas = false): string {
  const limpio = texto.trim().replace(/\s+/g, ' ').replace(/[.,;:]+$/, '')
  return distingueMayusculas ? limpio : limpio.toLowerCase()
}

export function huecoCorrecto(hueco: Hueco, valor: string, distingueMayusculas = false): boolean {
  const respuesta = normalizar(valor, distingueMayusculas)
  return hueco.respuestas.some((r) => normalizar(r, distingueMayusculas) === respuesta)
}

/* ¿Ha contestado algo? (para activar el botón "Comprobar") */
export function hayRespuesta(respuesta: Respuesta): boolean {
  switch (respuesta.tipo) {
    case 'unica':
      return respuesta.valor !== null
    case 'multiple':
      return respuesta.valor.length > 0
    case 'huecos':
      return respuesta.valor.some((v) => v.trim() !== '')
  }
}

/* Respuesta vacía según el tipo de pregunta */
export function respuestaInicial(pregunta: Pregunta): Respuesta {
  switch (pregunta.tipo) {
    case 'unica':
      return { tipo: 'unica', valor: null }
    case 'multiple':
      return { tipo: 'multiple', valor: [] }
    case 'huecos':
      return { tipo: 'huecos', valor: huecosDe(pregunta).map(() => '') }
    case 'abierta':
      // Aún no se usan; se tratarán como un único hueco de autoevaluación
      return { tipo: 'huecos', valor: [''] }
  }
}

/* ¿La pregunta entera está bien? En huecos, tienen que estar bien TODOS. */
export function esCorrecta(pregunta: Pregunta, respuesta: Respuesta): boolean {
  if (pregunta.tipo === 'unica' && respuesta.tipo === 'unica') {
    return respuesta.valor === pregunta.correcta
  }

  if (pregunta.tipo === 'multiple' && respuesta.tipo === 'multiple') {
    // Mismas opciones marcadas, ni una más ni una menos
    const marcadas = new Set(respuesta.valor)
    return (
      marcadas.size === pregunta.correctas.length &&
      pregunta.correctas.every((i) => marcadas.has(i))
    )
  }

  if (pregunta.tipo === 'huecos' && respuesta.tipo === 'huecos') {
    return huecosDe(pregunta).every((hueco, i) =>
      huecoCorrecto(hueco, respuesta.valor[i] ?? '', pregunta.distingue_mayusculas),
    )
  }

  return false
}
