import {
  ArrowRight,
  Building2,
  Briefcase,
  ChevronDown,
  Headphones,
  Lock,
  MapPin,
  MessageSquare,
  QrCode,
  Quote,
  ReceiptText,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Zap,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Reveal, SectionHeader, SpotCard } from '@/components/ui';
import { APP_CONFIG, ROUTES, SITE_COPY, SPOT_TYPE_FILTERS, VEHICLE_SIZE_FILTERS } from '@/constants';
import { usePublicFaqs, usePublicSpots } from '@/hooks';
import { formatINR, humanizeEnum } from '@/utils';

const FEATURE_ICONS = {
  escrow: ShieldCheck,
  pass: QrCode,
  chat: MessageSquare,
  ev: Zap,
  invoice: ReceiptText,
  disputes: ShieldAlert,
} as const;

const SAFETY_ICONS = {
  kyc: UserCheck,
  gated: ShieldCheck,
  payments: Lock,
  support: Headphones,
} as const;

export function HomePage() {
  const navigate = useNavigate();
  const [flowMode, setFlowMode] = useState<'SEEKER' | 'HOST'>('SEEKER');
  const [previewCity, setPreviewCity] = useState<(typeof APP_CONFIG.DEFAULT_CITY_PRESETS)[number]>(
    APP_CONFIG.DEFAULT_CITY_PRESETS[1]
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Interactive Hero Search state
  const [heroQuery, setHeroQuery] = useState('');
  const [heroSpotType, setHeroSpotType] = useState('ALL');
  const [heroVehicleSize, setHeroVehicleSize] = useState('ALL');

  // Monthly Pass Savings Calculator state
  const [workDays, setWorkDays] = useState(22);
  const [dailyCommercialRate, setDailyCommercialRate] = useState(220);
  const [parkshareMonthlyRate, setParkshareMonthlyRate] = useState(2800);

  const commercialMonthly = workDays * dailyCommercialRate;
  const monthlySavings = Math.max(0, commercialMonthly - parkshareMonthlyRate);
  const savingsPercent =
    commercialMonthly > 0 ? Math.round((monthlySavings / commercialMonthly) * 100) : 0;
  const annualSavings = monthlySavings * 12;

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroQuery.trim()) params.set('q', heroQuery.trim());
    if (heroSpotType !== 'ALL') params.set('type', heroSpotType);
    if (heroVehicleSize !== 'ALL') params.set('vehicleSize', heroVehicleSize);
    const qs = params.toString();
    navigate(qs ? `${ROUTES.EXPLORE}?${qs}` : ROUTES.EXPLORE);
  };

  const spotsQuery = usePublicSpots({
    lat: previewCity.lat,
    lng: previewCity.lng,
    radius: 25,
    q: previewCity.q || undefined,
    limit: 3,
  });

  const faqsQuery = usePublicFaqs();
  const previewSpots = spotsQuery.data?.data ?? [];
  const faqs = (faqsQuery.data?.data ?? []).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="section">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{SITE_COPY.HERO.EYEBROW}</span>
            <h1 className="hero-title">{SITE_COPY.HERO.TITLE}</h1>
            <p className="hero-sub">{SITE_COPY.HERO.SUBTITLE}</p>

            {/* Interactive 1-Click Hero Search Bar */}
            <form onSubmit={handleHeroSearch} className="hero-search-card">
              <div className="hero-search-input-wrap">
                <Search size={16} color="var(--ps-ink-muted)" className="hero-search-icon" />
                <input
                  className="hero-search-input"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search city, society, office, or landmark..."
                  aria-label="Search parking location"
                />
              </div>

              <div className="hero-search-row">
                <select
                  className="select hero-search-select"
                  value={heroVehicleSize}
                  onChange={(e) => setHeroVehicleSize(e.target.value)}
                  aria-label="Vehicle type">
                  {VEHICLE_SIZE_FILTERS.map((v) => (
                    <option key={v} value={v}>
                      {v === 'ALL' ? 'Any Vehicle' : humanizeEnum(v)}
                    </option>
                  ))}
                </select>

                <select
                  className="select hero-search-select"
                  value={heroSpotType}
                  onChange={(e) => setHeroSpotType(e.target.value)}
                  aria-label="Parking type">
                  {SPOT_TYPE_FILTERS.map((t) => (
                    <option key={t} value={t}>
                      {t === 'ALL' ? 'Any Spot Type' : humanizeEnum(t)}
                    </option>
                  ))}
                </select>

                <button type="submit" className="btn btn-primary hero-search-btn">
                  Find Parking <ArrowRight size={15} />
                </button>
              </div>
            </form>

            {/* Quick City Shortcuts */}
            <div className="hero-quick-chips">
              <span className="hero-quick-label">Popular:</span>
              {APP_CONFIG.DEFAULT_CITY_PRESETS.slice(1).map((city) => (
                <Link
                  key={city.key}
                  to={`${ROUTES.EXPLORE}?city=${city.key}`}
                  className="hero-quick-chip">
                  <MapPin size={11} /> {city.label}
                </Link>
              ))}
              <Link to={ROUTES.HOSTS} className="hero-host-link">
                {SITE_COPY.HERO.SECONDARY_CTA} →
              </Link>
            </div>
          </div>

          {/* Hero Visual + Live Preview */}
          <div className="hero-visual">
            <div className="hero-photo-frame">
              <img src={SITE_COPY.HERO.IMAGE_URL} alt={SITE_COPY.HERO.IMAGE_ALT} />
              <div className="hero-photo-overlay">
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>Covered &amp; Gated Bays</div>
                  <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.82)' }}>
                    Verified societies • Easy check-in pass
                  </div>
                </div>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(20, 83, 45, 0.9)',
                    color: '#fff',
                    borderColor: 'rgba(74, 222, 128, 0.45)',
                  }}>
                  <ShieldCheck size={12} /> Verified
                </span>
              </div>
            </div>

            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700 }}>Available Nearby</span>
              <span className="badge badge-success">Verified Bays</span>
            </div>

            <div className="tabs" style={{ alignSelf: 'flex-start', flexWrap: 'wrap' }}>
              {APP_CONFIG.DEFAULT_CITY_PRESETS.slice(1).map((city) => (
                <button
                  key={city.key}
                  type="button"
                  className={`tab-btn${previewCity.key === city.key ? ' active' : ''}`}
                  onClick={() => setPreviewCity(city)}>
                  {city.label}
                </button>
              ))}
            </div>

            {spotsQuery.isLoading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--ps-border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div className="skeleton" style={{ height: 15, width: '62%' }} />
                      <div className="skeleton" style={{ height: 12, width: '44%' }} />
                    </div>
                    <div className="skeleton" style={{ height: 28, width: 64 }} />
                  </div>
                ))}
              </div>
            ) : previewSpots.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {previewSpots.map((spot) => (
                  <Link
                    key={spot.id}
                    to={`${ROUTES.EXPLORE}?city=${previewCity.key}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--ps-border)',
                      background: 'var(--ps-surface-subtle)',
                    }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>{spot.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--ps-ink-muted)', marginTop: 2 }}>
                        {spot.societyName ? `${spot.societyName} • ` : ''}
                        {spot.city}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div className="mono" style={{ fontWeight: 700, color: 'var(--ps-success)' }}>
                        {formatINR(spot.pricing?.hourly ?? 0)}/hr
                      </div>
                      <div style={{ fontSize: 10.5, color: 'var(--ps-ink-muted)' }}>
                        {spot.instantBook ? 'Instant' : 'Approval'}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div
                style={{
                  padding: 18,
                  borderRadius: 10,
                  border: '1px dashed var(--ps-border-strong)',
                  fontSize: 13,
                  color: 'var(--ps-ink-muted)',
                }}>
                No open spots in {previewCity.label} right now — check <strong>Mohali</strong> or{' '}
                <strong>Bhusawal</strong> to browse available bays.
              </div>
            )}

            <Link
              to={`${ROUTES.EXPLORE}?city=${previewCity.key}`}
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}>
              Open full explorer <ArrowRight size={14} />
            </Link>
          </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="stats-strip">
              {SITE_COPY.STATS.map((stat) => (
                <div key={stat.label} className="stat-cell">
                  <div className="stat-val">{stat.value}</div>
                  <div className="stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Workflow"
            title="Built cleanly for both sides of the gate"
            description="Switch between Driver and Host flows to see how bookings, verification, and escrow payouts stay predictable."
            actions={
              <div className="tabs">
                <button
                  type="button"
                  className={`tab-btn${flowMode === 'SEEKER' ? ' active' : ''}`}
                  onClick={() => setFlowMode('SEEKER')}>
                  For Drivers
                </button>
                <button
                  type="button"
                  className={`tab-btn${flowMode === 'HOST' ? ' active' : ''}`}
                  onClick={() => setFlowMode('HOST')}>
                  For Hosts
                </button>
              </div>
            }
          />

          <div className="grid-4">
            {SITE_COPY.HOW_IT_WORKS[flowMode].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 65}>
                <div className="card card-pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--ps-success)' }}>
                    STEP {item.step}
                  </span>
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ps-ink-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Live Featured Spots */}
      {previewSpots.length > 0 ? (
        <section className="section-tight" style={{ paddingTop: 0 }}>
          <div className="container">
            <SectionHeader
              eyebrow="Live Listings"
              title="Verified bays currently active"
              actions={
                <Link to={ROUTES.EXPLORE} className="btn btn-secondary btn-sm">
                  View all spots <ArrowRight size={14} />
                </Link>
              }
            />
            <div className="grid-3">
              {previewSpots.map((spot) => (
                <Link key={spot.id} to={`${ROUTES.EXPLORE}?city=${previewCity.key}`}>
                  <SpotCard spot={spot} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Bento Feature Showcase */}
      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            eyebrow="Platform Capabilities"
            title="Everything you need for stress-free parking"
            description="Designed from the ground up for safety, convenience, and fair pricing — for both drivers and homeowners."
          />

          <div className="grid-3">
            {SITE_COPY.FEATURE_BENTO.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.id as keyof typeof FEATURE_ICONS];
              return (
                <Reveal key={feat.id} delay={(idx % 3) * 70}>
                  <div
                    style={{
                      height: '100%',
                      background: 'var(--ps-rail-surface)',
                      border: '1px solid var(--ps-rail-border)',
                      borderRadius: 12,
                      padding: 22,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="mono" style={{ fontSize: 10.5, color: '#4ade80', letterSpacing: '0.07em' }}>
                        {feat.tag}
                      </span>
                      <Icon size={18} color="#9aa5a0" />
                    </div>
                    <h3 style={{ margin: 0, fontSize: 16.5, fontWeight: 700, color: '#fff' }}>{feat.title}</h3>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ps-rail-muted)' }}>
                      {feat.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verified Safety & Trust Strip */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="trust-strip">
              {SITE_COPY.SAFETY_PILLARS.map((pillar) => {
                const Icon = SAFETY_ICONS[pillar.id as keyof typeof SAFETY_ICONS];
                return (
                  <div key={pillar.id} className="trust-pillar">
                    <div className="trust-pillar-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="trust-pillar-title">{pillar.title}</h3>
                      <p className="trust-pillar-desc">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enterprise / RWA & B2B */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Building2 size={22} color="var(--ps-success)" />
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{SITE_COPY.ENTERPRISE.RWA_TITLE}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--ps-ink-secondary)' }}>
                {SITE_COPY.ENTERPRISE.RWA_DESC}
              </p>
              <Link to={ROUTES.HOSTS} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
                View partner societies
              </Link>
            </div>

            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Briefcase size={22} color="var(--ps-success)" />
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{SITE_COPY.ENTERPRISE.B2B_TITLE}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--ps-ink-secondary)' }}>
                {SITE_COPY.ENTERPRISE.B2B_DESC}
              </p>
              <Link to={ROUTES.CONTACT} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhood Coverage */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeader
            eyebrow="Neighborhood Coverage"
            title="Live hubs & expanding cities"
            description="Jump straight into verified spots near active hubs, or register early for upcoming neighborhoods."
            actions={
              <Link to={`${ROUTES.EXPLORE}?view=map`} className="btn btn-secondary btn-sm">
                Open Live Map <ArrowRight size={14} />
              </Link>
            }
          />
          <div className="neighborhood-grid">
            {SITE_COPY.NEIGHBORHOODS.map((hub, idx) => (
              <Reveal key={hub.name} delay={idx * 60}>
                <Link
                  to={
                    hub.status === 'LIVE'
                      ? `${ROUTES.EXPLORE}?q=${encodeURIComponent(hub.query)}&view=map`
                      : ROUTES.CONTACT
                  }
                  className="card neighborhood-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 15 }}>
                      <MapPin size={15} color="var(--ps-success)" /> {hub.name}
                    </span>
                    <span className={`badge ${hub.status === 'LIVE' ? 'badge-success' : 'badge-neutral'}`}>
                      {hub.status === 'LIVE' ? 'Live Now' : 'Coming Soon'}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ps-ink-secondary)', marginTop: 4 }}>
                    {hub.area}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: 12,
                      paddingTop: 10,
                      borderTop: '1px solid var(--ps-border)',
                      fontSize: 12,
                      color: 'var(--ps-ink-muted)',
                    }}>
                    <span>{hub.tag}</span>
                    <ArrowRight size={14} color="var(--ps-success)" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Pass Savings Calculator */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="card savings-calc-card">
              <div className="savings-calc-left">
                <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>
                  Monthly Pass Savings
                </span>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 'clamp(22px, 2.6vw, 28px)',
                    fontWeight: 800,
                    letterSpacing: '-0.025em',
                  }}>
                  Compare daily office parking vs ParkShare
                </h2>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ps-ink-secondary)', lineHeight: 1.6 }}>
                  Slide to match your commute and see how much you can save every month with a reserved
                  residential bay.
                </p>

                <div className="savings-slider-group">
                  <div className="savings-slider-head">
                    <span>Commute days / month</span>
                    <strong className="mono">{workDays} days</strong>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={30}
                    value={workDays}
                    onChange={(e) => setWorkDays(Number(e.target.value))}
                    className="savings-range"
                  />
                </div>

                <div className="savings-slider-group">
                  <div className="savings-slider-head">
                    <span>Current daily commercial rate</span>
                    <strong className="mono">{formatINR(dailyCommercialRate)}/day</strong>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={450}
                    step={10}
                    value={dailyCommercialRate}
                    onChange={(e) => setDailyCommercialRate(Number(e.target.value))}
                    className="savings-range"
                  />
                </div>

                <div className="savings-slider-group">
                  <div className="savings-slider-head">
                    <span>ParkShare monthly pass</span>
                    <strong className="mono">{formatINR(parkshareMonthlyRate)}/mo</strong>
                  </div>
                  <input
                    type="range"
                    min={1500}
                    max={6000}
                    step={100}
                    value={parkshareMonthlyRate}
                    onChange={(e) => setParkshareMonthlyRate(Number(e.target.value))}
                    className="savings-range"
                  />
                </div>
              </div>

              <div className="savings-calc-right">
                <div className="savings-compare-grid">
                  <div className="savings-compare-box">
                    <span className="savings-compare-label">Commercial Lot</span>
                    <div className="mono savings-compare-val">{formatINR(commercialMonthly)}</div>
                    <span className="savings-compare-sub">per month (open &amp; unreserved)</span>
                  </div>
                  <div className="savings-compare-box highlight">
                    <span className="savings-compare-label" style={{ color: '#4ade80' }}>
                      ParkShare Pass
                    </span>
                    <div className="mono savings-compare-val" style={{ color: '#fff' }}>
                      {formatINR(parkshareMonthlyRate)}
                    </div>
                    <span className="savings-compare-sub" style={{ color: 'var(--ps-rail-muted)' }}>
                      per month (dedicated bay)
                    </span>
                  </div>
                </div>

                <div className="savings-summary-box">
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ps-success)' }}>
                      ESTIMATED SAVINGS
                    </div>
                    <div className="mono" style={{ fontSize: 30, fontWeight: 800, color: 'var(--ps-ink)', marginTop: 2 }}>
                      {formatINR(monthlySavings)}
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ps-ink-muted)' }}>/mo</span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ps-ink-secondary)', marginTop: 2 }}>
                      That&apos;s <strong className="mono">{formatINR(annualSavings)}</strong> saved every year
                    </div>
                  </div>
                  {savingsPercent > 0 ? (
                    <span className="badge badge-success mono" style={{ fontSize: 13, padding: '6px 12px' }}>
                      Save {savingsPercent}%
                    </span>
                  ) : null}
                </div>

                <Link to={ROUTES.EXPLORE} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  Browse Monthly Spots <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mobile App Highlights */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className="card card-pad"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 28,
              alignItems: 'center',
              padding: 32,
            }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>
                <Smartphone size={12} /> Mobile App
              </span>
              <h2 style={{ margin: 0, fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 800, letterSpacing: '-0.025em' }}>
                Book, unlock &amp; earn right from your pocket
              </h2>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ps-ink-secondary)' }}>
                Manage upcoming stays, show your digital gate pass, chat with hosts, extend time on
                the go, and track monthly parking earnings in one simple app for Android &amp; iOS.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                <Link to={ROUTES.CONTACT} className="btn btn-primary btn-sm">
                  Get Early Access
                </Link>
                <Link to={ROUTES.FEATURES} className="btn btn-secondary btn-sm">
                  See all features
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div
                style={{
                  background: 'var(--ps-rail)',
                  color: '#fff',
                  borderRadius: 14,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}>
                <span style={{ fontSize: 10.5, color: '#4ade80', fontWeight: 700, textTransform: 'uppercase' }}>
                  Gate Pass
                </span>
                <div className="mono" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '0.16em' }}>
                  4829
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--ps-rail-muted)' }}>
                  Show PIN at main gate
                </span>
              </div>

              <div
                style={{
                  background: 'var(--ps-surface-subtle)',
                  border: '1px solid var(--ps-border)',
                  borderRadius: 14,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}>
                <span style={{ fontSize: 10.5, color: 'var(--ps-success)', fontWeight: 700, textTransform: 'uppercase' }}>
                  This Month
                </span>
                <div className="mono" style={{ fontSize: 24, fontWeight: 800 }}>
                  ₹5,280
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--ps-ink-muted)' }}>
                  Avg host take-home
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div
              className="card card-pad"
              style={{
                marginBottom: 40,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 18,
              }}>
              <div>
                <span className="badge badge-success">Promo Coupons</span>
                <h3 style={{ margin: '10px 0 4px', fontSize: 16, fontWeight: 700 }}>Save on every stay</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--ps-ink-secondary)', lineHeight: 1.55 }}>
                  Apply welcome or seasonal promo codes right before booking — with instant savings shown upfront.
                </p>
              </div>
              <div>
                <span className="badge badge-warning">ParkCoins</span>
                <h3 style={{ margin: '10px 0 4px', fontSize: 16, fontWeight: 700 }}>Earn points every time</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--ps-ink-secondary)', lineHeight: 1.55 }}>
                  Collect ParkCoins on completed bookings and reviews, then redeem them toward future stays.
                </p>
              </div>
              <div>
                <span className="badge badge-info">Refer &amp; Earn</span>
                <h3 style={{ margin: '10px 0 4px', fontSize: 16, fontWeight: 700 }}>Invite friends &amp; hosts</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--ps-ink-secondary)', lineHeight: 1.55 }}>
                  Share your referral code from the app and earn wallet rewards when friends park or host.
                </p>
              </div>
            </div>
          </Reveal>

          <SectionHeader
            eyebrow="Community Voices"
            title="Built for everyday commuters & homeowners"
          />
          <div className="grid-3">
            {SITE_COPY.TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 70}>
                <div className="card card-pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <Quote size={20} color="var(--ps-success)" />
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--ps-ink-secondary)', flex: 1 }}>
                    “{item.quote}”
                  </p>
                  <div style={{ borderTop: '1px solid var(--ps-border)', paddingTop: 10 }}>
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--ps-ink-muted)' }}>{item.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Live DB FAQs */}
      {faqs.length > 0 ? (
        <section className="section-tight" style={{ paddingTop: 0 }}>
          <div className="container" style={{ maxWidth: 820 }}>
            <SectionHeader
              eyebrow="FAQs"
              title="Common questions"
              actions={
                <Link to={ROUTES.FAQ} className="btn btn-secondary btn-sm">
                  All FAQs &amp; policies
                </Link>
              }
            />
            <div className="card card-pad" style={{ padding: '6px 24px' }}>
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="faq-item">
                    <button
                      type="button"
                      className="faq-btn"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}>
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={17}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.16s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen ? (
                      <p style={{ margin: '0 0 18px', fontSize: 14, lineHeight: 1.65, color: 'var(--ps-ink-secondary)' }}>
                        {faq.answer}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Final CTA */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <Reveal>
            <div
              className="card card-pad"
              style={{
                background: 'var(--ps-rail)',
                color: '#fff',
                borderColor: 'var(--ps-rail-border)',
                padding: '38px 36px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>
                  Ready to park smarter?
                </h2>
                <p style={{ margin: '8px 0 0', color: 'var(--ps-rail-muted)', fontSize: 14.5 }}>
                  Explore verified residential spots near you or estimate how much your empty parking bay can earn.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to={ROUTES.EXPLORE} className="btn btn-primary">
                  Find Parking
                </Link>
                <Link to={ROUTES.HOSTS} className="btn btn-dark">
                  List Your Spot
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
