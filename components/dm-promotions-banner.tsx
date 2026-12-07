import { ArrowUpRight } from 'lucide-react'

export function DmPromotionsBanner() {
  return (
    <aside className="care-ad dm-ad" aria-label="Advertisement for DM Promotions">
      <div className="care-ad-inner">
        <div className="care-ad-brand">
          <div className="care-ad-logo">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dm-logo-zTIqz4xfBeEDJa0NMAtZA6bV4DBJeO.png"
              alt="DM Promotions"
              width="840"
              height="295"
            />
          </div>
          <span className="care-ad-label">Advertisement</span>
        </div>
        <div className="care-ad-copy">
          <p className="care-ad-title">DM Promotions</p>
          <p className="care-ad-description">Where Luxury Meets Influence</p>
        </div>
        <a className="care-ad-link" href="https://www.dmpromotions.eu">
          Visit Website <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}
