import React from 'react'
import { NavLink } from 'react-router-dom'


export default function Navbar() {
return (
<nav className="nav">
<div className="nav-inner container">
<div className="brand">KAKKE KARAN</div>
  
<div className="links">
<NavLink to="/" end activeclassname="active">Home</NavLink>
<NavLink to="/about" activeclassname="active">About</NavLink>
<NavLink to="/videos" activeclassname="active">Videos</NavLink>
<NavLink to="/contact" activeclassname="active">Contact</NavLink>
</div>
</div>
</nav>
)
}