import React from 'react'
import { ToastContainer, toast } from "react-toastify";
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Apout from './pages/Apout'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Colliction from './pages/Colliction'
import Login from './pages/Login'
import Product from './pages/Product'
import PlaceOrder from './pages/PlaceOrder'
import Navbae from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import Orders from './pages/Orders';

const App = () => {
  return (
    <>
      <div className=" px-4 sm:px-[5vw] md:mx-[1vw] lg:px-[9vw]">
        <ToastContainer/>
        <Navbae />
        <SearchBar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apout" element={<Apout />} />
          <Route path="/colliction" element={<Colliction />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:productId" element={ <Product/>} />
          <Route path='/place-order' element={<PlaceOrder />} />
          <Route path='/Orders' element={<Orders />} />
          <Route path='/login' element={<Login/>}/>

          {/* <Route path='/' element={<Home />} />
          <Route path='/apout' element={<Apout />} />
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/colliction' element={<Colliction/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/Orders' element={<Orders/>}/>
          <Route path='/placeOrder' element={<PlaceOrder/>}/>
          <Route path='/product' element={<Product/>}/> */}
        </Routes>
        <Footer/>
      </div>
    </>
  );
}

export default App
