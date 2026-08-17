import React from 'react'
import './CartDrawer.css'

const CartDrawer = ({ isOpen, cartItems, onClose, onUpdateQuantity, onRemoveFromCart, onClearCart, showToast }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      showToast("Savatchangiz bo'sh!", "info")
      return
    }
    showToast("Buyurtma muvaffaqiyatli qabul qilindi! Rahmat!", "success")
    onClearCart()
    onClose()
  }

  const handleClear = () => {
    onClearCart()
    showToast("Savatcha tozalandi", "info")
  }

  if (!isOpen) return null

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <div className="cart-header-title">
            <h2>Xarid Savatchasi ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})</h2>
            {cartItems.length > 0 && (
              <button className="clear-all-btn" onClick={handleClear}>
                Tozalash
              </button>
            )}
          </div>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <p>Savatchangiz hozircha bo'sh</p>
              <button 
                className="start-shopping-btn" 
                onClick={() => {
                  onClose()
                  const el = document.getElementById('products')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Xaridni boshlash
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">${item.price}</p>
                  <div className="cart-item-controls">
                    <div className="quantity-selector">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-item-btn" onClick={() => onRemoveFromCart(item.id)}>
                      O'chirish
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span>Jami summa:</span>
              <span className="cart-summary-total">${subtotal.toLocaleString()}</span>
            </div>
            <p className="cart-shipping-info">Yetkazib berish mutlaqo bepul!</p>
            <button className="checkout-btn" onClick={handleCheckout}>
              Rasmiylashtirish
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CartDrawer
