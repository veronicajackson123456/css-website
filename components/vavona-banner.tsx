import { ArrowUpRight } from 'lucide-react'

export function VavonaBanner() {
  return (
    <aside className="care-ad vavona-ad" aria-label="Advertisement for Vavona">
      <div className="care-ad-inner">
        <div className="care-ad-brand">
          <div className="care-ad-logo">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Vavona-logo-500px-zatAC2tcYvLgD0y71q0RzdrINFk42a.png"
              alt="Vavona"
              width="500"
              height="100"
            />
          </div>
          <span className="care-ad-label">Advertisement</span>
        </div>
        <div className="care-ad-copy">
          <p className="care-ad-title">Vavona</p>
          <p className="care-ad-description">Bespoke Joinery &amp; Interiors</p>
        </div>
        <a className="care-ad-link" href="https://www.vavonajoinery.com/">
          Visit Website <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}
