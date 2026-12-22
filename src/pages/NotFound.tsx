import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-32 pb-16 text-center">
      <span className="chip">404</span>
      <h1 className="display mt-5 text-[clamp(2.2rem,7vw,4rem)] text-white">Off the map</h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver">
        This page isn&apos;t part of CASH Clothing. Drop 01 is three camo tees — everything else is
        still in the studio.
      </p>
      <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
        <Link to="/shop" className="btn btn-light">
          Shop Drop 01
        </Link>
        <Link to="/" className="btn btn-outline">
          Back home
        </Link>
      </div>
    </div>
  )
}
