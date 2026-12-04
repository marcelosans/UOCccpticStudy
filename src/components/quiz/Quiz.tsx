import { useState, type FormEvent } from 'react'
import type { Pregunta, Respuesta } from '../../types/pregunta.ts'
import { esCorrecta, hayRespuesta, respuestaInicial } from '../../lib/correccion.ts'
import TarjetaPregunta from './TarjetaPregunta.tsx'
import Resultados from './Resultados.tsx'

/*
 * Flujo del test, estilo autoescuela:
 *   responder → Comprobar → ver corrección y explicación → Siguiente → … → resultados
 * Desde los resultados se puede repetir todo o solo las falladas.
 */
export default function Quiz({ preguntas }: { preguntas: Pregunta[] }) {
  // Preguntas de la ronda actual (todas, o solo las falladas al repetir)
  const [ronda, setRonda] = useState(preguntas)
  const [pos, setPos] = useState(0)
  const [respuestas, setRespuestas] = useState<Record<string, Respuesta>>({})
  // id → acertada (solo las ya comprobadas en esta ronda)
  const [resultados, setResultados] = useState<Record<string, boolean>>({})
  const [terminado, setTerminado] = useState(false)

  const empezar = (lista: Pregunta[]) => {
    setRonda(lista)
    setPos(0)
    setRespuestas({})
    setResultados({})
    setTerminado(false)
    window.scrollTo(0, 0)
  }

  if (ronda.length === 0) {
    return <p className="text-lg">Esta PEC todavía no tiene preguntas disponibles.</p>
  }

  if (terminado) {
    return (
      <Resultados
        ronda={ronda}
        resultados={resultados}
        onRepetirTodo={() => empezar(preguntas)}
        onRepetirFalladas={() => empezar(ronda.filter((p) => !resultados[p.id]))}
      />
    )
  }

  const pregunta = ronda[pos]
  const respuesta = respuestas[pregunta.id] ?? respuestaInicial(pregunta)
  const corregida = pregunta.id in resultados
  const acertada = resultados[pregunta.id]
  const esUltima = pos === ronda.length - 1
  const aciertos = Object.values(resultados).filter(Boolean).length

  const comprobar = () => {
    setResultados({ ...resultados, [pregunta.id]: esCorrecta(pregunta, respuesta) })
  }

  const siguiente = () => {
    if (esUltima) {
      setTerminado(true)
    } else {
      setPos(pos + 1)
    }
    window.scrollTo(0, 0)
  }

  // Enter en un campo de texto = pulsar el botón principal
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!corregida && hayRespuesta(respuesta)) comprobar()
    else if (corregida) siguiente()
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      {/* Progreso */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-base">
          <span>
            Pregunta <strong className="font-semibold">{pos + 1}</strong> de {ronda.length}
          </span>
          <span>
            Aciertos: <strong className="font-semibold">{aciertos}</strong>
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full border border-dark bg-white">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${((pos + (corregida ? 1 : 0)) / ronda.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-card border border-dark bg-white p-6 shadow-card sm:p-8 lg:p-12">
        <TarjetaPregunta
          // key: al cambiar de pregunta se monta de cero (sin restos de la anterior)
          key={pregunta.id}
          pregunta={pregunta}
          respuesta={respuesta}
          corregida={corregida}
          onChange={(r) => setRespuestas({ ...respuestas, [pregunta.id]: r })}
        />

        {/* Corrección */}
        {corregida && (
          <div
            role="status"
            className={`mt-8 rounded-btn border-2 p-5 lg:p-6 ${acertada ? 'border-emerald-600 bg-emerald-50' : 'border-rose-600 bg-rose-50'}`}
          >
            <p className="text-xl font-semibold">{acertada ? '✓ ¡Correcto!' : '✗ Incorrecto'}</p>
            {pregunta.explicacion && (
              <>
                <p className="mt-3 text-lg">{pregunta.explicacion}</p>
                {pregunta.fuente_explicacion && (
                  <p className="mt-3 text-sm text-dark/60">
                    {pregunta.fuente_explicacion === 'corrector'
                      ? 'Comentario del corrector de la PEC'
                      : 'Explicación de apoyo (no es del corrector)'}
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* Botón principal */}
        <div className="mt-8 flex justify-end">
          {corregida ? (
            <button
              type="submit"
              className="w-full rounded-btn bg-dark px-[35px] py-4 text-lg text-white transition hover:bg-primary hover:text-dark sm:w-auto"
            >
              {esUltima ? 'Ver resultados' : 'Siguiente →'}
            </button>
          ) : (
            <button
              type="submit"
              disabled={!hayRespuesta(respuesta)}
              className="w-full rounded-btn bg-dark px-[35px] py-4 text-lg text-white transition hover:bg-primary hover:text-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-dark disabled:hover:text-white sm:w-auto"
            >
              Comprobar
            </button>
          )}
        </div>
      </div>
    </form>
  )
}
