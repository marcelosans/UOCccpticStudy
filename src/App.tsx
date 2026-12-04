import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import Home from './pages/Home.tsx'
import PecPage from './pages/PecPage.tsx'
import NotFound from './pages/NotFound.tsx'

/*
 * Mapa de rutas de la web:
 *   /          → Inicio
 *   /pec/1     → PEC1 (igual para 2 y 3; el número llega como parámetro)
 *   cualquier otra → 404
 *
 * Todas cuelgan de <Layout>, que pinta el navbar y debajo la página activa.
 */
function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="pec/:numero" element={<PecPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
