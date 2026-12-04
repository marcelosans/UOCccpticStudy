import type { Pregunta, Respuesta } from '../../types/pregunta.ts'
import Huecos from './Huecos.tsx'
import Opciones from './Opciones.tsx'
import RichText from './RichText.tsx'

interface Props {
  pregunta: Pregunta
  respuesta: Respuesta
  onChange: (respuesta: Respuesta) => void
  corregida: boolean
}

/* Enunciado + texto de la pregunta + la forma de responder que toque según su tipo */
export default function TarjetaPregunta({ pregunta, respuesta, onChange, corregida }: Props) {
  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <span className="w-fit rounded-full border border-dark px-3 py-1 text-sm">{pregunta.tema}</span>
        <h2 className="text-xl font-medium lg:text-2xl">
          <RichText text={pregunta.enunciado} />
        </h2>
      </header>

      {pregunta.texto && (
        <div className="rounded-btn bg-light p-5 lg:p-6">
          {pregunta.contexto && (
            <p className="mb-3 text-sm font-semibold tracking-wide text-dark/60 uppercase">{pregunta.contexto}</p>
          )}
          <RichText text={pregunta.texto} className="block text-lg leading-relaxed" />
        </div>
      )}

      <Cuerpo pregunta={pregunta} respuesta={respuesta} onChange={onChange} corregida={corregida} />
    </article>
  )
}

function Cuerpo({ pregunta, respuesta, onChange, corregida }: Props) {
  if (pregunta.tipo === 'unica' && respuesta.tipo === 'unica') {
    return (
      <Opciones
        opciones={pregunta.opciones}
        marcadas={respuesta.valor === null ? [] : [respuesta.valor]}
        correctas={[pregunta.correcta]}
        multiple={false}
        corregida={corregida}
        onToggle={(i) => onChange({ tipo: 'unica', valor: i })}
      />
    )
  }

  if (pregunta.tipo === 'multiple' && respuesta.tipo === 'multiple') {
    return (
      <Opciones
        opciones={pregunta.opciones}
        marcadas={respuesta.valor}
        correctas={pregunta.correctas}
        multiple
        corregida={corregida}
        onToggle={(i) =>
          onChange({
            tipo: 'multiple',
            valor: respuesta.valor.includes(i) ? respuesta.valor.filter((x) => x !== i) : [...respuesta.valor, i],
          })
        }
      />
    )
  }

  if (pregunta.tipo === 'huecos' && respuesta.tipo === 'huecos') {
    return (
      <Huecos
        pregunta={pregunta}
        valores={respuesta.valor}
        corregida={corregida}
        onChange={(indice, valor) =>
          onChange({ tipo: 'huecos', valor: respuesta.valor.map((v, i) => (i === indice ? valor : v)) })
        }
      />
    )
  }

  return <p className="text-lg">Este tipo de pregunta todavía no está disponible.</p>
}
