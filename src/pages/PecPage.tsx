import { useParams } from 'react-router'
import { getPec, subtitulo } from '../data/pecs.ts'
import NotFound from './NotFound.tsx'

/*
 * Página de una PEC (/pec/1, /pec/2, /pec/3).
 * De momento solo muestra la cabecera; aquí irá el test.
 */
export default function PecPage() {
  const { numero } = useParams()
  const pec = getPec(numero)

  // /pec/7 o /pec/abc → no existe
  if (!pec) return <NotFound />

  return (
    <section className="page-container pt-6">
      <span className="rounded-[7px] bg-primary px-2 text-3xl font-medium lg:text-4xl">
        PEC{numero}
      </span>
      <h1 className="mt-4 text-3xl font-medium lg:text-5xl">{subtitulo(pec)}</h1>
      <p className="mt-4 text-lg">{pec.num_preguntas} preguntas</p>

      <div className="mt-10 rounded-card border border-dark bg-light p-8 shadow-card lg:p-10">
        <p className="text-lg">El test de esta PEC estará disponible pronto.</p>
      </div>
    </section>
  )
}
