import { useParams } from 'react-router'
import Quiz from '../components/quiz/Quiz.tsx'
import { getPec, getPreguntas, subtitulo } from '../data/pecs.ts'
import NotFound from './NotFound.tsx'

/*
 * Página de una PEC (/pec/1, /pec/2, /pec/3): cabecera + test.
 */
export default function PecPage() {
  const { numero } = useParams()
  const pec = getPec(numero)

  // /pec/7 o /pec/abc → no existe
  if (!pec) return <NotFound />

  // Las preguntas abiertas aún no tienen interfaz: se dejan fuera de momento
  const preguntas = getPreguntas(pec.id).filter((p) => p.tipo !== 'abierta')

  return (
    <section className="page-container pt-6">
      <span className="rounded-[7px] bg-primary px-2 text-3xl font-medium lg:text-4xl">
        PEC{numero}
      </span>
      <h1 className="mt-4 text-3xl font-medium lg:text-5xl">{subtitulo(pec)}</h1>
      <p className="mt-4 mb-10 text-lg">{preguntas.length} preguntas</p>

      <div className="max-w-[900px]">
        {/* key: al pasar de PEC1 a PEC2 el test empieza de cero */}
        <Quiz key={pec.id} preguntas={preguntas} />
      </div>
    </section>
  )
}
