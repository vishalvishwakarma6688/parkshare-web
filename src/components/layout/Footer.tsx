import { Link } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/constants';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to={ROUTES.HOME} className="brand-link">
              <div className="brand-mark">P</div>
              <span>{APP_CONFIG.NAME}</span>
            </Link>
            <p
              style={{
                fontSize: 13.5,
                color: 'var(--ps-ink-secondary)',
                lineHeight: 1.6,
                marginTop: 12,
                maxWidth: 300,
              }}>
              Safe, verified residential parking by the hour, day, or month. Built for commuters,
              homeowners, and housing societies across India.
            </p>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 12, color: 'var(--ps-ink-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Explore
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5, color: 'var(--ps-ink-secondary)' }}>
              <Link to={ROUTES.EXPLORE}>Find Parking</Link>
              <Link to={ROUTES.FEATURES}>Features</Link>
              <Link to={ROUTES.HOSTS}>List Your Spot</Link>
              <Link to={ROUTES.FAQ}>FAQs &amp; Guidelines</Link>
              <Link to={ROUTES.CONTACT}>Contact &amp; Partnerships</Link>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 12, color: 'var(--ps-ink-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Solutions
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5, color: 'var(--ps-ink-secondary)' }}>
              <Link to={ROUTES.EXPLORE}>Hourly &amp; Daily Parking</Link>
              <Link to={ROUTES.EXPLORE}>Monthly Passes</Link>
              <Link to={ROUTES.HOSTS}>Earnings Calculator</Link>
              <Link to={ROUTES.HOSTS}>For Housing Societies</Link>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 12, color: 'var(--ps-ink-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Cities
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5, color: 'var(--ps-ink-secondary)' }}>
              <Link to={`${ROUTES.EXPLORE}?city=MOHALI`}>Mohali (SAS Nagar)</Link>
              <Link to={`${ROUTES.EXPLORE}?city=BHUSAWAL`}>Bhusawal</Link>
              <Link to={`${ROUTES.EXPLORE}?city=NOIDA`}>Noida Sector 62</Link>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 10,
            paddingTop: 20,
            fontSize: 12.5,
            color: 'var(--ps-ink-muted)',
          }}>
          <span>© {new Date().getFullYear()} {APP_CONFIG.NAME}. All rights reserved.</span>
          <span>Safe parking • Verified hosts • Transparent pricing</span>
        </div>
      </div>
    </footer>
  );
}
