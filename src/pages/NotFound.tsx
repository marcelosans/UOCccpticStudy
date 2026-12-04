import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="page-container pt-6">
      <h1 className="w-fit rounded-[7px] bg-primary px-2 text-4xl font-medium lg:text-6xl">404</h1>
      <p className="mt-6 text-lg">Esta página no existe.</p>
      <Link to="/" className="mt-4 inline-block text-lg underline decoration-primary decoration-4 underline-offset-4">
        Volver al inicio
      </Link>
    </section>
  )
}
