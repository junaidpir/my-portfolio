import React from 'react'
import './NavBar.css'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <div >
        <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="contact">Contact</Link>
        <Link to="/images">Images</Link>
        <Link to="product">Product</Link>
        <Link to="/cart">Cart</Link>
        </div>
      </div>
    </div>
  )
}

export default NavBar
