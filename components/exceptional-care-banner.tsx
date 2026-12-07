import { ArrowUpRight } from 'lucide-react'

export function ExceptionalCareBanner() {
  return (
    <aside className="care-ad" aria-label="Advertisement for Exceptional Care">
      <div className="care-ad-inner">
        <div className="care-ad-brand">
          <div className="care-ad-logo">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo-1-1024x233-z70ZhUPUZaPJfSH4tevUxykzSEScm7.png"
              alt="Exceptional Care Limited"
              width="1024"
              height="233"
            />
          </div>
          <span className="care-ad-label">Advertisement</span>
        </div>
        <div className="care-ad-copy">
          <p className="care-ad-title">Exceptional Care</p>
          <p className="care-ad-description">Supporting young people with complex needs in the North West</p>
        </div>
        <a className="care-ad-link" href="https://www.exceptional-care.co.uk/">
          Learn More <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}
