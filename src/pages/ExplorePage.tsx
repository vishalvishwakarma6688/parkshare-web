import { LayoutGrid, Map as MapIcon, MapPin, Search, ShieldCheck, X, Zap } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionHeader, SpotCard } from '@/components/ui';
import { SpotMapView } from '@/components/ui/SpotMapView';
import { APP_CONFIG, SPOT_TYPE_FILTERS, VEHICLE_SIZE_FILTERS } from '@/constants';
import { usePublicConfig, usePublicSpots } from '@/hooks';
import type { PublicSpot, SpotType, VehicleSize } from '@/types';
import { formatINR, humanizeEnum } from '@/utils';

export function ExplorePage() {
  const [searchParams] = useSearchParams();
  const initialCityKey = (searchParams.get('city') || 'ALL').toUpperCase();
  const initialPreset =
    APP_CONFIG.DEFAULT_CITY_PRESETS.find((c) => c.key === initialCityKey) ??
    APP_CONFIG.DEFAULT_CITY_PRESETS[0];
  const initialQ = searchParams.get('q') ?? initialPreset.q;
  const rawType = (searchParams.get('type') || 'ALL').toUpperCase();
  const initialType = (SPOT_TYPE_FILTERS as readonly string[]).includes(rawType) ? rawType : 'ALL';
  const rawVehicle = (searchParams.get('vehicleSize') || 'ALL').toUpperCase();
  const initialVehicle = (VEHICLE_SIZE_FILTERS as readonly string[]).includes(rawVehicle)
    ? rawVehicle
    : 'ALL';
  const initialEv = searchParams.get('ev') === 'true';

  const [cityKey, setCityKey] = useState<string>(initialPreset.key);
  const [keyword, setKeyword] = useState<string>(initialQ);
  const [debouncedQ, setDebouncedQ] = useState<string>(initialQ);
  const [spotType, setSpotType] = useState<string>(initialType);
  const [vehicleSize, setVehicleSize] = useState<string>(initialVehicle);
  const [evOnly, setEvOnly] = useState(initialEv);
  const [viewMode, setViewMode] = useState<'LIST' | 'MAP'>(
    searchParams.get('view') === 'map' ? 'MAP' : 'LIST'
  );
  const [selectedSpot, setSelectedSpot] = useState<PublicSpot | null>(null);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [calcPlan, setCalcPlan] = useState<'HOURLY' | 'DAILY' | 'MONTHLY'>('HOURLY');
  const [calcUnits, setCalcUnits] = useState<number>(2);

  const configQuery = usePublicConfig();
  const serviceFee = Number(configQuery.data?.data?.seeker_service_fee_inr ?? 10);
  const gstPercent = Number(configQuery.data?.data?.gst_percent ?? 18);

  const estimate = useMemo(() => {
    if (!selectedSpot?.pricing) return null;
    const rate =
      calcPlan === 'HOURLY'
        ? selectedSpot.pricing.hourly
        : calcPlan === 'DAILY'
          ? selectedSpot.pricing.daily
          : selectedSpot.pricing.monthly;
    if (!rate || rate <= 0) return null;
    const base = rate * calcUnits;
    const fee = Number.isFinite(serviceFee) ? serviceFee : 10;
    const gst = Math.round(((base + fee) * (Number.isFinite(gstPercent) ? gstPercent : 18)) / 100);
    const deposit = calcPlan === 'MONTHLY' ? selectedSpot.pricing.deposit || 0 : 0;
    return { base, fee, gst, deposit, total: base + fee + gst + deposit };
  }, [selectedSpot, calcPlan, calcUnits, serviceFee, gstPercent]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(keyword.trim()), 280);
    return () => clearTimeout(t);
  }, [keyword]);

  useEffect(() => {
    if (!selectedSpot && !lightboxUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxUrl) setLightboxUrl(null);
        else setSelectedSpot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSpot, lightboxUrl]);

  const activeFilterCount =
    (spotType !== 'ALL' ? 1 : 0) +
    (vehicleSize !== 'ALL' ? 1 : 0) +
    (evOnly ? 1 : 0) +
    (cityKey !== 'ALL' ? 1 : 0);

  const handleClearFilters = () => {
    setCityKey('ALL');
    setKeyword('');
    setSpotType('ALL');
    setVehicleSize('ALL');
    setEvOnly(false);
  };

  const activePreset = useMemo(
    () =>
      APP_CONFIG.DEFAULT_CITY_PRESETS.find((c) => c.key === cityKey) ??
      APP_CONFIG.DEFAULT_CITY_PRESETS[0],
    [cityKey]
  );

  // When "All Cities" is selected with blank query, pass a broad keyword match OR keep Mohali/Bhusawal accessible via tabs
  const effectiveQ = debouncedQ || (cityKey === 'ALL' ? 'a' : activePreset.q || undefined);

  const query = usePublicSpots({
    lat: activePreset.lat,
    lng: activePreset.lng,
    radius: 50,
    q: effectiveQ,
    type: spotType === 'ALL' ? undefined : (spotType as SpotType),
    vehicleSize: vehicleSize === 'ALL' ? undefined : (vehicleSize as VehicleSize),
    hasEv: evOnly || undefined,
    limit: 30,
  });

  const spots = query.data?.data ?? [];

  const handleCitySelect = (key: string) => {
    const preset = APP_CONFIG.DEFAULT_CITY_PRESETS.find((c) => c.key === key);
    if (!preset) return;
    setCityKey(preset.key);
    setKeyword(preset.q);
  };

  return (
    <section className="section-tight">
      <div className="container">
        <SectionHeader
          eyebrow="Available Spots"
          title="Explore verified parking spots"
          description="Browse gated residential parking bays by city, landmark, parking type, car size, or EV charging availability."
        />

        {/* Filter Bar */}
        <div
          className="card card-pad"
          style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 260px' }}>
              <Search
                size={15}
                color="var(--ps-ink-muted)"
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                className="input"
                style={{ width: '100%', paddingLeft: 36 }}
                placeholder="Search title, society, city, address..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>

            <select className="select" value={spotType} onChange={(e) => setSpotType(e.target.value)}>
              {SPOT_TYPE_FILTERS.map((t) => (
                <option key={t} value={t}>
                  {t === 'ALL' ? 'All Spot Types' : humanizeEnum(t)}
                </option>
              ))}
            </select>

            <select
              className="select"
              value={vehicleSize}
              onChange={(e) => setVehicleSize(e.target.value)}>
              {VEHICLE_SIZE_FILTERS.map((v) => (
                <option key={v} value={v}>
                  {v === 'ALL' ? 'Any Vehicle Size' : humanizeEnum(v)}
                </option>
              ))}
            </select>

            <button
              type="button"
              className={`btn btn-sm ${evOnly ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setEvOnly((prev) => !prev)}>
              <Zap size={14} /> EV Only
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="tabs" style={{ flexWrap: 'wrap' }}>
              {APP_CONFIG.DEFAULT_CITY_PRESETS.map((city) => (
                <button
                  key={city.key}
                  type="button"
                  className={`tab-btn${cityKey === city.key ? ' active' : ''}`}
                  onClick={() => handleCitySelect(city.key)}>
                  {city.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {activeFilterCount > 0 ? (
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleClearFilters}>
                  Clear filters ({activeFilterCount})
                </button>
              ) : null}

              <div className="tabs" role="group" aria-label="View mode">
                <button
                  type="button"
                  className={`tab-btn${viewMode === 'LIST' ? ' active' : ''}`}
                  onClick={() => setViewMode('LIST')}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <LayoutGrid size={13} /> List
                </button>
                <button
                  type="button"
                  className={`tab-btn${viewMode === 'MAP' ? ' active' : ''}`}
                  onClick={() => setViewMode('MAP')}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <MapIcon size={13} /> Map
                </button>
              </div>

              <span className="mono" style={{ fontSize: 12, color: 'var(--ps-ink-muted)' }}>
                {spots.length} {spots.length === 1 ? 'spot' : 'spots'} found
              </span>
            </div>
          </div>
        </div>

        {/* Results */}
        {query.isLoading ? (
          <div className="grid-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="card" style={{ overflow: 'hidden' }}>
                <div className="skeleton" style={{ height: 170, borderRadius: 0 }} />
                <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="skeleton" style={{ height: 18, width: '70%' }} />
                  <div className="skeleton" style={{ height: 13, width: '52%' }} />
                  <div style={{ display: 'flex', gap: 6 }}>
                    <div className="skeleton" style={{ height: 22, width: 68, borderRadius: 999 }} />
                    <div className="skeleton" style={{ height: 22, width: 78, borderRadius: 999 }} />
                  </div>
                  <div className="skeleton" style={{ height: 22, width: '38%', marginTop: 6 }} />
                </div>
              </div>
            ))}
          </div>
        ) : query.isError ? (
          <div className="card card-pad" style={{ color: 'var(--ps-ink-secondary)', fontSize: 14 }}>
            Unable to load parking spots right now. Please try again in a moment.
          </div>
        ) : spots.length === 0 ? (
          <div className="card card-pad" style={{ textAlign: 'center', padding: 48 }}>
            <MapPin size={28} color="var(--ps-ink-muted)" />
            <h3 style={{ margin: '10px 0 4px' }}>No matching active spots</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ps-ink-muted)' }}>
              Try clearing filters or selecting All Cities / Mohali / Bhusawal.
            </p>
          </div>
        ) : viewMode === 'MAP' ? (
          <SpotMapView
            spots={spots}
            fallbackCenter={{ lat: activePreset.lat, lng: activePreset.lng }}
            onSelectSpot={(spot) => {
              setSelectedSpot(spot);
              setCalcPlan(spot.pricing?.hourly ? 'HOURLY' : spot.pricing?.daily ? 'DAILY' : 'MONTHLY');
              setCalcUnits(spot.pricing?.hourly ? 2 : 1);
            }}
          />
        ) : (
          <div className="grid-3">
            {spots.map((spot) => (
              <SpotCard
              key={spot.id}
              spot={spot}
              onClick={() => {
                setSelectedSpot(spot);
                setCalcPlan(spot.pricing?.hourly ? 'HOURLY' : spot.pricing?.daily ? 'DAILY' : 'MONTHLY');
                setCalcUnits(spot.pricing?.hourly ? 2 : 1);
              }}
            />
            ))}
          </div>
        )}
      </div>

      {/* Spot Detail Modal */}
      {selectedSpot ? (
        <div className="modal-backdrop" onClick={() => setSelectedSpot(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{selectedSpot.title}</h2>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ps-ink-muted)' }}>
                  {selectedSpot.address}
                </p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelectedSpot(null)}>
                <X size={16} />
              </button>
            </div>

            {selectedSpot.photos && selectedSpot.photos.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                {selectedSpot.photos.slice(0, 3).map((url, idx) => (
                  <img
                    key={`${url}-${idx}`}
                    src={url}
                    alt={`${selectedSpot.title} ${idx + 1}`}
                    onClick={() => setLightboxUrl(url)}
                    style={{
                      width: '100%',
                      height: 110,
                      objectFit: 'cover',
                      borderRadius: 8,
                      cursor: 'zoom-in',
                    }}
                  />
                ))}
              </div>
            ) : null}

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-neutral">{humanizeEnum(selectedSpot.type)}</span>
              <span className="badge badge-neutral">{humanizeEnum(selectedSpot.vehicleSize)}</span>
              <span className={`badge ${selectedSpot.instantBook ? 'badge-success' : 'badge-warning'}`}>
                {selectedSpot.instantBook ? 'Instant Book' : 'Manual Host Approval'}
              </span>
              {selectedSpot.hasEv ? (
                <span className="badge badge-info">
                  <Zap size={11} /> EV Ready
                </span>
              ) : null}
              {selectedSpot.host?.trustLevel ? (
                <span className="badge badge-success">
                  <ShieldCheck size={11} /> {humanizeEnum(selectedSpot.host.trustLevel)}
                </span>
              ) : null}
            </div>

            {selectedSpot.description ? (
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ps-ink-secondary)' }}>
                {selectedSpot.description}
              </p>
            ) : null}

            <div className="stats-strip modal-price-strip">
              <div className="stat-cell" style={{ padding: 12 }}>
                <div className="mono" style={{ fontWeight: 700, fontSize: 16 }}>
                  {formatINR(selectedSpot.pricing?.hourly)}
                </div>
                <div className="stat-lbl">Hourly</div>
              </div>
              <div className="stat-cell" style={{ padding: 12 }}>
                <div className="mono" style={{ fontWeight: 700, fontSize: 16 }}>
                  {formatINR(selectedSpot.pricing?.daily)}
                </div>
                <div className="stat-lbl">Daily</div>
              </div>
              <div className="stat-cell" style={{ padding: 12 }}>
                <div className="mono" style={{ fontWeight: 700, fontSize: 16 }}>
                  {formatINR(selectedSpot.pricing?.monthly)}
                </div>
                <div className="stat-lbl">Monthly</div>
              </div>
              <div className="stat-cell" style={{ padding: 12 }}>
                <div className="mono" style={{ fontWeight: 700, fontSize: 16 }}>
                  {formatINR(selectedSpot.pricing?.deposit)}
                </div>
                <div className="stat-lbl">Deposit</div>
              </div>
            </div>

            {/* Interactive Booking Cost Preview */}
            <div
              style={{
                borderRadius: 12,
                border: '1px solid var(--ps-border)',
                background: 'var(--ps-surface-subtle)',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>Estimate your stay</span>
                <div className="tabs">
                  {(['HOURLY', 'DAILY', 'MONTHLY'] as const).map((plan) => {
                    const available =
                      plan === 'HOURLY'
                        ? Boolean(selectedSpot.pricing?.hourly)
                        : plan === 'DAILY'
                          ? Boolean(selectedSpot.pricing?.daily)
                          : Boolean(selectedSpot.pricing?.monthly);
                    if (!available) return null;
                    return (
                      <button
                        key={plan}
                        type="button"
                        className={`tab-btn${calcPlan === plan ? ' active' : ''}`}
                        onClick={() => {
                          setCalcPlan(plan);
                          setCalcUnits(plan === 'HOURLY' ? 2 : 1);
                        }}>
                        {humanizeEnum(plan)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <span style={{ fontSize: 13, color: 'var(--ps-ink-secondary)' }}>
                  Duration ({calcPlan === 'HOURLY' ? 'hours' : calcPlan === 'DAILY' ? 'days' : 'months'})
                </span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: 32, padding: 0 }}
                    onClick={() => setCalcUnits((u) => Math.max(1, u - 1))}>
                    −
                  </button>
                  <span className="mono" style={{ minWidth: 26, textAlign: 'center', fontWeight: 700 }}>
                    {calcUnits}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: 32, padding: 0 }}
                    onClick={() =>
                      setCalcUnits((u) =>
                        Math.min(calcPlan === 'HOURLY' ? 12 : calcPlan === 'DAILY' ? 14 : 6, u + 1)
                      )
                    }>
                    +
                  </button>
                </div>
              </div>

              {estimate ? (
                <div
                  style={{
                    borderTop: '1px solid var(--ps-border)',
                    paddingTop: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    fontSize: 13,
                  }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--ps-ink-secondary)' }}>Base parking</span>
                    <span className="mono">{formatINR(estimate.base)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--ps-ink-secondary)' }}>Booking fee</span>
                    <span className="mono">{formatINR(estimate.fee)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--ps-ink-secondary)' }}>GST ({gstPercent}%)</span>
                    <span className="mono">{formatINR(estimate.gst)}</span>
                  </div>
                  {estimate.deposit > 0 ? (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--ps-ink-secondary)' }}>Refundable deposit</span>
                      <span className="mono">{formatINR(estimate.deposit)}</span>
                    </div>
                  ) : null}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingTop: 8,
                      borderTop: '1px solid var(--ps-border)',
                      fontWeight: 800,
                      fontSize: 15,
                    }}>
                    <span>Estimated Total</span>
                    <span className="mono" style={{ color: 'var(--ps-success)' }}>
                      {formatINR(estimate.total)}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>

            {selectedSpot.rules && selectedSpot.rules.length > 0 ? (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: 'var(--ps-ink-muted)', textTransform: 'uppercase' }}>
                  Parking Rules
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--ps-ink-secondary)', lineHeight: 1.7 }}>
                  {selectedSpot.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div style={{ fontSize: 12.5, color: 'var(--ps-ink-muted)', paddingTop: 6, borderTop: '1px solid var(--ps-border)' }}>
              Open the <strong>ParkShare mobile app</strong> to reserve this bay, chat live with{' '}
              {selectedSpot.host?.name || 'the host'}, and receive your digital gate pass.
            </div>
          </div>
        </div>
      ) : null}

      {lightboxUrl ? (
        <div
          className="modal-backdrop"
          style={{ zIndex: 70, cursor: 'zoom-out' }}
          onClick={() => setLightboxUrl(null)}>
          <img
            src={lightboxUrl}
            alt="Spot preview"
            style={{
              maxWidth: '92vw',
              maxHeight: '86vh',
              borderRadius: 12,
              boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
            }}
          />
        </div>
      ) : null}
    </section>
  );
}
