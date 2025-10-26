import React from 'react'
import './Navbar.css'
import logo from '../../assets/yosef.png'

const Navbar = () => {
  return (
    <div className='navbar'>
    <img src={logo} alt="logo" width="150" height="150" />

      <ul className="nav-menu">
        <li>Home</li>
        <li>About Me</li>
        <li>Services</li>
        <li>Porftolio</li>
        <li>Contact</li>
      </ul>
      <div className="nav-connect">Connect with me</div>
    </div>
  )
}

export default Navbar
