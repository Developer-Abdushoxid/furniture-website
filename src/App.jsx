import React, { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import Main from './pages/Main/Main'
import Collection from './pages/Collection/Collection'
import About from './pages/About/About'
import Products from './pages/Products/Products'
import Contact from './pages/Contact/Contact'
import Footer from './components/Footer/Footer'
import CartDrawer from './components/Cart/CartDrawer'
import Toast from './components/Toast/Toast'
import './App.css'

const App = () => {
  // Theme State (initialize from localStorage if available)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  // Cart State (initialize from localStorage if available)
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Favorites State (initialize from localStorage if available)
  const [favorites, setFavorites] = useState(() => {
    const savedFavs = localStorage.getItem('favorites')
    return savedFavs ? JSON.parse(savedFavs) : []
  })

  // Products category filter state
  const [activeCategory, setActiveCategory] = useState('all')

  // Cart Drawer open/close state
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Search input state
  const [searchQuery, setSearchQuery] = useState('')

  // Toast notification state
  const [toast, setToast] = useState(null)

  // Apply theme attributes to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Sync cart state with localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  // Sync favorites state with localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevItems, { ...product, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
    showToast("Mahsulot savatchadan o'chirildi", "info")
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  const handleToggleFavorite = (productId) => {
    setFavorites(prevFavs => {
      const isFav = prevFavs.includes(productId)
      if (isFav) {
        showToast("Mahsulot sevimlilardan olib tashlandi", "info")
        return prevFavs.filter(id => id !== productId)
      } else {
        showToast("Mahsulot sevimlilarga qo'shildi!", "success")
        return [...prevFavs, productId]
      }
    })
  }

  return (
    <div className="app-container">
      {/* Toast Alert */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      {/* Top Header */}
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Sections */}
      <main>
        <Main showToast={showToast} />
        <Collection 
          onSelectCategory={(cat) => setActiveCategory(cat)} 
          showToast={showToast}
        />
        <About />
        <Products 
          onAddToCart={handleAddToCart} 
          searchQuery={searchQuery}
          showToast={showToast}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
        <Contact showToast={showToast} />
      </main>

      {/* Footer */}
      <Footer showToast={showToast} />

      {/* Slide-out Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen} 
        cartItems={cartItems} 
        onClose={() => setIsCartOpen(false)} 
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        showToast={showToast}
      />
    </div>
  )
}

export default App