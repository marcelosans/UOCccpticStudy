import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar.tsx'

/*
 * Estructura común a todas las páginas.
 * <Outlet /> es el hueco donde React Router coloca la página de la ruta actual.
 */
export default function Layout() {
  const { pathname } = useLocation()

  // Al cambiar de página, volver arriba (si no, se conserva el scroll anterior)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar />
      <main className="pb-20">
        <Outlet />
      </main>
    </>
  )
}
