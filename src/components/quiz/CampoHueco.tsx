import type { Hueco } from '../../types/pregunta.ts'
import { huecoCorrecto } from '../../lib/correccion.ts'

interface Props {
  hueco: Hueco
  valor: string
  onChange: (valor: string) => void
  corregida: boolean
  distingueMayusculas?: boolean
  /* inline = dentro de una frase; si no, ocupa su propia línea */
  inline?: boolean
}

/*
 * Un hueco = un desplegable con sus `opciones`.
 * Tras corregir se pinta en verde/rojo y, si está mal, muestra la opción buena.
 */
export default function CampoHueco({ hueco, valor, onChange, corregida, distingueMayusculas, inline }: Props) {
  const bien = corregida && huecoCorrecto(hueco, valor, distingueMayusculas)
  const mal = corregida && !bien

  const estado = bien
    ? 'border-emerald-600 bg-emerald-50'
    : mal
      ? 'border-rose-600 bg-rose-50'
      : 'border-dark bg-white focus:bg-light'

  // Opciones del desplegable que son correctas (puede haber varias, p. ej. verbos sinónimos)
  const buenas = hueco.opciones.filter((opcion) => huecoCorrecto(hueco, opcion, distingueMayusculas))

  const campo = (
    <select
      value={valor}
      onChange={(e) => onChange(e.target.value)}
      disabled={corregida}
      aria-label={hueco.etiqueta ?? 'Hueco'}
      className={`max-w-full rounded-btn border-2 px-3 py-1.5 text-base outline-none transition disabled:cursor-default ${estado} ${inline ? '' : 'w-full sm:w-auto'}`}
    >
      <option value="">— Elige —</option>
      {hueco.opciones.map((opcion) => (
        <option key={opcion} value={opcion}>
          {opcion}
        </option>
      ))}
    </select>
  )

  // Opción correcta (y otras que también valían) cuando se ha fallado
  const solucion = mal && (
    <span className="text-sm font-medium text-emerald-700">
      {inline ? '→ ' : 'Correcta: '}
      {buenas[0]}
      {!inline && buenas.length > 1 && (
        <span className="font-normal text-dark/70"> (también vale: {buenas.slice(1).join(', ')})</span>
      )}
    </span>
  )

  if (inline) {
    return (
      <span className="mx-1 inline-flex flex-wrap items-center gap-1 align-middle">
        {campo}
        {solucion}
      </span>
    )
  }

  return (
    <div className="flex flex-col gap-1.5">
      {hueco.etiqueta && <span className="text-base font-medium">{hueco.etiqueta}</span>}
      {campo}
      {solucion}
    </div>
  )
}
