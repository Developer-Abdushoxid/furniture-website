import React from 'react'
import './Collection.css'
import img1 from '../../assets/images/collection1.png'
import img2 from '../../assets/images/collection2.png'
import img3 from '../../assets/images/collection3.png'

const Collection = ({ onSelectCategory, showToast }) => {
  const collections = [
    {
      id: 1,
      image: img1,
      title: "Mehmonxona Mebellari",
      desc: "Uyingiz uchun zamonaviy va qulay divanlar to'plami",
      category: "sofas"
    },
    {
      id: 2,
      image: img2,
      title: "Ishxona Mebellari",
      desc: "Ijodiy va mahsuldor ish faoliyati uchun qulay mebellar",
      category: "tables"
    },
    {
      id: 3,
      image: img3,
      title: "Oshxona Mebellari",
      desc: "Oilaviy kechki ovqatlar uchun chiroyli stol-stullar",
      category: "chairs"
    }
  ]

  const handleCategoryClick = (category, title) => {
    if (onSelectCategory) {
      onSelectCategory(category)
    }
    if (showToast) {
      showToast(`"${title}" bo'limiga o'tildi`, "info")
    }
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

  return (
    <div id="collection" className="collection-section">
      <div className="collection-header">
        <h2>Ilhomlantiruvchi Kolleksiya</h2>
        <p>Uyingiz dizaynini o'zgartirishga yordam beradigan zamonaviy g'oyalar to'plami</p>
      </div>

      <div className="collection-grid">
        {collections.map((item) => (
          <div 
            key={item.id} 
            className="collection-card"
            onClick={() => handleCategoryClick(item.category, item.title)}
            role="button"
            tabIndex={0}
          >
            <div className="collection-image-wrapper">
              <img src={item.image} alt={item.title} />
              <div className="collection-card-overlay">
                <div className="overlay-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <button className="view-more-btn">Batafsil &rarr;</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Collection