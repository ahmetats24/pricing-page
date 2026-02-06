import './PricingCard.css'

function formatPrice(price) {
  if (price === 0) return '0'
  return price.toLocaleString('tr-TR')
}

function PricingCard({
  title,
  description,
  monthlyPrice,
  monthlyListPrice,
  yearlyPrice,
  yearlyListPrice,
  highlighted,
  badge,
  buttonText,
  buttonVariant,
  features,
  note,
  isYearly,
}) {
  const currentPrice = isYearly ? yearlyPrice : monthlyPrice
  const listPrice = isYearly ? yearlyListPrice : monthlyListPrice
  const hasDiscount = listPrice > currentPrice
  const isFree = currentPrice === 0 && listPrice === 0
  const period = isYearly ? 'yıl' : 'ay'

  return (
    <div className={`pricing-card ${highlighted ? 'pricing-card--highlighted' : ''}`}>
      {badge && <span className="pricing-card__badge">{badge}</span>}

      <h3 className="pricing-card__title">{title}</h3>
      <p className="pricing-card__description">{description}</p>

      {/* Price Section */}
      <div className="pricing-card__price-section">
        {hasDiscount && (
          <div className="pricing-card__launch-label">Lansmana Özel</div>
        )}
        {hasDiscount && (
          <div className="pricing-card__list-price">
            <span className="pricing-card__list-price-value">{formatPrice(listPrice)} TL</span>
          </div>
        )}
        <div className="pricing-card__price-row">
          <span className="pricing-card__amount">
            {isFree ? '0 TL' : `${formatPrice(currentPrice)} TL`}
          </span>
          {!isFree && <span className="pricing-card__period">/{period}</span>}
        </div>
        {!isFree && (
          <div className="pricing-card__kdv">KDV Dahil Değildir</div>
        )}
      </div>

      {/* CTA Button */}
      <button className={`pricing-card__button pricing-card__button--${buttonVariant}`}>
        {buttonText}
      </button>

      {/* Features */}
      <div className="pricing-card__divider"></div>
      <ul className="pricing-card__features">
        {features.map((feature, index) => (
          <li key={index} className="pricing-card__feature">
            <div className="pricing-card__feature-top">
              <svg className="pricing-card__check" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="pricing-card__feature-value">{feature.value}</span>
            </div>
            <p className="pricing-card__feature-desc">{feature.description}</p>
          </li>
        ))}
      </ul>

      {note && <p className="pricing-card__note">{note}</p>}
    </div>
  )
}

export default PricingCard
