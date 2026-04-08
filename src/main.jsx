import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { OrderProvider } from './context/OrderContext.jsx'


createRoot(document.getElementById('root')).render(

  
  <BrowserRouter>
  <AuthProvider>
    <WishlistProvider>
      <CartProvider>
        <OrderProvider>
    
  
  <App/>
    </OrderProvider>
   </CartProvider>
  </WishlistProvider>
  </AuthProvider>
  </BrowserRouter>
  

  
)
