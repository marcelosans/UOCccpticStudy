import SectionTitle from '../components/SectionTitle.tsx'
import { PECS, getTemas, subtitulo, type TemaResumen } from '../data/pecs.ts'

/*
 * Agrupa los temas por su bloque, que es lo que va antes de los dos puntos:
 *   "Normativa: gerundio" → bloque "Normativa", nombre "gerundio"
 *   "Acentuación"         → sin bloque (va al grupo "General")
 */
function agruparPorBloque(temas: TemaResumen[]) {
  const grupos = new Map<string, { nombre: string; numPreguntas: number }[]>()
  for (const { tema, numPreguntas } of temas) {
    const [bloque, ...resto] = tema.split(': ')
    const clave = resto.length > 0 ? bloque : 'General'
    const nombre = resto.length > 0 ? resto.join(': ') : tema
    grupos.set(clave, [...(grupos.get(clave) ?? []), { nombre, numPreguntas }])
  }
  // "General" primero; el resto, por orden alfabético
  return [...grupos].sort(([a], [b]) =>
    a === 'General' ? -1 : b === 'General' ? 1 : a.localeCompare(b, 'es'),
  )
}

/* Colores de cabecera de cada PEC (mismo orden que las tarjetas del inicio) */
const ESTILOS_CABECERA = ['bg-light text-dark', 'bg-primary text-dark', 'bg-dark text-white']

export default function Temas() {
  return (
    <section className="page-container pt-6">
      <SectionTitle title="Temas">
        Todo lo que entra en los cuestionarios de las PEC, ordenado por bloques. Úsalo como
        mapa para saber qué repasar en los módulos.
      </SectionTitle>

      <div className="flex flex-col gap-10">
        {PECS.map((pec, i) => {
          const numero = pec.id.replace('pec', '')
          const temas = getTemas(pec.id)
          const grupos = agruparPorBloque(temas)

          return (
            <article key={pec.id} className="overflow-hidden rounded-card border border-dark shadow-card">
              {/* Cabecera de la PEC */}
              <header className={`flex flex-col gap-3 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10 ${ESTILOS_CABECERA[i % ESTILOS_CABECERA.length]}`}>
                <div>
                  <span className="rounded-[7px] bg-white px-2 text-2xl font-medium text-dark">PEC{numero}</span>
                  <h2 className="mt-3 text-2xl font-medium lg:text-3xl">{subtitulo(pec)}</h2>
                </div>
                <p className="shrink-0 text-lg">
                  {temas.length} temas · {pec.num_preguntas} preguntas
                </p>
              </header>

              {/* Temas agrupados por bloque */}
              <div className="grid gap-8 bg-white p-8 md:grid-cols-2 lg:p-10 xl:grid-cols-3">
                {grupos.map(([bloque, lista]) => (
                  <div key={bloque}>
                    <h3 className="mb-3 text-sm font-semibold tracking-wide text-dark/60 uppercase">{bloque}</h3>
                    <ul className="flex flex-col gap-2">
                      {lista.map(({ nombre, numPreguntas }) => (
                        <li
                          key={nombre}
                          className="flex items-center justify-between gap-4 rounded-btn border border-dark/20 px-4 py-3"
                        >
                          <span className="text-lg first-letter:uppercase">{nombre}</span>
                          <span
                            className="shrink-0 rounded-full bg-light px-2.5 py-0.5 text-sm"
                            title={`${numPreguntas} ${numPreguntas === 1 ? 'pregunta' : 'preguntas'}`}
                          >
                            {numPreguntas}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
