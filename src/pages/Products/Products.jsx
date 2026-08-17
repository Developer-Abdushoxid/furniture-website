import React, { useState } from 'react'
import ProductModal from '../../components/ProductModal/ProductModal'
import './Products.css'

// Import unique high-res product images
import imgChairLeather from '../../assets/images/prod_chair_leather.png'
import imgSofaVelvet from '../../assets/images/prod_sofa_velvet.png'
import imgTableDesk from '../../assets/images/prod_table_desk.png'
import imgTableDining from '../../assets/images/prod_table_dining.png'
import imgBedLuxury from '../../assets/images/prod_bed_luxury.png'
import imgChairYellow from '../../assets/images/prod_chair_yellow.png'
import imgSofaCorner from '../../assets/images/prod_sofa_corner.png'
import imgCabinetWood from '../../assets/images/prod_cabinet_wood.png'

const Products = ({ 
  onAddToCart, 
  searchQuery, 
  showToast,
  activeCategory,
  setActiveCategory,
  favorites,
  onToggleFavorite
}) => {
  const [selectedProduct, setSelectedProduct] = useState(null)

  const categories = [
    { id: 'all', name: 'Barchasi' },
    { id: 'chairs', name: 'Stullar' },
    { id: 'sofas', name: 'Divanlar' },
    { id: 'tables', name: 'Stollar' },
    { id: 'beds', name: 'Krovatlar' },
    { id: 'cabinets', name: 'Shkaflar' }
  ]

  const productsList = [
    {
      id: 1,
      name: "Ergonomik charm kreslo",
      category: "chairs",
      categoryName: "STULLAR VA KRESLOLAR",
      price: 299,
      originalPrice: 350,
      rating: 5,
      image: imgChairLeather,
      tag: "Ommabop",
      description: "Tabiiy charm va alyuminiy korpusdan ishlangan ergonomik rahbar kreslosi. Uzoq vaqt davomida qulay o'tirish va umurtqa pog'onasini to'g'ri ushlash uchun maxsus anatomik shaklga ega."
    },
    {
      id: 2,
      name: "Luxury Velvet Divan",
      category: "sofas",
      categoryName: "MEHMONXONA DIVANLARI",
      price: 899,
      originalPrice: 999,
      rating: 5,
      image: imgSofaVelvet,
      tag: "Yangi",
      description: "Yumshoq navy-blue kadife mato va oltin rangli zamonaviy metall oyoqlarga ega premium 3 kishilik divan. Mehmonxonangizga hashamat bag'ishlaydi."
    },
    {
      id: 3,
      name: "Minimalist Ish Stoli",
      category: "tables",
      categoryName: "ISH VA O'QUV STOLLARI",
      price: 249,
      originalPrice: 290,
      rating: 4,
      image: imgTableDesk,
      tag: "Tavsiya",
      description: "Skandinav uslubidagi minimalist ish stoli. Ixcham tortmalar va kabel tartiblash tirqishi bilan jihozlangan. Uy va ofis uchun ideal tanlov."
    },
    {
      id: 4,
      name: "Klassik Emon Ovqat Stoli",
      category: "tables",
      categoryName: "OSHXONA STOLLARI",
      price: 399,
      originalPrice: 460,
      rating: 5,
      image: imgTableDining,
      tag: "Chegirma",
      description: "100% tabiiy emon yog'ochidan tayyorlangan mustahkam va ko'rkam oilaviy ovqatlanish stoli. 6-8 kishilik oilalar uchun moslashtirilgan."
    },
    {
      id: 5,
      name: "Shinam Yotoqxona Karavoti",
      category: "beds",
      categoryName: "YOTOQXONA MEBELLARI",
      price: 749,
      originalPrice: 850,
      rating: 5,
      image: imgBedLuxury,
      tag: "Top Sifat",
      description: "Yumshoq matoli keng suyanchiq va mustahkam ortopedik karkasga ega King-size karavot. Chuqur va halovatli uyquni ta'minlaydi."
    },
    {
      id: 6,
      name: "Skandinav Sariq Kreslo",
      category: "chairs",
      categoryName: "DAM OLISH KRESLOLARI",
      price: 189,
      originalPrice: 220,
      rating: 4,
      image: imgChairYellow,
      tag: "Yangi",
      description: "Yorqin sariq rangli, sifatli mato va tabiiy yog'och oyoqlardan ishlangan shinam dam olish kreslosi. Uyingizga iliq kayfiyat bag'ishlaydi."
    },
    {
      id: 7,
      name: "Modulli L-Shaklli Divan",
      category: "sofas",
      categoryName: "BURCHAK DIVANLARI",
      price: 1199,
      originalPrice: 1350,
      rating: 5,
      image: imgSofaCorner,
      tag: "Ommabop",
      description: "Katta mehmonxonalar uchun zamonaviy va juda yumshoq burchak divani. Yumshoq yastiqlari va yuqori chidamli linen matosi bilan ajralib turadi."
    },
    {
      id: 8,
      name: "Klassik Yog'och Shkaf & Javon",
      category: "cabinets",
      categoryName: "SHKAFLAR VA JAVONLAR",
      price: 429,
      originalPrice: 499,
      rating: 5,
      image: imgCabinetWood,
      tag: "Kolleksiya",
      description: "Tabiiy yog'och matosi va minimalist javon tizimi bilan jihozlangan kitob va bezaklar shkafi. Xonangiz tartibini saqlash uchun juda qulay."
    }
  ]

  // Filter products based on active category and search query
  const filteredProducts = productsList.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg 
        key={index} 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill={index < rating ? "#f59e0b" : "none"} 
        stroke={index < rating ? "#f59e0b" : "#cbd5e1"} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ))
  }

  const handleAddToCart = (product, e) => {
    if (e) e.stopPropagation()
    onAddToCart(product)
    showToast(`"${product.name}" savatchaga muvaffaqiyatli qo'shildi!`, "success")
  }

  const handleFavClick = (productId, e) => {
    if (e) e.stopPropagation()
    onToggleFavorite(productId)
  }

  return (
    <div id="products" className="products-section">
      <div className="products-header">
        <span className="products-badge">Mahsulotlarimiz</span>
        <h2>Premium Mebellarimizni Ko'ring</h2>
        <p>Uyingizning har bir burchagi uchun maxsus dizayn etilgan, yuqori sifatli va zamonaviy mebellar to'plami</p>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <p>Qidiruv bo'yicha hech qanday mahsulot topilmadi.</p>
          <button className="reset-search-btn" onClick={() => setActiveCategory('all')}>
            Barcha mahsulotlarni ko'rish
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const isFav = favorites ? favorites.includes(product.id) : false

            return (
              <div 
                key={product.id} 
                className="product-card"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="product-image-container">
                  {product.tag && <span className={`product-tag tag-${product.category}`}>{product.tag}</span>}
                  
                  {/* Favorite Heart Button */}
                  <button 
                    className={`product-fav-btn ${isFav ? 'active' : ''}`} 
                    onClick={(e) => handleFavClick(product.id, e)}
                    aria-label="Sevimlilarga qo'shish"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={isFav ? "#ef4444" : "none"} stroke={isFav ? "#ef4444" : "currentColor"} strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>

                  <img src={product.image} alt={product.name} loading="lazy" />

                  {/* Hover Overlay with Quick View & Add to Cart */}
                  <div className="product-action-overlay">
                    <button 
                      className="quick-view-overlay-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedProduct(product)
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      Tezkor Ko'rish
                    </button>
                    <button 
                      className="add-to-cart-overlay-btn" 
                      onClick={(e) => handleAddToCart(product, e)}
                    >
                      Savatchaga qo'shish
                    </button>
                  </div>
                </div>

                <div className="product-info">
                  <span className="product-category-name">{product.category.toUpperCase()}</span>
                  <h3>{product.name}</h3>
                  
                  <div className="product-rating">
                    {renderStars(product.rating)}
                  </div>

                  <div className="product-card-footer">
                    <div className="price-block">
                      <span className="product-price">${product.price}</span>
                      {product.originalPrice && (
                        <span className="product-old-price">${product.originalPrice}</span>
                      )}
                    </div>
                    <button 
                      className="add-cart-btn" 
                      onClick={(e) => handleAddToCart(product, e)} 
                      aria-label="Savatchaga qo'shish"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={onAddToCart}
          showToast={showToast}
          isFavorite={favorites ? favorites.includes(selectedProduct.id) : false}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </div>
  )
}

export default Products
