import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Videos from './pages/Videos'
import Contact from './pages/Contact'


export default function App() {
return (
<div className="app">
<Navbar />
<main className="container">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/videos" element={<Videos />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>
<footer className="footer">© 2025 My Channel</footer>
</div>
)
}