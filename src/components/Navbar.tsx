import { useState } from 'react'
import { Link, NavLink } from 'react-router'

/*
 * Enlaces del menú. Para añadir, quitar o renombrar una sección,
 * basta con editar este array. `to` es la ruta definida en App.tsx.
 */
const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'PEC1', to: '/pec/1' },
  { label: 'PEC2', to: '/pec/2' },
  { label: 'PEC3', to: '/pec/3' },
  { label: 'Temas', to: '/temas' },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="UOC Study, inicio">
      <span className="text-2xl font-bold tracking-tight lg:text-[28px]">
        UOC Study
      </span>
    </Link>
  )
}

/* Botón hamburguesa: alterna entre las tres rayas y una X */
function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
      className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-btn border border-dark lg:hidden"
    >
      <span className={`h-0.5 w-5 bg-dark transition-transform duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
      <span className={`h-0.5 w-5 bg-dark transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
      <span className={`h-0.5 w-5 bg-dark transition-transform duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
    </button>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

 
  const close = () => setOpen(false)

  return (
    <header className=" top-0 z-50 bg-white">
      <nav className="page-container flex items-center justify-between py-5 lg:py-[40px]">
        <Logo />

        {/* Escritorio (≥ 1024px): enlaces en línea + botón */}
        <div className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                {/* NavLink sabe si su ruta es la actual: `isActive` → la pestaña queda subrayada.
                    `end` evita que "/" se marque activo en todas las páginas. */}
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    `text-lg underline-offset-4 decoration-primary decoration-4 transition hover:underline ${isActive ? 'underline' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          
        </div>

        {/* Móvil y tablet (< 1024px) */}
        <MenuButton open={open} onClick={() => setOpen(!open)} />
      </nav>

      {/* Panel desplegable del menú móvil */}
      <div
        id="mobile-menu"
        className={`border-b border-dark lg:hidden ${open ? 'block' : 'hidden'}`}
      >
        <ul className="page-container flex flex-col gap-1 pb-6">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end
                onClick={close}
                className={({ isActive }) =>
                  `block rounded-btn px-4 py-3 text-lg transition hover:bg-primary ${isActive ? 'bg-primary' : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}

        </ul>
      </div>
    </header>
  )
}
