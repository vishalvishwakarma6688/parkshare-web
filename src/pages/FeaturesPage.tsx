import {
  CheckCircle2,
  MessageSquare,
  QrCode,
  ReceiptText,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Reveal, SectionHeader } from '@/components/ui';
import { SITE_COPY } from '@/constants';

const ICONS = {
  escrow: ShieldCheck,
  pass: QrCode,
  chat: MessageSquare,
  ev: Zap,
  invoice: ReceiptText,
  disputes: ShieldAlert,
} as const;

export function FeaturesPage() {
  return (
    <>
      <section className="section-tight">
        <div className="container">
          <SectionHeader
            eyebrow="Why ParkShare"
            title="One simple platform for drivers, hosts & societies"
            description="From finding a shaded bay near your office to managing guest vehicles at the society gate, everything works together seamlessly."
          />

          <div className="grid-3">
            {SITE_COPY.PLATFORM_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.name} delay={idx * 70}>
                <div className="card card-pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>{pillar.name}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: 'var(--ps-ink-secondary)' }}>
                    {pillar.summary}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--ps-border)' }}>
                    {pillar.highlights.map((h) => (
                      <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 500 }}>
                        <CheckCircle2 size={14} color="var(--ps-success)" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeader
            eyebrow="Core Capabilities"
            title="Deep workflows, not just listings"
          />

          <div className="grid-3">
            {SITE_COPY.FEATURE_BENTO.map((feat, idx) => {
              const Icon = ICONS[feat.id as keyof typeof ICONS];
              return (
                <Reveal key={feat.id} delay={(idx % 3) * 70}>
                  <div className="card card-pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="badge badge-success">{feat.tag}</span>
                      <Icon size={18} color="var(--ps-ink-muted)" />
                    </div>
                    <h3 style={{ margin: 0, fontSize: 16.5, fontWeight: 700 }}>{feat.title}</h3>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ps-ink-secondary)' }}>
                      {feat.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
