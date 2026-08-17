import React from 'react'
import './Main.css'
import mainBg from '../../assets/images/main-bg.png'
import delivery from '../../assets/icons/delivery.png'
import support from '../../assets/icons/support.png'
import secure from '../../assets/icons/secure.png'

const Main = ({ showToast }) => {
  const handleScrollToProducts = () => {
    const element = document.getElementById('products')
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const handleBadgeClick = (title, message) => {
    if (showToast) {
      showToast(`${title}: ${message}`, "info")
    }
  }

  return (
    <div id="home" className="main-container">
      {/* Hero Section */}
      <div className="hero-section" style={{ backgroundImage: `url(${mainBg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-card">
          <p className="subtitle">Yangi Kolleksiya</p>
          <h2>Yashash joyingizni <br />Yangi darajaga olib chiqing</h2>
          <p className="description">
            Bizning zamonaviy va did bilan ishlangan mebellarimiz uyingiz shinamligi va ko'rkamligini ta'minlaydi.
          </p>
          <button className="hero-btn" onClick={handleScrollToProducts}>HOZIROQ XARID QILING</button>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="delivery-badges">
        <div 
          className="delivery-card"
          onClick={() => handleBadgeClick("Bepul Yetkazib Berish", "O'zbekiston bo'ylab barcha buyurtmalaringiz eshigingizgacha bepul yetkaziladi!")}
          role="button"
          tabIndex={0}
        >
          <div className="badge-icon-wrapper">
            <img src={delivery} alt="Yetkazib berish" />
          </div>
          <div className="delivery-content">
            <h3>Bepul Yetkazib Berish</h3>
            <p>Barcha buyurtmalar uchun mutlaqo bepul</p>
          </div>
        </div>

        <div 
          className="delivery-card"
          onClick={() => handleBadgeClick("24/7 Qo'llab-quvvatlash", "Mijozlarni qo'llab-quvvatlash xizmati kunu tun xizmatingizda!")}
          role="button"
          tabIndex={0}
        >
          <div className="badge-icon-wrapper">
            <img src={support} alt="Qo'llab-quvvatlash" />
          </div>
          <div className="delivery-content">
            <h3>24/7 Aloqa</h3>
            <p>Har qanday savolingizga tezkor javoblar</p>
          </div>
        </div>

        <div 
          className="delivery-card"
          onClick={() => handleBadgeClick("100% Sifat Kafolati", "Barcha mahsulotlarimizga 2 yillik rasmiy kafolat beriladi!")}
          role="button"
          tabIndex={0}
        >
          <div className="badge-icon-wrapper">
            <img src={secure} alt="Xavfsiz xarid" />
          </div>
          <div className="delivery-content">
            <h3>100% Kafolat</h3>
            <p>Faqat original va yuqori sifatli mahsulotlar</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Main