import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <h3 className="footer__title">Hangi paketi seçeceğinizden emin değil misiniz?</h3>
        <p className="footer__text">
          Uzman ekibimiz işletmenize en uygun AI asistan çözümünü bulmanızda yardımcı olsun.
          Ücretsiz demo ile ürünü deneyin.
        </p>
        <div className="footer__actions">
          <a href="#" className="footer__link footer__link--primary">Demo Talep Et</a>
          <a href="#" className="footer__link footer__link--secondary">Bize Ulaşın</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
