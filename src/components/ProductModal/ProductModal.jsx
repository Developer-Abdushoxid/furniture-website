import React, { useState } from 'react'
import './ProductModal.css'

const ProductModal = ({ product, onClose, onAddToCart, showToast, isFavorite, onToggleFavorite }) => {
  const [selectedQuantity, setSelectedQuantity] = useState(1)

  if (!product) return null

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg 
        key={index} 
        width="18" 
        height="18" 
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

  const handleAdd = () => {
    for (let i = 0; i < selectedQuantity; i++) {
      onAddToCart(product)
    }
    showToast(`"${product.name}" (${selectedQuantity} ta) savatchaga qo'shildi!`, "success")
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-content-grid">
          <div className="modal-image-col">
            <div className="modal-image-wrapper">
              <img src={product.image} alt={product.name} />
              {product.tag && <span className="modal-product-tag">{product.tag}</span>}
              <button 
                className={`modal-fav-btn ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(product.id)}
                title="Sevimlilarga qo'shish"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? "#ef4444" : "none"} stroke={isFavorite ? "#ef4444" : "currentColor"} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div className="modal-details-col">
            <span className="modal-category-badge">{product.categoryName || product.category.toUpperCase()}</span>
            <h2>{product.name}</h2>
            
            <div className="modal-rating-row">
              <div className="modal-stars">{renderStars(product.rating)}</div>
              <span className="modal-rating-text">5.0 (48 sharhlar)</span>
            </div>

            <div className="modal-price-row">
              <span className="modal-current-price">${product.price}</span>
              {product.originalPrice && (
                <span className="modal-original-price">${product.originalPrice}</span>
              )}
            </div>

            <p className="modal-description">{product.description}</p>

            <div className="modal-features">
              <div className="feature-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>100% Tabiiy materiallar</span>
              </div>
              <div className="feature-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>2 yil rasmiy kafolat</span>
              </div>
              <div className="feature-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Bepul yetkazib berish va o'rnatish</span>
              </div>
            </div>

            <div className="modal-actions-row">
              <div className="modal-quantity-picker">
                <button 
                  onClick={() => setSelectedQuantity(prev => Math.max(1, prev - 1))}
                  disabled={selectedQuantity <= 1}
                >
                  -
                </button>
                <span>{selectedQuantity}</span>
                <button onClick={() => setSelectedQuantity(prev => prev + 1)}>+</button>
              </div>

              <button className="modal-add-cart-btn" onClick={handleAdd}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Savatchaga Qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
