import RichText from './RichText.tsx'

interface Props {
  opciones: string[]
  /* índices marcados */
  marcadas: number[]
  /* índices correctos (solo se usan al corregir) */
  correctas: number[]
  multiple: boolean
  corregida: boolean
  onToggle: (indice: number) => void
}

const LETRAS = 'abcdefghijklmnopqrstuvwxyz'

/*
 * Lista de opciones para preguntas tipo test.
 *  - única    → se comporta como radio (marcar una desmarca la anterior)
 *  - múltiple → se comporta como checkbox
 * Al corregir: verde = correcta, rojo = marcada pero incorrecta.
 */
export default function Opciones({ opciones, marcadas, correctas, multiple, corregida, onToggle }: Props) {
  return (
    <ul className="flex flex-col gap-3" role={multiple ? 'group' : 'radiogroup'}>
      {opciones.map((opcion, i) => {
        const marcada = marcadas.includes(i)
        const esCorrecta = correctas.includes(i)

        let estilo = marcada ? 'border-dark bg-primary' : 'border-dark/30 bg-white hover:border-dark'
        if (corregida) {
          if (esCorrecta) estilo = 'border-emerald-600 bg-emerald-50'
          else if (marcada) estilo = 'border-rose-600 bg-rose-50'
          else estilo = 'border-dark/20 bg-white opacity-60'
        }

        return (
          <li key={i}>
            <button
              type="button"
              role={multiple ? 'checkbox' : 'radio'}
              aria-checked={marcada}
              disabled={corregida}
              onClick={() => onToggle(i)}
              className={`flex w-full items-start gap-4 rounded-btn border-2 p-4 text-left text-lg transition disabled:cursor-default ${estilo}`}
            >
              <span
                className={`mt-0.5 flex size-8 shrink-0 items-center justify-center border-2 border-dark font-semibold ${multiple ? 'rounded-md' : 'rounded-full'} ${marcada ? 'bg-dark text-white' : 'bg-white'}`}
              >
                {LETRAS[i]}
              </span>
              <RichText text={opcion} className="flex-1" />
              {corregida && esCorrecta && <span className="shrink-0 text-emerald-700" aria-label="Correcta">✓</span>}
              {corregida && marcada && !esCorrecta && <span className="shrink-0 text-rose-700" aria-label="Incorrecta">✗</span>}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
