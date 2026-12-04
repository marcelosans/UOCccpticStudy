import { Link } from 'react-router'
import type { Pregunta } from '../../types/pregunta.ts'

interface Props {
  ronda: Pregunta[]
  resultados: Record<string, boolean>
  onRepetirTodo: () => void
  onRepetirFalladas: () => void
}

/* Mensaje según el porcentaje de aciertos */
function mensaje(porcentaje: number): string {
  if (porcentaje === 100) return '¡Perfecto! Esta PEC la tienes dominada.'
  if (porcentaje >= 80) return 'Muy bien. Repasa las falladas y la tendrás.'
  if (porcentaje >= 50) return 'Vas por buen camino. Repite las falladas y vuelve al módulo en lo que dudes.'
  return 'Toca repasar. Lee las explicaciones, vuelve a los módulos y repite el test.'
}

export default function Resultados({ ronda, resultados, onRepetirTodo, onRepetirFalladas }: Props) {
  const falladas = ronda.filter((p) => !resultados[p.id])
  const aciertos = ronda.length - falladas.length
  const porcentaje = Math.round((aciertos / ronda.length) * 100)

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-card bg-dark p-8 text-white lg:p-12">
        <h2 className="w-fit rounded-[7px] bg-primary px-2 text-2xl font-medium text-dark lg:text-3xl">Resultado</h2>
        <p className="mt-6 text-5xl font-medium lg:text-7xl">
          {aciertos}
          <span className="text-2xl lg:text-4xl"> / {ronda.length}</span>
        </p>
        <p className="mt-2 text-lg opacity-80">{porcentaje}% de aciertos</p>
        <p className="mt-6 max-w-[620px] text-lg">{mensaje(porcentaje)}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {falladas.length > 0 && (
            <button
              type="button"
              onClick={onRepetirFalladas}
              className="rounded-btn bg-primary px-[35px] py-4 text-lg text-dark transition hover:bg-white"
            >
              Repetir las {falladas.length} falladas
            </button>
          )}
          <button
            type="button"
            onClick={onRepetirTodo}
            className="rounded-btn border border-white px-[35px] py-4 text-lg transition hover:bg-white hover:text-dark"
          >
            Repetir todo el test
          </button>
          <Link
            to="/"
            className="rounded-btn px-[35px] py-4 text-center text-lg underline decoration-primary decoration-2 underline-offset-4"
          >
            Volver al inicio
          </Link>
        </div>
      </div>

      {falladas.length > 0 && (
        <div>
          <h3 className="text-2xl font-medium">Para repasar</h3>
          <p className="mt-2 text-lg">Temas de las preguntas que has fallado:</p>
          <ul className="mt-4 flex flex-col gap-3">
            {falladas.map((p) => (
              <li key={p.id} className="rounded-btn border border-dark/30 p-4">
                <span className="text-sm font-semibold text-dark/60">{p.tema}</span>
                <p className="mt-1 line-clamp-2 text-base">{p.enunciado}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
