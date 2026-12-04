/*
 * Tipos de los datos de las PEC (data/pecN.json).
 * Reflejan el esquema descrito en data/index.json → "esquema".
 */

interface PreguntaBase {
  id: string
  tema: string
  enunciado: string
  /* Texto sobre el que se pregunta. **negrita** = palabras destacadas */
  texto?: string
  /* Tipo de documento del que sale el texto (p. ej. "Correo electrónico profesional") */
  contexto?: string
  explicacion?: string
  /* "corrector" = comentario oficial de la PEC; "propia" = redactada aparte */
  fuente_explicacion?: 'corrector' | 'propia'
  intento?: number
}

export interface PreguntaUnica extends PreguntaBase {
  tipo: 'unica'
  opciones: string[]
  correcta: number
}

export interface PreguntaMultiple extends PreguntaBase {
  tipo: 'multiple'
  opciones: string[]
  correctas: number[]
}

export interface Hueco {
  /* Respuestas válidas (puede haber varias) */
  respuestas: string[]
  /* Opciones del desplegable; al menos una está en `respuestas` */
  opciones: string[]
  etiqueta?: string
}

export interface ItemHuecos {
  /* "____" marca dónde va cada hueco dentro del texto */
  texto: string
  huecos: Hueco[]
}

export interface PreguntaHuecos extends PreguntaBase {
  tipo: 'huecos'
  /* Texto con marcadores {0}, {1}… donde van los huecos */
  plantilla?: string
  huecos?: Hueco[]
  items?: ItemHuecos[]
  distingue_mayusculas?: boolean
}

export interface PreguntaAbierta extends PreguntaBase {
  tipo: 'abierta'
  respuesta_modelo: string
}

export type Pregunta = PreguntaUnica | PreguntaMultiple | PreguntaHuecos | PreguntaAbierta

export interface PecDatos {
  id: string
  titulo: string
  descripcion: string
  modulos: { id: string; titulo: string }[]
  temas: string[]
  preguntas: Pregunta[]
}

/*
 * Lo que ha contestado el usuario en una pregunta:
 *   unica    → índice de la opción (o null si aún nada)
 *   multiple → índices marcados
 *   huecos   → un texto por hueco, en orden
 */
export type Respuesta =
  | { tipo: 'unica'; valor: number | null }
  | { tipo: 'multiple'; valor: number[] }
  | { tipo: 'huecos'; valor: string[] }
