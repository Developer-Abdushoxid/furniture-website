import React, { useState } from 'react'
import './Footer.css'

const Footer = ({ showToast }) => {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) {
      showToast("Iltimos, email manzilingizni kiriting!", "info")
      return
    }

    showToast("Yangiliklarga muvaffaqiyatli a'zo bo'ldingiz!", "success")
    setEmail('')
  }

  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId)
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

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Bio column */}
        <div className="footer-col bio-col">
          <div className="footer-logo" onClick={() => handleNavClick('home')}>
            <h2>Luxe<span>Space</span></h2>
          </div>
          <p className="bio-text">
            Biz uyingizni go'zallik va shinamlik bilan to'ldiruvchi yuqori sifatli va zamonaviy mebellarni taqdim etamiz.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.19 2.5a2.42 2.42 0 0 0-2.35.09L3 10.3a2.43 2.43 0 0 0-.12 4.42l5.15 2.15 2.15 5.15a2.42 2.42 0 0 0 4.42-.12l7.71-15.84a2.42 2.42 0 0 0-1.12-3.1z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Links column */}
        <div className="footer-col links-col">
          <h3>Tezkor havolalar</h3>
          <ul>
            <li onClick={() => handleNavClick('home')}>Asosiy</li>
            <li onClick={() => handleNavClick('collection')}>Kollektsiya</li>
            <li onClick={() => handleNavClick('about')}>Biz haqimizda</li>
            <li onClick={() => handleNavClick('products')}>Mahsulotlar</li>
            <li onClick={() => handleNavClick('contact')}>Aloqa</li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div className="footer-col newsletter-col">
          <h3>Yangiliklarga a'zolik</h3>
          <p>Yangi chegirmalar va kolleksiyalar haqida birinchilardan bo'lib bilib oling!</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Emailingizni kiriting"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" aria-label="Subscribe">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} LuxeSpace. Barcha huquqlar himoyalangan.</p>
          <p className="footer-author">Loyihani bitkazdi: Antigravity AI</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
