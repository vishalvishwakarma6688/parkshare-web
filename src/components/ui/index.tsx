import { Car, MapPin, ShieldCheck, Star, Zap } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { PublicSpot } from '@/types';
import { formatDistance, formatINR, humanizeEnum } from '@/utils';

export function Reveal({
  children,
  delay = 0,
  className = '',
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal${visible ? ' visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}>
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 28,
      }}>
      <div style={{ maxWidth: 640 }}>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2
          style={{
            margin: eyebrow ? '12px 0 0' : 0,
            fontSize: 'clamp(24px, 3vw, 34px)',
            fontWeight: 800,
            letterSpacing: '-0.028em',
            lineHeight: 1.16,
          }}>
          {title}
        </h2>
        {description ? (
          <p
            style={{
              margin: '10px 0 0',
              fontSize: 15,
              lineHeight: 1.6,
              color: 'var(--ps-ink-secondary)',
            }}>
            {description}
          </p>
        ) : null}
      </div>
      {actions}
    </div>
  );
}

export function SpotCard({ spot, onClick }: { spot: PublicSpot; onClick?: () => void }) {
  const cover = spot.photos?.[0];
  return (
    <article className="card spot-card" onClick={onClick}>
      <div className="spot-cover">
        {cover ? (
          <img src={cover} alt={spot.title} loading="lazy" />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'grid',
              placeItems: 'center',
              color: '#9aa5a0',
            }}>
            <Car size={34} />
          </div>
        )}
        <div className="spot-cover-badge" style={{ display: 'flex', gap: 6 }}>
          <span className={`badge ${spot.instantBook ? 'badge-success' : 'badge-warning'}`}>
            {spot.instantBook ? 'Instant Book' : 'Host Approval'}
          </span>
          {spot.hasEv ? (
            <span className="badge badge-info">
              <Zap size={11} /> EV
            </span>
          ) : null}
        </div>
      </div>

      <div className="spot-body">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{spot.title}</h3>
          <span
            className="mono"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12, color: 'var(--ps-warning)', fontWeight: 600 }}>
            <Star size={12} fill="currentColor" />
            {spot.ratingCount > 0 ? spot.ratingAvg.toFixed(1) : 'New'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 12.5,
            color: 'var(--ps-ink-muted)',
          }}>
          <MapPin size={13} />
          <span>
            {spot.societyName ? `${spot.societyName}, ` : ''}
            {spot.city}
            {spot.distanceKm !== undefined ? ` • ${formatDistance(spot.distanceKm)}` : ''}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 2 }}>
          <span className="badge badge-neutral">{humanizeEnum(spot.type)}</span>
          <span className="badge badge-neutral">{humanizeEnum(spot.vehicleSize)}</span>
          {spot.host?.trustLevel ? (
            <span className="badge badge-success">
              <ShieldCheck size={11} /> {humanizeEnum(spot.host.trustLevel)}
            </span>
          ) : null}
        </div>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 10,
            borderTop: '1px solid var(--ps-border)',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
          }}>
          <div>
            <span className="mono" style={{ fontSize: 18, fontWeight: 700, color: 'var(--ps-success)' }}>
              {formatINR(spot.pricing?.hourly ?? spot.pricing?.daily ?? 0)}
            </span>
            <span style={{ fontSize: 12, color: 'var(--ps-ink-muted)' }}>
              {spot.pricing?.hourly ? '/hr' : '/day'}
            </span>
          </div>
          {spot.pricing?.monthly ? (
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--ps-ink-muted)' }}>
              {formatINR(spot.pricing.monthly)}/mo
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
