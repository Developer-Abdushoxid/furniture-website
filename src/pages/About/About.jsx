import React, { useState } from 'react'
import './About.css'
import img from '../../assets/images/about.png'

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div id="about" className="about-section">
      <div className="about-container">
        <div className="about-left">
          <span className="about-badge">Biz haqimizda</span>
          <h2>Yashash joyingizni go'zallik bilan to'ldiring</h2>
          <p className="about-p">
            Bizning asosiy maqsadimiz uyingiz uchun eng sifatli, zamonaviy va qulay mebellarni taqdim etishdir. Har bir mahsulot malakali ustalarimiz tomonidan mehr bilan yaratiladi.
          </p>
          
          <div className={`about-extra-content ${isExpanded ? 'show' : ''}`}>
            <p>
              LuxeSpace mebellari uzoq yillik tajribaga ega bo'lgan ishlab chiqaruvchilar tomonidan eng yaxshi materiallardan tayyorlanadi. Biz ekologik toza yog'och va yuqori chidamlilikka ega bo'lgan import matolardan foydalanamiz.
            </p>
            <p>
              Har bir buyurtmaga individual yondashiladi va sizning xonadoningiz o'lchamlariga moslab berilishi mumkin. Bizning dizaynerlarimiz bepul maslahat berishga tayyor.
            </p>
          </div>

          <button className="about-btn" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Qisqartirish" : "Batafsil ma'lumot"}
          </button>
        </div>
        
        <div className="about-right">
          <div className="about-image-wrapper">
            <img src={img} alt="LuxeSpace premium furniture design" />
            <div className="about-bg-circle"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About