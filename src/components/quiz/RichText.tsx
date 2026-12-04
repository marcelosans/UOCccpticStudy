/*
 * Pinta los textos de las preguntas:
 *  - **palabra** → <strong> resaltado (como la negrita del enunciado original)
 *  - respeta saltos de línea y sangrías (whitespace-pre-wrap); en las preguntas
 *    de distribución en párrafos la separación visual ES parte de la pregunta.
 */
export default function RichText({ text, className = '' }: { text: string; className?: string }) {
  // split con grupo de captura: las posiciones impares son lo que iba entre **
  const partes = text.split(/\*\*(.+?)\*\*/s)

  return (
    <span className={`whitespace-pre-wrap ${className}`}>
      {partes.map((parte, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="rounded-sm bg-primary/40 px-0.5 font-semibold">
            {parte}
          </strong>
        ) : (
          parte
        ),
      )}
    </span>
  )
}
