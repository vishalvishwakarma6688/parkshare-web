import { MapPinOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants';

export function NotFoundPage() {
  return (
    <section className="section">
      <div
        className="container"
        style={{
          maxWidth: 520,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: 'var(--ps-surface-muted)',
            border: '1px solid var(--ps-border)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--ps-ink-muted)',
          }}>
          <MapPinOff size={26} />
        </div>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em' }}>
          Page not found
        </h1>
        <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ps-ink-secondary)', lineHeight: 1.6 }}>
          Looks like this parking spot doesn’t exist. Head back home or explore verified bays near you.
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
          <Link to={ROUTES.HOME} className="btn btn-primary btn-sm">
            Back to Home
          </Link>
          <Link to={ROUTES.EXPLORE} className="btn btn-secondary btn-sm">
            Find Parking
          </Link>
        </div>
      </div>
    </section>
  );
}
