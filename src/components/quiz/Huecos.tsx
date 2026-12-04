import type { ReactNode } from 'react'
import type { Hueco, PreguntaHuecos } from '../../types/pregunta.ts'
import CampoHueco from './CampoHueco.tsx'
import RichText from './RichText.tsx'

interface Props {
  pregunta: PreguntaHuecos
  valores: string[]
  onChange: (indice: number, valor: string) => void
  corregida: boolean
}

/*
 * Las preguntas de huecos vienen en tres formas:
 *   1. plantilla con {0}, {1}…  → campos dentro del texto
 *   2. items[] (varias frases)  → cada "____" se sustituye por un campo;
 *                                  si no hay "____", los campos van debajo de la frase
 *   3. huecos[] sueltos         → campos debajo del texto, con su etiqueta
 * Todas usan un índice global de hueco (0, 1, 2…) que coincide con `valores`.
 */
export default function Huecos({ pregunta, valores, onChange, corregida }: Props) {
  const campo = (hueco: Hueco, indice: number, inline: boolean) => (
    <CampoHueco
      key={indice}
      hueco={hueco}
      valor={valores[indice] ?? ''}
      onChange={(v) => onChange(indice, v)}
      corregida={corregida}
      distingueMayusculas={pregunta.distingue_mayusculas}
      inline={inline}
    />
  )

  // 1. Plantilla
  if (pregunta.plantilla) {
    const huecos = pregunta.huecos ?? []
    const partes = pregunta.plantilla.split(/\{(\d+)\}/)
    return (
      <p className="text-lg leading-[2.4]">
        {partes.map((parte, i) => {
          if (i % 2 === 0) return <RichText key={i} text={parte} />
          const n = Number(parte)
          return campo(huecos[n], n, true)
        })}
      </p>
    )
  }

  // 2. Items
  if (pregunta.items) {
    // Índice global del primer hueco de cada item: [0, 2, 4…] si cada uno tiene 2
    const inicios = pregunta.items.map((_, i) =>
      pregunta.items!.slice(0, i).reduce((total, it) => total + it.huecos.length, 0),
    )
    return (
      <ol className="flex flex-col gap-4">
        {pregunta.items.map((item, i) => {
          const inicio = inicios[i]

          const trozos = item.texto.split('____')
          const enLinea = trozos.length - 1
          const contenido: ReactNode[] = []
          trozos.forEach((trozo, j) => {
            contenido.push(<RichText key={`t${j}`} text={trozo} />)
            if (j < enLinea && j < item.huecos.length) {
              contenido.push(campo(item.huecos[j], inicio + j, true))
            }
          })

          const debajo = item.huecos.slice(enLinea)

          return (
            <li key={i} className="rounded-btn border border-dark/20 bg-white p-4 lg:p-5">
              <p className="text-lg leading-[2.4]">{contenido}</p>
              {debajo.length > 0 && (
                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
                  {debajo.map((hueco, k) => campo(hueco, inicio + enLinea + k, false))}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    )
  }

  // 3. Huecos sueltos
  return (
    <div className="flex flex-col gap-4">
      {(pregunta.huecos ?? []).map((hueco, i) => campo(hueco, i, false))}
    </div>
  )
}
