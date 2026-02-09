import { useState } from 'react'
import PricingCard from '../PricingCard/PricingCard'
import './PricingSection.css'

const plans = [
  {
    title: 'Ücretsiz',
    description: 'AI asistanı keşfetmek isteyenler için ideal deneme paketi.',
    monthlyPrice: 0,
    monthlyListPrice: 0,
    yearlyPrice: 0,
    yearlyListPrice: 0,
    highlighted: false,
    badge: null,
    buttonText: 'Ücretsiz Başla',
    buttonVariant: 'outline',
    features: [
      { label: 'Ürün Limiti', value: '5 Ürün', description: 'Katalogda tanımlayabileceğiniz ürün sayısı' },
      { label: 'Aylık Talep', value: '5 Talep', description: 'Sektörünüze göre: Sipariş, Randevu vb.' },
      { label: 'Aylık Mesaj', value: '100 Mesaj', description: 'AI asistanın müşterilerinizle aylık yazışma limiti' },
      { label: 'Kanallar', value: 'Web', description: 'Sadece web sitenize entegre chatbot' },
      { label: 'Kampanya', value: '1 Kampanya', description: 'Otomatik kampanya mesajı gönderimi' },
      { label: 'Dil Desteği', value: 'Türkçe', description: 'Asistanın desteklediği diller' },
      { label: 'Eğitim', value: 'İlk Kurulum Eğitimi', description: 'Ekibinize özel başlangıç eğitimi' },
      { label: 'Görsel Gönderim', value: '—', description: 'Ürün görseli gönderme hakkı' },
    ],
  },
  {
    title: 'Standart',
    description: 'Tek kanalda profesyonel AI asistan deneyimi.',
    monthlyPrice: 1999,
    monthlyListPrice: 2886,
    yearlyPrice: 24240,
    yearlyListPrice: 34629,
    highlighted: false,
    badge: null,
    buttonText: 'Hemen Başla',
    buttonVariant: 'outline',
    features: [
      { label: 'Ürün Limiti', value: '100 Ürün', description: 'Katalogda tanımlayabileceğiniz ürün sayısı' },
      { label: 'Aylık Talep', value: '120 Talep', description: 'Sektörünüze göre: Sipariş, Randevu vb.' },
      { label: 'Aylık Mesaj', value: '2.000 Mesaj', description: 'AI asistanın müşterilerinizle aylık yazışma limiti' },
      { label: 'Kanallar', value: 'Sadece Web', description: 'Web sitenize entegre chatbot' },
      { label: 'Kampanya', value: '20 Kampanya', description: 'Otomatik kampanya mesajı gönderimi' },
      { label: 'Dil Desteği', value: 'Türkçe, İngilizce', description: 'Asistanın desteklediği diller' },
      { label: 'Eğitim', value: 'İlk Kurulum Eğitimi', description: 'Ekibinize özel başlangıç eğitimi' },
      { label: 'Görsel Gönderim', value: '200 Görsel/ay', description: 'Müşterilere gönderebileceğiniz ürün görseli sayısı' },
    ],
  },
  {
    title: 'Profesyonel',
    description: 'Büyüyen işletmeler için çok kanallı tam donanımlı çözüm.',
    monthlyPrice: 5999,
    monthlyListPrice: 8570,
    yearlyPrice: 71988,
    yearlyListPrice: 102840,
    highlighted: true,
    badge: 'Önerilen Paket',
    buttonText: 'Hemen Başla',
    buttonVariant: 'primary',
    features: [
      { label: 'Ürün Limiti', value: '500 Ürün', description: 'Katalogda tanımlayabileceğiniz ürün sayısı' },
      { label: 'Aylık Talep', value: '450 Talep', description: 'Sektörünüze göre: Sipariş, Randevu vb.' },
      { label: 'Aylık Mesaj', value: '10.000 Mesaj', description: 'AI asistanın müşterilerinizle aylık yazışma limiti' },
      { label: 'Kanallar', value: 'Tüm Kanallar', description: 'Web, WhatsApp, Instagram ve daha fazlası' },
      { label: 'Kampanya', value: 'Tüm Kampanyalar', description: 'Sınırsız kampanya oluşturma ve gönderim' },
      { label: 'Dil Desteği', value: 'Sınırsız', description: 'Tüm dillerde asistan desteği' },
      { label: 'Eğitim', value: 'Aylık 1 Eğitim', description: 'Her ay düzenli eğitim ve strateji toplantısı' },
      { label: 'Görsel Gönderim', value: '400 Görsel/ay', description: 'Müşterilere gönderebileceğiniz ürün görseli sayısı' },
    ],
  },
  {
    title: 'Kurumsal',
    description: 'Büyük ölçekli operasyonlar için özel çözümler ve tam destek.',
    monthlyPrice: 14999,
    monthlyListPrice: 21427,
    yearlyPrice: 179988,
    yearlyListPrice: 257126,
    highlighted: false,
    badge: null,
    buttonText: 'Demo Talep Et',
    buttonVariant: 'gold',
    features: [
      { label: 'Ürün Limiti', value: '1.000 Ürün', description: 'Katalogda tanımlayabileceğiniz ürün sayısı' },
      { label: 'Aylık Talep', value: '2.000 Talep', description: 'Sektörünüze göre: Sipariş, Randevu vb.' },
      { label: 'Aylık Mesaj', value: '20.000 Mesaj', description: 'AI asistanın müşterilerinizle aylık yazışma limiti' },
      { label: 'Kanallar', value: 'Çoklu Kanal + Özel Çözümler', description: 'Tüm kanallar ve markanıza özel entegrasyonlar' },
      { label: 'Kampanya', value: 'Tüm Kampanyalar + Otomasyon', description: 'Otomatik kampanya senaryoları ve A/B test' },
      { label: 'Dil Desteği', value: 'Kurumsal Dil Desteği', description: 'Özel terminoloji ve marka diline uygun yanıtlar' },
      { label: 'Eğitim', value: 'Sınırsız Eğitim', description: 'İstediğiniz zaman eğitim ve destek toplantısı' },
      { label: 'Görsel Gönderim', value: '400 Görsel/ay', description: 'Müşterilere gönderebileceğiniz ürün görseli sayısı' },
    ],
    note: 'Limitler ihtiyaca göre artırılabilir.',
  },
]

const overage = [
  { item: 'Ek Mesaj', price: '435 TL', unit: '100 mesaj', description: 'Aylık mesaj limitinizi aştığınızda' },
  { item: 'Ek Talep', price: '220 TL', unit: '100 talep', description: 'Sipariş/randevu limitinizi aştığınızda' },
  { item: 'Ek Görsel', price: '655 TL', unit: '100 görsel', description: 'Görsel gönderim limitinizi aştığınızda' },
]

function PricingSection() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section className="pricing-section">
      {/* Billing Toggle */}
      <div className="pricing-toggle">
        <button
          className={`pricing-toggle__btn ${!isYearly ? 'pricing-toggle__btn--active' : ''}`}
          onClick={() => setIsYearly(false)}
        >
          Aylık Ödeme
        </button>
        <button
          className={`pricing-toggle__btn ${isYearly ? 'pricing-toggle__btn--active' : ''}`}
          onClick={() => setIsYearly(true)}
        >
          Yıllık Ödeme
          <span className="pricing-toggle__discount">%20 İndirim</span>
        </button>
      </div>

      {/* Sector Note */}
      <p className="pricing-section__sector-note">
        * "Talep" ifadesi sektörünüze göre <strong>sipariş</strong>, <strong>randevu</strong> veya <strong>başvuru</strong> anlamına gelir.
      </p>

      {/* Cards */}
      <div className="pricing-section__container">
        {plans.map((plan, index) => (
          <PricingCard key={index} {...plan} isYearly={isYearly} />
        ))}
      </div>

      {/* Overage Pricing */}
      <div className="pricing-overage">
        <h3 className="pricing-overage__title">Limit Aşım Ücretleri</h3>
        <p className="pricing-overage__subtitle">Paket limitinizi aştığınızda aşağıdaki ücretler uygulanır.</p>
        <div className="pricing-overage__grid">
          {overage.map((item, index) => (
            <div key={index} className="pricing-overage__item">
              <div className="pricing-overage__item-header">
                <span className="pricing-overage__item-name">{item.item}</span>
                <span className="pricing-overage__item-price">{item.price}<span className="pricing-overage__item-unit"> / {item.unit}</span></span>
              </div>
              <p className="pricing-overage__item-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* KDV Note */}
      <p className="pricing-section__kdv-note">*Fiyatlarımıza KDV dahil değildir.</p>
    </section>
  )
}

export default PricingSection
