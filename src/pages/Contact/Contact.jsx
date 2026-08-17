import React, { useState } from 'react'
import './Contact.css'

const Contact = ({ showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Iltimos, barcha maydonlarni to'ldiring!", "info")
      return
    }

    setIsSubmitting(true)
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false)
      showToast("Xabaringiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.", "success")
      setFormData({
        name: '',
        email: '',
        message: ''
      })
    }, 1500)
  }

  return (
    <div id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info-side">
          <span className="contact-badge">Aloqa</span>
          <h2>Biz bilan bog'laning</h2>
          <p className="contact-desc">
            Savollaringiz yoki takliflaringiz bormi? Quyidagi formani to'ldiring yoki biz bilan to'g'ridan-to'g'ri bog'laning.
          </p>

          <div className="contact-details-list">
            <div className="contact-detail-item">
              <div className="detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="detail-text">
                <h4>Telefon raqam</h4>
                <p>+998 (90) 123-45-67</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="detail-text">
                <h4>Elektron pochta</h4>
                <p>info@luxespace.uz</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="detail-text">
                <h4>Manzilimiz</h4>
                <p>Toshkent shahar, Amir Temur ko'chasi, 108-uy</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div className="detail-text">
                <h4>Ish vaqti</h4>
                <p>Dush - Shan: 09:00 - 20:00 (Yakshanba dam)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-side">
          <div className="form-card">
            <h3>Xabar yuborish</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Ismingiz</label>
                <input 
                  type="text" 
                  id="contact-name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ismingizni kiriting"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email manzilingiz</label>
                <input 
                  type="email" 
                  id="contact-email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Emailingizni kiriting"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Xabaringiz</label>
                <textarea 
                  id="contact-message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Xabaringiz matnini kiriting..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="spinner">Yuborilmoqda...</span>
                ) : (
                  "Xabarni yuborish"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
