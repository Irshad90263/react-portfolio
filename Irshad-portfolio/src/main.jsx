import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import About from './Components/About.jsx'
import Education from './Components/Education.jsx'
import Hero from './Components/Hero.jsx'
import Contact from './Components/ContactSection.jsx'
import Experience from './Components/Dash.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='' element={<App />} />
        <Route path='hero' element={<Hero />} />
        <Route path='experience' element={<Experience />} />
        <Route path='about' element={<About />} />
        <Route path='education' element={<Education />} />
        <Route path='contact' element={<Contact />} />
      </Routes>
    </Router>
  </StrictMode>,
)


