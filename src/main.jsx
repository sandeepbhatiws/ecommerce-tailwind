import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/style.css'
import Home from './Components/Home'
import { BrowserRouter, Route, Routes } from 'react-router'
import AboutUs from './Components/AboutUs'
import ContactUs from './Components/ContactUs'
import ProductDetail from './Components/ProductDetail'
import ProductListing from './Components/ProductListing'
import RootLoyout from './Components/RootLoyout'
import CommonContext from './Context API/CommonContext'
import Cart from './Components/Cart'

createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <CommonContext>
          <Routes>
            <Route element={<RootLoyout/>}>
              <Route path='/' element={<Home/>} />
              <Route path='about-us' element={<AboutUs/>} />
              <Route path='contact-us' element={<ContactUs/>} />
              <Route path='product-details/:product_id' element={<ProductDetail/>} />
              <Route path='product-listings' element={<ProductListing/>} />
              <Route path='view-cart' element={<Cart/>} />
            </Route>          
              
          </Routes>
      </CommonContext>
    </BrowserRouter>
  </>,
)
