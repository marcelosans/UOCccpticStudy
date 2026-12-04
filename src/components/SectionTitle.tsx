import type { ReactNode } from 'react'

/*
 * Cabecera de sección al estilo Positivus:
 * título con fondo de color + texto descriptivo al lado (debajo en móvil).
 */
export default function SectionTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:mb-20 lg:flex-row lg:items-center lg:gap-10">
      <h2 className="w-fit shrink-0 rounded-[7px] bg-primary px-2 text-3xl font-medium lg:text-4xl">
        {title}
      </h2>
      {children && <p className="max-w-[580px] text-lg">{children}</p>}
    </div>
  )
}
