import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SectionHeader } from '@/components/ui';
import { SITE_COPY } from '@/constants';

export function ContactPage() {
  const [topic, setTopic] = useState<string>(SITE_COPY.CONTACT_TOPICS[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section-tight">
      <div className="container" style={{ maxWidth: 980 }}>
        <SectionHeader
          eyebrow="Contact & Partnerships"
          title="Get in touch with ParkShare"
          description="Questions about booking, listing your bay, partnering with your housing society, or reserving monthly parking for your office team? Drop us a note."
        />

        <div className="grid-2" style={{ alignItems: 'start', gap: 24 }}>
          <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>How we can help</h3>

            <div style={{ display: 'flex', gap: 12 }}>
              <Mail size={18} color="var(--ps-success)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>General &amp; Support</div>
                <div style={{ fontSize: 13.5, color: 'var(--ps-ink-secondary)', marginTop: 2 }}>
                  hello@parkshare.in
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <Phone size={18} color="var(--ps-success)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>RWA &amp; Corporate Partnerships</div>
                <div style={{ fontSize: 13.5, color: 'var(--ps-ink-secondary)', marginTop: 2 }}>
                  Available Mon–Sat, 9:00 AM – 7:00 PM IST
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <MapPin size={18} color="var(--ps-success)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>Expanding Across India</div>
                <div style={{ fontSize: 13.5, color: 'var(--ps-ink-secondary)', marginTop: 2 }}>
                  Currently active in Mohali, Bhusawal &amp; Noida — more cities launching soon.
                </div>
              </div>
            </div>
          </div>

          <div className="card card-pad">
            {submitted ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '28px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                }}>
                <CheckCircle2 size={38} color="var(--ps-success)" />
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Thanks, {name || 'there'}!</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--ps-ink-secondary)', maxWidth: 340, lineHeight: 1.6 }}>
                  We received your inquiry about <strong>{topic}</strong>. Our team will reach out
                  shortly on <strong>{contact}</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 6 }}
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setCity('');
                    setMessage('');
                  }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ps-ink-secondary)' }}>
                    Topic
                  </label>
                  <select className="select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                    {SITE_COPY.CONTACT_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ps-ink-secondary)' }}>
                    Your Name *
                  </label>
                  <input
                    className="input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Verma"
                    required
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ps-ink-secondary)' }}>
                    Phone or Email *
                  </label>
                  <input
                    className="input"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98765 43210 or email"
                    required
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ps-ink-secondary)' }}>
                    City
                  </label>
                  <input
                    className="input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Mohali, Pune, Bengaluru"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ps-ink-secondary)' }}>
                    Message *
                  </label>
                  <textarea
                    className="input"
                    style={{ height: 96, paddingTop: 10, paddingBottom: 10, resize: 'vertical' }}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your parking need or society..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: 4 }}>
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
