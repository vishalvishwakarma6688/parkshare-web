import { Building2, Calculator } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal, SectionHeader } from '@/components/ui';
import { APP_CONFIG, SITE_COPY } from '@/constants';
import { usePublicConfig, usePublicSocieties } from '@/hooks';
import { formatINR } from '@/utils';

export function HostsPage() {
  const configQuery = usePublicConfig();
  const societiesQuery = usePublicSocieties();

  const commissionPercent = useMemo(() => {
    const raw = configQuery.data?.data?.platform_commission_percent;
    const num = Number(raw);
    return Number.isFinite(num) && num >= 0 && num <= 50 ? num : APP_CONFIG.DEFAULT_COMMISSION_PERCENT;
  }, [configQuery.data]);

  const [hourlyRate, setHourlyRate] = useState(40);
  const [hoursPerDay, setHoursPerDay] = useState(6);
  const [daysPerMonth, setDaysPerMonth] = useState(22);

  const grossMonthly = hourlyRate * hoursPerDay * daysPerMonth;
  const platformFee = Math.round((grossMonthly * commissionPercent) / 100);
  const netMonthly = grossMonthly - platformFee;
  const netYearly = netMonthly * 12;

  const societies = societiesQuery.data?.data ?? [];

  return (
    <>
      <section className="section-tight">
        <div className="container">
          <SectionHeader
            eyebrow="Host Earnings"
            title="Estimate passive income from your empty parking bay"
            description={`See how much you can take home every month after our simple ${commissionPercent}% platform fee.`}
          />

          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
                <Calculator size={18} color="var(--ps-success)" />
                <span>Adjust Your Assumptions</span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
                  <span>Hourly rate</span>
                  <strong className="mono">{formatINR(hourlyRate)}/hr</strong>
                </div>
                <input
                  type="range"
                  className="range"
                  min={15}
                  max={150}
                  step={5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
                  <span>Average booked hours / day</span>
                  <strong className="mono">{hoursPerDay} hrs</strong>
                </div>
                <input
                  type="range"
                  className="range"
                  min={1}
                  max={16}
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
                  <span>Active days / month</span>
                  <strong className="mono">{daysPerMonth} days</strong>
                </div>
                <input
                  type="range"
                  className="range"
                  min={5}
                  max={30}
                  value={daysPerMonth}
                  onChange={(e) => setDaysPerMonth(Number(e.target.value))}
                />
              </div>
            </div>

            <div
              className="card card-pad"
              style={{
                background: 'var(--ps-rail)',
                color: '#fff',
                borderColor: 'var(--ps-rail-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
              }}>
              <div>
                <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#4ade80', fontWeight: 700 }}>
                  Estimated Net Host Payout
                </div>
                <div className="mono" style={{ fontSize: 44, fontWeight: 800, marginTop: 6 }}>
                  {formatINR(netMonthly)}
                  <span style={{ fontSize: 16, color: 'var(--ps-rail-muted)', fontWeight: 500 }}>/mo</span>
                </div>
                <div className="mono" style={{ fontSize: 14, color: 'var(--ps-rail-muted)', marginTop: 4 }}>
                  ≈ {formatINR(netYearly)} per year
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--ps-rail-border)',
                  paddingTop: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontSize: 13.5,
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ps-rail-muted)' }}>Gross bookings</span>
                  <span className="mono">{formatINR(grossMonthly)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ps-rail-muted)' }}>Platform commission ({commissionPercent}%)</span>
                  <span className="mono">-{formatINR(platformFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>Take-home payout</span>
                  <span className="mono" style={{ color: '#4ade80' }}>{formatINR(netMonthly)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeader eyebrow="Onboarding" title="How hosting works" />
          <div className="grid-4">
            {SITE_COPY.HOST_STEPS.map((s, idx) => (
              <Reveal key={s.num} delay={idx * 65}>
                <div className="card card-pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--ps-success)' }}>
                    {s.num}
                  </span>
                  <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ps-ink-secondary)' }}>
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {societies.length > 0 ? (
        <section className="section-tight" style={{ paddingTop: 0 }}>
          <div className="container">
            <SectionHeader
              eyebrow="Partner Societies"
              title="Trusted gated communities"
              description="Residential societies partnered with ParkShare for safe, organized parking."
            />
            <div className="grid-3">
              {societies.map((soc) => (
                <div key={soc.id} className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <Building2 size={18} color="var(--ps-success)" />
                    <span className={`badge ${soc.isPartnerApproved ? 'badge-success' : 'badge-warning'}`}>
                      {soc.isPartnerApproved ? 'Approved Partner' : 'Pending'}
                    </span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{soc.name}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--ps-ink-muted)' }}>
                    {soc.address}, {soc.city}
                  </p>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--ps-ink-secondary)' }}>
                    Outside vehicle quota: {soc.maxOutsideVehicles}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
