import { Check, Copy, Tag, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { useActiveCoupons } from '@/hooks';
import { formatINR } from '@/utils';

export function PromoBanner() {
  const { data } = useActiveCoupons();
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  const coupon = data?.data?.[0];
  if (!coupon || dismissed) return null;

  const discountText =
    coupon.discountType === 'PERCENT'
      ? `${coupon.discountValue}% off${coupon.maxDiscount ? ` (up to ${formatINR(coupon.maxDiscount)})` : ''}`
      : `Flat ${formatINR(coupon.discountValue)} off`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
  };

  return (
    <div className="promo-banner" role="region" aria-label="Active promo offer">
      <div className="container promo-banner-inner">
        <div className="promo-banner-text">
          <Tag size={13} style={{ flexShrink: 0 }} />
          <span>
            <strong>{discountText}</strong>
            {coupon.firstBookingOnly ? ' on your first booking' : ''}
            {coupon.minOrderAmount > 0 ? ` • Min ${formatINR(coupon.minOrderAmount)}` : ''}
          </span>
          <button
            type="button"
            className="promo-code-btn mono"
            onClick={handleCopy}
            title="Click to copy promo code">
            {coupon.code} {copied ? <Check size={12} /> : <Copy size={12} />}
            <span className="promo-copied-label">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          <Link to={ROUTES.EXPLORE} className="promo-explore-link">
            Explore spots →
          </Link>
        </div>
        <button
          type="button"
          className="promo-close-btn"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss promo banner">
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
