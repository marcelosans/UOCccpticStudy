import { Link } from 'react-router'
import SectionTitle from '../components/SectionTitle.tsx'
import { PECS, TOTAL_PREGUNTAS, subtitulo } from '../data/pecs.ts'

/* Pasos de "Cómo funciona" */
const PASOS = [
  {
    titulo: 'Elige una PEC',
    texto: 'Cada PEC agrupa las preguntas de su cuestionario. Empieza por la que te toque o por la que peor llevas.',
  },
  {
    titulo: 'Responde como en Canvas',
    texto: 'Preguntas tipo test y desplegables, con el mismo formato que los cuestionarios de las PEC.',
  },
  {
    titulo: 'Corrige y entiende',
    texto: 'Al momento ves si has acertado, cuál era la respuesta buena y por qué. Lo importante es el porqué.',
  },
]

/* Colores alternos de las tarjetas de PEC (claro, color, oscuro) */
const ESTILOS_TARJETA = [
  'bg-light text-dark',
  'bg-primary text-dark',
  'bg-dark text-white',
]

const MAX_TEMAS = 4

export default function Home() {
  return (
    <>
      {/* ───── Presentación ───── */}
      <section className="page-container pt-6 pb-16 lg:pb-24">
        <div className="max-w-[760px]">
          <h1 className="text-4xl leading-tight font-medium lg:text-6xl">
            Aprueba CCPTIC{' '}
            <span className="rounded-[7px] bg-primary px-2">a base de práctica</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl">
            Aquí tienes las preguntas de los cuestionarios de las PEC 1, 2 y 3, ya
            corregidas. Funciona como el teórico de la autoescuela: haces el test,
            fallas, ves por qué, y lo repites hasta que te sale solo.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/pec/1"
              className="rounded-btn bg-dark px-[35px] py-5 text-center text-lg text-white shadow-card transition hover:bg-primary hover:text-dark"
            >
              Empezar con la PEC1
            </Link>
            <p className="text-lg">
              <strong className="font-semibold">{TOTAL_PREGUNTAS}</strong> preguntas ·{' '}
              <strong className="font-semibold">{PECS.length}</strong> PEC
            </p>
          </div>
        </div>
      </section>

      {/* ───── Cómo funciona ───── */}
      <section className="page-container pb-16 lg:pb-24">
        <SectionTitle title="Cómo funciona">
          Tres pasos que puedes repetir todas las veces que quieras.
        </SectionTitle>

        <ol className="grid gap-6 md:grid-cols-3 lg:gap-10">
          {PASOS.map((paso, i) => (
            <li
              key={paso.titulo}
              className="flex flex-col gap-4 rounded-card border border-dark bg-white p-8 shadow-card lg:p-10"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-dark bg-primary text-xl font-semibold">
                {i + 1}
              </span>
              <h3 className="text-2xl font-medium">{paso.titulo}</h3>
              <p className="text-lg">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───── PEC disponibles ───── */}
      <section className="page-container pb-16 lg:pb-24">
        <SectionTitle title="Elige tu PEC">
          Cada una trabaja una parte del temario. Puedes hacerlas en el orden que quieras.
        </SectionTitle>

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-10">
          {PECS.map((pec, i) => {
            const numero = pec.id.replace('pec', '')
            const temasExtra = pec.temas.length - MAX_TEMAS

            return (
              <Link
                key={pec.id}
                to={`/pec/${numero}`}
                className={`group flex flex-col justify-between gap-8 rounded-card border border-dark p-8 shadow-card transition hover:-translate-y-1 lg:p-10 ${ESTILOS_TARJETA[i % ESTILOS_TARJETA.length]}`}
              >
                <div>
                  <span className="rounded-[7px] bg-white px-2 text-2xl font-medium text-dark">
                    PEC{numero}
                  </span>
                  <h3 className="mt-4 text-2xl font-medium">{subtitulo(pec)}</h3>
                  <p className="mt-2 text-lg opacity-80">{pec.num_preguntas} preguntas</p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {pec.temas.slice(0, MAX_TEMAS).map((tema) => (
                      <li key={tema} className="rounded-full border border-current px-3 py-1 text-sm">
                        {tema}
                      </li>
                    ))}
                    {temasExtra > 0 && (
                      <li className="px-1 py-1 text-sm opacity-80">y {temasExtra} más</li>
                    )}
                  </ul>
                </div>

                <span className="text-lg font-medium">
                  Practicar{' '}
                  <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ───── Consejo ───── */}
      <section className="page-container">
        <div className="rounded-card bg-dark p-8 text-white lg:p-14">
          <h2 className="w-fit rounded-[7px] bg-primary px-2 text-2xl font-medium text-dark lg:text-3xl">
            Un consejo
          </h2>
          <p className="mt-6 max-w-[760px] text-lg">
            Los tests te ayudan a fijar lo que ya has leído, pero no sustituyen a los
            módulos. Cuando falles una pregunta, lee la explicación y vuelve al apartado
            del módulo que trata ese tema: es la forma más rápida de que no se te vuelva
            a escapar.
          </p>
        </div>
      </section>
    </>
  )
}
