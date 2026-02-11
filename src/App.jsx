import React, { useEffect, useState } from 'react'
import { Route, Router,Routes } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Images from './Components/Images/Images'
import Product from './Components/Product/Product'
import Cart from './Components/Cart/Cart'
const App = () => {


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element = {<Home />} />
        <Route path='/about' element = {<About />} />
        <Route path='/contact' element = {<Contact />} />
        <Route path='/images' element = {<Images />} />
        <Route path='/product' element = {<Product />} />
        <Route path='/cart' element = {<Cart />} />
      </Routes>
    </div>
  )
}

export default App
