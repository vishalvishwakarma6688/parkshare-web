import { ChevronDown, Mail, Search, ShieldCheck, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui';
import { ROUTES, SITE_COPY } from '@/constants';
import { usePublicFaqs, usePublicPolicies } from '@/hooks';

const formatPolicyValue = (key: string, value: unknown): string => {
  if (value === null || value === undefined) return '';
  if (key.endsWith('Percent')) return `${value}%`;
  if (key.endsWith('Inr')) return `₹${value}`;
  if (key === 'overstayMultiplier') return `${value}× hourly rate`;
  return String(value).replace(/DELETE \/api\/v1\/me/gi, 'Profile settings in the app');
};

const formatPolicyTitle = (key: string): string => {
  const map: Record<string, string> = {
    cancellation: 'Cancellation & Refunds',
    pricing: 'Fees & Transparent Pricing',
    privacy: 'Privacy & Data Protection',
    liability: 'Marketplace Role',
  };
  return map[key] ?? key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ');
};

export function FaqPoliciesPage() {
  const faqsQuery = usePublicFaqs();
  const policiesQuery = usePublicPolicies();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [openId, setOpenId] = useState<string | null>(null);

  const allFaqs = useMemo(() => {
    const apiFaqs = faqsQuery.data?.data ?? [];
    if (apiFaqs.length >= 6) return apiFaqs;
    const seen = new Set(apiFaqs.map((f) => f.question.toLowerCase().trim()));
    const extras = SITE_COPY.DEFAULT_FAQS.filter((f) => !seen.has(f.question.toLowerCase().trim()));
    return [...apiFaqs, ...extras];
  }, [faqsQuery.data?.data]);

  const categories = useMemo(() => {
    const set = new Set(allFaqs.map((f) => f.category || 'General'));
    return ['ALL', ...Array.from(set)];
  }, [allFaqs]);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allFaqs.filter((f) => {
      const catMatch = selectedCategory === 'ALL' || (f.category || 'General') === selectedCategory;
      const textMatch =
        !q || [f.category, f.question, f.answer].some((v) => v.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [allFaqs, selectedCategory, search]);

  const policyEntries = Object.entries(policiesQuery.data?.data ?? {});

  return (
    <section className="section-tight">
      <div className="container" style={{ maxWidth: 920 }}>
        <SectionHeader
          eyebrow="Help Center"
          title="Frequently Asked Questions"
          description="Everything you need to know about booking gated spots, hosting safely, refunds, EV charging, and payouts."
        />

        {/* Search + Category Filters */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            marginBottom: 20,
          }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              color="var(--ps-ink-muted)"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="input"
              style={{ width: '100%', paddingLeft: 36, paddingRight: search ? 36 : 12 }}
              placeholder="Search questions about booking, refunds, hosting, payouts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--ps-ink-muted)',
                  cursor: 'pointer',
                  padding: 4,
                }}
                aria-label="Clear search">
                <X size={15} />
              </button>
            ) : null}
          </div>

          <div className="tabs" style={{ alignSelf: 'flex-start', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn${selectedCategory === cat ? ' active' : ''}`}
                onClick={() => setSelectedCategory(cat)}>
                {cat === 'ALL' ? 'All Topics' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="card card-pad" style={{ padding: '6px 24px', marginBottom: 40 }}>
          {faqsQuery.isLoading ? (
            <div style={{ padding: '28px 0', color: 'var(--ps-ink-muted)', fontSize: 14 }}>
              Loading helpful answers...
            </div>
          ) : filteredFaqs.length === 0 ? (
            <div style={{ padding: '28px 0', textAlign: 'center', color: 'var(--ps-ink-muted)', fontSize: 14 }}>
              No questions matched your search. Try another keyword or switch to All Topics.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="faq-item"
                  style={idx === filteredFaqs.length - 1 ? { borderBottom: 'none' } : undefined}>
                  <button
                    type="button"
                    className="faq-btn"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}>
                    <div style={{ paddingRight: 10 }}>
                      <span className="badge badge-neutral" style={{ marginBottom: 7 }}>
                        {faq.category || 'General'}
                      </span>
                      <div style={{ fontSize: 15.5, fontWeight: 650, lineHeight: 1.35 }}>
                        {faq.question}
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.16s ease',
                        flexShrink: 0,
                        color: 'var(--ps-ink-muted)',
                      }}
                    />
                  </button>
                  {isOpen ? (
                    <p
                      style={{
                        margin: '0 0 18px',
                        fontSize: 14,
                        lineHeight: 1.68,
                        color: 'var(--ps-ink-secondary)',
                      }}>
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              );
            })
          )}
        </div>

        {/* Policies Section */}
        {policyEntries.length > 0 ? (
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <ShieldCheck size={20} color="var(--ps-success)" />
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
                Key Policies &amp; Rates
              </h2>
            </div>

            <div className="grid-2">
              {policyEntries.map(([sectionKey, value]) => (
                <div
                  key={sectionKey}
                  className="card card-pad"
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: 'var(--ps-ink)',
                      paddingBottom: 10,
                      borderBottom: '1px solid var(--ps-border)',
                    }}>
                    {formatPolicyTitle(sectionKey)}
                  </div>

                  {typeof value === 'object' && value !== null ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                      {Object.entries(value as Record<string, unknown>).map(([k, v]) => (
                        <div
                          key={k}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            gap: 12,
                            fontSize: 13,
                            lineHeight: 1.45,
                          }}>
                          <span style={{ color: 'var(--ps-ink-secondary)' }}>
                            {SITE_COPY.POLICY_LABELS[k] ??
                              k.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ')}
                          </span>
                          <strong
                            style={{
                              color: 'var(--ps-ink)',
                              textAlign: 'right',
                              maxWidth: '52%',
                              fontWeight: 600,
                            }}>
                            {formatPolicyValue(k, v)}
                          </strong>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p
                      style={{
                        margin: 0,
                        fontSize: 13.5,
                        lineHeight: 1.65,
                        color: 'var(--ps-ink-secondary)',
                      }}>
                      {formatPolicyValue(sectionKey, value)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Friendly Contact CTA */}
        <div
          className="card card-pad"
          style={{
            background: 'var(--ps-rail)',
            color: '#fff',
            borderColor: 'var(--ps-rail-border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '26px 28px',
          }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: 'var(--ps-rail-surface)',
                border: '1px solid var(--ps-rail-border)',
                display: 'grid',
                placeItems: 'center',
                color: '#4ade80',
              }}>
              <Mail size={19} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Still have a question?</div>
              <div style={{ fontSize: 13, color: 'var(--ps-rail-muted)', marginTop: 2 }}>
                Reach out through Help &amp; Support inside the ParkShare mobile app anytime.
              </div>
            </div>
          </div>
          <Link to={ROUTES.EXPLORE} className="btn btn-primary btn-sm">
            Explore Parking Spots
          </Link>
        </div>
      </div>
    </section>
  );
}
